import {
  Bot,
  BrainCircuit,
  Code2,
  Cpu,
  GraduationCap,
  Lightbulb,
  Radio,
  ShieldCheck,
  Sparkles,
  Timer,
  Wrench,
  type LucideIcon,
} from 'lucide-react'

export type Service = {
  title: string
  description: string
  items: string[]
  icon: LucideIcon
  id: string
}

export type Project = {
  title: string
  category: string
  description: string
  image: string
  imageAlt: string
}

export const services: Service[] = [
  {
    id: 'academic',
    title: 'Academic Project Guidance',
    description:
      'Build your confidence from your first project idea to your final presentation.',
    items: [
      'Mini & major projects',
      'IEEE & final year projects',
      'Project documentation',
      'Viva preparation',
      'Complete project support',
    ],
    icon: GraduationCap,
  },
  {
    id: 'hardware',
    title: 'Hardware Development',
    description:
      'Turn a circuit diagram into a dependable, working physical product.',
    items: [
      'Embedded systems',
      'Arduino & ESP32',
      'IoT solutions',
      'Sensor-based systems',
      'PCB design & prototyping',
      'Robotics & automation',
    ],
    icon: Cpu,
  },
  {
    id: 'software',
    title: 'Software Development',
    description:
      'Thoughtful digital products, made to solve real problems and scale.',
    items: [
      'Web applications',
      'Mobile applications',
      'Desktop applications',
      'Database solutions',
      'Custom software',
      'UI/UX design',
    ],
    icon: Code2,
  },
  {
    id: 'iot',
    title: 'IoT & Automation',
    description:
      'Connect devices, data and decisions to make everyday systems smarter.',
    items: [
      'Smart home systems',
      'Industrial automation',
      'Remote monitoring',
      'Cloud-based solutions',
      'Smart agriculture',
      'Wireless IoT systems',
    ],
    icon: Radio,
  },
  {
    id: 'innovation',
    title: 'Custom Innovation Projects',
    description:
      'Explore the possibilities, prove your concept and shape the next big idea.',
    items: [
      'Idea to prototype',
      'Product development',
      'Research & development',
      'MVP development',
      'Startup support',
    ],
    icon: Lightbulb,
  },
  {
    id: 'robotics',
    title: 'Robotics & Emerging Tech',
    description:
      'Create intelligent machines and emerging technology experiences.',
    items: [
      'Autonomous robotics',
      'AI-based solutions',
      'Smart embedded devices',
      'Intelligent automation',
      'Prototype development',
    ],
    icon: Bot,
  },
]

export const projects: Project[] = [
  {
    title: 'Connected Greenhouse',
    category: 'IoT Projects',
    description:
      'A sensor-led growing environment that monitors conditions and automates irrigation.',
    image:
      'https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Green plants in a bright, modern growing environment',
  },
  {
    title: 'Autonomous Rover',
    category: 'Robotics',
    description:
      'A compact mobile robot designed to navigate and respond to its surroundings.',
    image:
      'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Friendly white robotics prototype',
  },
  {
    title: 'Smart Energy Monitor',
    category: 'Embedded Systems',
    description:
      'A connected embedded device for visualizing power usage in real time.',
    image:
      'https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Electricity transmission lines against a sunset',
  },
  {
    title: 'Vision Intelligence',
    category: 'AI & Machine Learning',
    description:
      'An applied computer vision concept that turns image data into useful signals.',
    image:
      'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Abstract visualization of artificial intelligence',
  },
  {
    title: 'Project Companion',
    category: 'Software Applications',
    description:
      'A clean project dashboard that helps teams bring tasks and updates together.',
    image:
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Analytics dashboard displayed on a laptop',
  },
  {
    title: 'Precision Automation',
    category: 'Automation',
    description:
      'A practical control-system prototype for repeatable, reliable operation.',
    image:
      'https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Engineer working on a technical prototype',
  },
  {
    title: 'Final Year Innovation',
    category: 'Academic Projects',
    description:
      'A guided end-to-end engineering project, from research through demonstration.',
    image:
      'https://images.unsplash.com/photo-1581092921461-eab62e97a780?auto=format&fit=crop&w=1100&q=85',
    imageAlt: 'Students collaborating around a technology project',
  },
]

export const benefits = [
  {
    title: 'Expert technical team',
    description: 'Practical experience across hardware, software and emerging tech.',
    icon: BrainCircuit,
  },
  {
    title: 'End-to-end support',
    description: 'One collaborative team from a rough sketch to the final handoff.',
    icon: Wrench,
  },
  {
    title: 'On-time delivery',
    description: 'Clear milestones and communication keep your project on track.',
    icon: Timer,
  },
  {
    title: 'Reliable solutions',
    description: 'Careful testing and thoughtful execution, at a fair price.',
    icon: ShieldCheck,
  },
  {
    title: 'An innovative approach',
    description: 'We look for the best-fit solution, not just the obvious one.',
    icon: Sparkles,
  },
  {
    title: 'Built for the real world',
    description: 'Useful, working outcomes designed around practical needs.',
    icon: Cpu,
  },
]

export const processSteps = [
  {
    number: '01',
    name: 'Ideate',
    description: 'We listen closely and understand your idea and requirements.',
  },
  {
    number: '02',
    name: 'Design',
    description: 'We shape the technical approach, architecture and milestones.',
  },
  {
    number: '03',
    name: 'Develop',
    description: 'We build, test and refine your solution together.',
  },
  {
    number: '04',
    name: 'Deliver',
    description: 'We hand over a polished result and the support to move forward.',
  },
]

