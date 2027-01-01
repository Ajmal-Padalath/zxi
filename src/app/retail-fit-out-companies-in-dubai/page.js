import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/retail-fit-out-companies-in-dubai',
  breadcrumbLabel: 'Retail Fit Out Companies in Dubai',
  serviceName: 'Retail Fit-Out & Commercial Retail Interior Design in Dubai',
  seoTitle: 'Retail Fit Out Companies in Dubai | ZXI Interiors',
  seoDescription:
    'Looking for retail fit out companies in Dubai? ZXI provides commercial retail interior design and retail shop renovation solutions.',
  keywords: [
    'Retail fit out companies in Dubai',
    'Commercial Retail Interior Design Dubai',
    'Retail Shop Renovation Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Retail Fit Out Companies in Dubai for Complete Store Solutions',
    lead: 'Retail spaces that bring your brand to life. At ZXI Interiors & Contracting LLC, we develop retail interiors that combine creative design, practical layouts and quality finishes for boutiques, showrooms and store renovations.',
    image: '/projects/gemma/01.jpg',
    imageAlt: 'Gemma luxury retail boutique fit-out in Dubai Design District by ZXI Interiors',
    primaryCta: { label: 'Discuss Your Retail Project', href: '/contact' },
    secondaryCta: { label: 'Explore Retail Packages', href: '/packages/retail-shops' },
  },
  intro: {
    eyebrow: 'Retail spaces',
    title: 'Retail Spaces That Bring Your Brand to Life',
    paragraphs: [
      'Choosing the right retail fit out company in Dubai is an important step in creating a store that attracts customers and supports your business. A thoughtfully designed retail environment goes beyond product displays to create a memorable customer experience. It communicates your brand identity, creates a welcoming shopping environment and makes it easier for customers to explore what you offer.',
      'Whether you are planning a new boutique, opening a showroom or upgrading an existing store, our team works to create a retail environment that reflects your business and its requirements—from the initial design concept to the final interior details.',
    ],
  },
  solutions: {
    eyebrow: 'Commercial retail interior design',
    title: 'Built Around Your Brand',
    description:
      'Our commercial retail interior design in Dubai focuses on creating environments that make your brand recognisable while providing customers with a comfortable and engaging shopping experience.',
    cta: { label: 'Explore Retail Interior Design Solutions', href: '/contact' },
    items: [
      {
        title: 'Brand-focused interiors',
        text: 'Colours, textures and design features that reflect your business identity.',
      },
      {
        title: 'Product presentation',
        text: 'Display counters, shelving and feature areas that make products more visible and accessible.',
      },
      {
        title: 'Customer-friendly layouts',
        text: 'Store arrangements that support convenient movement and product discovery.',
      },
      {
        title: 'Lighting and ambience',
        text: 'Lighting solutions that enhance product presentation and establish the right atmosphere.',
      },
      {
        title: 'Functional spaces',
        text: 'Checkout counters, storage areas and staff facilities planned around daily operations.',
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Retail shop renovation in Dubai',
    title: 'Give Your Store a New Direction',
    description:
      'An existing retail space may need more than a fresh coat of paint to meet changing business requirements. Our retail shop renovation in Dubai solutions are developed around the condition of your existing space, your brand direction and your operational requirements.',
    image: '/packages/retail-shops.jpeg',
    imageAlt: 'Modern commercial retail shop interior and shelving fit-out in Dubai',
    bullets: [
      'Reorganising the existing store layout.',
      'Updating flooring, ceilings and wall finishes.',
      'Improving lighting and product display areas.',
      'Installing customised counters, shelving and joinery.',
      'Refreshing the store’s interior appearance to reflect your current brand.',
      'Improving customer circulation and functional areas.',
      'Upgrading selected interior features for a more contemporary look.',
    ],
    cta: { label: 'Discuss Your Retail Renovation', href: '/contact' },
  },
  process: {
    eyebrow: 'Project scope',
    title: 'What Does a Retail Fit-Out Project Involve?',
    description:
      'A retail fit-out brings together several elements to transform an empty or existing commercial unit into a functional retail environment. The exact scope depends on the project, design and site requirements.',
    cta: { label: 'Get Started with Your Retail Fit-Out', href: '/contact' },
    steps: [
      {
        title: 'Space Planning and Store Layout',
        text: 'Planning the available area to accommodate product displays, customer movement, checkout points and operational requirements.',
      },
      {
        title: 'Interior Finishes and Materials',
        text: 'Selecting and installing suitable flooring, wall finishes, ceilings and other materials to complement the retail design.',
      },
      {
        title: 'Custom Joinery and Display Units',
        text: 'Developing counters, shelving, storage units and product displays according to the store’s layout and requirements.',
      },
      {
        title: 'Lighting and Electrical Works',
        text: 'Planning lighting and electrical provisions to support product presentation and everyday store operations.',
      },
      {
        title: 'MEP and Related Works',
        text: 'Coordinating relevant mechanical, electrical and plumbing works according to the agreed project scope.',
      },
      {
        title: 'Final Finishing and Installation',
        text: 'Bringing the different interior elements together to prepare the retail space for its intended use.',
      },
    ],
  },
  sectors: {
    eyebrow: 'Retail sectors',
    title: 'Retail Fit-Out Solutions for Different Types of Stores',
    description:
      'A fashion boutique, beauty shop and electronics showroom each require a different approach to interior design and fit-out. ZXI provides customised retail fit-out solutions for different commercial environments.',
    items: [
      {
        title: 'Fashion and Lifestyle Stores',
        text: 'Create an inviting shopping environment with organised clothing displays, customised shelving, fitting rooms and interiors that reflect your brand personality.',
      },
      {
        title: 'Beauty and Cosmetics Stores',
        text: 'Highlight your products through carefully planned display counters, mirrors, feature lighting and coordinated interior finishes.',
      },
      {
        title: 'Electronics and Technology Showrooms',
        text: 'Develop a clean and functional environment with dedicated product displays, demonstration counters and convenient customer circulation.',
      },
      {
        title: 'Furniture and Home Décor Showrooms',
        text: 'Present products in thoughtfully arranged settings that help customers explore different furniture collections, materials and interior styles.',
      },
      {
        title: 'Specialty Shops and Boutiques',
        text: 'Give your business a distinctive character through customised layouts, unique display features and carefully selected finishes.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Operational design',
    title: 'Creating Retail Interiors That Work for Your Business',
    description:
      'A successful retail interior needs to support both the customer experience and the everyday activities of your business.',
    lead: 'The placement of display units, the flow between different sections, the accessibility of products and the arrangement of checkout areas all contribute to how effectively a store functions.',
    note: 'At ZXI, we consider these practical details alongside the overall design direction. Our approach is to create retail environments where the visual identity of your brand and the requirements of your business come together.',
    cta: { label: 'Plan Your Store Fit-Out with ZXI', href: '/contact' },
  },
  projectsSection: {
    eyebrow: 'Retail portfolio',
    title: 'Completed Retail Interior & Fit-Out Projects',
    items: [
      {
        title: 'Gemma',
        category: 'Retail',
        location: 'Dubai Design District',
        image: '/interior-fitout/gemma.webp',
        href: '/projects/gemma',
        alt: 'Gemma jewellery boutique interior fit-out in Dubai Design District',
        unoptimized: true,
      },
      {
        title: 'Nora',
        category: 'Retail',
        location: 'Dubai Design District',
        image: '/projects/nora/01.jpg',
        href: '/projects/nora',
        alt: 'Nora fashion boutique interior fit-out in Dubai Design District',
      },
      {
        title: 'Braschi',
        category: 'Retail',
        location: 'Dubai',
        image: '/projects/braschi/01.jpg',
        href: '/projects/braschi',
        alt: 'Braschi luxury retail store interior fit-out in Dubai',
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Interior Design and Fit-Out Services',
      subtitle: 'Explore our full suite of commercial and residential services.',
      href: '/services',
    },
    {
      title: 'Retail Shop Fit-Out Package',
      subtitle: 'View starting scope details for retail stores and showrooms.',
      href: '/packages/retail-shops',
    },
    {
      title: 'Completed Projects',
      subtitle: 'Discover different design approaches across completed spaces.',
      href: '/projects',
    },
    {
      title: 'Get in Touch',
      subtitle: 'Speak with our team about your new store or renovation.',
      href: '/contact',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Retail Fit-Out in Dubai',
  faqSubtitle: 'Have more questions about your retail project? Contact ZXI to discuss your requirements.',
  faqs: [
    {
      question: 'How do I choose the right retail fit out company in Dubai?',
      answer:
        'Look for a company that understands your retail concept, space requirements, design expectations and project scope. Reviewing previous work and discussing the proposed approach can help you assess whether the company is suitable for your project.',
    },
    {
      question: 'What does commercial retail interior design in Dubai include?',
      answer:
        'Commercial retail interior design can include space planning, store layouts, product display arrangements, lighting concepts, material selection, customised counters and interior detailing. The scope depends on the business and the type of retail space.',
    },
    {
      question: 'How much does a retail shop fit-out cost in Dubai?',
      answer:
        'The cost depends on the store size, design complexity, material selection, finishes and technical requirements. A site assessment and a clear project scope help determine a more accurate quotation.',
    },
    {
      question: 'Do you provide retail shop renovation in Dubai?',
      answer:
        'Retail shop renovation can include updating existing layouts, flooring, ceilings, lighting, display units, counters and other interior features according to the condition of the space and the business requirements.',
    },
    {
      question: 'Can you customise the retail interior to match our brand?',
      answer:
        'Yes. Design elements such as colours, materials, lighting, display units, counters and custom joinery can be considered to create an interior that reflects your brand identity.',
    },
    {
      question: 'How long does a retail fit-out project take?',
      answer:
        'The timeline depends on the size of the retail unit, design requirements, approvals, material availability and the overall project scope. A suitable project schedule can be established after reviewing the requirements.',
    },
  ],
  closingCta: {
    eyebrow: 'Start your store project',
    title: 'Take Your Retail Space from Concept to Reality',
    description:
      'Planning a new store, expanding your retail business or considering a renovation? Let’s discuss your requirements and explore how your retail space can be developed around your business goals.',
    primaryCta: { label: 'Request a Retail Fit-Out Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function RetailFitOutCompaniesDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
