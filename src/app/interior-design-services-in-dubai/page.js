import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/interior-design-services-in-dubai',
  breadcrumbLabel: 'Interior Design Services in Dubai',
  serviceName: 'Interior Design Services in Dubai',
  seoTitle: 'Interior Design Services in Dubai | ZXI Interiors',
  seoDescription:
    'Looking for professional interior design services in Dubai? ZXI Interiors & Contracting LLC delivers residential, commercial, modern and turnkey interiors.',
  keywords: [
    'interior design services in Dubai',
    'modern interior design in Dubai',
    'turnkey interior design in Dubai',
    'residential interior design Dubai',
    'commercial interior design Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Interior Design Services in Dubai for Beautiful, Functional Spaces',
    lead: 'ZXI Interiors & Contracting LLC creates thoughtfully designed interiors that bring together aesthetics, functionality and quality craftsmanship across residential spaces, luxury villas, modern offices, retail stores and hospitality environments.',
    image: '/services/turnkey-premium-villa-daylight.webp',
    imageAlt: 'Contemporary luxury villa interior design in Dubai by ZXI Interiors & Contracting',
    primaryCta: { label: 'Discuss Your Design Project', href: '/contact' },
    secondaryCta: { label: 'Explore Interior Design Packages', href: '/packages' },
  },
  intro: {
    eyebrow: 'The approach',
    title: 'Every space has its own identity.',
    paragraphs: [
      'A home should feel personal and welcoming, while a commercial environment should reflect the business it represents. Our approach combines creative concepts, practical space planning, carefully selected materials, lighting and customised furniture to create interiors that feel complete.',
      'Whether you are planning a new interior, upgrading an existing property or looking for a complete design and execution solution, ZXI helps turn your ideas into thoughtfully designed spaces.',
    ],
  },
  solutions: {
    eyebrow: 'Comprehensive interior design',
    title: 'Comprehensive Interior Design Services in Dubai',
    description:
      'From the initial design concept to detailed drawings and material selections, our team develops design solutions around your personal preferences, business identity, available space and functional requirements.',
    cta: { label: 'Explore All Services', href: '/services' },
    items: [
      {
        title: 'Residential Interior Design',
        text: 'Create a living environment that reflects your personal style while offering comfort, convenience and everyday functionality across villas, apartments and private residences.',
        bullets: [
          'Villa and apartment interior concepts.',
          'Living room and bedroom design.',
          'Kitchen and bathroom design.',
          'Custom wardrobes and storage solutions.',
          'Ceiling and lighting concepts.',
          'Furniture and material selection.',
          'Interior layouts and 3D visualisation.',
        ],
      },
      {
        title: 'Commercial Interior Design',
        text: 'We develop commercial interior concepts that consider your business operations, brand identity and the experience you want to create for customers, employees and visitors.',
        bullets: [
          'Corporate offices and workspaces.',
          'Retail shops and showrooms.',
          'Restaurants and cafés.',
          'Hospitality environments.',
          'Wellness and fitness studios.',
          'Commercial reception and meeting areas.',
        ],
      },
      {
        title: 'Modern Interior Design in Dubai',
        text: 'Whether you prefer understated contemporary interiors, modern luxury or a minimalist design direction, we develop concepts that complement your property and personal style.',
        bullets: [
          'Clean architectural lines and balanced proportions.',
          'Neutral and contemporary colour palettes.',
          'Natural textures and carefully selected materials.',
          'Integrated and layered lighting.',
          'Custom furniture and built-in storage.',
          'Functional layouts and efficient space utilisation.',
        ],
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Turnkey interior design in Dubai',
    title: 'Your Interior Design Journey, Managed from Start to Finish',
    description:
      'With turnkey interior design in Dubai, clients can approach the design and project delivery process through a coordinated solution rather than managing every stage independently. Depending on the agreed project scope, our team coordinates design development, material specifications, custom joinery, procurement, site execution and finishing.',
    image: '/projects/dubai-hills/01.png',
    imageAlt: 'Completed modern residential interior at Dubai Hills by ZXI Interiors',
    bullets: [
      '01. Initial Consultation — property, design preferences, requirements and budget.',
      '02. Concept Development — overall visual direction, layout, palette and materials.',
      '03. Space Planning & Design Details — layouts, furniture, lighting and technical details.',
      '04. Material Selection & Customisation — finishes, furniture and custom-made elements.',
      '05. Execution & Coordination — coordinated project activities following approval.',
      '06. Finishing & Handover — completing agreed finishing works and reviewing before handover.',
    ],
    cta: { label: 'Discuss Your Turnkey Interior Project', href: '/contact' },
  },
  process: {
    eyebrow: 'Our interior design process',
    title: 'A structured design approach from idea to detail.',
    description:
      'Every project begins with understanding what the client wants to achieve. We follow a structured design approach to translate initial ideas into a practical and considered interior concept.',
    cta: { label: 'Start Your Interior Design Journey', href: '/contact' },
    steps: [
      {
        title: 'Understanding Your Vision',
        text: 'We discuss your preferred design style, property requirements, functional needs and expectations to establish a clear project brief.',
      },
      {
        title: 'Space Planning',
        text: 'We study the available space and develop layouts that consider movement, furniture placement, functionality and efficient utilisation.',
      },
      {
        title: 'Design Concepts & Visualisation',
        text: 'We develop design directions, colour schemes, material combinations and visual concepts to help you understand how the proposed interior will look.',
      },
      {
        title: 'Material & Furniture Selection',
        text: 'We consider materials, textures, lighting, furniture and customised elements that complement the overall design direction.',
      },
      {
        title: 'Design Development & Documentation',
        text: 'The selected concept is developed into the relevant drawings and specifications required for the agreed design scope and subsequent execution.',
      },
    ],
  },
  sectors: {
    eyebrow: 'Solutions for different spaces',
    title: 'Interior Design Solutions for Different Spaces',
    description:
      'Every property comes with its own opportunities and challenges. Our approach considers the purpose of the space, the people using it and the overall experience the interior should create.',
    items: [
      {
        title: 'Luxury Villas & Apartments',
        text: 'Create personalised living environments with considered layouts, custom furniture, lighting, material combinations and refined finishing details.',
      },
      {
        title: 'Offices & Workspaces',
        text: 'Develop professional work environments with practical layouts, functional workstations, meeting spaces and welcoming reception areas.',
      },
      {
        title: 'Retail Shops & Showrooms',
        text: 'Create engaging retail interiors with organised product displays, customised shelving, lighting and a cohesive brand experience.',
      },
      {
        title: 'Restaurants & Cafés',
        text: 'Develop inviting dining environments with carefully planned seating, lighting, materials and functional layouts.',
      },
      {
        title: 'Hospitality & Wellness Spaces',
        text: 'Create comfortable and distinctive environments that consider guest experience, brand identity and operational requirements.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Thoughtful design',
    title: 'Tailored to the Way You Live and Work',
    description:
      'A successful interior is not simply about selecting beautiful furniture or following the latest design trends. It is about understanding how people use a space and bringing together the right elements to make it comfortable, functional and visually cohesive.',
    lead: 'From the overall layout and colour palette to lighting, materials, furniture and customised details, every element contributes to the experience of the finished interior.',
    bullets: [
      'Designs That Reflect Your Personal Style — contemporary elegance, modern minimalism or a distinctive luxury aesthetic.',
      'Spaces Planned Around Everyday Functionality — movement, furniture placement, storage, lighting and space utilisation.',
      'Materials and Details That Bring Designs Together — textures, finishes, colours and lighting working in harmony.',
      'From Design Concepts to Real Spaces — design development, material specifications, customised joinery and fit-out execution.',
    ],
    cta: { label: 'Let’s Discuss Your Interior Design Vision', href: '/contact' },
  },
  projectsSection: {
    eyebrow: 'Portfolio',
    title: 'Explore Our Interior Design Projects in Dubai',
    items: [
      {
        title: 'City Walk',
        category: 'Residential',
        location: 'Dubai',
        image: '/interior-fitout/city-walk.webp',
        href: '/projects/city-walk',
        alt: 'Completed residential interior design at City Walk in Dubai',
        unoptimized: true,
      },
      {
        title: 'Gemma',
        category: 'Retail',
        location: 'Dubai Design District',
        image: '/interior-fitout/gemma.webp',
        href: '/projects/gemma',
        alt: 'Gemma jewellery boutique interior design in Dubai Design District',
        unoptimized: true,
      },
      {
        title: 'Plug Media',
        category: 'Commercial',
        location: 'Al Quoz, Dubai',
        image: '/interior-fitout/plug-media.webp',
        href: '/projects/plug-media',
        alt: 'Plug Media office interior design in Al Quoz, Dubai',
        unoptimized: true,
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Residential Interiors & Villa Fit-Out Services',
      subtitle: 'Discover our approach to personalised living spaces.',
      href: '/services/residential-interiors',
    },
    {
      title: 'Interior Design Packages',
      subtitle: 'Explore concept, 3D visualisation and execution packages.',
      href: '/packages',
    },
    {
      title: 'Interior Design & Fit-Out Services',
      subtitle: 'Learn more about the different project categories we undertake.',
      href: '/services',
    },
    {
      title: 'Completed Interior Design Projects',
      subtitle: 'See how concepts translate into residential and commercial spaces.',
      href: '/projects',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Interior Design Services in Dubai',
  faqSubtitle: 'Have more questions? Contact our team to discuss your interior project.',
  faqs: [
    {
      question: 'What do interior design services in Dubai include?',
      answer:
        'Interior design services can include initial consultations, concept development, space planning, layout design, 3D visualisation, material selection, lighting concepts, furniture selection and design documentation. The scope depends on the project requirements and selected package.',
    },
    {
      question: 'How much do interior design services cost in Dubai?',
      answer:
        'The cost depends on the property size, design complexity, number of spaces, level of detail, visualisation requirements and scope of services. Contact ZXI with your project details to discuss the available packages and receive a project-specific proposal.',
    },
    {
      question: 'What is modern interior design?',
      answer:
        'Modern interior design focuses on clean lines, balanced layouts, functional spaces, considered materials and a cohesive visual appearance. It can incorporate contemporary furniture, natural textures, integrated lighting and practical storage solutions.',
    },
    {
      question: 'What is turnkey interior design?',
      answer:
        'Turnkey interior design is an integrated approach in which design development and the required project delivery activities are coordinated under an agreed scope. Depending on the package, this can include design, material selection, fit-out execution and final handover.',
    },
    {
      question: 'Does ZXI provide residential and commercial interior design?',
      answer:
        'Yes. ZXI provides interior solutions for villas, apartments, offices, retail shops, restaurants, hospitality spaces and other residential and commercial environments.',
    },
    {
      question: 'Can I customise my interior design according to my preferences?',
      answer:
        'Yes. Interior concepts can be developed around your preferred style, colour palette, materials, furniture, lighting and functional requirements.',
    },
    {
      question: 'Does ZXI provide 3D interior design visualisation?',
      answer:
        'Interior design packages can include visualisation deliverables based on the selected scope. Contact our team to confirm the drawings and visualisation included in your project package.',
    },
    {
      question: 'Can ZXI handle both interior design and execution?',
      answer:
        'Yes. ZXI offers interior design and contracting capabilities. The design and execution scope can be discussed and defined according to your project requirements.',
    },
  ],
  closingCta: {
    eyebrow: 'Get started',
    title: 'Let’s Create a Space That Reflects Your Vision',
    description:
      'Whether you are designing a new home, upgrading your office or planning a commercial interior, ZXI Interiors & Contracting LLC is ready to understand your requirements and explore the right design approach.',
    primaryCta: { label: 'Request an Interior Design Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function InteriorDesignServicesDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
