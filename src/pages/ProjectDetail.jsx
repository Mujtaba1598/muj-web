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
        {project.affiliation && (
          <span className="project-detail__affiliation">{project.affiliation}</span>
        )}
      </header>

      <div className="project-detail__hero">
        <Image src={project.thumbnail} alt={project.title} />
      </div>

      <div className="project-detail__body">
        <h2>Summary</h2>
        {project.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {project.images.length > 0 && (
        <div className="project-detail__gallery">
          {project.images.map((src, i) => (
            <Image key={i} src={src} alt={`${project.title} detail ${i + 1}`} />
          ))}
        </div>
      )}

      {project.videos.length > 0 && (
        <div className="project-detail__videos">
          {project.videos.map((video, i) => (
            <div key={i} className="project-detail__video">
              <video src={encodeURI(video.src)} controls muted playsInline />
              <span className="project-detail__video-label">{video.label}</span>
            </div>
          ))}
        </div>
      )}

      {project.driveVideos?.length > 0 && (
        <div className="project-detail__videos">
          {project.driveVideos.map((video, i) => (
            <div key={i} className="project-detail__video project-detail__video--drive">
              <iframe
                src={`https://drive.google.com/file/d/${video.id}/preview`}
                allow="autoplay; encrypted-media; fullscreen"
                allowFullScreen
                title={video.label || `${project.title} video ${i + 1}`}
              />
              {video.label && <span className="project-detail__video-label">{video.label}</span>}
            </div>
          ))}
        </div>
      )}

      {project.pendingVideos?.length > 0 && (
        <div className="project-detail__videos">
          {project.pendingVideos.map((video, i) => (
            <div key={i} className="project-detail__video project-detail__video--pending">
              <div className="img-fallback">
                <span>Video coming soon: {video.label}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  )
}
