import Description from './components/Description'
import ProfileCard from './components/ProfileCard'
import Experience from './components/Experience'
import SectionNav from './components/SectionNav'
import { Certifications, Projects, ResumeCard, Section, Skills, TopSkills } from './components/Sections'
import { about, certifications, experience, languages, profile, projects, skills, topSkills } from './data'
import { yearsOfExperience } from './utils'

const NAV = [
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'skills', label: 'Skills' },
]

export default function App() {
  const path = typeof window === 'undefined' ? '' : window.location.pathname.replace(/\/+$/, '')
  if (path === '/cv') {
    // /cv shows the PDF straight in the browser viewer, no app chrome
    window.location.replace(profile.cv)
    return null
  }

  const years = yearsOfExperience(experience)

  return (
    <main className="container">
      <aside className="col-profile">
        <ProfileCard profile={profile} years={years} />
        {profile.cv && <ResumeCard cv={profile.cv} name={profile.name} />}
      </aside>

      <div className="col-content">
        <SectionNav items={NAV} />
        <Section id="about" title="About">
          <Description text={about} />
          {topSkills?.length > 0 && <TopSkills items={topSkills} />}
        </Section>
        <Section id="experience" title="Experience" meta={years > 0 && `${years}+ years`}><Experience items={experience} /></Section>
        <Section id="projects" title="Projects"><Projects items={projects} /></Section>
        <Section id="certifications" title="Licenses & certifications"><Certifications items={certifications} /></Section>
        <Section id="skills" title="Skills & languages"><Skills groups={skills} languages={languages} /></Section>
      </div>

      <footer className="footer muted small">© {new Date().getFullYear()} {profile.name}</footer>
    </main>
  )
}
