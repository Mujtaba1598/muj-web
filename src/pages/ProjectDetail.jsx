import { Link, useParams, Navigate } from 'react-router-dom'
import Image from '../components/Image'
import { getProjectBySlug } from '../data/projects'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)

  if (!project) return <Navigate to="/" replace />

  return (
    <article className="project-detail">
      <Link to="/#projects" className="project-detail__back">
        ← All projects
      </Link>

      <header className="project-detail__header">
        <h1>{project.title}</h1>
        <span className="project-detail__affiliation">{project.affiliation}</span>
      </header>

      <div className="project-detail__hero">
        <Image src={project.images[0] ?? project.thumbnail} alt={project.title} />
      </div>

      <div className="project-detail__body">
        <h2>Summary</h2>
        {project.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {project.images.length > 1 && (
        <div className="project-detail__gallery">
          {project.images.slice(1).map((src, i) => (
            <Image key={i} src={src} alt={`${project.title} detail ${i + 2}`} />
          ))}
        </div>
      )}

      {project.video && (
        <div className="project-detail__video">
          {project.video.src ? (
            <video src={project.video.src} controls />
          ) : (
            <div className="img-fallback">
              <span>Video: {project.video.label}</span>
            </div>
          )}
        </div>
      )}
    </article>
  )
}
