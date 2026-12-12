import './App.css'
import photo1x from './assets/images/profile-192.jpg'
import photo2x from './assets/images/profile-384.jpg'
import ImageViewer from './components/ImageViewer'
import Nav from './components/Nav'
import { certifications, experience, profile, projects, skills } from './data'

function ExternalLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  )
}

function Tags({ items }: { items: string[] }) {
  return (
    <ul className="tags" aria-label="Technologies">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  )
}

function App() {
  return (
    <>
      <Nav name={profile.name} />

      <header className="hero" id="top">
        <img
          className="photo"
          src={photo1x}
          srcSet={`${photo1x} 1x, ${photo2x} 2x`}
          alt="Clarence Castro, Application Support Engineer"
          width={192}
          height={179}
          fetchPriority="high"
        />
        <div>
          <p className="status" data-tone={profile.status.tone}>
            <span className="dot" aria-hidden="true" />
            {profile.status.label}
          </p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="location">{profile.location}</p>
          <ul className="actions">
            <li>
              <a className="button primary" href={`mailto:${profile.email}`}>
                Email me
              </a>
            </li>
            {profile.links.map((l) => (
              <li key={l.label}>
                <ExternalLink className="button" href={l.url}>
                  {l.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
          <p className="print-only">
            {profile.email} · {profile.links.map((l) => l.display).join(' · ')}
          </p>
        </div>
      </header>

      <main>
        <section id="about" tabIndex={-1} aria-labelledby="about-h">
          <h2 id="about-h">About</h2>
          <p className="lead">{profile.summary}</p>
        </section>

        <section id="experience" tabIndex={-1} aria-labelledby="experience-h">
          <h2 id="experience-h">Experience</h2>
          <ol className="timeline">
            {experience.map((e) => (
              <li key={e.role}>
                <article className="card reveal">
                  <header>
                    <h3>{e.role}</h3>
                    <p className="muted">{e.org}</p>
                    {e.start && (
                      <p className="period">
                        <time dateTime={e.start.iso}>{e.start.label}</time> –{' '}
                        {e.end ? <time dateTime={e.end.iso}>{e.end.label}</time> : <span className="now">Present</span>}
                      </p>
                    )}
                  </header>
                  {e.details.length > 0 && (
                    <ul className="details">
                      {e.details.map((d) => (
                        <li key={d}>{d}</li>
                      ))}
                    </ul>
                  )}
                  <Tags items={e.tech} />
                  {e.url && (
                    <footer>
                      <ExternalLink href={e.url}>
                        {e.linkLabel}
                        <span className="visually-hidden"> about my {e.role} role</span> ↗
                      </ExternalLink>
                    </footer>
                  )}
                </article>
              </li>
            ))}
          </ol>
        </section>

        <section id="skills" tabIndex={-1} aria-labelledby="skills-h">
          <h2 id="skills-h">Skills</h2>
          <div className="skill-grid">
            {skills.map((s) => (
              <article className="panel reveal" key={s.group}>
                <h3>{s.group}</h3>
                <Tags items={s.items} />
              </article>
            ))}
          </div>
        </section>

        <section id="projects" tabIndex={-1} aria-labelledby="projects-h">
          <h2 id="projects-h">Projects</h2>
          <div className="card-grid">
            {projects.map((p) => (
              <article className="card reveal" key={p.name}>
                <h3>{p.url ? <ExternalLink href={p.url} className="card-link">{p.name}</ExternalLink> : p.name}</h3>
                <ul className="details">
                  {p.details.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
                <footer>
                  <Tags items={p.tech} />
                  {p.url && <span className="go" aria-hidden="true">{p.linkLabel} ↗</span>}
                </footer>
              </article>
            ))}
          </div>
        </section>

        <section id="certifications" tabIndex={-1} aria-labelledby="certifications-h">
          <h2 id="certifications-h">Certifications</h2>
          <div className="card-grid">
            {certifications.map((c) => (
              <article className="card reveal" key={c.name}>
                {c.image && <ImageViewer image={c.image} title={c.image.alt} />}
                <header>
                  <h3>{c.url ? <ExternalLink href={c.url}>{c.name}</ExternalLink> : c.name}</h3>
                  <p className="muted">{c.issuer}</p>
                </header>
                <Tags items={c.skills} />
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>
          © {profile.name} ·{' '}
          <button type="button" className="link" onClick={() => window.print()}>
            Print / save as PDF
          </button>
        </p>
      </footer>
    </>
  )
}

export default App
