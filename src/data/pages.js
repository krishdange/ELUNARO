import { services } from './services.js';
import { guides } from './guides.js';
import { details } from './details.js';

export const pages = [
  { path: '/', title: 'Websites and custom software for growing businesses', summary: 'ELUNARO builds websites, staff tools and AI assistants to help small teams handle bookings, orders and paperwork.', image: 'hero-team' },
  { path: '/services/', title: 'What We Do', summary: 'Find help with missed requests, repeated paperwork, online bookings and business tools that need to work together.', image: 'workshop' },
  { path: '/company/', title: 'Who We Are', summary: 'Meet ELUNARO, an independent software studio for founders and growing teams. Learn what we value and how we work with you.', image: 'office' },
  { path: '/insights/', title: 'Insights and resources', summary: 'Practical guides to planning a website, cutting paperwork and checking AI answers, written for business owners.', image: 'collaboration' },
  { path: '/work/', title: 'Our Work', summary: 'Try two interactive examples. Estimate time spent on a task and see how software can flag an invoice for review.', image: 'ai' },
  { path: '/approach/', title: 'How We Work', summary: 'Choose a project review, a new build or ongoing technical support. See what to expect before, during and after launch.', image: 'workshop' },
  { path: '/contact/', title: 'Contact Us', summary: 'Tell Krish Dange about your project by email, phone, WhatsApp or the ELUNARO project inquiry form.' },
  { path: '/privacy/', title: 'Privacy and your inquiry', summary: 'What the ELUNARO website sends when you contact us, how we use it and who to ask about your information.' },
  ...services.map(service => ({ path: '/services/' + service.id + '/', title: service.title, summary: service.solution, image: details[service.id].image, service })),
  ...guides.map(guide => ({ path: '/insights/' + guide.slug + '/', title: guide.title, summary: guide.summary, image: guide.image, guide })),
];

export const findPage = path => pages.find(page => page.path === path.replace(/(index\.html|\/)$/, '') + '/');
export const inquiryLink = id => '/contact/?service=' + encodeURIComponent(id);
