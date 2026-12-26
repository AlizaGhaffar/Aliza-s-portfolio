// Contact details and links used across the site. One place to change them.
export const site = {
  name: 'Aliza Ghaffar',
  url: 'https://aliza-s-portfolio.vercel.app',
  email: 'alizaghaffar23123@gmail.com',
  location: 'Karachi, Pakistan',
  github: 'https://github.com/AlizaGhaffar',
  linkedin: 'https://www.linkedin.com/in/aliza-ghaffar-1487362bb',
  cv: '/Aliza_Ghaffar_CV.pdf',
  cvFileName: 'Aliza_Ghaffar_CV.pdf',
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/#projects' },
  { label: 'About', href: '/#about' },
  { label: 'Contact', href: '/#contact' },
] as const;

// Home page sections in scroll order; the ids match the links above.
export const sectionIds = ['projects', 'about', 'contact'] as const;
