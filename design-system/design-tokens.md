# Design Tokens — Merchant CMS

本文件依據 [Guidelines.md](./guidelines.md) 中定義的七條設計原則與設計元素，  
採用 **Google Material Design 3 的三層 Token 繼承架構** 建立完整的設計 Token 系統。

> **機器可讀版本**：[design-tokens.json](./design-tokens.json)（DTCG 格式，可匯入 Tokens Studio / Style Dictionary）

---

## Token 命名規則

### 繼承架構

```
Reference Token（原始值）
    ↓ 被引用
System Token（語義層）
    ↓ 被引用
Component Token（元件層）
```

| 層級 | 前綴 | 職責 | 範例 |
|------|------|------|------|
| **Reference** | `ref.` | 存放原始設計值（色碼、數值），不帶任何語義 | `ref.palette.warm-gray-900` → `#1A1A1A` |
| **System** | `sys.` | 將 Reference Token 賦予語義，定義「這個值在系統中扮演什麼角色」 | `sys.color.on-surface` → `ref.palette.warm-gray-900` |
| **Component** | `comp.` | 將 System Token 綁定到具體元件的具體屬性上 | `comp.button.primary.label-color` → `sys.color.on-primary` |

### 命名格式

```
{層級}.{類別}.{子類別?}.{屬性?}.{狀態?}
```

| 段落 | 說明 | 範例 |
|------|------|------|
| 層級 | `ref` / `sys` / `comp` | — |
| 類別 | 色彩=`color`、排版=`typescale`、間距=`spacing`、形狀=`shape`、陰影=`elevation` | `sys.color` |
| 子類別 | Reference 層用原始分類；System 層用語義角色；Component 層用元件名稱 | `comp.button.primary` |
| 屬性 | 具體 CSS 屬性的抽象對應 | `container-color`、`label-size`、`shape` |
| 狀態 | 可選，描述互動狀態 | `hover`、`pressed`、`disabled`、`focus` |

### 慣例

- 使用 **kebab-case**（小寫 + 連字號）
- 顏色屬性：`container-color`（背景）、`label-color`（文字）、`outline-color`（邊框）、`icon-color`（圖標）
- 容器相關：`container-color`、`container-shape`、`container-height`、`container-elevation`
- 排版相關：`label-size`、`label-weight`、`label-line-height`
- 間距相關：`padding-horizontal`、`padding-vertical`、`gap`

---

## 色彩系統（Color System）

> 呼應原則一「溫暖中性的色彩體系」與原則七「主次按鈕對比明確」

### 1.1 中性色 / 背景色（佔整體色彩面積約 85%）

| 用途 | 色碼 | Token 引用 | 說明 |
|------|------|-----------|------|
| 主背景 | `#FFFFFF` | `sys.color.surface` | 頁面主內容區的純白背景，確保最大閱讀舒適度 |
| 側邊欄背景 | `#FAF8F5` | `sys.color.surface-dim` | 極淺暖米色，與純白區分層次的同時保持溫暖調性 |
| 卡片 / 容器背景 | `#FFFFFF` | `sys.color.surface` | 搭配淺灰邊框或微陰影，在米色背景上浮起 |
| 表頭背景 | `#F7F5F2` | `sys.color.surface-container` | 略深於側邊欄的暖灰色，區分表頭與數據行層級 |
| 分隔線 | `#EDEBE8` | `sys.color.outline` | 柔和的暖灰色細線，用於表格水平分隔（呼應原則五） |
| 選中行高亮 | `#FFF5F0` | `sys.color.surface-highlight` | 極淺暖橙色，表格或列表的選中 / hover 狀態 |
| 禁用 / 佔位文字 | `#B8B5B0` | `sys.color.on-surface-disabled` | 中性暖灰，用於 placeholder 與 disabled 狀態 |

### 1.2 文字色（中性色系延伸）

| 用途 | 色碼 | Token 引用 | 說明 |
|------|------|-----------|------|
| 主要文字 | `#1A1A1A` | `sys.color.on-surface` | 接近純黑但稍微柔和，用於標題與主要內容 |
| 次要文字 | `#6B6966` | `sys.color.on-surface-variant` | 中深灰色，用於描述文字、表格次要欄位 |
| 輔助文字 | `#9C9893` | `sys.color.on-surface-subtle` | 淺灰色，用於時間戳記、分類標籤、提示文字 |

### 1.3 主色調（佔整體色彩面積約 10%）

| 用途 | 色碼 | Token 引用 | 說明 |
|------|------|-----------|------|
| 主要操作按鈕（填充） | `#F97316` | `sys.color.primary` | 橘色填充按鈕，通用於 Primary Button、Checkbox、裝飾圖表等 |
| 主要操作按鈕（文字） | `#FFFFFF` | `sys.color.on-primary` | 按鈕內白色文字 |
| 次要操作按鈕（邊框） | `#D6D3CE` | `sys.color.outline-variant` | 淺灰色邊框按鈕，工具列篩選 / 排序等次要操作 |
| 次要操作按鈕（文字） | `#1A1A1A` | `sys.color.on-surface` | 邊框按鈕搭配深色文字 |
| 側邊欄選中項背景 | `#F0EDE8` | `sys.color.surface-selected` | 暖灰色高亮背景，標示當前頁面位置 |
| 側邊欄選中項文字 | `#1A1A1A` | `sys.color.on-surface` | 選中狀態使用最深文字色強調 |
| 懸停狀態 | `#EA580C` | `sys.color.primary-hover` | 按鈕 hover 時使用深橘色，提供互動反饋 |

### 1.4 語義色彩（佔整體色彩面積約 5%）

| 語義 | 填充色 | 背景色（Badge 底色） | Token（填充 / 背景） | 使用場景 |
|------|--------|---------------------|---------------------|----------|
| 成功 / 正常 | `#22C55E` | `#F0FDF4` | `sys.color.success` / `sys.color.success-container` | In Stock、Present、Active 等正向狀態 |
| 警告 / 中間狀態 | `#F59E0B` | `#FFFBEB` | `sys.color.warning` / `sys.color.warning-container` | Restock、Absent、Pending 等需注意狀態 |
| 錯誤 / 缺失 | `#EF4444` | `#FEF2F2` | `sys.color.error` / `sys.color.error-container` | Out of Stock、On Leave、Error 等負向狀態 |
| 資訊 / 中性 | `#3B82F6` | `#EFF6FF` | `sys.color.info` / `sys.color.info-container` | 連結、資訊提示、進行中等中性狀態 |

### 1.5 工作區識別色（側邊欄彩色圓點專用）

| 色碼 | Token 引用 | 用途範例 |
|------|-----------|---------|
| `#F97316` | `sys.color.workspace-a` | 工作區 A（橘色） |
| `#8B5CF6` | `sys.color.workspace-b` | 工作區 B（紫色） |
| `#06B6D4` | `sys.color.workspace-c` | 工作區 C（青色） |

> 此為原則六中「彩色圓點是唯一例外」的對應設計元素，僅用於工作區識別，不擴展到其他場景。

---

## 一、Reference Tokens（原始值層）

Reference Token 只存放「設計系統中所有會用到的原始值」，不帶任何語義。  
修改 Reference Token 會影響所有引用它的 System Token 與 Component Token。

### ref.palette — 色彩原始值

#### 中性暖灰色階

| Token | 值 | 色票 |
|-------|-----|------|
| `ref.palette.white` | `#FFFFFF` | ⬜ |
| `ref.palette.warm-gray-50` | `#FAF8F5` | 極淺暖米 |
| `ref.palette.warm-gray-100` | `#F7F5F2` | 淺暖灰 |
| `ref.palette.warm-gray-150` | `#F0EDE8` | 暖灰 |
| `ref.palette.warm-gray-200` | `#EDEBE8` | 分隔線灰 |
| `ref.palette.warm-gray-300` | `#D6D3CE` | 邊框灰 |
| `ref.palette.warm-gray-400` | `#B8B5B0` | 禁用灰 |
| `ref.palette.warm-gray-500` | `#9C9893` | 輔助文字灰 |
| `ref.palette.warm-gray-600` | `#6B6966` | 次要文字灰 |
| `ref.palette.warm-gray-700` | `#333333` | 懸停深灰 |
| `ref.palette.warm-gray-900` | `#1A1A1A` | 主文字/主按鈕色 |

#### 功能色

| Token | 值 | 用途 |
|-------|-----|------|
| `ref.palette.warm-orange-50` | `#FFF5F0` | 選中行高亮底色 |
| `ref.palette.green-50` | `#F0FDF4` | 成功狀態底色 |
| `ref.palette.green-500` | `#22C55E` | 成功/正常 |
| `ref.palette.amber-50` | `#FFFBEB` | 警告狀態底色 |
| `ref.palette.amber-500` | `#F59E0B` | 警告/中間狀態 |
| `ref.palette.red-50` | `#FEF2F2` | 錯誤狀態底色 |
| `ref.palette.red-500` | `#EF4444` | 錯誤/缺失 |
| `ref.palette.blue-50` | `#EFF6FF` | 資訊狀態底色 |
| `ref.palette.blue-500` | `#3B82F6` | 資訊/連結 |

#### 工作區識別色

| Token | 值 |
|-------|-----|
| `ref.palette.orange-500` | `#F97316` |
| `ref.palette.violet-500` | `#8B5CF6` |
| `ref.palette.cyan-500` | `#06B6D4` |

### ref.font-family — 字體

| Token | 值 |
|-------|-----|
| `ref.font-family.primary` | `Inter` |

### ref.font-weight — 字重

| Token | 值 |
|-------|-----|
| `ref.font-weight.regular` | `400` |
| `ref.font-weight.medium` | `500` |
| `ref.font-weight.semibold` | `600` |
| `ref.font-weight.bold` | `700` |

### ref.size — 字體大小原始值

| Token | 值 |
|-------|-----|
| `ref.size.11` | `11px` |
| `ref.size.12` | `12px` |
| `ref.size.14` | `14px` |
| `ref.size.15` | `15px` |
| `ref.size.18` | `18px` |
| `ref.size.23` | `23px` |
| `ref.size.30` | `30px` |

### ref.spacing — 間距原始值（4px 基數）

| Token | 值 |
|-------|-----|
| `ref.spacing.0` | `0px` |
| `ref.spacing.1` | `4px` |
| `ref.spacing.2` | `8px` |
| `ref.spacing.3` | `12px` |
| `ref.spacing.4` | `16px` |
| `ref.spacing.5` | `20px` |
| `ref.spacing.6` | `24px` |
| `ref.spacing.8` | `32px` |
| `ref.spacing.10` | `40px` |
| `ref.spacing.12` | `48px` |

### ref.radius — 圓角原始值

| Token | 值 |
|-------|-----|
| `ref.radius.none` | `0px` |
| `ref.radius.xs` | `4px` |
| `ref.radius.md` | `8px` |
| `ref.radius.lg` | `12px` |
| `ref.radius.full` | `9999px` |

### ref.elevation — 陰影原始值

| Token | 值 |
|-------|-----|
| `ref.elevation.0` | `none` |
| `ref.elevation.1` | `0 1px 2px rgba(0,0,0,0.05)` |
| `ref.elevation.2` | `0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04)` |
| `ref.elevation.3` | `0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.04)` |
| `ref.elevation.4` | `0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.03)` |

### ref.sizing — 元件尺寸原始值

| Token | 值 | 用途 |
|-------|-----|------|
| `ref.sizing.xs` | `24px` | Badge、小按鈕 |
| `ref.sizing.sm` | `32px` | 緊湊按鈕 |
| `ref.sizing.md` | `40px` | 標準按鈕、輸入框 |
| `ref.sizing.lg` | `48px` | 大按鈕、表格行 |
| `ref.sizing.xl` | `56px` | 特大元件 |

### ref.border-width — 邊框寬度原始值

| Token | 值 |
|-------|-----|
| `ref.border-width.none` | `0px` |
| `ref.border-width.thin` | `1px` |
| `ref.border-width.medium` | `2px` |

### ref.opacity — 透明度原始值

| Token | 值 | 用途 |
|-------|-----|------|
| `ref.opacity.hover` | `0.08` | hover state layer |
| `ref.opacity.focus` | `0.12` | focus state layer |
| `ref.opacity.pressed` | `0.16` | pressed state layer |
| `ref.opacity.disabled` | `0.38` | 禁用元素 |
| `ref.opacity.overlay` | `0.4` | 遮罩層（Modal） |

### ref.duration — 動效時間原始值

| Token | 值 |
|-------|-----|
| `ref.duration.instant` | `0ms` |
| `ref.duration.fast` | `150ms` |
| `ref.duration.normal` | `250ms` |
| `ref.duration.slow` | `400ms` |

### ref.easing — 緩動曲線原始值

| Token | 值 |
|-------|-----|
| `ref.easing.standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `ref.easing.decelerate` | `cubic-bezier(0.0, 0, 0.2, 1)` |
| `ref.easing.accelerate` | `cubic-bezier(0.4, 0, 1, 1)` |

### ref.icon — 圖標原始值

| Token | 值 |
|-------|-----|
| `ref.icon.style` | `outline / stroke` |
| `ref.icon.stroke-width` | `1.5px` |
| `ref.icon.size-sm` | `16px` |
| `ref.icon.size-md` | `20px` |
| `ref.icon.size-lg` | `24px` |

---

## 二、System Tokens（語義層）

System Token 將 Reference Token 賦予語義角色。  
當你想要做「主題切換」（如 dark mode），只需要在這層重新指向不同的 Reference Token。

### sys.color — 語義色彩

#### 表面與背景

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.color.surface` | `ref.palette.white` | 頁面主背景 |
| `sys.color.surface-dim` | `ref.palette.warm-gray-50` | 次要背景（側邊欄） |
| `sys.color.surface-container` | `ref.palette.warm-gray-100` | 容器底色（表頭） |
| `sys.color.surface-highlight` | `ref.palette.warm-orange-50` | 選中行/hover 高亮 |
| `sys.color.surface-selected` | `ref.palette.warm-gray-150` | 側邊欄選中項背景 |

#### 前景與文字

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.color.on-surface` | `ref.palette.warm-gray-900` | 主要文字色 |
| `sys.color.on-surface-variant` | `ref.palette.warm-gray-600` | 次要文字色 |
| `sys.color.on-surface-subtle` | `ref.palette.warm-gray-500` | 輔助文字色 |
| `sys.color.on-surface-disabled` | `ref.palette.warm-gray-400` | 禁用/佔位文字 |

#### 主色調

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.color.primary` | `ref.palette.orange-500` | 主要操作色（按鈕填充、Checkbox、裝飾圖表） |
| `sys.color.on-primary` | `ref.palette.white` | 主色調上的文字 |
| `sys.color.primary-hover` | `ref.palette.orange-700` | 主色調 hover |

#### 邊框

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.color.outline` | `ref.palette.warm-gray-200` | 分隔線、表格線 |
| `sys.color.outline-variant` | `ref.palette.warm-gray-300` | 次要按鈕邊框 |

#### 語義狀態色

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.color.success` | `ref.palette.green-500` | 正常/成功 |
| `sys.color.success-container` | `ref.palette.green-50` | 成功 Badge 底色 |
| `sys.color.warning` | `ref.palette.amber-500` | 警告/注意 |
| `sys.color.warning-container` | `ref.palette.amber-50` | 警告 Badge 底色 |
| `sys.color.error` | `ref.palette.red-500` | 錯誤/危險 |
| `sys.color.error-container` | `ref.palette.red-50` | 錯誤 Badge 底色 |
| `sys.color.info` | `ref.palette.blue-500` | 資訊/連結 |
| `sys.color.info-container` | `ref.palette.blue-50` | 資訊 Badge 底色 |

### sys.typescale — 語義排版

| Token | Size | Weight | Line Height | 用途 |
|-------|------|--------|-------------|------|
| `sys.typescale.display` | `ref.size.30` | `ref.typeface.weight-bold` | `1.2` | 統計大數字 |
| `sys.typescale.headline-lg` | `ref.size.23` | `ref.typeface.weight-semibold` | `1.3` | 頁面標題 |
| `sys.typescale.headline-md` | `ref.size.18` | `ref.typeface.weight-semibold` | `1.4` | 區塊標題 |
| `sys.typescale.title` | `ref.size.15` | `ref.typeface.weight-medium` | `1.5` | 卡片標題、欄位名 |
| `sys.typescale.body` | `ref.size.14` | `ref.typeface.weight-regular` | `1.6` | 正文、表格內容 |
| `sys.typescale.label` | `ref.size.12` | `ref.typeface.weight-medium` | `1.5` | 分類標籤、表頭 |
| `sys.typescale.caption` | `ref.size.11` | `ref.typeface.weight-regular` | `1.5` | 時間戳記、提示 |

### sys.spacing — 語義間距

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.spacing.xs` | `ref.spacing.1` (4px) | 圖標與文字間距 |
| `sys.spacing.sm` | `ref.spacing.2` (8px) | 緊湊元素間距 |
| `sys.spacing.md` | `ref.spacing.3` (12px) | 導航項間距、表格行內距 |
| `sys.spacing.lg` | `ref.spacing.4` (16px) | 基礎區塊間距 |
| `sys.spacing.xl` | `ref.spacing.5` (20px) | 寬鬆卡片內距 |
| `sys.spacing.2xl` | `ref.spacing.6` (24px) | 區塊間距、頁面邊距 |
| `sys.spacing.3xl` | `ref.spacing.8` (32px) | 大區塊間距 |
| `sys.spacing.4xl` | `ref.spacing.10` (40px) | 頁面頂部/底部留白 |
| `sys.spacing.5xl` | `ref.spacing.12` (48px) | 主佈局分隔 |

### sys.shape — 語義形狀

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.shape.xs` | `ref.radius.xs` (4px) | 微圓角（checkbox、tooltip） |
| `sys.shape.md` | `ref.radius.md` (8px) | 基準圓角（按鈕、輸入框） |
| `sys.shape.lg` | `ref.radius.lg` (12px) | 容器圓角（卡片、對話框） |
| `sys.shape.full` | `ref.radius.full` (9999px) | 全圓角（Badge、頭像） |

### sys.elevation — 語義陰影

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.elevation.none` | `ref.elevation.0` | 無陰影（平面元素） |
| `sys.elevation.low` | `ref.elevation.1` | 微浮起（卡片靜態） |
| `sys.elevation.medium` | `ref.elevation.2` | 中浮起（卡片 hover、下拉選單） |
| `sys.elevation.high` | `ref.elevation.3` | 高浮起（對話框、彈出層） |
| `sys.elevation.highest` | `ref.elevation.4` | 最高層級（Toast、全局通知） |

### sys.state — 互動狀態

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.state.hover.opacity` | `ref.opacity.hover` (0.08) | hover 狀態透明度 |
| `sys.state.hover.duration` | `ref.duration.fast` (150ms) | hover 過渡時間 |
| `sys.state.focus.opacity` | `ref.opacity.focus` (0.12) | focus 狀態透明度 |
| `sys.state.focus.outline-width` | `ref.border-width.medium` (2px) | focus 外框寬度 |
| `sys.state.focus.outline-offset` | `ref.spacing.1` (4px) | focus 外框偏移 |
| `sys.state.pressed.opacity` | `ref.opacity.pressed` (0.16) | pressed 狀態透明度 |
| `sys.state.disabled.opacity` | `ref.opacity.disabled` (0.38) | 禁用元素透明度 |

### sys.motion — 動效

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.motion.duration-fast` | `ref.duration.fast` (150ms) | 快速過渡（hover、toggle） |
| `sys.motion.duration-normal` | `ref.duration.normal` (250ms) | 一般過渡（展開、切換） |
| `sys.motion.duration-slow` | `ref.duration.slow` (400ms) | 慢速過渡（Modal、頁面） |
| `sys.motion.easing-standard` | `ref.easing.standard` | 標準緩動 |

### sys.icon — 語義圖標

| Token | 引用 | 語義 |
|-------|------|------|
| `sys.icon.style` | `ref.icon.style` | 統一 outline 風格 |
| `sys.icon.stroke` | `ref.icon.stroke-width` | 統一 1.5px 線寬 |
| `sys.icon.size-sm` | `ref.icon.size-sm` (16px) | 小圖標（Badge 內、按鈕內） |
| `sys.icon.size-md` | `ref.icon.size-md` (20px) | 預設圖標（導航、操作） |
| `sys.icon.size-lg` | `ref.icon.size-lg` (24px) | 大圖標（空狀態、強調） |
| `sys.icon.color-primary` | `sys.color.on-surface` | 主導航圖標色 |
| `sys.icon.color-secondary` | `sys.color.on-surface-variant` | 次要操作圖標色 |
| `sys.icon.color-disabled` | `sys.color.on-surface-disabled` | 禁用圖標色 |

### sys.grid — 語義佈局

| Token | 值 | 語義 |
|-------|-----|------|
| `sys.grid.sidebar-width` | `252px` | 側邊欄寬度 |
| `sys.grid.sidebar-width-collapsed` | `64px` | 側邊欄收折寬度 |
| `sys.grid.content-padding` | `sys.spacing.2xl` (24px) | 主內容區邊距 |
| `sys.grid.content-max-width` | `1280px` | 主內容區最大寬度 |
| `sys.grid.breakpoint-sm` | `768px` | 手機斷點 |
| `sys.grid.breakpoint-md` | `1024px` | 平板斷點 |
| `sys.grid.breakpoint-lg` | `1280px` | 桌面斷點 |

---

## 三、Component Tokens（元件層）

Component Token 定義具體元件的每個可設計屬性。  
任何元件的視覺修改都應該在這層完成，而不是直接寫死色碼或數值。

### comp.button — 按鈕

#### Primary Button（主要操作）

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.button.primary.container-color` | `sys.color.primary` | 填充背景色 |
| `comp.button.primary.container-color.hover` | `sys.color.primary-hover` | hover 背景色 |
| `comp.button.primary.container-color.disabled` | `sys.color.on-surface-disabled` | 禁用背景色 |
| `comp.button.primary.label-color` | `sys.color.on-primary` | 文字色 |
| `comp.button.primary.label-color.disabled` | `sys.color.surface` | 禁用文字色 |
| `comp.button.primary.label-size` | `sys.typescale.body` → size | 14px |
| `comp.button.primary.label-weight` | `ref.typeface.weight-medium` | 500 |
| `comp.button.primary.icon-size` | `sys.icon.size-sm` | 16px |
| `comp.button.primary.icon-color` | `sys.color.on-primary` | 圖標色 |
| `comp.button.primary.container-shape` | `sys.shape.md` | 8px 圓角 |
| `comp.button.primary.container-height` | `ref.sizing.md` | 按鈕高度 |
| `comp.button.primary.padding-horizontal` | `sys.spacing.lg` | 16px 左右內距 |
| `comp.button.primary.padding-vertical` | `sys.spacing.sm` | 8px 上下內距 |
| `comp.button.primary.gap` | `sys.spacing.sm` | 8px 圖標與文字間距 |

#### Secondary Button（次要操作 / 邊框按鈕）

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.button.secondary.container-color` | `sys.color.surface` | 白色背景 |
| `comp.button.secondary.container-color.hover` | `sys.color.surface-highlight` | hover 底色 |
| `comp.button.secondary.outline-color` | `sys.color.outline-variant` | 邊框色 |
| `comp.button.secondary.outline-width` | `ref.border-width.thin` | 邊框寬度 |
| `comp.button.secondary.label-color` | `sys.color.on-surface` | 文字色 |
| `comp.button.secondary.label-size` | `sys.typescale.body` → size | 14px |
| `comp.button.secondary.label-weight` | `ref.typeface.weight-medium` | 500 |
| `comp.button.secondary.container-shape` | `sys.shape.md` | 8px 圓角 |
| `comp.button.secondary.container-height` | `ref.sizing.md` | 按鈕高度 |
| `comp.button.secondary.padding-horizontal` | `sys.spacing.lg` | 16px |

#### Text Button（文字按鈕）

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.button.text.container-color` | `transparent` | 無背景 |
| `comp.button.text.container-color.hover` | `sys.color.surface-highlight` | hover 底色 |
| `comp.button.text.label-color` | `sys.color.on-surface` | 文字色 |
| `comp.button.text.label-weight` | `ref.typeface.weight-medium` | 500 |
| `comp.button.text.padding-horizontal` | `sys.spacing.sm` | 8px |

#### Danger Button（危險操作）

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.button.danger.container-color` | `sys.color.error` | 紅色填充 |
| `comp.button.danger.container-color.hover` | `sys.color.error-hover` | hover 深紅 |
| `comp.button.danger.label-color` | `sys.color.on-primary` | 白色文字 |
| `comp.button.danger.container-shape` | `sys.shape.md` | 8px 圓角 |

---

### comp.badge — 狀態標籤

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.badge.container-shape` | `sys.shape.full` | 藥丸形全圓角 |
| `comp.badge.label-size` | `sys.typescale.label` → size | 12px |
| `comp.badge.label-weight` | `ref.typeface.weight-medium` | 500 |
| `comp.badge.padding-horizontal` | `sys.spacing.sm` | 8px |
| `comp.badge.padding-vertical` | `sys.spacing.xs` | 4px |
| `comp.badge.container-height` | `ref.sizing.xs` | 標籤高度 |

#### Badge 語義變體

| 變體 | container-color | label-color | 使用場景 |
|------|----------------|-------------|---------|
| `comp.badge.success` | `sys.color.success-container` | `sys.color.success` | In Stock、Active |
| `comp.badge.warning` | `sys.color.warning-container` | `sys.color.warning` | Restock、Pending |
| `comp.badge.error` | `sys.color.error-container` | `sys.color.error` | Out of Stock、Error |
| `comp.badge.info` | `sys.color.info-container` | `sys.color.info` | 資訊、進行中 |

---

### comp.card — 卡片

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.card.container-color` | `sys.color.surface` | 白色背景 |
| `comp.card.container-shape` | `sys.shape.lg` | 12px 圓角 |
| `comp.card.container-elevation` | `sys.elevation.low` | 微浮起 |
| `comp.card.container-elevation.hover` | `sys.elevation.medium` | hover 浮起 |
| `comp.card.outline-color` | `sys.color.outline` | 邊框色（可選） |
| `comp.card.outline-width` | `ref.border-width.thin` | 邊框寬度 |
| `comp.card.padding` | `sys.spacing.xl` | 20px 內邊距 |
| `comp.card.gap` | `sys.spacing.lg` | 16px 內部間距 |

#### Stat Card（統計數字卡片）

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.card.stat.container-color` | `sys.color.surface` | 白色背景 |
| `comp.card.stat.container-shape` | `sys.shape.lg` | 12px 圓角 |
| `comp.card.stat.padding` | `sys.spacing.xl` | 20px 內距 |
| `comp.card.stat.title-typescale` | `sys.typescale.label` | 12px Medium 標題 |
| `comp.card.stat.title-color` | `sys.color.on-surface-variant` | 灰色標題 |
| `comp.card.stat.value-typescale` | `sys.typescale.display` | 30px Bold 數字 |
| `comp.card.stat.value-color` | `sys.color.on-surface` | 主文字色數字 |
| `comp.card.stat.gap` | `sys.spacing.sm` | 8px 標題與數字間距 |

---

### comp.table — 表格

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.table.container-shape` | `sys.shape.lg` | 12px 外層圓角 |
| `comp.table.container-color` | `sys.color.surface` | 白色背景 |

#### Table Header

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.table.header.container-color` | `sys.color.surface-container` | 表頭底色 |
| `comp.table.header.label-typescale` | `sys.typescale.label` | 12px Medium |
| `comp.table.header.label-color` | `sys.color.on-surface-variant` | 次要文字色 |
| `comp.table.header.padding-vertical` | `sys.spacing.md` | 12px |
| `comp.table.header.padding-horizontal` | `sys.spacing.lg` | 16px |

#### Table Row

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.table.row.container-color` | `sys.color.surface` | 行底色 |
| `comp.table.row.container-color.hover` | `sys.color.surface-highlight` | hover 暖橙高亮 |
| `comp.table.row.container-color.selected` | `sys.color.surface-highlight` | 選中行高亮 |
| `comp.table.row.label-typescale` | `sys.typescale.body` | 14px Regular |
| `comp.table.row.label-color` | `sys.color.on-surface` | 主文字色 |
| `comp.table.row.height` | `ref.sizing.lg` | 行高（含內距） |
| `comp.table.row.padding-vertical` | `sys.spacing.md` | 12px |
| `comp.table.row.padding-horizontal` | `sys.spacing.lg` | 16px |
| `comp.table.row.border-color` | `sys.color.outline` | 水平分隔線色 |
| `comp.table.row.border-width` | `ref.border-width.thin` | 分隔線寬度 |

#### Table Pagination

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.table.pagination.container-height` | `ref.sizing.lg` | 分頁欄高度 |
| `comp.table.pagination.page-shape` | `sys.shape.md` | 頁碼圓角 |
| `comp.table.pagination.page-color.active` | `sys.color.primary` | 當前頁背景 |
| `comp.table.pagination.page-label-color.active` | `sys.color.on-primary` | 當前頁文字 |

---

### comp.input — 輸入框

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.input.container-color` | `sys.color.surface` | 白色背景 |
| `comp.input.container-shape` | `sys.shape.md` | 8px 圓角 |
| `comp.input.container-height` | `ref.sizing.md` | 輸入框高度 |
| `comp.input.outline-color` | `sys.color.outline-variant` | 預設邊框 |
| `comp.input.outline-color.focus` | `sys.color.primary` | focus 邊框 |
| `comp.input.outline-color.error` | `sys.color.error` | 錯誤邊框 |
| `comp.input.outline-width` | `ref.border-width.thin` | 邊框寬度 |
| `comp.input.outline-width.focus` | `ref.border-width.medium` | focus 邊框加粗 |
| `comp.input.label-typescale` | `sys.typescale.body` | 14px Regular |
| `comp.input.label-color` | `sys.color.on-surface` | 輸入文字色 |
| `comp.input.placeholder-color` | `sys.color.on-surface-disabled` | 佔位文字色 |
| `comp.input.padding-horizontal` | `sys.spacing.md` | 12px |
| `comp.input.padding-vertical` | `sys.spacing.sm` | 8px |
| `comp.input.icon-size` | `sys.icon.size-sm` | 16px |
| `comp.input.icon-color` | `sys.icon.color-secondary` | 次要圖標色 |

---

### comp.select — 下拉選單

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.select.trigger.container-color` | `sys.color.surface` | 白色背景 |
| `comp.select.trigger.container-shape` | `sys.shape.md` | 8px 圓角 |
| `comp.select.trigger.container-height` | `ref.sizing.md` | 高度 |
| `comp.select.trigger.outline-color` | `sys.color.outline-variant` | 邊框 |
| `comp.select.dropdown.container-color` | `sys.color.surface` | 下拉白底 |
| `comp.select.dropdown.container-shape` | `sys.shape.lg` | 12px 圓角 |
| `comp.select.dropdown.container-elevation` | `sys.elevation.high` | 浮起陰影 |
| `comp.select.option.container-color.hover` | `sys.color.surface-highlight` | hover 底色 |
| `comp.select.option.label-typescale` | `sys.typescale.body` | 14px |
| `comp.select.option.padding` | `sys.spacing.sm` `sys.spacing.md` | 8px 12px |

---

### comp.sidebar — 側邊欄

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.sidebar.container-color` | `sys.color.surface-dim` | 暖米色底 |
| `comp.sidebar.container-width` | `sys.grid.sidebar-width` | 252px |
| `comp.sidebar.container-width.collapsed` | `sys.grid.sidebar-width-collapsed` | 64px |
| `comp.sidebar.padding` | `sys.spacing.md` | 12px |

#### Sidebar Nav Item

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.sidebar.item.container-color` | `transparent` | 預設無底色 |
| `comp.sidebar.item.container-color.hover` | `sys.color.surface-highlight` | hover |
| `comp.sidebar.item.container-color.active` | `sys.color.surface-selected` | 當前頁面 |
| `comp.sidebar.item.container-shape` | `sys.shape.md` | 8px 圓角 |
| `comp.sidebar.item.label-typescale` | `sys.typescale.body` | 14px Regular |
| `comp.sidebar.item.label-color` | `sys.color.on-surface-variant` | 次要文字色 |
| `comp.sidebar.item.label-color.active` | `sys.color.on-surface` | 選中深色文字 |
| `comp.sidebar.item.icon-size` | `sys.icon.size-md` | 20px |
| `comp.sidebar.item.icon-color` | `sys.icon.color-secondary` | 次要圖標色 |
| `comp.sidebar.item.icon-color.active` | `sys.icon.color-primary` | 選中圖標色 |
| `comp.sidebar.item.height` | `ref.sizing.md` | 項目高度 |
| `comp.sidebar.item.padding-horizontal` | `sys.spacing.md` | 12px |
| `comp.sidebar.item.gap` | `sys.spacing.sm` | 8px 圖標與文字 |

#### Sidebar Section Label

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.sidebar.section.label-typescale` | `sys.typescale.label` | 12px Medium |
| `comp.sidebar.section.label-color` | `sys.color.on-surface-subtle` | 輔助灰色 |
| `comp.sidebar.section.label-transform` | `uppercase` | 大寫字母 |
| `comp.sidebar.section.margin-top` | `sys.spacing.2xl` | 24px 上方間距 |

---

### comp.dialog — 對話框 / Modal

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.dialog.container-color` | `sys.color.surface` | 白色背景 |
| `comp.dialog.container-shape` | `sys.shape.lg` | 12px 圓角 |
| `comp.dialog.container-elevation` | `sys.elevation.highest` | 最高陰影 |
| `comp.dialog.container-max-width` | `480px` | 最大寬度（佈局例外） |
| `comp.dialog.padding` | `sys.spacing.2xl` | 24px |
| `comp.dialog.gap` | `sys.spacing.lg` | 16px 內部間距 |
| `comp.dialog.title-typescale` | `sys.typescale.headline-md` | 18px Semibold |
| `comp.dialog.title-color` | `sys.color.on-surface` | 主文字色 |
| `comp.dialog.body-typescale` | `sys.typescale.body` | 14px Regular |
| `comp.dialog.overlay-opacity` | `ref.opacity.overlay` | 遮罩透明度 |

---

### comp.toggle — Toggle 開關

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.toggle.track-color.off` | `sys.color.outline-variant` | 關閉軌道色 |
| `comp.toggle.track-color.on` | `sys.color.primary` | 開啟軌道色 |
| `comp.toggle.thumb-color` | `sys.color.surface` | 滑塊色（白） |
| `comp.toggle.track-shape` | `sys.shape.full` | 全圓角 |
| `comp.toggle.track-width` | `44px` | 軌道寬度（固定比例） |
| `comp.toggle.track-height` | `ref.sizing.xs` | 軌道高度 |
| `comp.toggle.thumb-size` | `ref.icon.size-md` | 滑塊直徑 |

---

### comp.tooltip — Tooltip

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.tooltip.container-color` | `sys.color.primary` | 深色背景 |
| `comp.tooltip.container-shape` | `sys.shape.xs` | 4px 圓角 |
| `comp.tooltip.label-color` | `sys.color.on-primary` | 白色文字 |
| `comp.tooltip.label-typescale` | `sys.typescale.caption` | 11px Regular |
| `comp.tooltip.padding` | `sys.spacing.xs` `sys.spacing.sm` | 4px 8px |

---

### comp.toast — Toast 通知

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.toast.container-color` | `sys.color.surface` | 白色背景 |
| `comp.toast.container-shape` | `sys.shape.lg` | 12px 圓角 |
| `comp.toast.container-elevation` | `sys.elevation.highest` | 最高陰影 |
| `comp.toast.padding` | `sys.spacing.lg` | 16px |
| `comp.toast.gap` | `sys.spacing.md` | 12px |
| `comp.toast.title-typescale` | `sys.typescale.title` | 15px Medium |
| `comp.toast.body-typescale` | `sys.typescale.body` | 14px Regular |

#### Toast 語義變體

| 變體 | icon-color | accent-color |
|------|-----------|-------------|
| `comp.toast.success` | `sys.color.success` | `sys.color.success` |
| `comp.toast.warning` | `sys.color.warning` | `sys.color.warning` |
| `comp.toast.error` | `sys.color.error` | `sys.color.error` |
| `comp.toast.info` | `sys.color.info` | `sys.color.info` |

---

### comp.batch-action-bar — 批次操作欄

| Token | 引用 | 說明 |
|-------|------|------|
| `comp.batch-action-bar.container-color` | `sys.color.surface` | 白色背景 |
| `comp.batch-action-bar.container-shape` | `sys.shape.lg` | 12px 圓角 |
| `comp.batch-action-bar.container-elevation` | `sys.elevation.high` | 高浮起 |
| `comp.batch-action-bar.padding` | `sys.spacing.md` `sys.spacing.lg` | 12px 16px |
| `comp.batch-action-bar.position` | `fixed bottom` | 固定在底部 |

---

## 四、Token 繼承關係圖（總覽）

```
ref.palette.orange-500 (#F97316)
  → sys.color.primary
    → comp.button.primary.container-color
    → comp.toggle.track-color.on
    → comp.table.pagination.page-color.active

ref.palette.warm-gray-900 (#1A1A1A)
  → sys.color.on-surface
    → comp.button.secondary.label-color
    → comp.table.row.label-color
    → comp.sidebar.item.label-color.active
    → comp.dialog.title-color
    → comp.card.stat.value-color
    → comp.tooltip.container-color

ref.palette.white (#FFFFFF)
  → sys.color.surface
    → comp.card.container-color
    → comp.table.container-color
    → comp.input.container-color
    → comp.dialog.container-color
  → sys.color.on-primary
    → comp.button.primary.label-color
    → comp.tooltip.label-color

ref.palette.warm-gray-50 (#FAF8F5)
  → sys.color.surface-dim
    → comp.sidebar.container-color

ref.palette.warm-orange-50 (#FFF5F0)
  → sys.color.surface-highlight
    → comp.table.row.container-color.hover
    → comp.sidebar.item.container-color.hover
    → comp.button.secondary.container-color.hover

ref.radius.md (8px)
  → sys.shape.md
    → comp.button.*.container-shape
    → comp.input.container-shape
    → comp.sidebar.item.container-shape

ref.radius.lg (12px)
  → sys.shape.lg
    → comp.card.container-shape
    → comp.dialog.container-shape
    → comp.table.container-shape
    → comp.toast.container-shape

ref.radius.full (9999px)
  → sys.shape.full
    → comp.badge.container-shape
    → comp.toggle.track-shape
```

---

## 五、CSS Custom Properties 參考實作

以下為框架無關的 CSS 變數範例，可依實際框架調整：

```css
:root {
  /* ── Reference Tokens ── */
  --ref-palette-white: #FFFFFF;
  --ref-palette-warm-gray-50: #FAF8F5;
  --ref-palette-warm-gray-100: #F7F5F2;
  --ref-palette-warm-gray-150: #F0EDE8;
  --ref-palette-warm-gray-200: #EDEBE8;
  --ref-palette-warm-gray-300: #D6D3CE;
  --ref-palette-warm-gray-400: #B8B5B0;
  --ref-palette-warm-gray-500: #9C9893;
  --ref-palette-warm-gray-600: #6B6966;
  --ref-palette-warm-gray-700: #333333;
  --ref-palette-warm-gray-900: #1A1A1A;
  --ref-palette-warm-orange-50: #FFF5F0;
  --ref-palette-green-50: #F0FDF4;
  --ref-palette-green-500: #22C55E;
  --ref-palette-amber-50: #FFFBEB;
  --ref-palette-amber-500: #F59E0B;
  --ref-palette-red-50: #FEF2F2;
  --ref-palette-red-500: #EF4444;
  --ref-palette-blue-50: #EFF6FF;
  --ref-palette-blue-500: #3B82F6;

  /* ── System Tokens ── */
  --sys-color-surface: var(--ref-palette-white);
  --sys-color-surface-dim: var(--ref-palette-warm-gray-50);
  --sys-color-surface-container: var(--ref-palette-warm-gray-100);
  --sys-color-surface-highlight: var(--ref-palette-warm-orange-50);
  --sys-color-surface-selected: var(--ref-palette-warm-gray-150);
  --sys-color-on-surface: var(--ref-palette-warm-gray-900);
  --sys-color-on-surface-variant: var(--ref-palette-warm-gray-600);
  --sys-color-on-surface-subtle: var(--ref-palette-warm-gray-500);
  --sys-color-on-surface-disabled: var(--ref-palette-warm-gray-400);
  --sys-color-primary: var(--ref-palette-orange-500);
  --sys-color-on-primary: var(--ref-palette-white);
  --sys-color-primary-hover: var(--ref-palette-orange-700);
  --sys-color-outline: var(--ref-palette-warm-gray-200);
  --sys-color-outline-variant: var(--ref-palette-warm-gray-300);
  --sys-color-success: var(--ref-palette-green-500);
  --sys-color-success-container: var(--ref-palette-green-50);
  --sys-color-warning: var(--ref-palette-amber-500);
  --sys-color-warning-container: var(--ref-palette-amber-50);
  --sys-color-error: var(--ref-palette-red-500);
  --sys-color-error-container: var(--ref-palette-red-50);
  --sys-color-info: var(--ref-palette-blue-500);
  --sys-color-info-container: var(--ref-palette-blue-50);

  /* ── System Shape ── */
  --sys-shape-xs: 4px;
  --sys-shape-md: 8px;
  --sys-shape-lg: 12px;
  --sys-shape-full: 9999px;

  /* ── System Spacing ── */
  --sys-spacing-xs: 4px;
  --sys-spacing-sm: 8px;
  --sys-spacing-md: 12px;
  --sys-spacing-lg: 16px;
  --sys-spacing-xl: 20px;
  --sys-spacing-2xl: 24px;
  --sys-spacing-3xl: 32px;
  --sys-spacing-4xl: 40px;
  --sys-spacing-5xl: 48px;

  /* ── System Elevation ── */
  --sys-elevation-none: none;
  --sys-elevation-low: 0 1px 2px rgba(0,0,0,0.05);
  --sys-elevation-medium: 0 1px 3px rgba(0,0,0,0.08), 0 1px 2px rgba(0,0,0,0.04);
  --sys-elevation-high: 0 4px 6px rgba(0,0,0,0.07), 0 2px 4px rgba(0,0,0,0.04);
  --sys-elevation-highest: 0 10px 15px rgba(0,0,0,0.08), 0 4px 6px rgba(0,0,0,0.03);
}
```
