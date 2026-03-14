import type { Meta, StoryObj } from '@storybook/react-vite';
import { Badge } from './Badge';

const DotIcon = ({ color }: { color?: string }) => (
  <svg width="8" height="8" viewBox="0 0 8 8">
    <circle cx="4" cy="4" r="4" fill={color ?? 'currentColor'} />
  </svg>
);

const meta: Meta<typeof Badge> = {
  title: 'Components/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['success', 'warning', 'error', 'info', 'neutral'],
      description: '語義變體',
      table: { defaultValue: { summary: 'neutral' } },
    },
    children: { control: 'text', description: '顯示文字' },
  },
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    children: '待處理',
    variant: 'warning',
  },
};

export const Success: Story = {
  args: { children: 'In Stock', variant: 'success' },
};

export const Warning: Story = {
  args: { children: 'Pending', variant: 'warning' },
};

export const Error: Story = {
  args: { children: 'Out of Stock', variant: 'error' },
};

export const Info: Story = {
  args: { children: 'Active', variant: 'info' },
};

export const Neutral: Story = {
  args: { children: 'Draft', variant: 'neutral' },
};

export const WithIcon: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-sm)', flexWrap: 'wrap' }}>
      <Badge variant="success" icon={<DotIcon />}>已完成</Badge>
      <Badge variant="warning" icon={<DotIcon />}>待確認</Badge>
      <Badge variant="error" icon={<DotIcon />}>缺貨</Badge>
      <Badge variant="info" icon={<DotIcon />}>進行中</Badge>
      <Badge variant="neutral" icon={<DotIcon />}>草稿</Badge>
    </div>
  ),
};

export const OrderStatuses: Story = {
  name: '訂單狀態範例',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-sm)', flexWrap: 'wrap' }}>
      <Badge variant="warning">待處理</Badge>
      <Badge variant="info">準備中</Badge>
      <Badge variant="success">已完成</Badge>
      <Badge variant="error">已拒絕</Badge>
      <Badge variant="neutral">已取消</Badge>
    </div>
  ),
};

export const ReservationStatuses: Story = {
  name: '訂位狀態範例',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-sm)', flexWrap: 'wrap' }}>
      <Badge variant="warning">待確認</Badge>
      <Badge variant="success">已確認</Badge>
      <Badge variant="info">已到店</Badge>
      <Badge variant="error">未到</Badge>
      <Badge variant="neutral">已取消</Badge>
    </div>
  ),
};

export const InventoryStatuses: Story = {
  name: '庫存狀態範例',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-sm)', flexWrap: 'wrap' }}>
      <Badge variant="success">充足</Badge>
      <Badge variant="warning">需補貨</Badge>
      <Badge variant="error">缺貨</Badge>
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-sm)', alignItems: 'center', flexWrap: 'wrap' }}>
      <Badge variant="success">Success</Badge>
      <Badge variant="warning">Warning</Badge>
      <Badge variant="error">Error</Badge>
      <Badge variant="info">Info</Badge>
      <Badge variant="neutral">Neutral</Badge>
    </div>
  ),
};
