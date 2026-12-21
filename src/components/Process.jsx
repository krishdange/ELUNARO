import { processSteps } from '../data/process.js';
import Icon from './Icon.jsx';
import './Process.css';

export default function Process() {
  return (
    <section id="process" className="section approach" aria-labelledby="process-title">
      <div className="container">
        <div className="editorial-heading">
          <div><p className="section-kicker">Our approach</p><h2 id="process-title">From first call to launch</h2></div>
          <p className="editorial-heading__description">You decide what matters most. We show you the work along the way so you can make changes while they’re still easy to make.</p>
        </div>
        <ol className="approach__steps">
          {processSteps.map((step, i) => (
            <li key={step.number}>
              <span className="approach__number" aria-hidden="true">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              {i < processSteps.length - 1 && <Icon name="arrow-right" className="approach__arrow" />}
            </li>
          ))}
        </ol>
        <a href="/contact/" className="editorial-link">Tell us about your project<Icon name="arrow-up-right" /></a>
      </div>
    </section>
  );
}
