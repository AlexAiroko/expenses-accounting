from decimal import Decimal
from datetime import datetime

from pydantic import BaseModel, Field, ConfigDict


class ExpenseCreate(BaseModel):
    title: str = Field(min_length=1, max_length=255)
    amount: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    description: str | None = None


class ExpenseResponse(BaseModel):
    id: int
    title: str
    amount: Decimal
    description: str | None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
