import React from 'react';
import styles from './Icon.module.css';

export type IconSize = 'small' | 'medium' | 'large' | 'xlarge';

export interface IconProps {
  /** Material Symbol name, e.g. "shopping_cart", "restaurant", "check_circle" */
  name: string;
  size?: IconSize;
  filled?: boolean;
  className?: string;
  color?: string;
  'aria-label'?: string;
}

export const Icon = ({
  name,
  size = 'medium',
  filled = false,
  className,
  color,
  'aria-label': ariaLabel,
}: IconProps) => {
  const cls = [
    'material-symbols-outlined',
    styles.icon,
    styles[size],
    filled ? styles.filled : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <span
      className={cls}
      style={color ? { color } : undefined}
      aria-hidden={!ariaLabel}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
    >
      {name}
    </span>
  );
};
