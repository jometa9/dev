import { useState } from 'react'

// Shows LinkedIn-style SVG placeholder underneath; image covers it once loaded.
export default function Img({ src, alt = '', placeholder, className = '' }) {
  const [failed, setFailed] = useState(false)
  return (
    <figure className={`img ${className}`}>
      {placeholder}
      {src && !failed && <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)} />}
    </figure>
  )
}
