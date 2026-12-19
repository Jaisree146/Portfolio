export interface NavItem {
  id: string;
  label: string;
  shortLabel: string;
  code: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'universe', label: 'Universe', shortLabel: 'Home', code: '00' },
  { id: 'about', label: 'About', shortLabel: 'About', code: '01' },
  { id: 'projects', label: 'Projects', shortLabel: 'Work', code: '02' },
  { id: 'lab', label: 'Eng Lab', shortLabel: 'Lab', code: '03' },
  { id: 'journey', label: 'Journey', shortLabel: 'Path', code: '04' },
  { id: 'skills', label: 'Arsenal', shortLabel: 'Stack', code: '05' },
  { id: 'contact', label: 'Contact', shortLabel: 'Link', code: '06' },
];

export function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
