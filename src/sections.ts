export type SectionId = 'home' | 'projects' | 'experience' | 'skills' | 'about' | 'resume' | 'contact'
export const sections: { id: SectionId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]
