"""add dataset content column

Revision ID: afd9c0cdfa0
Revises: e7641b8dff75
Create Date: 2026-05-30 15:55:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import mysql

# revision identifiers, used by Alembic.
revision: str = 'afd9c0cdfa0'
down_revision: Union[str, Sequence[str], None] = 'e7641b8dff75'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('datasets', sa.Column('content', sa.Text(), nullable=True))


def downgrade() -> None:
    op.drop_column('datasets', 'content')
