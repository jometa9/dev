import Img from './Img'
import Description from './Description'
import { CompanyPlaceholder } from './Icons'
import { dateRange, totalDuration } from '../utils'

const Logo = ({ item }) => {
  const logo = <Img src={item.logo} alt={item.company} placeholder={<CompanyPlaceholder />} className="logo" />
  return item.url ? <a href={item.url} target="_blank" rel="noreferrer">{logo}</a> : logo
}

const PresentBadge = ({ end }) => (end ? null : <span className="badge">Present</span>)

function SingleRole({ item }) {
  const r = item.roles[0]
  return (
    <li className="entry">
      <Logo item={item} />
      <div className="entry-body">
        <div className="entry-head">
          <h3 className="entry-title">{r.title}</h3>
          <PresentBadge end={r.end} />
        </div>
        <p className="entry-sub">{item.company}{r.type && ` - ${r.type}`}</p>
        <p className="muted small">{dateRange(r.start, r.end)}</p>
        {r.location && <p className="muted small">{r.location}</p>}
        <Description text={r.description} collapsible />
      </div>
    </li>
  )
}

function GroupedRoles({ item }) {
  return (
    <li className="entry">
      <Logo item={item} />
      <div className="entry-body">
        <div className="entry-head">
          <h3 className="entry-title">{item.company}</h3>
          <PresentBadge end={item.roles.some((r) => !r.end) ? null : 'x'} />
        </div>
        <p className="entry-sub">{totalDuration(item.roles)}</p>
        <ul className="timeline">
          {item.roles.map((r, i) => (
            <li key={i} className="timeline-item">
              <h4 className="entry-title">{r.title}</h4>
              <p className="muted small">{dateRange(r.start, r.end)}</p>
              {r.location && <p className="muted small">{r.location}</p>}
              <Description text={r.description} collapsible />
            </li>
          ))}
        </ul>
      </div>
    </li>
  )
}

export default function Experience({ items }) {
  return (
    <ul className="entries">
      {items.map((item, i) =>
        item.roles.length > 1 ? <GroupedRoles key={i} item={item} /> : <SingleRole key={i} item={item} />,
      )}
    </ul>
  )
}
