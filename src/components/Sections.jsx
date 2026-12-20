import Img from './Img'
import { CompanyPlaceholder } from './Icons'
import Description from './Description'
import { formatMonth } from '../utils'

export const Section = ({ title, meta, children, id, className = '' }) => (
  <section className={`card section ${className}`} id={id}>
    <h2 className="section-title">
      {title}
      {meta && <span className="section-meta">{meta}</span>}
    </h2>
    {children}
  </section>
)

// LinkedIn-style "Top skills" box shown inside About.
export const TopSkills = ({ items }) => (
  <div className="top-skills">
    <p className="top-skills-title">Top skills</p>
    <p className="top-skills-list">{items.join(' • ')}</p>
  </div>
)

export const Projects = ({ items }) => (
  <ul className="projects">
    {items.map((p, i) => (
      <li key={i} className="project">
        {p.image &&
          (p.demo ? (
            <a href={p.demo} target="_blank" rel="noreferrer" className="project-img-link">
              <Img src={p.image} alt={p.name} placeholder={null} className="project-img" />
            </a>
          ) : (
            <Img src={p.image} alt={p.name} placeholder={null} className="project-img" />
          ))}
        <div className="project-body">
          <h3 className="entry-title">
            {p.demo ? <a href={p.demo} target="_blank" rel="noreferrer" className="title-link">{p.name}</a> : p.name}
          </h3>
          {p.start && <p className="muted small">{formatMonth(p.start)} – {formatMonth(p.end)}</p>}
          <Description text={p.description} />
          {(p.demo || p.repo) && (
            <div className="actions">
              {p.demo && <a className="btn btn-outline btn-sm" href={p.demo} target="_blank" rel="noreferrer">View project ↗</a>}
              {p.repo && <a className="btn btn-ghost btn-sm" href={p.repo} target="_blank" rel="noreferrer">Code</a>}
            </div>
          )}
        </div>
      </li>
    ))}
  </ul>
)

export const Certifications = ({ items }) => (
  <ul className="entries">
    {items.map((c, i) => (
      <li key={i} className="entry">
        <Img src={c.logo} alt={c.issuer} placeholder={<CompanyPlaceholder />} className="logo" />
        <div className="entry-body">
          <h3 className="entry-title">{c.name}</h3>
          <p className="entry-sub">{c.issuer}</p>
          {c.issued && (
            <p className="muted small">
              Issued {formatMonth(c.issued)}{c.expires && ` · Expires ${formatMonth(c.expires)}`}
            </p>
          )}
          {c.credentialId && <p className="muted small">Credential ID {c.credentialId}</p>}
          {c.url && (
            <div className="actions">
              <a className="btn btn-ghost btn-sm" href={c.url} target="_blank" rel="noreferrer">Show credential ↗</a>
            </div>
          )}
        </div>
      </li>
    ))}
  </ul>
)

// One row per group: label on the left, chips on the right.
// Spoken languages go in as one more row, names only.
export const Skills = ({ groups, languages = [] }) => {
  const rows = [...groups]
  if (languages.length) rows.push({ group: 'Spoken languages', items: languages.map((l) => l.name) })
  return (
    <div className="skill-groups">
      {rows.map((g) => (
        <div key={g.group} className="skill-row">
          <h3 className="skill-group-title">{g.group}</h3>
          <div className="chips">
            {g.items.map((s) => <span key={s} className="chip">{s}</span>)}
          </div>
        </div>
      ))}
    </div>
  )
}

export const Languages = ({ items }) => (
  <ul className="entries">
    {items.map((l) => (
      <li key={l.name} className="entry entry-compact">
        <div className="entry-body">
          <h3 className="entry-title">{l.name}</h3>
          {l.level && <p className="muted small">{l.level}</p>}
        </div>
      </li>
    ))}
  </ul>
)

export const ResumeCard = ({ cv, name }) => (
  <section className="card section resume">
    <div>
      <h2 className="section-title">Resume</h2>
      <p className="muted">Full CV in PDF, one page.</p>
    </div>
    <div className="actions">
      <a className="btn btn-primary" href={cv} download={cv.split('/').pop()}>Download CV</a>
      <a className="btn btn-outline" href={cv} target="_blank" rel="noreferrer">View CV</a>
    </div>
  </section>
)
