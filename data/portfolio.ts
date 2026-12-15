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

export const portfolioData = {
  profile: {
    name: 'Chepher John Peling',
    brand: 'Chepher John Peling.',
    role: 'BSIT Student & Full-Stack Web Developer',
    tagline:
      'I build clean, accessible web applications with Nuxt, Vue, and PHP — focusing on minimalist design and backend architecture.',
    photo: '/images/profile1.png',
    photoAlt: 'Portrait illustration of Chepher John Peling',
    email: 'cjpeling@gmail.com',
    facebook: 'https://www.facebook.com/cj.peling.132095',
    github: 'https://github.com/cjpeling-ui',
    linkedin: 'https://linkedin.com/in/chepher-john-peling-42010337b'
  },

  about: {
    summary:
      'I am an Information Technology student at Caraga State University passionate about crafting fast, maintainable web applications. I enjoy bridging clean frontend interfaces with structured PHP backends.',
    highlights: [
      { label: 'Education', value: 'BS Information Technology, Caraga State University' },
      { label: 'Focus', value: 'Minimalist UI, Responsive Web Design, & PHP Backends' },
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
  ] satisfies CertificateItem[]
}
