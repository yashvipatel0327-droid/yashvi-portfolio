export const RESUME_PATH = '/Yashvi_Patel_Resume.pdf'
export const RESUME_FILENAME = 'Yashvi_Patel_Resume.pdf'
export const PROFILE_PHOTO_PATH = '/images/1000074200.jpeg'

export const EMAIL = 'yashvibpatel27@gmail.com'

export const SOCIALS = {
  linkedin: 'https://www.linkedin.com/in/yashvi-patel2713/',
  behance: 'https://www.behance.net/yashvipatel34',
  dribbble: 'https://dribbble.com/yashvipatel0327',
  email: `mailto:${EMAIL}`,
} as const

export const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const
