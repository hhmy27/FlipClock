# FlipClock 字符位置调整备忘录

## 核心原理

每个翻页卡片由上半片 (`flip-top`) 和下半片 (`flip-bottom`) 组成。
文字的垂直位置由 `FlipDigit.jsx` 中的以下参数控制：

## 关键文件

`src/FlipDigit.jsx` — 所有位置相关的 inline style 都在这里

## 调整方法

### 1. 字符整体上下移动

在所有 `.flip-text` 的 `style` 中调整 `paddingTop` 值：

```jsx
<div className="flip-text" style={{ lineHeight: height + 'px', fontSize, paddingTop: 4 }}>
```

- **增大 `paddingTop`** → 字符整体**往下移**
- **减小 `paddingTop`** → 字符整体**往上移**
- 设为 `0` 则字符完全由 `lineHeight` 决定位置（可能偏上）

> ⚠️ `paddingTop` 需要同时修改 4 处：flip-top、flip-bottom、flip-top-flip、flip-bottom-flip

### 2. 字符大小

修改 `fontSize` 参数：
- 时钟部分：`FlipClock.jsx` 中的 `fontSize={42}`
- 矩阵部分：`FlipMatrix.jsx` 中的 `fontSize={26}`

### 3. 卡片尺寸

修改 `width` 和 `height` 参数：
- 时钟：`FlipClock.jsx` 中的 `width={52}` 和 `height={72}`
- 矩阵：`FlipMatrix.jsx` 中的 `width={40}` 和 `height={52}`

### 4. 翻页动画速度

修改 `FlipDigit.jsx` 中的 `setTimeout` 时间（单位 ms）：
```jsx
const timer = setTimeout(() => {
  setCurrent(value)
  setFlipping(false)
}, 300)  // 这个值控制动画持续时间
```

以及 `App.css` 中对应的动画时间：
```css
animation: flipTop 0.3s ease-in forwards;        /* 上半片翻转 */
animation: flipBottom 0.3s 0.3s ease-out forwards; /* 下半片翻转，0.3s 是延迟 */
```

## 快速参考表

| 效果 | 文件 | 属性 | 方向 |
|------|------|------|------|
| 字符下移 | FlipDigit.jsx | `paddingTop` 增大 | ↓ |
| 字符上移 | FlipDigit.jsx | `paddingTop` 减小 | ↑ |
| 字符变大 | FlipClock/FlipMatrix.jsx | `fontSize` 增大 | - |
| 卡片变宽 | FlipClock/FlipMatrix.jsx | `width` 增大 | - |
| 卡片变高 | FlipClock/FlipMatrix.jsx | `height` 增大 | - |
| 动画变慢 | FlipDigit.jsx + App.css | `300` → 更大值 | - |
