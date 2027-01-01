import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/luxury-interior-design-dubai',
  breadcrumbLabel: 'Luxury Interior Design Dubai',
  serviceName: 'Luxury Interior Design in Dubai',
  seoTitle: 'Luxury Interior Design Dubai | ZXI Interiors',
  seoDescription:
    'Discover luxury interior design in Dubai with ZXI. Explore premium residential interiors, bespoke finishes and personalised home design solutions.',
  keywords: [
    'luxury interior design dubai',
    'luxury interiors dubai',
    'Premium Home Interior Design Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Luxury Interior Design Dubai – Refined Living, Designed Around You',
    lead: 'Luxury is reflected in the quality of materials, the balance of proportions, the attention given to details and the way a space makes you feel.',
    image: '/projects/elie-saab-meydan/02.JPG',
    imageAlt: 'Elie Saab Residence luxury interior design in Dubai by ZXI Interiors',
    primaryCta: { label: 'Discuss Your Luxury Interior Project', href: '/contact' },
    secondaryCta: { label: 'Explore Premium Packages', href: '/packages/premium' },
  },
  intro: {
    eyebrow: 'A different perspective on luxury living',
    title: 'Individuality, refined aesthetics and thoughtful functionality.',
    paragraphs: [
      'At ZXI Interiors & Contracting LLC, we approach luxury interior design in Dubai with an emphasis on individuality, refined aesthetics and thoughtful functionality. We develop residential interiors that bring architectural character, carefully selected finishes and personalised design elements together.',
      'Whether you are planning an elegant apartment, an expansive villa or a complete residential transformation, our aim is to create an environment that reflects your preferences and offers a distinctive living experience.',
    ],
  },
  solutions: {
    eyebrow: 'Where design meets distinction',
    title: 'The Details That Give a Home Its Character',
    description:
      'Exceptional interiors are created through a thoughtful combination of elements. The right materials, furniture, lighting and architectural features complement one another to establish a consistent design identity.',
    cta: { label: 'Explore Bespoke Interior Possibilities', href: '/contact' },
    items: [
      {
        title: 'Statement Spaces with Individual Character',
        text: 'Feature walls, distinctive ceiling treatments, architectural elements and carefully positioned decorative features create focal points without overwhelming the interior.',
      },
      {
        title: 'Materials That Define the Experience',
        text: 'Natural stone, premium wood finishes, glass, metal accents and carefully coordinated surfaces bring depth, texture and sophistication to residential interiors.',
      },
      {
        title: 'Lighting with Purpose and Atmosphere',
        text: 'Layered lighting, decorative fixtures and architectural illumination help establish different moods while highlighting important interior features.',
      },
      {
        title: 'Furniture Selected with Intention',
        text: 'Furniture complements the proportions of the room, supports comfortable living and contributes to the overall design direction.',
      },
      {
        title: 'Bespoke Details That Make a Difference',
        text: 'Custom wardrobes, cabinetry, wall panelling, shelving and other joinery elements allow the interior to be developed around the property’s dimensions and individual requirements.',
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Premium home interior design Dubai',
    title: 'Made Personal, Never Standard',
    description:
      'A premium interior should reflect the people who live in it. It considers the homeowner’s preferences, the property’s architectural character and the way different spaces are used so the final concept feels personal, cohesive and appropriate for the home.',
    image: '/packages/premium-residential.jpeg',
    imageAlt: 'Premium residential luxury interior finish in Dubai by ZXI Interiors',
    bullets: [
      'Contemporary luxury with clean lines and balanced detailing.',
      'Modern classic interiors with elegant proportions and timeless finishes.',
      'Minimalist residential spaces with understated materials and carefully selected furniture.',
      'Warm contemporary interiors combining natural textures and sophisticated colour palettes.',
      'Individualised interiors featuring bespoke joinery and distinctive architectural details.',
    ],
    cta: { label: 'Find Your Interior Design Direction', href: '/contact' },
  },
  process: {
    eyebrow: 'From concept to reality',
    title: 'Bringing a Premium Interior Concept into Reality',
    description:
      'A well-developed design needs careful coordination to translate the intended appearance into a completed interior.',
    cta: { label: 'Start Your Premium Interior Project', href: '/contact' },
    steps: [
      {
        title: 'Understanding Your Vision',
        text: 'Discussing your preferred aesthetic, lifestyle, property characteristics and expectations for the completed interior.',
      },
      {
        title: 'Developing the Design Concept',
        text: 'Establishing the visual direction through layouts, design details, material concepts and relevant design visualisations.',
      },
      {
        title: 'Selecting Materials and Finishes',
        text: 'Considering surfaces, colours, textures, furniture finishes and other elements that contribute to the overall interior.',
      },
      {
        title: 'Customising Interior Elements',
        text: 'Developing bespoke furniture, cabinetry, wardrobes, wall features and other joinery according to the design requirements.',
      },
      {
        title: 'Fit-Out and Project Coordination',
        text: 'Coordinating relevant interior works, installations and finishing activities where included in the agreed scope.',
      },
      {
        title: 'Final Interior Detailing',
        text: 'Bringing the different elements together to achieve a consistent and considered residential environment.',
      },
    ],
  },
  sectors: {
    eyebrow: 'Luxury interiors Dubai',
    title: 'Every Detail Has a Place',
    description:
      'A premium home should feel considered from the moment you enter. Our approach considers how the character of the home develops from one area to another.',
    items: [
      {
        title: 'The Entrance',
        text: 'A distinctive entrance establishes the design language of the property through selected materials, statement lighting, feature walls and refined detailing.',
      },
      {
        title: 'The Living Experience',
        text: 'Living and family areas combine comfortable furniture, balanced proportions, architectural features and carefully coordinated finishes for everyday life and entertaining.',
      },
      {
        title: 'Private Retreats',
        text: 'Bedrooms and private areas are designed with a more personal atmosphere through customised wardrobes, upholstered features, soft lighting and considered material combinations.',
      },
      {
        title: 'The Dining Setting',
        text: 'Dining spaces become an extension of the home’s overall character through distinctive furniture, lighting arrangements and coordinated finishes.',
      },
      {
        title: 'Bathrooms and Personal Spaces',
        text: 'Carefully selected surfaces, vanity units, mirrors, fittings and lighting create a refined environment that balances appearance with everyday convenience.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Craft & livability',
    title: 'The Difference Is in the Details',
    description:
      'The quality of a residential interior is often revealed through elements that are easy to overlook: the alignment of wall panels, the transition between flooring materials, the proportions of custom cabinetry and the relationship between lighting and furniture.',
    lead: 'Beyond beautiful interiors, a premium home supports everyday living just as much as it creates a visual impression.',
    bullets: [
      'Storage integrated seamlessly without disrupting the design.',
      'Furniture proportioned to complement the available space.',
      'Lighting designed to respond to different activities and moods.',
      'Room arrangements planned around the homeowner’s everyday routines.',
    ],
    note: 'Materials, finishes, furniture and customised joinery are selected to complement one another and maintain consistency throughout the interior.',
    cta: { label: 'Plan Your Premium Residential Interior', href: '/contact' },
  },
  projectsSection: {
    eyebrow: 'Residential portfolio',
    title: 'Discover the ZXI Approach to Residential Interiors',
    items: [
      {
        title: 'Elie Saab Residence',
        category: 'Residential',
        location: 'Meydan, Dubai',
        image: '/projects/elie-saab-meydan/02.JPG',
        href: '/projects/elie-saab-meydan',
        alt: 'Elie Saab Residence luxury interior design in Meydan, Dubai',
      },
      {
        title: 'Mrs. Najia Bibi',
        category: 'Residential',
        location: 'Dubai',
        image: '/projects/mrs-najia-bibi/01.jpg',
        href: '/projects/mrs-najia-bibi',
        alt: 'Mrs. Najia Bibi luxury residential interior in Dubai',
      },
      {
        title: 'Dubai Hills',
        category: 'Residential',
        location: 'Dubai Hills',
        image: '/projects/dubai-hills/01.png',
        href: '/projects/dubai-hills',
        alt: 'Dubai Hills modern luxury residential interior design',
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Residential Interior Design Services',
      subtitle: 'Learn more about our approach to residential spaces.',
      href: '/services/residential-interiors',
    },
    {
      title: 'Premium Residential Packages',
      subtitle: 'Explore curated residential fit-out tiers and finishes.',
      href: '/packages/premium',
    },
    {
      title: 'Villa Interior Design Dubai',
      subtitle: 'Discover complete modern villa interior solutions.',
      href: '/villa-interior-design-dubai',
    },
    {
      title: 'Our Completed Projects',
      subtitle: 'Explore different residential design approaches across Dubai.',
      href: '/projects',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Luxury Interior Design in Dubai',
  faqSubtitle: 'Have more questions? Contact ZXI to discuss your premium residential project.',
  faqs: [
    {
      question: 'What does luxury interior design in Dubai include?',
      answer:
        'Luxury interior design can include concept development, space planning, premium material selection, customised furniture, bespoke joinery, architectural detailing, lighting design and coordinated interior finishes. The scope depends on the property and homeowner’s requirements.',
    },
    {
      question: 'What makes luxury interiors different from standard residential interiors?',
      answer:
        'Luxury interiors place particular emphasis on design individuality, material quality, proportions, detailing and customised elements. The objective is to develop a cohesive environment that reflects the homeowner’s preferences rather than relying on standard design solutions.',
    },
    {
      question: 'How much does luxury interior design cost in Dubai?',
      answer:
        'The cost depends on the property size, design complexity, material selection, furniture, customised joinery and the extent of the interior works. A project-specific assessment is required to prepare an accurate proposal.',
    },
    {
      question: 'Can you create a personalised luxury interior for an existing home?',
      answer:
        'Yes. An existing property can be redesigned around your preferred style, functional requirements and available space. The scope may include selected interior upgrades or a more extensive residential transformation.',
    },
    {
      question: 'What styles are popular for luxury interiors in Dubai?',
      answer:
        'Contemporary luxury, modern classic, minimalist and warm contemporary styles are among the design directions homeowners may consider. The most suitable approach depends on personal preferences and the property’s architectural character.',
    },
    {
      question: 'Can premium furniture and customised joinery be incorporated?',
      answer:
        'Yes. Furniture, wardrobes, cabinetry, storage units and other joinery elements can be considered as part of the interior design, based on the project’s requirements and agreed scope.',
    },
    {
      question: 'Do you provide design and fit-out solutions together?',
      answer:
        'Design and fit-out requirements can be coordinated together where included in the agreed project scope. The responsibilities, technical requirements and execution arrangements should be established during project planning.',
    },
    {
      question: 'How long does a luxury residential interior project take?',
      answer:
        'The timeline depends on the property size, design development, material selection, customisation, approvals and execution requirements. A project schedule can be determined after reviewing the scope.',
    },
  ],
  closingCta: {
    eyebrow: 'Bespoke living',
    title: 'Your Home Deserves a Design That Feels Truly Yours',
    description:
      'If you are planning a new residential interior or looking to transform your existing property, ZXI Interiors & Contracting LLC is ready to discuss your requirements and explore a suitable approach for your project.',
    primaryCta: { label: 'Request a Luxury Interior Design Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function LuxuryInteriorDesignDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
