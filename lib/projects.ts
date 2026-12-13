export type Project = {
  slug: string
  title: string
  shortTitle: string
  category: string
  tags: string[]
  description: string
  accent: string
  overview: string
  problem: string
  goals: string[]
  approach: { title: string; body: string }[]
  impact: string
  learnings: string[]
  next: string
}

export const PROJECTS: Project[] = [
  {
    slug: 'sprout-space',
    title: 'Sprout Space',
    shortTitle: 'Sprout Space',
    category: 'E-commerce Website | UI/UX Design',
    tags: ['E-commerce', 'Web Design', 'Figma'],
    description:
      'A modern plant shopping experience designed to make discovering, exploring, and purchasing plants simple and enjoyable.',
    accent: '#4ade80',
    overview:
      'Sprout Space is an e-commerce website concept for plant lovers. The design focuses on helping people browse plants with confidence, understand what each plant needs, and move from discovery to checkout without friction.',
    problem:
      'Shopping for plants online can feel overwhelming. Product pages often lack clear care information, categories are hard to navigate, and the visual experience rarely reflects the calm, natural feeling people associate with plants.',
    goals: [
      'Create a clean, welcoming storefront that feels fresh and natural.',
      'Make browsing by category and plant type quick and intuitive.',
      'Present care details clearly so shoppers can choose the right plant.',
      'Keep the path from product page to checkout short and simple.',
    ],
    approach: [
      {
        title: 'Information architecture',
        body: 'Organised products into clear categories so shoppers can find indoor, outdoor, and low-maintenance plants without digging.',
      },
      {
        title: 'Visual direction',
        body: 'Used generous whitespace, soft natural tones, and large product imagery to let the plants be the focus.',
      },
      {
        title: 'Product experience',
        body: 'Designed product cards and detail layouts that surface price, care level, and key information at a glance.',
      },
    ],
    impact:
      'The final design presents a cohesive shopping flow, from landing page to product discovery, with a consistent visual system that keeps the experience calm and easy to follow.',
    learnings: [
      'How information hierarchy shapes buying confidence on product pages.',
      'Balancing visual appeal with clear, scannable content in e-commerce.',
      'Building consistent components that scale across multiple page types.',
    ],
    next: 'Explore cart and checkout micro-interactions, and develop a responsive mobile version of the storefront.',
  },
  {
    slug: 'pinterest-redesign',
    title: 'Pinterest Mobile App Redesign',
    shortTitle: 'Pinterest Redesign',
    category: 'Mobile Application | UI/UX Redesign',
    tags: ['Mobile App', 'Redesign', 'Figma'],
    description:
      'A refreshed Pinterest experience focused on moodboards, visual discovery, trending searches, and creative inspiration.',
    accent: '#e60023',
    overview:
      'This project reimagines parts of the Pinterest mobile app while keeping the product instantly recognisable. The redesign preserves Pinterest\u2019s logo, signature red branding, and familiar identity, and refines how people discover ideas and organise moodboards.',
    problem:
      'As inspiration grows, saved ideas and boards can become harder to organise and revisit. Discovery features like trending searches can also feel secondary to the main feed.',
    goals: [
      'Keep Pinterest\u2019s recognisable brand identity and core concept intact.',
      'Make moodboards feel more central and easier to manage.',
      'Give trending searches and visual discovery more visibility.',
      'Refine layouts for a cleaner, more focused mobile experience.',
    ],
    approach: [
      {
        title: 'Respecting the brand',
        body: 'Retained the Pinterest logo, red accent, and masonry-style visual grid so the redesign feels like a natural evolution rather than a new app.',
      },
      {
        title: 'Moodboard-first thinking',
        body: 'Explored layouts that make creating, viewing, and organising boards more visual and approachable.',
      },
      {
        title: 'Discovery',
        body: 'Brought trending searches and inspiration categories forward to encourage exploration beyond the home feed.',
      },
    ],
    impact:
      'The redesign delivers a set of mobile screens that feel familiar to existing users while presenting moodboards and discovery in a more focused, organised way.',
    learnings: [
      'Redesigning within an established brand requires restraint and respect for familiar patterns.',
      'Small layout changes can shift how people prioritise features.',
      'Designing for dense, image-heavy mobile interfaces.',
    ],
    next: 'Prototype board-organisation interactions in more detail and explore accessibility refinements for the feed.',
  },
  {
    slug: 'tasktrek',
    title: 'TaskTrek',
    shortTitle: 'TaskTrek',
    category: 'Productivity Application | UI/UX Design',
    tags: ['Productivity', 'Mobile App', 'Figma'],
    description:
      'A student-focused assignment tracker designed to simplify task management, deadlines, priorities, and academic progress.',
    accent: '#60a5fa',
    overview:
      'TaskTrek is a productivity app concept built for students. It brings assignments, deadlines, and priorities into one place so students can plan their workload and keep track of progress.',
    problem:
      'Students often juggle assignments across many subjects, with deadlines spread across different platforms and notes. Without a single, clear overview, it is easy to lose track of priorities.',
    goals: [
      'Give students one clear view of upcoming assignments and deadlines.',
      'Make it easy to set and see task priorities.',
      'Visualise academic progress in a motivating way.',
      'Keep adding and updating tasks quick and effortless.',
    ],
    approach: [
      {
        title: 'Task structure',
        body: 'Organised tasks by subject, due date, and priority so students can quickly see what needs attention first.',
      },
      {
        title: 'Clarity over clutter',
        body: 'Used a clean layout, clear status indicators, and readable typography to reduce cognitive load.',
      },
      {
        title: 'Progress tracking',
        body: 'Designed progress views that help students see completed work and stay motivated.',
      },
    ],
    impact:
      'The final screens present a focused task-management flow that covers adding assignments, managing priorities, and reviewing progress in a consistent interface.',
    learnings: [
      'Designing around real routines makes productivity tools more useful.',
      'Visual priority systems need to be simple to be effective.',
      'Consistency across screens builds trust in a productivity app.',
    ],
    next: 'Explore reminders, calendar integration, and collaborative group-assignment features.',
  },
]

export function getProject(slug: string) {
  return PROJECTS.find((project) => project.slug === slug)
}
