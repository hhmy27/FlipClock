import { useState, useEffect, useRef } from 'react'

export default function FlipDigit({ value, width = 52, height = 72, fontSize = 44 }) {
  const [current, setCurrent] = useState(value)
  const [flipping, setFlipping] = useState(false)
  const prevRef = useRef(value)

  useEffect(() => {
    if (prevRef.current !== value) {
      setFlipping(true)
      const timer = setTimeout(() => {
        setCurrent(value)
        setFlipping(false)
      }, 300)
      prevRef.current = value
      return () => clearTimeout(timer)
    }
  }, [value])

  const isSep = current === ':' || current === '-' || current === ' '
  const halfH = height / 2
  const textPrev = flipping ? prevRef.current : current
  const textCur = current

  return (
    <div className="flip-digit" style={{ width, height }}>
      <div className="flip-card">
        <div className="flip-top" style={{ height: halfH }}>
          <div className="flip-text" style={{ lineHeight: height + 'px', fontSize, paddingTop: 4 }}>
            {textPrev}
          </div>
        </div>
        <div className="flip-bottom" style={{ height: halfH }}>
          <div className="flip-text" style={{ lineHeight: height + 'px', fontSize, marginTop: -halfH, paddingTop: 4 }}>
            {textPrev}
          </div>
        </div>

        {flipping && (
          <>
            <div className="flip-top-flip" style={{ height: halfH }}>
              <div className="flip-text" style={{ lineHeight: height + 'px', fontSize, paddingTop: 4 }}>
                {prevRef.current}
              </div>
            </div>
            <div className="flip-bottom-flip" style={{ height: halfH }}>
              <div className="flip-text" style={{ lineHeight: height + 'px', fontSize, marginTop: -halfH, paddingTop: 4 }}>
                {value}
              </div>
            </div>
          </>
        )}
      </div>

      {!isSep && <div className="flip-divider" />}
    </div>
  )
}
