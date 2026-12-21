import { services } from '../data/services.js';
import { inquiryLink } from '../data/pages.js';
import Icon from './Icon.jsx';
import './Services.css';

export default function Services() {
  return (
    <div className="container section service-directory" id="services">
      {services.map(service => {
        const href = '/services/' + service.id + '/';
        return (
          <section key={service.id} id={'service-' + service.id}>
            <h2><a href={href}>{service.title}</a></h2>
            <div>
              <p>{service.solution}</p>
              <a className="editorial-link" href={href}>
                See an example<span className="sr-only"> for {service.title}</span><Icon name="arrow-up-right" />
              </a>{' '}
              <a className="editorial-link" href={inquiryLink(service.id)}>
                {service.cta}<Icon name="arrow-up-right" />
              </a>
            </div>
          </section>
        );
      })}
      <a className="editorial-link" href="/work/#industries">
        Explore examples by industry<Icon name="arrow-up-right" />
      </a>
    </div>
  );
}
