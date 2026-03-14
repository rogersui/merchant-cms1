import React from 'react';
import styles from './Badge.module.css';

export type BadgeVariant = 'success' | 'warning' | 'error' | 'info' | 'neutral';

export interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  icon?: React.ReactNode;
  className?: string;
}

export const Badge = ({
  variant = 'neutral',
  children,
  icon,
  className,
}: BadgeProps) => {
  const cls = [styles.badge, styles[variant], className ?? '']
    .filter(Boolean)
    .join(' ');

  return (
    <span className={cls}>
      {icon && <span className={styles.icon} aria-hidden="true">{icon}</span>}
      {children}
    </span>
  );
};
