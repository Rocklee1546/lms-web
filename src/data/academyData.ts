export const LMS_URL = 'https://lms.thynkdigitalsolutions.com/';

export const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about-us' },
  { label: 'Our Platform', href: '#our-platform' },
  { label: 'Why THYNK', href: '#why-thynk' },
  { label: 'Learning Experience', href: '#learning-experience' },
  { label: 'Contact', href: '#contact' },
] as const;

export const PLATFORM_HIGHLIGHTS = [
  {
    id: 'dashboard',
    title: 'Easy-to-Use Learning Dashboard',
    description:
      'Navigate your entire learning workspace effortlessly with a clean, distraction-free interface built for focused study.',
  },
  {
    id: 'video-lessons',
    title: 'Structured Video Lessons',
    description:
      'Follow clear, step-by-step video modules organized into logical learning paths rather than scattered clips.',
  },
  {
    id: 'purchased-access',
    title: 'Access to Purchased Learning Content',
    description:
      'Keep all your unlocked learning modules neatly housed in one dedicated student account whenever you log in.',
  },
  {
    id: 'progress',
    title: 'Individual Learning Progress',
    description:
      'Pick up right where you left off and track module completion at your own pace across every skill area.',
  },
  {
    id: 'organised',
    title: 'Organised Learning Environment',
    description:
      'Everything from core concepts to practical tool walkthroughs is structured cleanly for clarity and retention.',
  },
  {
    id: 'online-access',
    title: 'Convenient Online Access',
    description:
      'Log in seamlessly from desktop or laptop at times that match your schedule, without rigid classroom constraints.',
  },
] as const;

export const LMS_VIEWS = [
  {
    id: 'home',
    label: 'LMS Portal Home',
    caption: 'Clean portal entry introducing structured digital marketing tracks.',
    image: '/images/lms-home.jpg',
    device: 'laptop' as const,
  },
  {
    id: 'tools',
    label: 'Industry Tools Hub',
    caption: 'Hands-on exposure to the real platforms digital marketers use daily.',
    image: '/images/lms-tools.jpg',
    device: 'desktop' as const,
  },
  {
    id: 'pathway',
    label: 'Practical Exposure Pathway',
    caption: 'Guided module progression toward real-world project application.',
    image: '/images/lms-internship.jpg',
    device: 'laptop' as const,
  },
] as const;

export const OFFERINGS = [
  {
    id: 'seo',
    title: 'Search Engine Optimisation (SEO)',
    tagline: 'Organic Visibility & Search Strategy',
    description:
      'Master how search engines discover, index, and rank websites using technical audits, keyword research, and on-page optimisation.',
    accent: 'from-blue-600 via-blue-500 to-cyan-400',
    glow: 'group-hover:shadow-blue-500/25',
    badge: 'Search Growth',
    tiltAngle: -8,
  },
  {
    id: 'google-ads',
    title: 'Google Ads',
    tagline: 'Search & Performance Campaigns',
    description:
      'Understand intent-driven advertising, campaign architecture, keyword bidding, and measurable performance optimization across Google.',
    accent: 'from-indigo-600 via-blue-600 to-sky-400',
    glow: 'group-hover:shadow-indigo-500/25',
    badge: 'Paid Search',
    tiltAngle: -4,
  },
  {
    id: 'meta-ads',
    title: 'Meta Ads',
    tagline: 'Social Campaign Strategy & Targeting',
    description:
      'Learn how to structure high-relevance campaigns inside Meta Ads Manager, build audience funnels, and analyze creative performance.',
    accent: 'from-sky-500 via-blue-600 to-indigo-600',
    glow: 'group-hover:shadow-sky-500/25',
    badge: 'Social Ads',
    tiltAngle: 0,
  },
  {
    id: 'wordpress',
    title: 'WordPress',
    tagline: 'Website Building & Customisation',
    description:
      'Build responsive websites, landing pages, and digital storefronts without complexity—forming the foundation for every marketing campaign.',
    accent: 'from-cyan-500 via-blue-500 to-blue-700',
    glow: 'group-hover:shadow-cyan-500/25',
    badge: 'Web Craft',
    tiltAngle: 4,
  },
  {
    id: 'combo',
    title: 'Combo Learning Packages',
    tagline: 'Integrated Multi-Skill Pathways',
    description:
      'Combine complementary digital marketing disciplines into one cohesive learning journey designed for well-rounded digital capability.',
    accent: 'from-blue-700 via-indigo-600 to-cyan-500',
    glow: 'group-hover:shadow-blue-600/30',
    badge: 'Complete Stack',
    tiltAngle: 8,
  },
] as const;

export const WHY_THYNK_ITEMS = [
  {
    id: 'practical',
    title: 'Practical Digital Marketing Education',
    description:
      'Focused on real-world workflows, live platform interfaces, and actionable execution rather than outdated textbook theory.',
  },
  {
    id: 'affordable',
    title: 'Affordable Online Learning',
    description:
      'Designed to make structured digital marketing education accessible without inflated institutional barriers.',
  },
  {
    id: 'structured',
    title: 'Structured Video-Based Lessons',
    description:
      'Carefully sequenced video modules that guide learners step by step from foundational principles to practical implementation.',
  },
  {
    id: 'flexible',
    title: 'Flexible Learning Experience',
    description:
      'Learn comfortably online at your own pace, revisiting key lessons whenever you want to reinforce a concept.',
  },
  {
    id: 'skills',
    title: 'Skill Development for the Digital World',
    description:
      'Build durable digital competencies across search, paid media, analytics, and web creation for modern careers.',
  },
] as const;

export const ECOSYSTEM_TOOLS_ROW_1 = [
  { name: 'Google Ads', category: 'Paid Search', color: '#2563EB' },
  { name: 'Meta Ads Manager', category: 'Social Advertising', color: '#0284C7' },
  { name: 'Google Analytics', category: 'Measurement', color: '#0EA5E9' },
  { name: 'WordPress', category: 'Web Platform', color: '#1D4ED8' },
  { name: 'Google Search Console', category: 'Search Indexing', color: '#0369A1' },
  { name: 'Google Tag Manager', category: 'Tagging', color: '#2563EB' },
  { name: 'Google Keyword Planner', category: 'Keyword Strategy', color: '#06B6D4' },
] as const;

export const ECOSYSTEM_TOOLS_ROW_2 = [
  { name: 'Rank Math SEO', category: 'On-Page SEO', color: '#4F46E5' },
  { name: 'Elementor', category: 'Visual Builder', color: '#2563EB' },
  { name: 'Meta Business Suite', category: 'Campaign Operations', color: '#0284C7' },
  { name: 'Screaming Frog', category: 'Technical Audits', color: '#0EA5E9' },
  { name: 'Google Trends', category: 'Market Insights', color: '#1D4ED8' },
  { name: 'WooCommerce', category: 'E-Commerce', color: '#4338CA' },
  { name: 'Meta Pixel', category: 'Conversion Tracking', color: '#06B6D4' },
] as const;

export const LEARNING_JOURNEY = [
  {
    step: '01',
    title: 'Discover',
    subtitle: 'Explore core digital disciplines',
    description: 'Understand how SEO, paid campaigns, analytics, and web platforms fit together.',
  },
  {
    step: '02',
    title: 'Learn',
    subtitle: 'Structured video modules',
    description: 'Watch focused, clearly explained lessons inside the THYNK LMS dashboard.',
  },
  {
    step: '03',
    title: 'Practise',
    subtitle: 'Hands-on tool workflows',
    description: 'Apply concepts directly inside real marketing dashboards and web builders.',
  },
  {
    step: '04',
    title: 'Improve',
    subtitle: 'Refine through review',
    description: 'Revisit lessons, sharpen campaign structure, and strengthen analytical judgment.',
  },
  {
    step: '05',
    title: 'Grow',
    subtitle: 'Confidence for the digital world',
    description: 'Step forward with practical, job-ready digital marketing capabilities.',
  },
] as const;
