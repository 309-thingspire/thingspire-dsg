import React from 'react';

import { spacing } from '../../style-tokens';
import { Additional } from '../Additional/Additional';
import { CellItem } from '../CellItem/CellItem';
import { InfoCard } from '../InfoCard/InfoCard';
import { User } from '../User/User';

import type { BottomProps } from './Bottom.types';

const SIDEBAR_WIDTH = spacing.primitive['256'] + spacing.scale['24'];

export function Bottom({
  card,
  cells,
  user,
  showCard = Boolean(card),
  showCells = true,
  showUser = Boolean(user),
  onCellClick,
  className,
  style,
}: BottomProps) {
  return (
    <div
      className={className}
      style={{
        width: SIDEBAR_WIDTH,
        maxWidth: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: spacing.scale['16'],
        ...style,
      }}
    >
      {showCard ? <InfoCard type="lg" {...card} /> : null}

      {showCells && cells ? (
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
          }}
        >
          {cells.heading ? <Additional type="caption" text={cells.heading} /> : null}
          {cells.items.map((item, index) => (
            <CellItem
              key={item.id ?? `${cells.heading}-${index}`}
              type="default"
              target="default"
              label={item.label}
              leadIcon={item.leadIcon}
              active={item.active ?? false}
              disabled={item.disabled ?? false}
              badge={false}
              tailIcon1={false}
              tailIcon2={false}
              onClick={onCellClick ? () => onCellClick(item.id ?? `${cells.heading}-${index}`) : undefined}
            />
          ))}
        </div>
      ) : null}

      {showUser ? <User {...user} /> : null}
    </div>
  );
}

export default Bottom;
