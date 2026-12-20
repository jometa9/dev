function parse(text) {
  const blocks = []
  for (const raw of text.split('\n')) {
    const line = raw.trim()
    if (!line) continue
    if (line.startsWith('- ')) {
      const last = blocks.at(-1)
      if (last?.type === 'list') last.items.push(line.slice(2))
      else blocks.push({ type: 'list', items: [line.slice(2)] })
    } else blocks.push({ type: 'p', text: line })
  }
  return blocks
}

// Lines starting with "- " render as bullets, other lines as paragraphs.
export default function Description({ text }) {
  if (!text) return null
  const blocks = parse(text)
  if (!blocks.length) return null

  return (
    <div className="desc">
      {blocks.map((b, i) =>
        b.type === 'p' ? (
          <p key={i}>{b.text}</p>
        ) : (
          <ul key={i} className="bullets">
            {b.items.map((it, j) => <li key={j}>{it}</li>)}
          </ul>
        ),
      )}
    </div>
  )
}
