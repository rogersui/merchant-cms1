import React, { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Table, Pagination, type Column } from './Table';
import { Badge } from '../Badge/Badge';

/* ── Demo Data ── */

interface Order {
  id: string;
  customer: string;
  items: string;
  total: number;
  status: 'pending' | 'preparing' | 'completed' | 'rejected';
  time: string;
}

const orderData: Order[] = [
  { id: 'ORD-001', customer: '王小明', items: '牛肉麵 x1, 小菜 x2', total: 280, status: 'pending', time: '12:30' },
  { id: 'ORD-002', customer: '李美玲', items: '雞腿便當 x2', total: 220, status: 'preparing', time: '12:25' },
  { id: 'ORD-003', customer: '張大華', items: '排骨飯 x1, 湯品 x1', total: 180, status: 'completed', time: '12:15' },
  { id: 'ORD-004', customer: '陳志明', items: '素食便當 x3', total: 300, status: 'completed', time: '12:00' },
  { id: 'ORD-005', customer: '林雅婷', items: '炸雞套餐 x1', total: 165, status: 'rejected', time: '11:50' },
];

const statusMap: Record<Order['status'], { label: string; variant: 'warning' | 'info' | 'success' | 'error' }> = {
  pending: { label: '待處理', variant: 'warning' },
  preparing: { label: '準備中', variant: 'info' },
  completed: { label: '已完成', variant: 'success' },
  rejected: { label: '已拒絕', variant: 'error' },
};

const orderColumns: Column<Order>[] = [
  { key: 'id', header: '訂單編號', width: '120px' },
  { key: 'customer', header: '顧客', sortable: true },
  { key: 'items', header: '品項' },
  {
    key: 'total',
    header: '金額',
    align: 'right',
    sortable: true,
    render: (row) => `$${row.total}`,
  },
  {
    key: 'status',
    header: '狀態',
    render: (row) => {
      const s = statusMap[row.status];
      return <Badge variant={s.variant}>{s.label}</Badge>;
    },
  },
  { key: 'time', header: '時間', align: 'right', sortable: true },
];

/* ── Meta ── */

const meta: Meta<typeof Table> = {
  title: 'Components/Table',
  component: Table,
  tags: ['autodocs'],
  parameters: { layout: 'padded' },
};

export default meta;
type Story = StoryObj<typeof meta>;

/* ── Stories ── */

export const Basic: Story = {
  render: () => (
    <Table
      columns={orderColumns}
      data={orderData}
      rowKey={(row) => row.id}
    />
  ),
};

export const Sortable: Story = {
  render: function SortableStory() {
    const [sortCol, setSortCol] = useState<string>('total');
    const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');

    const sorted = [...orderData].sort((a, b) => {
      const valA = a[sortCol as keyof Order];
      const valB = b[sortCol as keyof Order];
      const cmp = valA < valB ? -1 : valA > valB ? 1 : 0;
      return sortDir === 'asc' ? cmp : -cmp;
    });

    return (
      <Table
        columns={orderColumns}
        data={sorted}
        rowKey={(row) => row.id}
        sortColumn={sortCol}
        sortDirection={sortDir}
        onSort={(col, dir) => {
          setSortCol(col);
          setSortDir(dir);
        }}
      />
    );
  },
};

export const Selectable: Story = {
  render: function SelectableStory() {
    const [selected, setSelected] = useState<Set<string | number>>(new Set());

    return (
      <>
        <Table
          columns={orderColumns}
          data={orderData}
          rowKey={(row) => row.id}
          selectable
          selectedKeys={selected}
          onSelectionChange={setSelected}
        />
        {selected.size > 0 && (
          <div
            style={{
              marginTop: 'var(--sys-spacing-md)',
              padding: 'var(--sys-spacing-md)',
              background: 'var(--sys-color-surface-highlight)',
              borderRadius: 'var(--sys-shape-md)',
              fontSize: 'var(--sys-typescale-body-size)',
            }}
          >
            已選取 {selected.size} 筆訂單
          </div>
        )}
      </>
    );
  },
};

export const Loading: Story = {
  render: () => (
    <Table
      columns={orderColumns}
      data={[]}
      rowKey={(_, i) => i}
      loading
    />
  ),
};

export const Empty: Story = {
  render: () => (
    <Table
      columns={orderColumns}
      data={[]}
      rowKey={(_, i) => i}
      emptyMessage="目前沒有待處理訂單"
    />
  ),
};

export const WithPagination: Story = {
  render: function PaginationStory() {
    const [page, setPage] = useState(1);
    const pageSize = 3;
    const totalPages = Math.ceil(orderData.length / pageSize);
    const paged = orderData.slice((page - 1) * pageSize, page * pageSize);

    return (
      <div>
        <Table
          columns={orderColumns}
          data={paged}
          rowKey={(row) => row.id}
        />
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    );
  },
};

/* ── Inventory Table Example ── */

interface InventoryItem {
  name: string;
  unit: string;
  stock: number;
  minStock: number;
  dailyUsage: number;
}

const inventoryData: InventoryItem[] = [
  { name: '牛肉', unit: '公斤', stock: 15, minStock: 10, dailyUsage: 5 },
  { name: '白米', unit: '公斤', stock: 8, minStock: 20, dailyUsage: 12 },
  { name: '高麗菜', unit: '顆', stock: 3, minStock: 5, dailyUsage: 4 },
  { name: '雞蛋', unit: '顆', stock: 120, minStock: 50, dailyUsage: 30 },
  { name: '沙拉油', unit: '瓶', stock: 2, minStock: 3, dailyUsage: 1 },
];

const inventoryColumns: Column<InventoryItem>[] = [
  { key: 'name', header: '食材名稱' },
  { key: 'unit', header: '單位', align: 'center' },
  { key: 'stock', header: '目前庫存', align: 'right', sortable: true },
  { key: 'minStock', header: '最低庫存', align: 'right' },
  { key: 'dailyUsage', header: '每日用量', align: 'right' },
  {
    key: 'status',
    header: '狀態',
    render: (row) => {
      if (row.stock <= row.minStock * 0.5)
        return <Badge variant="error">缺貨</Badge>;
      if (row.stock <= row.minStock)
        return <Badge variant="warning">需補貨</Badge>;
      return <Badge variant="success">充足</Badge>;
    },
  },
];

export const InventoryTable: Story = {
  name: '庫存管理範例',
  render: () => (
    <Table
      columns={inventoryColumns}
      data={inventoryData}
      rowKey={(row) => row.name}
    />
  ),
};
