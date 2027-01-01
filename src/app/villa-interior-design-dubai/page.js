import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/villa-interior-design-dubai',
  breadcrumbLabel: 'Villa Interior Design Dubai',
  serviceName: 'Villa Interior Design in Dubai',
  seoTitle: 'Villa Interior Design Dubai | ZXI Interiors & Contracting',
  seoDescription:
    'Explore villa interior design in Dubai with ZXI. Discover personalised modern villa interiors, customised finishes and residential design solutions.',
  keywords: [
    'villa interior design dubai',
    'dubai villa interior design',
    'Modern Villa Design Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Villa Interior Design Dubai – Create a Home That Reflects Your Lifestyle',
    lead: 'A villa should feel like your own. We look beyond individual rooms and consider how the entire home comes together—from welcoming entrances and living rooms to private bedrooms and functional kitchens.',
    image: '/services/turnkey-premium-villa-exterior.webp',
    imageAlt: 'Modern luxury villa exterior and residential architecture in Dubai by ZXI Interiors',
    primaryCta: { label: 'Let’s Discuss Your Villa Interior', href: '/contact' },
    secondaryCta: { label: 'Explore Villa Packages', href: '/packages/residential-villa' },
  },
  intro: {
    eyebrow: 'A villa should feel like your own',
    title: 'Every space connected and thoughtfully designed.',
    paragraphs: [
      'Your villa should be a home that reflects your personality, preferences and way of life. At ZXI Interiors & Contracting LLC, we approach villa interior design in Dubai by looking beyond individual rooms and considering how the entire home comes together.',
      'Whether you are moving into a new villa, transforming an existing property or planning a complete interior upgrade, we develop design solutions around your vision, the character of your home and your requirements.',
    ],
  },
  solutions: {
    eyebrow: 'The art of making every room feel right',
    title: 'Villa Interior Design for Every Area',
    description:
      'A well-designed villa offers a natural connection between its different spaces. The materials, colours, furniture and architectural details complement one another while allowing every room to serve its own purpose.',
    cta: { label: 'Explore Interior Possibilities for Your Villa', href: '/contact' },
    items: [
      {
        title: 'Living Rooms That Bring Everyone Together',
        text: 'We consider furniture arrangements, lighting, wall treatments and decorative features to create an inviting environment for family time and entertaining guests.',
      },
      {
        title: 'Bedrooms Designed Around Comfort',
        text: 'From the selection of calming colours to customised wardrobes, headboards and lighting, bedroom interiors are developed to create a comfortable and personal retreat.',
      },
      {
        title: 'Kitchens That Balance Style and Everyday Use',
        text: 'Careful consideration of storage, work surfaces, cabinetry, lighting and movement so the design complements the overall villa while supporting daily activities.',
      },
      {
        title: 'Bathrooms with a Refined Finish',
        text: 'Material combinations, sanitary fittings, vanity units, mirrors and lighting all contribute to a cohesive bathroom environment.',
      },
      {
        title: 'Entrance Areas That Set the Tone',
        text: 'Feature walls, lighting, flooring and selected decorative elements introduce the interior character of your villa and create a distinctive first impression.',
      },
      {
        title: 'Staircases and Connecting Spaces',
        text: 'Hallways, staircases and transitional areas feel like an intentional part of the overall design rather than overlooked spaces.',
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Modern villa design in Dubai',
    title: 'What Defines a Modern Villa in Dubai?',
    description:
      'Some homeowners prefer clean architectural lines and understated finishes, while others favour warm natural textures, contemporary luxury or a more expressive combination of materials. The final direction is shaped around your preferences rather than following a single design trend.',
    image: '/packages/residential-villa.jpeg',
    imageAlt: 'Modern villa living room interior design in Dubai by ZXI Interiors',
    bullets: [
      'Contemporary layouts: Open and well-connected spaces that support comfortable movement.',
      'Material combinations: Natural stone, wood finishes, glass, metal and other carefully selected materials.',
      'Lighting concepts: A combination of ambient, decorative and functional lighting.',
      'Custom furniture: Furniture and joinery designed to complement the proportions and character of each room.',
      'Colour coordination: Balanced palettes that establish a consistent atmosphere throughout the villa.',
      'Architectural detailing: Wall features, ceiling treatments, decorative elements and finishes that add character.',
    ],
    cta: { label: 'Discover Your Villa Design Style', href: '/contact' },
  },
  process: {
    eyebrow: 'Project scope',
    title: 'What Goes Into a Villa Interior Design Project?',
    description:
      'Creating a cohesive villa interior involves several design considerations, from understanding the property to developing the details that bring the concept together.',
    cta: { label: 'Start Planning Your Villa Interior', href: '/contact' },
    steps: [
      {
        title: 'Understanding the Property and Your Requirements',
        text: 'Reviewing the villa, its existing features, your preferences and the intended use of different spaces.',
      },
      {
        title: 'Space Planning and Design Development',
        text: 'Considering room arrangements, furniture positioning, circulation and the relationship between different areas.',
      },
      {
        title: 'Material and Finish Selection',
        text: 'Selecting suitable flooring, wall finishes, surfaces, colours and other materials that complement the design direction.',
      },
      {
        title: 'Furniture and Custom Joinery',
        text: 'Planning furniture, wardrobes, storage units, cabinetry and other customised interior elements.',
      },
      {
        title: 'Lighting and Interior Detailing',
        text: 'Developing lighting arrangements and decorative details that contribute to the character and functionality of each space.',
      },
      {
        title: 'Interior Execution and Coordination',
        text: 'Where included in the agreed scope, coordinating the relevant fit-out activities and finishing elements to bring the design into the physical space.',
      },
    ],
  },
  sectors: {
    eyebrow: 'Personal approach',
    title: 'A More Personal Approach to Villa Interiors',
    description:
      'Your home should not look like a showroom designed around someone else’s preferences. It should reflect the way you live, the details you appreciate and the atmosphere you want to create.',
    items: [
      {
        title: 'Your Preferred Design Direction',
        text: 'Whether you appreciate contemporary, minimalist, modern classic or a more luxurious interior style, the design reflects your personal taste.',
      },
      {
        title: 'The Way You Use Your Home',
        text: 'Family routines, entertaining guests, privacy and everyday activities all influence how different areas are planned.',
      },
      {
        title: 'The Character of Your Property',
        text: 'The villa’s architecture, room proportions, natural light and existing features influence the design possibilities.',
      },
      {
        title: 'The Details You Want to Include',
        text: 'Custom wardrobes, feature walls, decorative lighting, bespoke furniture and selected finishes give the interior a more individual character.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Transforming an existing villa',
    title: 'Start with a New Perspective',
    description:
      'Sometimes a villa needs more than a few decorative changes. A villa renovation provides an opportunity to reconsider the existing layout, finishes and interior features.',
    lead: 'Depending on the property and project scope, the work may include:',
    bullets: [
      'Updating living and dining areas.',
      'Redesigning bedroom interiors and wardrobes.',
      'Renovating kitchens and bathrooms.',
      'Replacing flooring, ceilings and wall finishes.',
      'Introducing customised furniture and joinery.',
      'Improving lighting and decorative features.',
      'Refreshing the overall interior style of the property.',
    ],
    note: 'Every renovation requires consideration of the existing condition, proposed design and relevant technical requirements.',
    cta: { label: 'Discuss Your Villa Renovation', href: '/villa-renovation-dubai' },
  },
  projectsSection: {
    eyebrow: 'Residential portfolio',
    title: 'Explore Residential Spaces by ZXI',
    items: [
      {
        title: 'Mr. Khalid',
        category: 'Residential',
        location: 'Dubai',
        image: '/projects/mr-khalid/01.webp',
        href: '/projects/mr-khalid',
        alt: 'Mr. Khalid villa interior design project in Dubai',
      },
      {
        title: 'ELORA THE VALLEY',
        category: 'Villa Residential Project',
        location: 'Dubai',
        image: '/projects/elora-the-valley/1.png',
        href: '/projects/elora-the-valley',
        alt: 'Elora The Valley villa residential interior design in Dubai',
      },
      {
        title: 'MBR Kitchen',
        category: 'Residential',
        location: 'MBR City, Dubai',
        image: '/projects/mbr-kitchen/01.jpg',
        href: '/projects/mbr-kitchen',
        alt: 'MBR Kitchen custom residential kitchen interior in Dubai',
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Residential Interior Design Services',
      subtitle: 'Learn more about our residential design solutions.',
      href: '/services/residential-interiors',
    },
    {
      title: 'Villa Renovation Dubai',
      subtitle: 'Transform your existing villa layout and interiors.',
      href: '/villa-renovation-dubai',
    },
    {
      title: 'Luxury Interior Design Dubai',
      subtitle: 'Explore bespoke finishes and refined residential living.',
      href: '/luxury-interior-design-dubai',
    },
    {
      title: 'Our Projects',
      subtitle: 'See different approaches to residential and commercial interiors.',
      href: '/projects',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Villa Interior Design in Dubai',
  faqSubtitle: 'Have a question about your villa? Speak with the ZXI team.',
  faqs: [
    {
      question: 'What does villa interior design in Dubai include?',
      answer:
        'Villa interior design can include space planning, living room and bedroom design, kitchen and bathroom interiors, furniture selection, custom joinery, lighting, material selection and decorative detailing. The scope depends on the property and homeowner’s requirements.',
    },
    {
      question: 'How much does villa interior design cost in Dubai?',
      answer:
        'The cost depends on the villa size, number of rooms, design requirements, materials, furniture, custom joinery and overall project scope. A project-specific assessment is needed to prepare an accurate proposal.',
    },
    {
      question: 'Can you create a modern villa design in Dubai?',
      answer:
        'Yes. Modern villa design can incorporate contemporary layouts, clean architectural lines, carefully selected materials, customised furniture and coordinated lighting. The design direction can be adapted to your preferences and property.',
    },
    {
      question: 'Can the villa interior be customised according to my preferences?',
      answer:
        'Yes. The design can be developed around your preferred colours, materials, furniture styles, room requirements and overall lifestyle.',
    },
    {
      question: 'Do you provide interior design for both new and existing villas?',
      answer:
        'Villa interior design solutions can be considered for new properties as well as existing homes that require interior improvements or renovation, depending on the project scope.',
    },
    {
      question: 'Can you design the entire villa rather than individual rooms?',
      answer:
        'Yes. A complete villa interior design approach considers the relationship between the living areas, bedrooms, kitchen, bathrooms, entrance and other spaces to create a cohesive overall interior.',
    },
    {
      question: 'What design styles are suitable for villas in Dubai?',
      answer:
        'Popular design directions include contemporary, modern minimalist, modern classic, luxury contemporary and other personalised styles. The most suitable approach depends on the villa’s architecture and the homeowner’s preferences.',
    },
    {
      question: 'Do you provide villa interior design and fit-out services?',
      answer:
        'Design and fit-out requirements can be considered together depending on the agreed scope. The project requirements, technical works and execution responsibilities should be established before the work begins.',
    },
  ],
  closingCta: {
    eyebrow: 'Start your villa project',
    title: 'Let’s Create a Villa That Feels Like Home',
    description:
      'Planning a new villa interior or thinking about transforming your existing home? Tell us about your property, your preferred design direction and the changes you have in mind.',
    primaryCta: { label: 'Request a Villa Interior Design Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function VillaInteriorDesignDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
