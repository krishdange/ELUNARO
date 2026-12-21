import { site } from '../config/site.js';
import { services } from '../data/services.js';
import { details } from '../data/details.js';
import { guides } from '../data/guides.js';
import { inquiryLink } from '../data/pages.js';
import Icon from './Icon.jsx';
import Hero from './Hero.jsx';
import Services from './Services.jsx';
import Work from './Work.jsx';
import About from './About.jsx';
import FAQ from './FAQ.jsx';
import Process from './Process.jsx';
import Contact from './Contact.jsx';
import Demos from './Demos.jsx';

function Link({ href, children }) {
  return <a className="editorial-link" href={href}>{children}<Icon name="arrow-up-right" /></a>;
}

function Mast({ label, title, children, image }) {
  return <header className="mast">
    <div className="container">
      <div>
        <p className="section-kicker">{label}</p>
        <h1>{title}</h1>
        {children}
      </div>
      {image && <img src={'/images/' + image + '.jpg'} alt="" fetchpriority="high" />}
    </div>
  </header>;
}

function Rows({ items }) {
  return <dl className="rows">{items.map(([label, text]) => (
    <div key={label}><dt>{label}</dt><dd>{text}</dd></div>
  ))}</dl>;
}

function Challenges() {
  return <section className="container section pair challenges" id="services">
    <div>
      <p className="section-kicker">What we do</p>
      <h2>Where does work slow down?</h2>
      <p>Start with a problem you recognise. See what we could change and what you can keep.</p>
      <Link href="/services/">See all services</Link>
    </div>
    <div className="index-list">{services.map(s =>
      <a key={s.id} href={'/services/' + s.id + '/'}>
        {details[s.id].challenge}<Icon name="arrow-up-right" />
      </a>)}</div>
  </section>;
}

function Reading({ home = false }) {
  const [lead, ...rest] = guides;
  return <section className="container section reading">
    {home && <div className="reading__heading"><h2>Insights</h2><Link href="/insights/">All resources</Link></div>}
    <div className="pair">
      <a className="lead-story" href={'/insights/' + lead.slug + '/'}>
        <img loading="lazy" src={'/images/' + lead.image + '.jpg'} alt="" />
        <span className="section-kicker">{lead.category}</span>
        <h3>{lead.title}</h3>
        <p>{lead.summary}</p>
      </a>
      <div>{rest.map(g => <a className="story" key={g.slug} href={'/insights/' + g.slug + '/'}>
        <span className="section-kicker">{g.category}</span>
        <h3>{g.title}<Icon name="arrow-up-right" /></h3>
        <p>{g.summary}</p>
      </a>)}
        <Link href="/work/#calculator">Try the weekly time calculator</Link>
      </div>
    </div>
  </section>;
}

function Article({ guide }) {
  return <article>
    <Mast label={<a href="/insights/">Insights / {guide.category}</a>} title={guide.title} image={guide.image}>
      <p>{guide.summary}</p>
    </Mast>
    <div className="section container article-grid">
      <aside><p className="section-kicker">In this guide</p>
        {guide.sections.map(([title], i) => <a key={title} href={'#step-' + i}>{title}</a>)}
        <Link href="/insights/">All insights</Link>
      </aside>
      <div className="prose">
        <p>{guide.intro}</p>
        {guide.sections.map(([title, text], i) => <section key={title} id={'step-' + i}>
          <h2>{title}</h2><p>{text}</p>
        </section>)}
        <blockquote>{guide.takeaway}</blockquote>
        <Link href={guide.resource[0]}>{guide.resource[1]}</Link>
      </div>
    </div>
  </article>;
}

function Service({ service }) {
  const d = details[service.id];
  const related = guides.find(g => g.service === service.id);
  return <>
    <Mast label={<a href="/services/">What we do / All services</a>} title={service.title} image={d.image}>
      <p>{service.solution}</p>
      <Link href={inquiryLink(service.id)}>{service.cta}</Link>
    </Mast>
    <section className="section container pair">
      <div><p className="section-kicker">An everyday example</p><h2>{d.challenge}</h2><p>{d.example}</p></div>
      <Rows items={d.steps} />
    </section>
    <section className="paper"><div className="container section pair">
      <h2>Before we talk</h2>
      <div><p>{d.prepare}</p>
        {related ? <Link href={'/insights/' + related.slug + '/'}>{related.title}</Link>
          : <Link href="/approach/">How a project works</Link>}</div>
    </div></section>
  </>;
}

function Approach() {
  return <>
    <Mast label="How we work" title="Choose a starting point" image="workshop">
      <p>Bring a question, an existing product or a plan for a new one. We’ll agree on the work, cost and dates before you decide.</p>
    </Mast>
    <section className="paper" id="options"><div className="container section pair">
      <h2>Ways to work together</h2>
      <Rows items={[
        ['A focused review', 'Show us a bottleneck or an existing site. We can outline what to keep, what to change first and which costs to consider.'],
        ['A defined project', 'Choose a specific outcome, such as letting customers book online. Agree on what must work on launch day and what can wait.'],
        ['Ongoing help', 'If priorities change often, agree on regular check-ins and a list of fixes or improvements. Review the list together before each round of work.'],
      ]} />
    </div></section>
    <Process />
    <section id="support" className="band"><div className="container section pair">
      <h2>Technical support after launch</h2>
      <div><p>We can help investigate problems, update software and add features over time. Before a support agreement starts, we’ll settle who takes requests, when help is available, the response times and what costs extra.</p>
        <p>For an existing issue, describe what you tried, what you expected and what happened. Leave out passwords and customer records.</p>
        <Link href={inquiryLink('other')}>Discuss support</Link>
      </div>
    </div></section>
    <FAQ />
  </>;
}

function Privacy() {
  const email = site.contactEmail || site.owner.email;
  const provider = site.formEndpoint.startsWith('https://formsubmit.co/') ? 'FormSubmit' : 'the configured form provider';
  return <div className="container section prose privacy">
    <h1>Privacy and your inquiry</h1>
    <h2>Visiting this site</h2>
    <p>The site serves its photos and fonts locally. The website code does not add advertising trackers or analytics cookies. The hosting service receives technical details such as your IP address and the page you request. The calculators run in your browser and do not send us your entries.</p>
    <h2>Sending a message</h2>
    <p>When you submit the inquiry form, your browser sends your name, email address, chosen service and message to {provider} for delivery to ELUNARO. Your company, budget and timing are included if you fill them in. We use these details to understand your request, reply and discuss possible work.</p>
    <p>Choosing a service can put the service name in the page address. We do not put your message or email address in that page address. Please leave out passwords, payment details and private customer records.</p>
    <h2>Other contact options</h2>
    <p>The email and phone links open your device’s apps. If the form fails, the email option can fill in a draft using your answers. You decide whether to send it. The WhatsApp link opens WhatsApp with a suggested greeting. Those providers handle your communication under their own terms.</p>
    <h2>Questions about your information</h2>
    <p>Messages may remain in the receiving inbox and in the systems used to deliver them. To ask about a message, request a correction or ask for deletion, email <a href={'mailto:' + email}>{email}</a> with the approximate date you contacted us.</p>
  </div>;
}

export function Page({ page }) {
  if (!page) return <Mast label="Page not found" title="We couldn’t find that page"><Link href="/">Go to the homepage</Link></Mast>;
  if (page.service) return <Service service={page.service} />;
  if (page.guide) return <Article guide={page.guide} />;
  switch (page.path) {
    case '/': return <><Hero /><Challenges />
      <section className="band"><div className="section container pair">
        <div><p className="section-kicker">Inside ELUNARO</p><h2>Talk to the people building your software.</h2></div>
        <div><p>We’re an independent studio working with founders and small teams. You can walk us through a difficult task, try an early version and decide what needs to change before launch.</p>
          <Link href="/company/">Who we are</Link> <Link href="/work/">Try our demos</Link></div>
      </div></section><Reading home /></>;
    case '/services/': return <>
      <Mast label="What we do" title="Software for everyday business" image="workshop"><p>Choose the part of your business you want to improve. Each service includes an example and a starting point for a conversation.</p></Mast>
      <Services /></>;
    case '/company/': return <><About />
      <section className="container section pair" id="values"><h2>What we value</h2>
        <Rows items={[
          ['Practical choices', 'If changing a setting in a tool you own would solve the problem, that’s where we should start.'],
          ['Plain answers', 'You should know what a change will cost and who it affects before you agree to it.'],
          ['Care with information', 'Use sample records when testing and agree on who should see the real information before launch.'],
        ]} /></section></>;
    case '/insights/': return <><Mast label="ELUNARO / Field guides" title="Insights and resources"><p>Questions to ask, checks to run and examples you can use before you spend money on software.</p></Mast><Reading /></>;
    case '/approach/': return <Approach />;
    case '/work/': return <><Mast label="Our work / Interactive demos" title="Try two small business tools" image="ai">
      <p>Explore these working examples with sample numbers. They run in your browser. They’re demonstrations, not client case studies or reported savings.</p>
      <Link href="#calculator">Time calculator</Link> <Link href="#invoice">Invoice check</Link></Mast><Demos /><Work /></>;
    case '/contact/': return <Contact />;
    case '/privacy/': return <Privacy />;
  }
}
