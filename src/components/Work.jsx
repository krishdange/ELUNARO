import { projects } from '../data/projects.js';
import { inquiryLink } from '../data/pages.js';
import Icon from './Icon.jsx';
import './Work.css';

export default function Work() {
  return (
    <section id="solutions" className="section solutions" aria-labelledby="work-title">
      <div className="container">
        <div className="editorial-heading">
          <div>
            <p className="section-kicker">Practical examples</p>
            <h2 id="work-title">Industry solutions</h2>
          </div>
          <p className="editorial-heading__description">Choose an industry to see how a common problem could be solved. These examples are illustrative and do not describe completed client projects.</p>
        </div>
        <div className="solutions__layout" id="industries">
          <img src="/images/collaboration.jpg" alt="" loading="lazy" width="1200" height="800" />
          <div>
            <h3>Industries we can help</h3>
            {projects.map((project, index) => (
              <details key={project.id} open={index === 0}>
                <summary>{project.category}<Icon name="chevron" /></summary>
                <h4>{project.title}</h4>
                <p>{project.problem}</p>
                <p>{project.description}</p>
                {project.links?.map(link => (
                  <a key={link.href} className="editorial-link" href={link.href} target="_blank" rel="noreferrer">{link.label}<Icon name="arrow-up-right" /></a>
                ))}
                <a href={inquiryLink(project.service)} className="editorial-link">
                  Discuss a similar project<span className="sr-only"> for {project.category}</span><Icon name="arrow-up-right" />
                </a>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
