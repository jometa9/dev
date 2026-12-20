import Img from './Img'
import { BannerPlaceholder, CompanyPlaceholder, PersonPlaceholder, VerifiedIcon } from './Icons'

export default function ProfileCard({ profile, years }) {
  const { name, verified, headline, location, linkedin, github, email, phone, currentCompany } = profile
  return (
    <section className="card profile">
      <a href={linkedin} target="_blank" rel="noreferrer" className="profile-media">
        <Img src={profile.banner} placeholder={<BannerPlaceholder />} className="banner" />
        <Img src={profile.avatar} alt={name} placeholder={<PersonPlaceholder />} className="avatar" />
      </a>

      <div className="profile-body">
        <div className="profile-main">
          <h1 className="name">
            {name}
            {verified && <VerifiedIcon />}
          </h1>
          <p className="headline">{headline}</p>
          {years > 0 && <p className="experience-years">{years}+ years of experience</p>}
          <p className="muted">{location}</p>
          {(email || phone) && (
            <p className="contact-line small">
              {email && <a href={`mailto:${email}`} className="link">{email}</a>}
              {email && phone && <span className="muted"> · </span>}
              {phone && <a href={`tel:${phone.replace(/[^\d+]/g, '')}`} className="link">{phone}</a>}
            </p>
          )}

          <div className="actions">
            {email && <a className="btn btn-primary" href={`mailto:${email}`}>Contact me</a>}
            <a className={`btn ${email ? 'btn-outline' : 'btn-primary'}`} href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            {github && <a className="btn btn-ghost" href={github} target="_blank" rel="noreferrer">GitHub</a>}
          </div>
        </div>

        {currentCompany && (
          <a href={currentCompany.url} target="_blank" rel="noreferrer" className="current-company">
            <Img src={currentCompany.logo} placeholder={<CompanyPlaceholder />} className="logo-sm" />
            <span>{currentCompany.name}</span>
          </a>
        )}
      </div>
    </section>
  )
}
