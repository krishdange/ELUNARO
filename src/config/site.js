const env = import.meta.env;
const contactEmail = env.VITE_CONTACT_EMAIL?.trim() || 'elunaro.technologies@gmail.com';

export const site = {
  name: 'ELUNARO',
  tagline: 'Software & AI Studio',
  description: 'ELUNARO builds websites and custom software that help growing businesses manage orders, bookings and daily tasks.',

  contactEmail,
  formEndpoint: env.VITE_FORM_ENDPOINT?.trim() || `https://formsubmit.co/ajax/${contactEmail}`,

  /** Add real profiles only, e.g. { label: 'LinkedIn', href: 'https://…' } */
  socials: [],

  /** Direct contact details shown in the contact section and footer. */
  owner: {
    name: 'Krish Dange',
    email: contactEmail,
    phone: '8878154226',
    phoneDisplay: '+91 88781 54226',
    /** International format without "+" or spaces, as wa.me expects. */
    whatsapp: '918878154226',
  },
};

export const whatsappLink = `https://wa.me/${site.owner.whatsapp}?text=${encodeURIComponent(
  'Hi Krish, I found ELUNARO and would like to discuss a project.',
)}`;

export const navLinks = [
  { id: 'services', label: 'What We Do', href: '/services/' },
  { id: 'about', label: 'Who We Are', href: '/company/' },
  { id: 'insights', label: 'Insights', href: '/insights/' },
  { id: 'work', label: 'Our Work', href: '/work/' },
  { id: 'process', label: 'How We Work', href: '/approach/' },
  { id: 'contact', label: 'Contact Us', href: '/contact/' },
];
