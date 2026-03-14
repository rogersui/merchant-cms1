import React, { useState, useCallback } from 'react';
import styles from './Table.module.css';

/* ── Column Definition ── */

export interface Column<T> {
  key: string;
  header: string;
  render?: (row: T, index: number) => React.ReactNode;
  sortable?: boolean;
  width?: string;
  align?: 'left' | 'center' | 'right';
}

/* ── Table Props ── */

export interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (row: T, index: number) => string | number;
  selectable?: boolean;
  selectedKeys?: Set<string | number>;
  onSelectionChange?: (keys: Set<string | number>) => void;
  sortColumn?: string;
  sortDirection?: 'asc' | 'desc';
  onSort?: (column: string, direction: 'asc' | 'desc') => void;
  loading?: boolean;
  emptyMessage?: string;
  className?: string;
}

const SortIcon = ({ direction }: { direction?: 'asc' | 'desc' }) => (
  <svg
    className={styles.sortIcon}
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m7 15 5 5 5-5" opacity={direction === 'desc' ? 1 : 0.3} />
    <path d="m7 9 5-5 5 5" opacity={direction === 'asc' ? 1 : 0.3} />
  </svg>
);

export function Table<T>({
  columns,
  data,
  rowKey,
  selectable = false,
  selectedKeys,
  onSelectionChange,
  sortColumn,
  sortDirection,
  onSort,
  loading = false,
  emptyMessage = '目前沒有資料',
  className,
}: TableProps<T>) {
  const allKeys = data.map((row, i) => rowKey(row, i));
  const allSelected = allKeys.length > 0 && selectedKeys?.size === allKeys.length;

  const handleSelectAll = useCallback(() => {
    if (!onSelectionChange) return;
    if (allSelected) {
      onSelectionChange(new Set());
    } else {
      onSelectionChange(new Set(allKeys));
    }
  }, [allSelected, allKeys, onSelectionChange]);

  const handleSelectRow = useCallback(
    (key: string | number) => {
      if (!onSelectionChange || !selectedKeys) return;
      const next = new Set(selectedKeys);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      onSelectionChange(next);
    },
    [selectedKeys, onSelectionChange],
  );

  const handleSort = (col: Column<T>) => {
    if (!col.sortable || !onSort) return;
    const nextDir =
      sortColumn === col.key && sortDirection === 'asc' ? 'desc' : 'asc';
    onSort(col.key, nextDir);
  };

  return (
    <div
      className={[styles.container, className ?? ''].filter(Boolean).join(' ')}
      role="region"
      aria-label="data table"
    >
      <table className={styles.table}>
        <thead>
          <tr>
            {selectable && (
              <th className={[styles.th, styles.checkboxCell].join(' ')}>
                <input
                  type="checkbox"
                  checked={allSelected}
                  onChange={handleSelectAll}
                  aria-label="全選"
                />
              </th>
            )}
            {columns.map((col) => (
              <th
                key={col.key}
                className={[
                  styles.th,
                  col.sortable ? styles.sortable : '',
                  col.align === 'center' ? styles.alignCenter : '',
                  col.align === 'right' ? styles.alignRight : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                style={col.width ? { width: col.width } : undefined}
                onClick={() => handleSort(col)}
                aria-sort={
                  sortColumn === col.key
                    ? sortDirection === 'asc'
                      ? 'ascending'
                      : 'descending'
                    : undefined
                }
              >
                <span className={styles.thContent}>
                  {col.header}
                  {col.sortable && (
                    <SortIcon
                      direction={sortColumn === col.key ? sortDirection : undefined}
                    />
                  )}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td
                className={styles.emptyCell}
                colSpan={columns.length + (selectable ? 1 : 0)}
              >
                <span className={styles.loadingSpinner} aria-hidden="true" />
                載入中...
              </td>
            </tr>
          ) : data.length === 0 ? (
            <tr>
              <td
                className={styles.emptyCell}
                colSpan={columns.length + (selectable ? 1 : 0)}
              >
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, i) => {
              const key = rowKey(row, i);
              const isSelected = selectedKeys?.has(key) ?? false;
              return (
                <tr
                  key={key}
                  className={[styles.tr, isSelected ? styles.selected : '']
                    .filter(Boolean)
                    .join(' ')}
                >
                  {selectable && (
                    <td className={[styles.td, styles.checkboxCell].join(' ')}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={() => handleSelectRow(key)}
                        aria-label={`選取第 ${i + 1} 列`}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={[
                        styles.td,
                        col.align === 'center' ? styles.alignCenter : '',
                        col.align === 'right' ? styles.alignRight : '',
                      ]
                        .filter(Boolean)
                        .join(' ')}
                    >
                      {col.render
                        ? col.render(row, i)
                        : (row as Record<string, unknown>)[col.key] as React.ReactNode}
                    </td>
                  ))}
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}

/* ── Pagination ── */

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  className?: string;
}

export const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
  className,
}: PaginationProps) => {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      className={[styles.pagination, className ?? ''].filter(Boolean).join(' ')}
      aria-label="分頁導覽"
    >
      <button
        className={styles.pageBtn}
        disabled={currentPage <= 1}
        onClick={() => onPageChange(currentPage - 1)}
        aria-label="上一頁"
      >
        ‹
      </button>
      {pages.map((p) => (
        <button
          key={p}
          className={[styles.pageBtn, p === currentPage ? styles.pageActive : '']
            .filter(Boolean)
            .join(' ')}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? 'page' : undefined}
        >
          {p}
        </button>
      ))}
      <button
        className={styles.pageBtn}
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        aria-label="下一頁"
      >
        ›
      </button>
    </nav>
  );
};
