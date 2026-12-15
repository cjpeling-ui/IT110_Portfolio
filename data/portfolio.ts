// Centralized portfolio content so personal details, skills, and projects
// can be updated in one place without touching component markup.

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ProjectItem {
  id: string
  title: string
  description: string
  image: string
  imageAlt: string
  tags: string[]
  liveUrl: string
  repoUrl: string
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
    location: 'Butuan City, Philippines',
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
      category: 'Frontend',
      items: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'TypeScript', 'Vue 3', 'Nuxt 3']
    },
    {
      category: 'Backend & Database',
      items: ['PHP 8', 'RESTful APIs', 'MySQL', 'Form Validation', 'JSON / Fetch']
    },
    {
      category: 'Tools & Workflow',
      items: ['Git & GitHub', 'VS Code', 'Chrome DevTools', 'Vercel', 'XAMPP']
    }
  ] satisfies SkillGroup[],

  projects: [
    {
      id: 'student-portal',
      title: 'University Student Portal',
      description:
        'A responsive academic dashboard that lets students view schedules, grades, and announcements with clean navigation and accessible typography.',
      image: '/images/project-1.svg',
      imageAlt: 'Preview of the University Student Portal interface',
      tags: ['Nuxt 3', 'CSS Grid', 'Responsive UI'],
      liveUrl: 'https://github.com/username/student-portal',
      repoUrl: 'https://github.com/username/student-portal'
    },
    {
      id: 'php-inventory-api',
      title: 'PHP Inventory REST API',
      description:
        'A lightweight PHP 8 and MySQL backend service providing CRUD endpoints, input sanitization, and JSON responses for small retail inventory tracking.',
      image: '/images/project-2.svg',
      imageAlt: 'Preview of the PHP Inventory REST API endpoints',
      tags: ['PHP 8', 'MySQL', 'REST API'],
      liveUrl: 'https://github.com/username/php-inventory-api',
      repoUrl: 'https://github.com/username/php-inventory-api'
    },
    {
      id: 'minimal-task-tracker',
      title: 'Minimalist Task Tracker',
      description:
        'A distraction-free task manager featuring light and dark themes, keyboard shortcuts, and local persistence for daily study planning.',
      image: '/images/project-3.svg',
      imageAlt: 'Preview of the Minimalist Task Tracker application',
      tags: ['Vue 3', 'TypeScript', 'Dark Mode'],
      liveUrl: 'https://github.com/username/minimal-task-tracker',
      repoUrl: 'https://github.com/username/minimal-task-tracker'
    }
  ] satisfies ProjectItem[]
}
