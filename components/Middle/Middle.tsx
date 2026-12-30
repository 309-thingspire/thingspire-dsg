import React from 'react';

import { spacing } from '../../style-tokens';
import { Additional } from '../Additional/Additional';
import { CellItem } from '../CellItem/CellItem';

import type { MiddleProps } from './Middle.types';

const SIDEBAR_WIDTH = spacing.primitive['256'] + spacing.scale['24'];

export function Middle({ blocks = [], className, style, onItemClick }: MiddleProps) {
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
      {blocks.map((block, blockIndex) => {
        const blockId = block.id ?? `block-${blockIndex}`;
        return (
          <div
            key={blockId}
            style={{
              width: '100%',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
            }}
          >
            {block.heading ? <Additional type="caption" text={block.heading} /> : null}
            {block.items.map((item, itemIndex) => {
              const itemId = item.id ?? `${blockId}-item-${itemIndex}`;
              return (
                <CellItem
                  key={itemId}
                  type="default"
                  target="default"
                  active={item.active ?? false}
                  disabled={item.disabled ?? false}
                  label={item.label}
                  leadIcon={item.leadIcon}
                  badge={false}
                  tailIcon1={false}
                  tailIcon2={false}
                  onClick={onItemClick ? () => onItemClick(blockId, itemId) : undefined}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default Middle;
