import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import StretchedName from '../components/StretchedName'
import Image from '../components/Image'
import { projects } from '../data/projects'

export default function Home() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash === '#projects') {
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location])

  return (
    <div className="home">
      <section className="hero">
        <video
          className="hero__video"
          src="/videos/hero.mp4"
          autoPlay
          muted
          loop
          playsInline
        />
        <div className="hero__overlay" />
        <StretchedName text="MUJTABA" />
      </section>

      <section id="projects" className="projects-section">
        <h2 className="projects-section__heading">Projects</h2>
        <ul className="project-list">
          {projects.map((project) => (
            <li key={project.slug} className="project-list__item">
              <Link to={`/projects/${project.slug}`} className="project-list__link">
                <div className="project-list__image">
                  <Image src={project.thumbnail} alt={project.title} />
                </div>
                <div className="project-list__text">
                  <h3>{project.title}</h3>
                  {project.affiliation && (
                    <span className="project-list__affiliation">{project.affiliation}</span>
                  )}
                  <p>{project.summary}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
