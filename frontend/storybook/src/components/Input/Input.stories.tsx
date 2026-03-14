import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const meta: Meta<typeof Input> = {
  title: 'Components/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    label: { control: 'text', description: '欄位標籤' },
    placeholder: { control: 'text', description: '佔位文字' },
    helperText: { control: 'text', description: '輔助說明文字' },
    error: { control: 'boolean', description: '是否為錯誤狀態' },
    errorMessage: { control: 'text', description: '錯誤訊息' },
    inputSize: {
      control: { type: 'select' },
      options: ['small', 'medium', 'large'],
      description: '輸入框尺寸',
      table: { defaultValue: { summary: 'medium' } },
    },
    disabled: { control: 'boolean', description: '禁用狀態' },
    type: {
      control: { type: 'select' },
      options: ['text', 'password', 'email', 'number', 'search', 'tel', 'url'],
      description: '輸入類型',
    },
  },
  parameters: { layout: 'centered' },
  decorators: [
    (Story) => (
      <div style={{ width: '320px' }}>
        <Story />
      </div>
    ),
  ],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {
  args: {
    label: '店家名稱',
    placeholder: '請輸入店家名稱',
    helperText: '此名稱將顯示在前台網站上',
    inputSize: 'medium',
    disabled: false,
    error: false,
  },
};

export const Default: Story = {
  args: {
    label: '聯絡電話',
    placeholder: '02-xxxx-xxxx',
  },
};

export const WithHelper: Story = {
  args: {
    label: '電子郵件',
    placeholder: 'store@example.com',
    helperText: '將用於接收系統通知',
    type: 'email',
  },
};

export const ErrorState: Story = {
  args: {
    label: '店家名稱',
    placeholder: '請輸入店家名稱',
    errorMessage: '此欄位為必填',
    error: true,
  },
};

export const Disabled: Story = {
  args: {
    label: '店家編號',
    value: 'STORE-001',
    disabled: true,
  },
};

export const WithIcon: Story = {
  args: {
    placeholder: '搜尋訂單...',
    type: 'search',
    leftIcon: <SearchIcon />,
  },
};

export const Password: Story = {
  args: {
    label: '密碼',
    placeholder: '請輸入密碼',
    type: 'password',
  },
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-spacing-lg)' }}>
      <Input inputSize="small" label="Small" placeholder="小尺寸輸入框" />
      <Input inputSize="medium" label="Medium" placeholder="中尺寸輸入框（預設）" />
      <Input inputSize="large" label="Large" placeholder="大尺寸輸入框" />
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--sys-spacing-lg)' }}>
      <Input label="Default" placeholder="預設狀態" />
      <Input label="With Value" defaultValue="已輸入內容" />
      <Input label="Helper Text" placeholder="有輔助說明" helperText="這是輔助說明文字" />
      <Input label="Error" placeholder="錯誤狀態" errorMessage="此欄位格式不正確" error />
      <Input label="Disabled" value="禁用狀態" disabled />
    </div>
  ),
};
