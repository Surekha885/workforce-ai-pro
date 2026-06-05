"""add risk level tracking to risk_monitor

Revision ID: c1b2d4f0e831
Revises: afd9c0cdfa0
Create Date: 2026-05-30 16:10:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa
from sqlalchemy.dialects import mysql

# revision identifiers, used by Alembic.
revision: str = 'c1b2d4f0e831'
down_revision: Union[str, Sequence[str], None] = 'afd9c0cdfa0'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    op.add_column('risk_monitor', sa.Column('previous_risk_level', sa.String(length=50), nullable=True))
    op.add_column('risk_monitor', sa.Column('new_risk_level', sa.String(length=50), nullable=False, server_default='Low'))
    op.alter_column('risk_monitor', 'new_risk_level', server_default=None)


def downgrade() -> None:
    op.drop_column('risk_monitor', 'new_risk_level')
    op.drop_column('risk_monitor', 'previous_risk_level')
