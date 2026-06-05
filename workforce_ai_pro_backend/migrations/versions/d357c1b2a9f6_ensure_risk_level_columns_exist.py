"""ensure risk level tracking columns exist in risk_monitor

Revision ID: d357c1b2a9f6
Revises: c1b2d4f0e831
Create Date: 2026-06-01 00:00:00.000000

"""
from typing import Sequence, Union

from alembic import op
import sqlalchemy as sa

# revision identifiers, used by Alembic.
revision: str = 'd357c1b2a9f6'
down_revision: Union[str, Sequence[str], None] = 'c1b2d4f0e831'
branch_labels: Union[str, Sequence[str], None] = None
depends_on: Union[str, Sequence[str], None] = None


def upgrade() -> None:
    bind = op.get_bind()
    insp = sa.inspect(bind)
    columns = [col['name'] for col in insp.get_columns('risk_monitor')]

    if 'previous_risk_level' not in columns:
        op.add_column('risk_monitor', sa.Column('previous_risk_level', sa.Float(), nullable=True))

    if 'new_risk_level' not in columns:
        op.add_column('risk_monitor', sa.Column('new_risk_level', sa.Float(), nullable=False, server_default='0'))
        op.alter_column('risk_monitor', 'new_risk_level', server_default=None)


def downgrade() -> None:
    bind = op.get_bind()
    insp = sa.inspect(bind)
    columns = [col['name'] for col in insp.get_columns('risk_monitor')]

    if 'new_risk_level' in columns:
        op.drop_column('risk_monitor', 'new_risk_level')

    if 'previous_risk_level' in columns:
        op.drop_column('risk_monitor', 'previous_risk_level')
