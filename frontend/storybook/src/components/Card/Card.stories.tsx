import type { Meta, StoryObj } from '@storybook/react-vite';
import { Card, StatCard } from './Card';
import { Badge } from '../Badge/Badge';
import { Button } from '../Button/Button';

const meta: Meta<typeof Card> = {
  title: 'Components/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'outlined', 'elevated'],
      description: '卡片視覺樣式',
      table: { defaultValue: { summary: 'default' } },
    },
    interactive: {
      control: 'boolean',
      description: '是否可點擊',
      table: { defaultValue: { summary: 'false' } },
    },
    padding: {
      control: { type: 'select' },
      options: ['default', 'none'],
      description: '內距',
      table: { defaultValue: { summary: 'default' } },
    },
  },
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: '380px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    variant: 'default',
    interactive: false,
    children: (
      <>
        <Card.Header>
          <h3 style={{ margin: 0, fontSize: 'var(--sys-typescale-title-size)', fontWeight: 'var(--sys-typescale-title-weight)' }}>
            卡片標題
          </h3>
        </Card.Header>
        <Card.Body>
          <p style={{ margin: 0, fontSize: 'var(--sys-typescale-body-size)', color: 'var(--sys-color-on-surface-variant)' }}>
            這是卡片的內容區域，可以放置任何元素。
          </p>
        </Card.Body>
      </>
    ),
  },
};

export const Default: Story = {
  args: {
    variant: 'default',
    children: (
      <>
        <Card.Header
          action={<Badge variant="success">已確認</Badge>}
        >
          <h3 style={{ margin: 0, fontSize: 'var(--sys-typescale-title-size)', fontWeight: 'var(--sys-typescale-title-weight)' }}>
            訂位 #R-0042
          </h3>
          <p style={{ margin: '4px 0 0', fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)' }}>
            2024/03/15 19:00 · 4 位
          </p>
        </Card.Header>
        <Card.Body>
          <p style={{ margin: 0, fontSize: 'var(--sys-typescale-body-size)', color: 'var(--sys-color-on-surface-variant)' }}>
            王小明 · 0912-345-678
          </p>
        </Card.Body>
        <Card.Footer>
          <Button variant="secondary" size="small">查看詳情</Button>
        </Card.Footer>
      </>
    ),
  },
};

export const Outlined: Story = {
  args: {
    variant: 'outlined',
    children: (
      <>
        <Card.Header>
          <h3 style={{ margin: 0, fontSize: 'var(--sys-typescale-title-size)', fontWeight: 'var(--sys-typescale-title-weight)' }}>
            外框卡片
          </h3>
        </Card.Header>
        <Card.Body>
          <p style={{ margin: 0, fontSize: 'var(--sys-typescale-body-size)', color: 'var(--sys-color-on-surface-variant)' }}>
            適合用於列表或較密集的 UI 佈局。
          </p>
        </Card.Body>
      </>
    ),
  },
};

export const Elevated: Story = {
  args: {
    variant: 'elevated',
    children: (
      <>
        <Card.Header>
          <h3 style={{ margin: 0, fontSize: 'var(--sys-typescale-title-size)', fontWeight: 'var(--sys-typescale-title-weight)' }}>
            浮起卡片
          </h3>
        </Card.Header>
        <Card.Body>
          <p style={{ margin: 0, fontSize: 'var(--sys-typescale-body-size)', color: 'var(--sys-color-on-surface-variant)' }}>
            適合用於需要突出的內容區塊。
          </p>
        </Card.Body>
      </>
    ),
  },
};

export const Interactive: Story = {
  args: {
    variant: 'outlined',
    interactive: true,
    children: (
      <>
        <Card.Header>
          <h3 style={{ margin: 0, fontSize: 'var(--sys-typescale-title-size)', fontWeight: 'var(--sys-typescale-title-weight)' }}>
            模板 A — 經典風格
          </h3>
        </Card.Header>
        <Card.Body>
          <p style={{ margin: 0, fontSize: 'var(--sys-typescale-body-size)', color: 'var(--sys-color-on-surface-variant)' }}>
            簡約大方，適合各類型餐飲店家。點擊即可套用。
          </p>
        </Card.Body>
      </>
    ),
  },
};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-spacing-lg)' }}>
      {(['default', 'outlined', 'elevated'] as const).map((v) => (
        <Card key={v} variant={v}>
          <Card.Header>
            <h3 style={{ margin: 0, fontSize: 'var(--sys-typescale-title-size)', fontWeight: 'var(--sys-typescale-title-weight)', textTransform: 'capitalize' }}>
              {v}
            </h3>
          </Card.Header>
          <Card.Body>
            <p style={{ margin: 0, fontSize: 'var(--sys-typescale-body-size)', color: 'var(--sys-color-on-surface-variant)' }}>
              Card variant: {v}
            </p>
          </Card.Body>
        </Card>
      ))}
    </div>
  ),
};

/* ── StatCard Stories ── */

const statMeta: Meta<typeof StatCard> = {
  title: 'Components/StatCard',
  component: StatCard,
  tags: ['autodocs'],
  argTypes: {
    title: { control: 'text', description: '指標標題' },
    value: { control: 'text', description: '指標數值' },
    change: { control: 'text', description: '變動幅度文字' },
    changeType: {
      control: { type: 'select' },
      options: ['positive', 'negative', 'neutral'],
      description: '變動方向',
    },
  },
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: '240px' }}>
        <Story />
      </div>
    ),
  ],
};

export const StatDefault: StoryObj<typeof StatCard> = {
  render: () => (
    <StatCard title="今日營收" value="$12,450" change="+12.5% vs 昨日" changeType="positive" />
  ),
};

export const DashboardKPIs: StoryObj<typeof StatCard> = {
  name: 'Dashboard KPI 範例',
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 'var(--sys-spacing-lg)', width: '520px' }}>
      <StatCard title="今日營收" value="$12,450" change="+12.5%" changeType="positive" />
      <StatCard title="今日訂單" value="38" change="+5 vs 昨日" changeType="positive" />
      <StatCard title="今日訂位" value="12" change="-2 vs 昨日" changeType="negative" />
      <StatCard title="平均客單價" value="$328" change="持平" changeType="neutral" />
    </div>
  ),
};
