import './CompSciSection.css'
import { Link } from "react-router-dom";
import { compsciProjects } from '../data/compsciProjects';

function CompSciSection() {
  return (
    <main className='compsci-page'>
      {compsciProjects.map((project) => (
        <Link
          to={`/compsci_part/${project.id}`}
          className="compsci-card-link"
          key={project.id}
        >
          <article className="compsci-container compsci-card">
            <div className="compsci-peek">
              <img src={project.previewImage} alt={`${project.title} preview`} />
              <div className="info_peek">
                <span>Project</span>
                <h2>{project.title}</h2>
                <time>{project.date}</time>
                {project.description && <p>{project.description}</p>}
              </div>
            </div>
          </article>
        </Link>
      ))}
    </main>
  )
}

export default CompSciSection