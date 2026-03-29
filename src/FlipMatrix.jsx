import { useState, useEffect, useRef } from 'react'
import FlipDigit from './FlipDigit'

const ROWS = 4
const COLS = 15

function padText(text) {
  const padded = text.toUpperCase().split('')
  const total = ROWS * COLS
  while (padded.length < total) {
    padded.push(' ')
  }
  return padded.slice(0, total)
}

function distributeToGrid(chars) {
  const grid = []
  for (let r = 0; r < ROWS; r++) {
    const row = []
    for (let c = 0; c < COLS; c++) {
      row.push(chars[r * COLS + c])
    }
    grid.push(row)
  }
  return grid
}

export default function FlipMatrix() {
  const [input, setInput] = useState('STAY HUNGRY STAY FOOLISH')
  const [grid, setGrid] = useState(() => distributeToGrid(padText('STAY HUNGRY STAY FOOLISH')))
  const prevGridRef = useRef(grid)

  useEffect(() => {
    const chars = padText(input)
    const newGrid = distributeToGrid(chars)
    prevGridRef.current = grid
    setGrid(newGrid)
  }, [input])

  return (
    <div className="flip-matrix-container">
      <h2 className="matrix-title">FLIP BOARD</h2>
      <div className="flip-matrix">
        {grid.map((row, r) => (
          <div className="matrix-row" key={r}>
            {row.map((ch, c) => (
              <FlipDigit
                key={`${r}-${c}`}
                value={ch}
                width={44}
                height={57}
                fontSize={29}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="matrix-input-area">
        <input
          type="text"
          className="matrix-input"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="输入文字，最多60个字符..."
          maxLength={60}
        />
        <span className="char-count">{input.length}/60</span>
      </div>
    </div>
  )
}
