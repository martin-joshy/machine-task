import uuid
from datetime import date
from decimal import Decimal

from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import func, extract
from sqlalchemy.orm import Session

from database import engine, get_db, Base
from models import Expense, Category
from schemas import (
    ExpenseCreate,
    ExpenseUpdate,
    ExpenseResponse,
    MonthlySummary,
    CategorySummary,
    PaginatedExpenseResponse,
)

Base.metadata.create_all(bind=engine)

app = FastAPI(title="Expense Tracker API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/api/expenses", response_model=PaginatedExpenseResponse)
def list_expenses(
    category: Category | None = None,
    date_from: date | None = None,
    date_to: date | None = None,
    title: str | None = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    db: Session = Depends(get_db),
):
    query = db.query(Expense)
    if category:
        query = query.filter(Expense.category == category)
    if date_from:
        query = query.filter(Expense.date >= date_from)
    if date_to:
        query = query.filter(Expense.date <= date_to)
    if title:
        query = query.filter(Expense.title.ilike(f"%{title}%"))
    
    total = query.count()
    total_pages = (total + page_size - 1) // page_size
    offset = (page - 1) * page_size
    items = query.order_by(Expense.date.desc(), Expense.created_at.desc()).offset(offset).limit(page_size).all()
    
    return PaginatedExpenseResponse(
        items=items,
        total=total,
        page=page,
        page_size=page_size,
        total_pages=total_pages,
    )


@app.post("/api/expenses", response_model=ExpenseResponse, status_code=201)
def create_expense(expense: ExpenseCreate, db: Session = Depends(get_db)):
    db_expense = Expense(**expense.model_dump())
    db.add(db_expense)
    db.commit()
    db.refresh(db_expense)
    return db_expense


@app.put("/api/expenses/{expense_id}", response_model=ExpenseResponse)
def update_expense(
    expense_id: uuid.UUID, expense: ExpenseUpdate, db: Session = Depends(get_db)
):
    db_expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not db_expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    update_data = expense.model_dump(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_expense, key, value)
    db.commit()
    db.refresh(db_expense)
    return db_expense


@app.delete("/api/expenses/{expense_id}", status_code=204)
def delete_expense(expense_id: uuid.UUID, db: Session = Depends(get_db)):
    db_expense = db.query(Expense).filter(Expense.id == expense_id).first()
    if not db_expense:
        raise HTTPException(status_code=404, detail="Expense not found")
    db.delete(db_expense)
    db.commit()


@app.get("/api/expenses/summary", response_model=MonthlySummary)
def monthly_summary(
    month: date = Query(..., description="Any date in the target month, e.g. 2026-05-01"),
    db: Session = Depends(get_db),
):
    target_year = month.year
    target_month = month.month

    query = db.query(Expense).filter(
        extract("year", Expense.date) == target_year,
        extract("month", Expense.date) == target_month,
    )

    total = query.with_entities(func.coalesce(func.sum(Expense.amount), 0)).scalar()

    breakdown_rows = (
        query.with_entities(Expense.category, func.sum(Expense.amount))
        .group_by(Expense.category)
        .all()
    )

    breakdown = [
        CategorySummary(category=cat, total=Decimal(str(total_amount)))
        for cat, total_amount in breakdown_rows
    ]

    return MonthlySummary(
        month=f"{target_year}-{target_month:02d}",
        total=Decimal(str(total)),
        breakdown=breakdown,
    )
