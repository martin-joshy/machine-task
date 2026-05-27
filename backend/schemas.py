from __future__ import annotations

import uuid
from datetime import date as Date, datetime
from decimal import Decimal

from pydantic import BaseModel, Field

from models import Category


class ExpenseCreate(BaseModel):
    title: str = Field(..., min_length=1, max_length=255)
    amount: Decimal = Field(..., gt=0, decimal_places=2)
    category: Category = Category.Other
    date: Date = Field(default_factory=Date.today)
    note: str | None = None


class ExpenseUpdate(BaseModel):
    title: str | None = Field(None, min_length=1, max_length=255)
    amount: Decimal | None = Field(None, gt=0, decimal_places=2)
    category: Category | None = None
    date: Date | None = None
    note: str | None = None


class ExpenseResponse(BaseModel):
    id: uuid.UUID
    title: str
    amount: Decimal
    category: Category
    date: Date
    note: str | None
    created_at: datetime

    model_config = {"from_attributes": True}


class PaginatedExpenseResponse(BaseModel):
    items: list[ExpenseResponse]
    total: int
    page: int
    page_size: int
    total_pages: int


class CategorySummary(BaseModel):
    category: Category
    total: Decimal


class MonthlySummary(BaseModel):
    month: str
    total: Decimal
    breakdown: list[CategorySummary]
