import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/restaurant-interior-design-dubai',
  breadcrumbLabel: 'Restaurant Interior Design Dubai',
  serviceName: 'Restaurant Interior Design & F&B Fit-Out in Dubai',
  seoTitle: 'Restaurant Interior Design Dubai | ZXI Interiors',
  seoDescription:
    'Looking for restaurant interior design in Dubai? ZXI offers F&B interior design and restaurant fit-out solutions for cafés and dining spaces.',
  keywords: [
    'Restaurant Interior Design Dubai',
    'Restaurant Fit-Out Company Dubai',
    'F&B Interior Design Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Restaurant Interior Design Dubai – Spaces That Make Every Dining Experience Special',
    lead: 'Where great food meets thoughtful interior design. We create restaurant, café and F&B interiors that balance visual appeal, customer comfort, brand identity and everyday operational needs.',
    image: '/services/hospitality-five-star-lounge-clean-v2.webp',
    imageAlt: 'Hospitality lounge and restaurant interior design in Dubai by ZXI Interiors',
    primaryCta: { label: 'Discuss Your Restaurant Interior Project', href: '/contact' },
    secondaryCta: { label: 'Explore F&B Fit-Out Package', href: '/packages/fb-shops' },
  },
  intro: {
    eyebrow: 'F&B interior design',
    title: 'Where Great Food Meets Thoughtful Interior Design',
    paragraphs: [
      'A restaurant is not defined by its menu alone. The atmosphere, seating arrangement, lighting and overall environment all contribute to how customers experience a dining space.',
      'At ZXI Interiors & Contracting LLC, we create restaurant interiors that bring together visual appeal, customer comfort and practical functionality. Whether you are opening a new restaurant, developing a café or refreshing an existing dining space, we work to create interiors that give your business a distinctive identity.',
    ],
  },
  solutions: {
    eyebrow: 'Dining atmosphere',
    title: 'Design an Atmosphere Your Customers Want to Experience',
    description:
      'The right interior can influence how customers feel from the moment they enter a restaurant. Our F&B interior design in Dubai considers the different elements that shape the customer experience.',
    cta: { label: 'Explore F&B Interior Design Possibilities', href: '/contact' },
    items: [
      {
        title: 'A Strong Visual Identity',
        text: 'Interior colours, materials, textures and decorative features can help communicate the personality of your restaurant and create a recognisable brand environment.',
      },
      {
        title: 'Comfortable Dining Arrangements',
        text: 'Seating layouts should make customers feel comfortable while allowing suitable movement between tables and service areas.',
      },
      {
        title: 'Lighting That Sets the Mood',
        text: 'Lighting can help establish the character of a restaurant, from relaxed café settings to refined dining environments. The arrangement should also support visibility and everyday operations.',
      },
      {
        title: 'Materials and Finishes',
        text: 'Flooring, wall treatments, furniture finishes and decorative details should complement the design concept while considering the demands of a busy food and beverage environment.',
      },
      {
        title: 'A Memorable First Impression',
        text: 'Reception counters, entrance features and waiting areas help introduce customers to the restaurant’s atmosphere before they reach their tables.',
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Restaurant renovation',
    title: 'Planning a Restaurant Renovation? Give Your Space a Fresh Identity',
    description:
      'An established restaurant may need an interior update as its brand, menu or customer expectations evolve. The renovation approach takes into account the existing condition of the space, the proposed design and the operational needs of the restaurant.',
    image: '/packages/fb-shops.jpeg',
    imageAlt: 'Café and restaurant interior fit-out by ZXI Interiors in Dubai',
    bullets: [
      'Updating dining area layouts and seating arrangements.',
      'Refreshing flooring, ceilings and wall finishes.',
      'Reworking reception and service counters.',
      'Introducing new lighting and decorative features.',
      'Updating furniture and customised joinery.',
      'Improving the organisation of customer-facing areas.',
      'Refreshing the interior to align with an updated brand identity.',
    ],
    cta: { label: 'Discuss Your Restaurant Renovation', href: '/contact' },
  },
  process: {
    eyebrow: 'Restaurant fit-out company Dubai',
    title: 'From Interior Concept to Dining Space',
    description:
      'Turning a restaurant design into a functioning establishment requires coordination between customer-facing areas, kitchen operations, service circulation and supporting facilities.',
    cta: { label: 'Discuss Your Restaurant Fit-Out Requirements', href: '/contact' },
    steps: [
      {
        title: 'Dining Area Development',
        text: 'Creating seating arrangements, table layouts and interior features that support the intended dining experience.',
      },
      {
        title: 'Restaurant Counters and Custom Joinery',
        text: 'Developing reception counters, service counters, display units, shelving and customised furniture.',
      },
      {
        title: 'Kitchen and Service Area Planning',
        text: 'Considering the layout of kitchen and supporting areas in coordination with the operational requirements and relevant specialists.',
      },
      {
        title: 'Flooring, Ceilings and Wall Finishes',
        text: 'Selecting and installing suitable finishes that complement the restaurant concept and intended use of the space.',
      },
      {
        title: 'Lighting and Electrical Works',
        text: 'Coordinating lighting features and electrical provisions for dining, kitchen and service areas according to project requirements.',
      },
      {
        title: 'MEP and Related Works',
        text: 'Coordinating relevant mechanical, electrical and plumbing works as required by the approved design and project scope.',
      },
      {
        title: 'Final Finishing and Installation',
        text: 'Bringing the different interior components together to prepare the restaurant space for its intended use.',
      },
    ],
  },
  sectors: {
    eyebrow: 'F&B concepts',
    title: 'Different F&B Concepts Need Different Interior Approaches',
    description:
      'A fine-dining restaurant, neighbourhood café and quick-service outlet each have different customer expectations and operational requirements. Their interiors should reflect these differences.',
    items: [
      {
        title: 'Restaurants and Fine-Dining Spaces',
        text: 'Create an inviting dining atmosphere with considered seating arrangements, feature lighting, coordinated finishes and distinctive interior details.',
      },
      {
        title: 'Cafés and Coffee Shops',
        text: 'Develop comfortable spaces where customers can relax, meet or work, with practical counter arrangements and thoughtfully planned seating.',
      },
      {
        title: 'Casual Dining and Quick-Service Restaurants',
        text: 'Focus on efficient layouts, accessible ordering counters, convenient seating and a clear connection between customer and service areas.',
      },
      {
        title: 'Bakeries and Dessert Shops',
        text: 'Present food products through attractive display counters, suitable lighting, organised service areas and coordinated interior finishes.',
      },
      {
        title: 'Food Courts and Food Outlets',
        text: 'Make effective use of compact spaces through functional counters, organised customer areas and distinctive visual features.',
      },
      {
        title: 'Bars and Lounge Areas',
        text: 'Create a particular atmosphere through furniture selection, lighting, material combinations and carefully planned seating arrangements.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Operational details',
    title: 'The Details Behind a Well-Planned F&B Interior',
    description:
      'A successful restaurant interior needs to look inviting while supporting the activities that happen throughout the day.',
    lead: 'Customer seating, staff movement, food service, kitchen access and storage all need to be considered as part of the overall planning process.',
    note: 'At ZXI, we consider the relationship between these different areas when developing an interior concept. The aim is to create a cohesive environment where the dining experience and practical requirements of the establishment are addressed together.',
    cta: { label: 'Plan Your F&B Interior with ZXI', href: '/contact' },
  },
  projectsSection: {
    eyebrow: 'Hospitality & F&B portfolio',
    title: 'Completed Restaurant & Café Projects',
    items: [
      {
        title: 'Orange Café',
        category: 'Hospitality',
        location: 'Dubai',
        image: '/projects/orange-cafe/01.jpg',
        href: '/projects/orange-cafe',
        alt: 'Orange Café interior design and fit-out in Dubai',
      },
      {
        title: 'Bread Basket',
        category: 'Hospitality',
        location: 'Jumeirah, Dubai',
        image: '/projects/bread-basket/01.jpg',
        href: '/projects/bread-basket',
        alt: 'Bread Basket café interior fit-out in Jumeirah, Dubai',
      },
      {
        title: 'Italica Café',
        category: 'Hospitality',
        location: 'Dubai',
        image: '/projects/italica-cafe/01.jpeg',
        href: '/projects/italica-cafe',
        alt: 'Italica Café restaurant interior fit-out in Dubai',
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Interior Design and Fit-Out Services',
      subtitle: 'Explore hospitality, commercial and residential services.',
      href: '/services',
    },
    {
      title: 'F&B Fit-Out Package',
      subtitle: 'View package details for restaurants, cafés and lounges.',
      href: '/packages/fb-shops',
    },
    {
      title: 'About Our Company',
      subtitle: 'Learn more about ZXI Interiors & Contracting LLC.',
      href: '/#about',
    },
    {
      title: 'Get in Touch',
      subtitle: 'Discuss your café, restaurant or F&B fit-out project.',
      href: '/contact',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Restaurant Interior Design in Dubai',
  faqSubtitle: 'Have more questions about your F&B project? Contact ZXI to discuss your requirements.',
  faqs: [
    {
      question: 'What does restaurant interior design in Dubai include?',
      answer:
        'Restaurant interior design can include concept development, space planning, seating arrangements, lighting, material selection, furniture, decorative features and the design of customer-facing areas. The scope depends on the restaurant concept and project requirements.',
    },
    {
      question: 'What does a restaurant fit-out company in Dubai do?',
      answer:
        'A restaurant fit-out company helps develop the physical interior of a restaurant. Depending on the agreed scope, this may include interior finishes, partitions, custom joinery, counters, lighting, electrical provisions and coordination of relevant MEP works.',
    },
    {
      question: 'How much does restaurant interior design and fit-out cost in Dubai?',
      answer:
        'The cost depends on the restaurant size, design complexity, materials, furniture, kitchen-related requirements and technical scope. A project assessment is needed to prepare an accurate quotation.',
    },
    {
      question: 'What is included in F&B interior design in Dubai?',
      answer:
        'F&B interior design considers the appearance and functionality of food and beverage spaces, including restaurants, cafés, bakeries, food outlets and lounges. It can involve customer seating, counters, lighting, finishes, furniture and the organisation of different functional areas.',
    },
    {
      question: 'Can you design interiors for both restaurants and cafés?',
      answer:
        'Yes. Interior solutions can be developed for different food and beverage concepts, taking into account their brand identity, customer experience, space requirements and operational needs.',
    },
    {
      question: 'Can an existing restaurant be renovated without completely changing its layout?',
      answer:
        'Depending on the existing condition and project requirements, selected areas can be upgraded without necessarily undertaking a complete layout transformation. This may include new finishes, furniture, lighting, counters and decorative features.',
    },
    {
      question: 'How long does a restaurant fit-out project take?',
      answer:
        'The timeline depends on the size of the premises, design complexity, approvals, material availability and the agreed scope of work. A project schedule can be established after reviewing the site and requirements.',
    },
    {
      question: 'Can the restaurant interior be customised to match our brand?',
      answer:
        'Yes. Colours, materials, furniture, lighting, decorative features and custom joinery can be considered to reflect your restaurant’s visual identity and intended customer experience.',
    },
  ],
  closingCta: {
    eyebrow: 'Start your F&B project',
    title: 'Have a Restaurant or Café Project in Mind?',
    description:
      'Whether you are preparing to open your first café, developing a new restaurant concept or upgrading an existing F&B outlet, share your ideas with our team and let’s discuss how your space can take shape.',
    primaryCta: { label: 'Request an F&B Interior Design Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function RestaurantInteriorDesignDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
