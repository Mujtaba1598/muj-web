import { useEffect, useRef, useState } from 'react'

const STAGGER = 0.08
const EDGE_BUFFER = 0.97 // leave a little breathing room past the text, not flush to the edge

export default function StretchedName({ text }) {
  const wrapRef = useRef(null)
  const textRef = useRef(null)
  const [fontSize, setFontSize] = useState(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const el = textRef.current
    if (!wrap || !el) return

    const fit = () => {
      el.style.fontSize = ''
      const computedSize = parseFloat(getComputedStyle(el).fontSize)
      const naturalWidth = el.scrollWidth
      const paddingLeft = parseFloat(getComputedStyle(wrap).paddingLeft) || 0
      const available = (wrap.clientWidth - paddingLeft) * EDGE_BUFFER

      if (naturalWidth > available && naturalWidth > 0) {
        setFontSize((computedSize * available) / naturalWidth)
      } else {
        setFontSize(null)
      }
    }

    const fitNextFrame = () => requestAnimationFrame(fit)

    fitNextFrame()
    const resizeObserver = new ResizeObserver(fitNextFrame)
    resizeObserver.observe(wrap)
    window.addEventListener('resize', fitNextFrame)
    document.fonts?.ready?.then(fitNextFrame)

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('resize', fitNextFrame)
    }
  }, [text])

  return (
    <div className="hero__name" ref={wrapRef}>
      <h1
        className="stretched-name"
        ref={textRef}
        aria-label={text}
        style={fontSize ? { fontSize: `${fontSize}px` } : undefined}
      >
        {text.split('').map((char, i) => (
          <span
            key={i}
            className="stretched-name__letter"
            style={{ animationDelay: `${i * STAGGER}s` }}
          >
            {char === ' ' ? ' ' : char}
          </span>
        ))}
      </h1>
    </div>
  )
}
