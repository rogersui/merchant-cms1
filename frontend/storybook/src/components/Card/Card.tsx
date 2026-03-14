import React from 'react';
import styles from './Card.module.css';

export interface CardProps {
  children: React.ReactNode;
  variant?: 'default' | 'outlined' | 'elevated';
  interactive?: boolean;
  padding?: 'none' | 'default';
  className?: string;
  onClick?: () => void;
}

export const Card = ({
  children,
  variant = 'default',
  interactive = false,
  padding = 'default',
  className,
  onClick,
}: CardProps) => {
  const cls = [
    styles.card,
    styles[variant],
    padding === 'none' ? styles.noPadding : '',
    interactive ? styles.interactive : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const Component = interactive ? 'button' : 'div';

  return (
    <Component
      className={cls}
      onClick={onClick}
      {...(interactive ? { type: 'button' as const } : {})}
    >
      {children}
    </Component>
  );
};

/* ── Card.Header ── */

export interface CardHeaderProps {
  children: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}

const CardHeader = ({ children, action, className }: CardHeaderProps) => (
  <div className={[styles.header, className ?? ''].filter(Boolean).join(' ')}>
    <div className={styles.headerContent}>{children}</div>
    {action && <div className={styles.headerAction}>{action}</div>}
  </div>
);

Card.Header = CardHeader;

/* ── Card.Body ── */

export interface CardBodyProps {
  children: React.ReactNode;
  className?: string;
}

const CardBody = ({ children, className }: CardBodyProps) => (
  <div className={[styles.body, className ?? ''].filter(Boolean).join(' ')}>
    {children}
  </div>
);

Card.Body = CardBody;

/* ── Card.Footer ── */

export interface CardFooterProps {
  children: React.ReactNode;
  className?: string;
}

const CardFooter = ({ children, className }: CardFooterProps) => (
  <div className={[styles.footer, className ?? ''].filter(Boolean).join(' ')}>
    {children}
  </div>
);

Card.Footer = CardFooter;

/* ── StatCard ── */

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon?: React.ReactNode;
  className?: string;
}

export const StatCard = ({
  title,
  value,
  change,
  changeType = 'neutral',
  icon,
  className,
}: StatCardProps) => (
  <div className={[styles.statCard, className ?? ''].filter(Boolean).join(' ')}>
    <div className={styles.statHeader}>
      <span className={styles.statTitle}>{title}</span>
      {icon && <span className={styles.statIcon} aria-hidden="true">{icon}</span>}
    </div>
    <span className={styles.statValue}>{value}</span>
    {change && (
      <span className={[styles.statChange, styles[`change-${changeType}`]].join(' ')}>
        {change}
      </span>
    )}
  </div>
);
