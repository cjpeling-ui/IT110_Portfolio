// Centralized portfolio content so personal details, skills, and certificates
// can be updated in one place without touching component markup.

export interface SkillGroup {
  category: string
  items: string[]
}

export interface CertificateItem {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
}

export interface ProjectItem {
  id: string
  title: string
  description: string
  technologies: string[]
  preview: string
  previewAlt: string
  liveUrl: string
}

export const portfolioData = {
  profile: {
    name: 'Chepher John Peling',
    brand: 'Chepher John Peling.',
    role: 'BSIT Student & Full-Stack Web Developer',
    tagline:
      'I build clean, accessible web applications focusing on minimalist design.',
    photo: '/images/profile1.png',
    photoAlt: 'Portrait illustration of Chepher John Peling',
    email: 'cjpeling@gmail.com',
    facebook: 'https://www.facebook.com/cj.peling.132095',
    github: 'https://github.com/cjpeling-ui',
    linkedin: 'https://linkedin.com/in/chepher-john-peling-42010337b'
  },

  about: {
    summary:
      'I am an Information Technology student at Caraga State University passionate about crafting fast, maintainable web applications.',
    highlights: [
      { label: 'Education', value: 'BS Information Technology, Caraga State University' },
      { label: 'Focus', value: 'Minimalist UI & Responsive Web Design' },
      { label: 'Availability', value: 'Open for OJT / Internship' }
    ]
  },

  skills: [
        {
      category: 'Languages',
      items: ['C', 'Python', 'Java']
    },
    {
      category: 'Frontend',
      items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Vue', 'Nuxt']
    },
    {
      category: 'Backend & Database',
      items: ['PHP', 'REST APIs', 'MySQL', 'PostgreSQL']
    },
    {
      category: 'Tools & Workflow',
      items: ['Git & GitHub', 'VS Code', 'Vercel', 'XAMPP']
    }
  ] satisfies SkillGroup[],

  certificates: [
    {
      id: 'certificate-1',
      title: 'Certificate 1',
      description:
        'Professional certificate awarded for completing a learning program.',
      image: '/images/cert1.jpg',
      imageAlt: 'Certificate 1'
    },
    {
      id: 'certificate-2',
      title: 'Certificate 2',
      description:
        'Professional certificate awarded for completing a learning program.',
      image: '/images/cert2.jpg',
      imageAlt: 'Certificate 2'
    },
    {
      id: 'certificate-3',
      title: 'Certificate 3',
      description:
        'Professional certificate awarded for completing a learning program.',
      image: '/images/cert3.jpg',
      imageAlt: 'Certificate 3'
    }
  ] satisfies CertificateItem[],

  projects: [
    {
      id: 'pangisda',
      title: 'Pangisda',
      description:
        'A fishing spot finder and catch log with species guides, conservation information, search filters, charts, and account features.',
      technologies: ['Nuxt 4', 'Vue 3', 'Pinia', 'Vitest'],
      preview: '/images/project-1.svg',
      previewAlt: 'Pangisda project preview',
      liveUrl: 'https://github.com/cjpeling-ui'
    },
    {
      id: 'campus-bike-rental',
      title: 'Campus Bike Rental',
      description:
        'A mobile and web bike rental system with rentals, payments, bike management, account verification, and live integrations.',
      technologies: ['Expo', 'React Native', 'Supabase', 'TypeScript'],
      preview: '/images/project-2.svg',
      previewAlt: 'Campus Bike Rental project preview',
      liveUrl: 'https://github.com/cjpeling-ui'
    },
    {
      id: 'portfolio',
      title: 'IT110 Developer Portfolio',
      description:
        'A minimalist responsive portfolio with theme switching, profile details, skills, certificates, and project showcases.',
      technologies: ['Nuxt 3', 'Vue 3', 'TypeScript', 'PHP'],
      preview: '/images/project-3.svg',
      previewAlt: 'IT110 Developer Portfolio preview',
      liveUrl: 'https://github.com/cjpeling-ui/IT110_Portfolio'
    }
  ] satisfies ProjectItem[]
}
