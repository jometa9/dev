import { useState } from 'react'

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

// First sentence of the first block, without its trailing period.
function firstSentence(blocks) {
  const first = blocks[0]
  const text = first.type === 'p' ? first.text : first.items[0]
  const match = text.match(/^.*?[.!?](?=\s|$)/)
  return (match ? match[0] : text).replace(/\.$/, '')
}

// Lines starting with "- " render as bullets, other lines as paragraphs.
// With `collapsible`, only the first sentence shows until "… more" is clicked.
export default function Description({ text, collapsible = false }) {
  const [open, setOpen] = useState(false)
  if (!text) return null
  const blocks = parse(text)
  if (!blocks.length) return null

  if (collapsible && !open) {
    const summary = firstSentence(blocks)
    const full = blocks.length === 1 && blocks[0].type === 'p' && summary.length >= blocks[0].text.replace(/\.$/, '').length
    if (!full) {
      const cut = summary.lastIndexOf(' ') + 1
      return (
        <div className="desc">
          <p>
            {summary.slice(0, cut)}
            <span className="nowrap">
              {summary.slice(cut)}
              <button type="button" className="see-more" onClick={() => setOpen(true)}>… more</button>
            </span>
          </p>
        </div>
      )
    }
  }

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
