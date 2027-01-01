import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/office-interior-design-dubai',
  breadcrumbLabel: 'Office Interior Design Dubai',
  serviceName: 'Office Interior Design & Commercial Office Fit-Out in Dubai',
  seoTitle: 'Office Interior Design Dubai | ZXI Interiors',
  seoDescription:
    'Explore office interior design in Dubai with ZXI. Discover commercial office fit-out and office renovation solutions tailored to your workplace.',
  keywords: [
    'Office Interior Design Dubai',
    'Commercial Office Fit-Out Dubai',
    'Office Renovation Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Office Interior Design Dubai – Workspaces Designed Around Your Business',
    lead: 'An office should be more than a collection of desks and meeting rooms. We develop corporate offices and creative work environments that support the way your team works and communicate the character of your business.',
    image: '/services/commercial-executive-boardroom.webp',
    imageAlt: 'Executive corporate boardroom and office interior design in Dubai by ZXI Interiors',
    primaryCta: { label: 'Discuss Your Office Interior Project', href: '/contact' },
    secondaryCta: { label: 'Explore Office Fit-Out Package', href: '/packages/office-fitout' },
  },
  intro: {
    eyebrow: 'Workplace design',
    title: 'Create a Workplace That Works Better',
    paragraphs: [
      'At ZXI Interiors & Contracting LLC, we approach office interior design in Dubai with a focus on functionality, visual appeal and the everyday needs of modern workplaces. From professional corporate offices to creative work environments, we develop interiors that make effective use of available space while reflecting your company’s identity.',
      'Whether you are setting up a new office or planning to upgrade your existing workplace, we help bring your requirements together through considered design and interior fit-out solutions.',
    ],
  },
  solutions: {
    eyebrow: 'Office interior design',
    title: 'Office Interiors That Reflect the Way Your Business Works',
    description:
      'No two businesses operate in exactly the same way. Our objective is to create a workplace where different functions come together in a comfortable and well-organised environment.',
    cta: { label: 'Explore Office Design Possibilities', href: '/contact' },
    items: [
      {
        title: 'Workstation planning',
        text: 'Organised work areas that make effective use of available space.',
      },
      {
        title: 'Meeting and collaboration areas',
        text: 'Spaces designed for discussions, presentations and teamwork.',
      },
      {
        title: 'Reception and waiting areas',
        text: 'Welcoming entrances that create a professional first impression.',
      },
      {
        title: 'Lighting and ceiling design',
        text: 'Carefully considered lighting and ceiling features that complement the workplace.',
      },
      {
        title: 'Storage and custom joinery',
        text: 'Practical storage solutions, cabinets and built-in furniture.',
      },
      {
        title: 'Material and colour selection',
        text: 'Finishes that complement your brand identity and the intended office atmosphere.',
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Office renovation in Dubai',
    title: 'Rethink Your Existing Workspace',
    description:
      'As businesses grow and working practices change, an existing office may no longer meet the needs of the team. Whether you are planning a complete office transformation or selected interior upgrades, the renovation is tailored to the existing condition of the property.',
    image: '/services/commercial-executive-reception.webp',
    imageAlt: 'Commercial office reception interior renovation in Dubai by ZXI Interiors',
    bullets: [
      'Reorganising workstations and office layouts.',
      'Updating flooring, ceilings and wall finishes.',
      'Refreshing reception and client-facing areas.',
      'Improving meeting rooms and collaborative spaces.',
      'Upgrading lighting and interior features.',
      'Adding customised storage and furniture.',
      'Improving the use of existing office space.',
    ],
    cta: { label: 'Plan Your Office Renovation', href: '/contact' },
  },
  process: {
    eyebrow: 'Commercial office fit-out',
    title: 'Bringing Workplace Plans to Life',
    description:
      'A successful office fit-out involves coordinating the different elements of the workplace so that the completed environment supports your business requirements.',
    cta: { label: 'Discuss Your Office Fit-Out Requirements', href: '/contact' },
    steps: [
      {
        title: 'Interior Partitions and Space Division',
        text: 'Creating suitable divisions for workstations, private offices, meeting rooms and other functional areas.',
      },
      {
        title: 'Flooring, Ceilings and Wall Finishes',
        text: 'Selecting and installing finishes that complement the office design and support the intended use of each space.',
      },
      {
        title: 'Workstations and Custom Furniture',
        text: 'Providing customised desks, counters, cabinets and other furniture elements to suit the layout and workplace requirements.',
      },
      {
        title: 'Lighting and Electrical Works',
        text: 'Coordinating lighting arrangements and electrical provisions for workstations, meeting rooms and common areas.',
      },
      {
        title: 'MEP and Related Works',
        text: 'Managing relevant mechanical, electrical and plumbing requirements according to the project scope.',
      },
      {
        title: 'Final Installation and Finishing',
        text: 'Coordinating the finishing details and installation of interior elements to bring the office environment together.',
      },
    ],
  },
  sectors: {
    eyebrow: 'Workplace environments',
    title: 'Different Office Spaces, Different Design Requirements',
    description:
      'The requirements of a corporate headquarters can be very different from those of a creative studio or a customer-facing office. The interior is developed around the people using the space and the activities taking place within it.',
    items: [
      {
        title: 'Corporate Offices',
        text: 'Professional interiors with organised departments, executive offices, meeting rooms and reception areas.',
      },
      {
        title: 'Creative and Collaborative Workspaces',
        text: 'Flexible environments that support teamwork, informal discussions and different working activities.',
      },
      {
        title: 'Executive Offices',
        text: 'Private and professionally designed spaces with carefully selected materials, furniture and interior detailing.',
      },
      {
        title: 'Reception and Client Areas',
        text: 'Welcoming spaces that provide visitors with a positive first impression of your business.',
      },
      {
        title: 'Meeting and Conference Rooms',
        text: 'Functional environments planned for presentations, discussions and business meetings, with suitable furniture and lighting arrangements.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Everyday workplace performance',
    title: 'Small Details Make a Difference in Everyday Work',
    description:
      'The effectiveness of an office is often influenced by details that may not be immediately noticeable. The distance between workstations, the positioning of meeting rooms, access to storage and the balance between shared and private spaces can all affect daily operations.',
    lead: 'That is why we consider how the office will be used, not just how it will look when completed.',
    note: 'From the selection of finishes to the arrangement of furniture and functional areas, every element should contribute to a workplace that feels organised, comfortable and consistent with the business identity.',
    cta: { label: 'Explore Completed Projects', href: '/projects' },
  },
  projectsSection: {
    eyebrow: 'Commercial portfolio',
    title: 'Completed Office & Commercial Projects',
    items: [
      {
        title: 'Plug Media',
        category: 'Commercial',
        location: 'Al Quoz, Dubai',
        image: '/interior-fitout/plug-media.webp',
        href: '/projects/plug-media',
        alt: 'Plug Media office reception interior fit-out in Al Quoz, Dubai',
        unoptimized: true,
      },
      {
        title: 'Office Prism',
        category: 'Commercial',
        location: 'Dubai',
        image: '/projects/office-prism/02.jpeg',
        href: '/projects/office-prism',
        alt: 'Office Prism commercial workspace interior fit-out in Dubai',
      },
      {
        title: 'Royal Gallery',
        category: 'Commercial',
        location: 'Dubai',
        image: '/projects/royal-gallery/01.webp',
        href: '/projects/royal-gallery',
        alt: 'Royal Gallery commercial interior fit-out in Dubai',
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Interior Design and Fit-Out Services',
      subtitle: 'Explore commercial and residential interior services.',
      href: '/services',
    },
    {
      title: 'Office Fit-Out Package',
      subtitle: 'View workplace design and turnkey fit-out package details.',
      href: '/packages/office-fitout',
    },
    {
      title: 'About Our Company',
      subtitle: 'Learn more about ZXI Interiors & Contracting LLC.',
      href: '/#about',
    },
    {
      title: 'Get in Touch',
      subtitle: 'Discuss your new office or workplace renovation.',
      href: '/contact',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Office Interior Design and Fit-Out',
  faqSubtitle: 'Have more questions? Contact ZXI to discuss your office project.',
  faqs: [
    {
      question: 'What does office interior design in Dubai include?',
      answer:
        'Office interior design can include space planning, workstation arrangements, meeting room layouts, reception design, furniture selection, lighting concepts, material selection and interior detailing. The scope depends on the workplace and business requirements.',
    },
    {
      question: 'What is included in a commercial office fit-out in Dubai?',
      answer:
        'A commercial office fit-out may include partitions, flooring, ceilings, wall finishes, custom furniture, workstations, lighting, electrical provisions and relevant MEP works, depending on the agreed project scope.',
    },
    {
      question: 'How much does an office fit-out cost in Dubai?',
      answer:
        'The cost depends on the office size, existing condition, design complexity, material selection, furniture requirements and technical works. A detailed quotation can be prepared after reviewing the project requirements.',
    },
    {
      question: 'Do you provide office renovation in Dubai?',
      answer:
        'Office renovation solutions can include updating existing layouts, replacing finishes, improving meeting and reception areas, upgrading lighting and introducing customised furniture according to the project requirements.',
    },
    {
      question: 'Can an office interior be customised to match our company branding?',
      answer:
        'Yes. The interior design can incorporate your company’s colours, visual identity, materials and other design elements to create a workplace that reflects your business.',
    },
    {
      question: 'How long does an office fit-out project take?',
      answer:
        'The project duration depends on the office size, design requirements, approvals, material availability and scope of work. A realistic schedule can be established after reviewing the site and project details.',
    },
    {
      question: 'Can you help with both office design and fit-out?',
      answer:
        'The design and fit-out requirements can be considered together, depending on the agreed scope of services. This helps align the proposed interior design with the practical requirements of the completed workplace.',
    },
  ],
  closingCta: {
    eyebrow: 'Upgrade your workplace',
    title: 'Planning a New Office or Upgrading Your Existing One?',
    description:
      'Whether you are moving into a new commercial space, expanding your team or renovating an existing office, ZXI Interiors & Contracting LLC can help you explore suitable interior design and fit-out solutions.',
    primaryCta: { label: 'Request an Office Fit-Out Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function OfficeInteriorDesignDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
