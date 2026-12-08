export interface Project {
  title: string;
  tagline: string;
  description: string;
  stack: string[];
  highlights: string[];
}

export interface Certification {
  title: string;
  issuer: string;
  date: string;
  category: string;
  image?: string;
  credentialUrl?: string;
}

export interface Education {
  degree: string;
  school: string;
  location: string;
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  location: string;
  points: string[];
}

export const profile = {
  name: 'Yashwin Kaushal',
  initials: 'YK',
  roles: ['Electrical Engineering Diploma', 'AutoCAD 2D/3D', 'Substation & Transformer Operations'],
  tagline:
    'Detail-oriented Electrical Engineering Diploma holder with hands-on industrial training in 66 kV grid substation operations and transformer manufacturing.',
  summary:
    'Certified in AutoCAD 2D/3D for drafting electrical schematics, control circuits, and power system single-line diagrams. Eager to apply practical knowledge of switchgear, Vacuum Circuit Breakers (VCBs), and production quality inspection in an entry-level electrical engineering role.',
  location: 'Mohali, Punjab',
  phone: '+91 83605 33291',
  email: 'yashwin.kaushal@gmail.com',
  resume: { label: 'View Resume', url: '/resumes/Yashwin_Kaushal.pdf' },
  experience: [
    {
      role: 'Industrial Training Intern',
      company: 'Amson Transformers',
      period: '6 Months',
      location: 'Phase 8, Industrial Area, Mohali',
      points: [
        'Observed the complete transformer manufacturing process from core preparation to finished unit.',
        'Gained exposure to core assembly, coil winding, insulation, and final assembly stages.',
        'Learned factory operations, production workflows, and quality inspection procedures.',
      ],
    },
    {
      role: 'Industrial Training Intern',
      company: 'PSPCL – 66 kV Grid Substation',
      period: '6 Weeks',
      location: 'Phase-I, Mohali',
      points: [
        'Observed substation operations, electrical equipment maintenance, and machine repair.',
        'Gained exposure to Vacuum Circuit Breakers (VCBs) and preventive maintenance scheduling.',
        'Learned work-party coordination and grid maintenance safety procedures.',
      ],
    },
  ] satisfies Experience[],
  education: [
    {
      degree: 'Diploma in Electrical Engineering',
      school: 'Government Polytechnic College, Khuni Majra (Kharar)',
      location: 'Mohali',
    },
    {
      degree: 'Matriculation (10th)',
      school: 'Shemrock Senior Secondary School, Sector 69',
      location: 'Mohali',
    },
  ] satisfies Education[],
};

export const skillGroups: { title: string; icon: string; skills: string[] }[] = [
  {
    title: 'CAD & Drafting',
    icon: 'PencilRuler',
    skills: ['AutoCAD 2D/3D', 'Single-Line Diagrams (SLD)', 'Electrical Control Schematics', 'Panel Layouts'],
  },
  {
    title: 'Electrical Systems',
    icon: 'Zap',
    skills: [
      '66 kV Substation Operations',
      'Vacuum Circuit Breakers (VCBs)',
      'Transformer Manufacturing',
      'Core Assembly',
      'Coil Winding',
      'Insulation',
      'Quality Inspection',
    ],
  },
];

export const projects: Project[] = [
  {
    title: 'Power System Single-Line Diagram (SLD)',
    tagline: 'Generation to distribution network · AutoCAD 2D',
    description:
      'Drafted a complete single-line diagram covering generator, step-up and step-down transformers, circuit breakers, transmission and subtransmission lines, distribution substation transformers, and end-user loads.',
    stack: ['AutoCAD 2D', 'Power Systems', 'SLD'],
    highlights: ['Generation to distribution', 'Transformer connections', 'Circuit protection'],
  },
  {
    title: 'Electrical Control & Panel Schematic',
    tagline: 'Relay logic & cooling fan circuit · AutoCAD 2D',
    description:
      'Designed a control circuit schematic incorporating power-on indicators, relay and contactor logic, and cabinet cooling fan wiring for a clear, practical panel layout.',
    stack: ['AutoCAD 2D', 'Relay Logic', 'Panel Design'],
    highlights: ['Power-on indicators', 'Relay / contactor logic', 'Cooling fan wiring'],
  },
];

export const certifications: Certification[] = [
  {
    title: 'Fundamentals of Prompt Engineering with Claude',
    issuer: 'AWS Training & Certification',
    date: 'Completed December 08, 2026',
    category: 'AI & Prompt Engineering',
    image: '/Screenshot_20261209-011913_Brave_1.png',
  },
  {
    title: 'Essentials of Prompt Engineering',
    issuer: 'AWS Training & Certification',
    date: 'Completed December 08, 2026',
    category: 'AI & Prompt Engineering',
    image: '/Screenshot_20261208-235710_Brave_1.png',
  },
  {
    title: 'Foundations of Prompt Engineering',
    issuer: 'AWS Training & Certification',
    date: 'Completed December 08, 2026',
    category: 'AI & Prompt Engineering',
    image: '/Screenshot_20261208-235904_Brave_1.png',
  },
  {
    title: 'Generative AI: From Prompts to Partnership',
    issuer: 'LinkedIn Learning',
    date: 'Completed December 07, 2026',
    category: 'Generative AI',
    image: '/Screenshot_20261207-233113_WhatsApp_1.png',
  },
  {
    title: 'Course in AutoCAD 2D/3D',
    issuer: 'CAD CENTER – Abbacus Edge Inc., Mohali (ISO 9001:2015)',
    date: '25/09/2026 – 02/12/2026',
    category: 'CAD & Drafting',
  },
];

export const certStats = {
  count: '05',
  label: 'verified certificates',
};
