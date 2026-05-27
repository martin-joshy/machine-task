from datetime import date, timedelta
from decimal import Decimal
import random
from database import SessionLocal
from models import Expense, Category

db = SessionLocal()

dummy_expenses = [
    {"title": "Coffee at Starbucks", "amount": Decimal("249.00"), "category": Category.Food, "date": date(2026, 5, 27), "note": "Morning latte and croissant"},
    {"title": "Uber to office", "amount": Decimal("185.50"), "category": Category.Transport, "date": date(2026, 5, 27), "note": None},
    {"title": "Grocery shopping", "amount": Decimal("2450.75"), "category": Category.Food, "date": date(2026, 5, 26), "note": "Weekly groceries from BigBasket"},
    {"title": "Netflix subscription", "amount": Decimal("649.00"), "category": Category.Entertainment, "date": date(2026, 5, 25), "note": "Monthly premium plan"},
    {"title": "Electricity bill", "amount": Decimal("1850.00"), "category": Category.Bills, "date": date(2026, 5, 24), "note": "May month bill"},
    {"title": "New headphones", "amount": Decimal("3499.00"), "category": Category.Shopping, "date": date(2026, 5, 23), "note": "Sony WH-1000XM5"},
    {"title": "Lunch at office canteen", "amount": Decimal("180.00"), "category": Category.Food, "date": date(2026, 5, 22), "note": None},
    {"title": "Metro card recharge", "amount": Decimal("500.00"), "category": Category.Transport, "date": date(2026, 5, 21), "note": "Delhi Metro"},
    {"title": "Movie tickets", "amount": Decimal("850.00"), "category": Category.Entertainment, "date": date(2026, 5, 20), "note": "2 tickets for new release"},
    {"title": "Internet bill", "amount": Decimal("999.00"), "category": Category.Bills, "date": date(2026, 5, 19), "note": "Jio Fiber monthly"},
    {"title": "T-shirt from Myntra", "amount": Decimal("899.00"), "category": Category.Shopping, "date": date(2026, 5, 18), "note": "Summer sale"},
    {"title": "Dinner at restaurant", "amount": Decimal("1250.00"), "category": Category.Food, "date": date(2026, 5, 17), "note": "Italian place"},
    {"title": "Auto rickshaw", "amount": Decimal("120.00"), "category": Category.Transport, "date": date(2026, 5, 16), "note": None},
    {"title": "Gym membership", "amount": Decimal("2500.00"), "category": Category.Bills, "date": date(2026, 5, 15), "note": "Monthly fee"},
    {"title": "Book purchase", "amount": Decimal("450.00"), "category": Category.Shopping, "date": date(2026, 5, 14), "note": "Programming book"},
    {"title": "Spotify premium", "amount": Decimal("119.00"), "category": Category.Entertainment, "date": date(2026, 5, 13), "note": None},
    {"title": "Breakfast at cafe", "amount": Decimal("320.00"), "category": Category.Food, "date": date(2026, 5, 12), "note": "Weekend brunch"},
    {"title": "Cab to airport", "amount": Decimal("650.00"), "category": Category.Transport, "date": date(2026, 5, 11), "note": "Early morning flight"},
    {"title": "Mobile recharge", "amount": Decimal("599.00"), "category": Category.Bills, "date": date(2026, 5, 10), "note": "Airtel 84 days plan"},
    {"title": "Sneakers", "amount": Decimal("4299.00"), "category": Category.Shopping, "date": date(2026, 5, 9), "note": "Nike running shoes"},
    {"title": "Pizza delivery", "amount": Decimal("599.00"), "category": Category.Food, "date": date(2026, 5, 8), "note": "Domino's large pizza"},
    {"title": "Bus pass", "amount": Decimal("800.00"), "category": Category.Transport, "date": date(2026, 5, 7), "note": "Monthly pass"},
    {"title": "Concert tickets", "amount": Decimal("2500.00"), "category": Category.Entertainment, "date": date(2026, 5, 6), "note": "Live music event"},
    {"title": "Water bill", "amount": Decimal("450.00"), "category": Category.Bills, "date": date(2026, 5, 5), "note": None},
    {"title": "Kitchen appliance", "amount": Decimal("2999.00"), "category": Category.Shopping, "date": date(2026, 5, 4), "note": "Mixer grinder"},
    {"title": "Street food", "amount": Decimal("150.00"), "category": Category.Food, "date": date(2026, 5, 3), "note": "Chaat and snacks"},
    {"title": "Train ticket", "amount": Decimal("780.00"), "category": Category.Transport, "date": date(2026, 5, 2), "note": "Weekend trip"},
    {"title": "Gas bill", "amount": Decimal("850.00"), "category": Category.Bills, "date": date(2026, 5, 1), "note": "Piped gas"},
    {"title": "April groceries", "amount": Decimal("3200.00"), "category": Category.Food, "date": date(2026, 4, 28), "note": "Month-end shopping"},
    {"title": "Flight booking", "amount": Decimal("8500.00"), "category": Category.Transport, "date": date(2026, 4, 25), "note": "Delhi to Mumbai"},
    {"title": "Amazon Prime", "amount": Decimal("1499.00"), "category": Category.Entertainment, "date": date(2026, 4, 20), "note": "Annual subscription"},
    {"title": "Rent payment", "amount": Decimal("25000.00"), "category": Category.Bills, "date": date(2026, 4, 1), "note": "April rent"},
    {"title": "Winter jacket", "amount": Decimal("3999.00"), "category": Category.Shopping, "date": date(2026, 3, 15), "note": "End of season sale"},
    {"title": "Restaurant dinner", "amount": Decimal("1800.00"), "category": Category.Food, "date": date(2026, 3, 10), "note": "Anniversary dinner"},
    {"title": "Taxi fare", "amount": Decimal("450.00"), "category": Category.Transport, "date": date(2026, 3, 5), "note": None},
]

for expense_data in dummy_expenses:
    expense = Expense(**expense_data)
    db.add(expense)

db.commit()
print(f"Successfully added {len(dummy_expenses)} expenses to the database!")
db.close()
