import type { Meta, StoryObj } from '@storybook/react-vite';
import { Icon } from './Icon';

const meta: Meta<typeof Icon> = {
  title: 'Components/Icon',
  component: Icon,
  tags: ['autodocs'],
  argTypes: {
    name: {
      control: 'text',
      description: 'Material Symbol 名稱（如 "shopping_cart"、"restaurant"）',
    },
    size: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large', 'xlarge'],
      description: '圖示尺寸（S:16 / M:24 / L:32 / XL:40）',
      table: { defaultValue: { summary: 'medium' } },
    },
    filled: {
      control: 'boolean',
      description: '是否為填滿樣式',
      table: { defaultValue: { summary: 'false' } },
    },
    color: {
      control: 'color',
      description: '自訂顏色（建議使用 token 變數）',
    },
  },
  parameters: { layout: 'centered' },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    name: 'restaurant',
    size: 'medium',
    filled: false,
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-2xl)', alignItems: 'flex-end' }}>
      {([
        { size: 'small', label: 'S — 16px' },
        { size: 'medium', label: 'M — 24px' },
        { size: 'large', label: 'L — 32px' },
        { size: 'xlarge', label: 'XL — 40px' },
      ] as const).map(({ size, label }) => (
        <div key={size} style={{ textAlign: 'center' }}>
          <Icon name="restaurant" size={size} />
          <div style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)', marginTop: '4px' }}>{label}</div>
        </div>
      ))}
    </div>
  ),
};

export const OutlinedVsFilled: Story = {
  name: 'Outlined vs Filled',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-2xl)', alignItems: 'center' }}>
      {['home', 'favorite', 'star', 'check_circle', 'notifications'].map((name) => (
        <div key={name} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--sys-spacing-sm)' }}>
          <Icon name={name} size="large" />
          <Icon name={name} size="large" filled />
          <span style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)' }}>{name}</span>
        </div>
      ))}
    </div>
  ),
};

export const MerchantCMSIcons: Story = {
  name: '後台常用圖示',
  render: () => {
    const groups = [
      {
        label: '導覽',
        icons: ['dashboard', 'receipt_long', 'calendar_month', 'schedule', 'analytics'],
      },
      {
        label: '營運管理',
        icons: ['shopping_bag', 'table_restaurant', 'inventory_2', 'menu_book', 'storefront'],
      },
      {
        label: '操作',
        icons: ['add', 'edit', 'delete', 'search', 'filter_list', 'sort', 'more_vert'],
      },
      {
        label: '狀態',
        icons: ['check_circle', 'warning', 'error', 'info', 'pending'],
      },
      {
        label: '通訊',
        icons: ['mail', 'notifications', 'campaign', 'chat', 'send'],
      },
      {
        label: '系統',
        icons: ['settings', 'person', 'lock', 'logout', 'help'],
      },
    ];

    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-spacing-2xl)' }}>
        {groups.map((group) => (
          <div key={group.label}>
            <h3 style={{
              fontFamily: 'var(--ref-font-family-primary)',
              fontSize: 'var(--sys-typescale-title-size)',
              fontWeight: 'var(--sys-typescale-title-weight)',
              color: 'var(--sys-color-on-surface)',
              marginBottom: 'var(--sys-spacing-md)',
              marginTop: 0,
            }}>
              {group.label}
            </h3>
            <div style={{ display: 'flex', gap: 'var(--sys-spacing-lg)', flexWrap: 'wrap' }}>
              {group.icons.map((name) => (
                <div
                  key={name}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 'var(--sys-spacing-xs)',
                    width: '72px',
                  }}
                >
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '48px',
                    height: '48px',
                    borderRadius: 'var(--sys-shape-md)',
                    background: 'var(--sys-color-surface-dim)',
                  }}>
                    <Icon name={name} size="large" />
                  </div>
                  <span style={{
                    fontSize: '10px',
                    color: 'var(--sys-color-on-surface-subtle)',
                    textAlign: 'center',
                    wordBreak: 'break-all',
                    lineHeight: 1.2,
                  }}>
                    {name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  },
};

export const SemanticColors: Story = {
  name: '語義色彩圖示',
  render: () => (
    <div style={{ display: 'flex', gap: 'var(--sys-spacing-2xl)', alignItems: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <Icon name="check_circle" size="large" color="var(--sys-color-success)" />
        <div style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)', marginTop: '4px' }}>Success</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="warning" size="large" color="var(--sys-color-warning)" />
        <div style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)', marginTop: '4px' }}>Warning</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="error" size="large" color="var(--sys-color-error)" />
        <div style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)', marginTop: '4px' }}>Error</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="info" size="large" color="var(--sys-color-info)" />
        <div style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)', marginTop: '4px' }}>Info</div>
      </div>
      <div style={{ textAlign: 'center' }}>
        <Icon name="help" size="large" color="var(--sys-color-on-surface-subtle)" />
        <div style={{ fontSize: 'var(--sys-typescale-caption-size)', color: 'var(--sys-color-on-surface-subtle)', marginTop: '4px' }}>Neutral</div>
      </div>
    </div>
  ),
};
