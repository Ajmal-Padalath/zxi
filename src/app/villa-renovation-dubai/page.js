import { ExpertisePageView, buildExpertiseMetadata } from '@/features/expertise/expertise-page';

const PAGE = {
  path: '/villa-renovation-dubai',
  breadcrumbLabel: 'Villa Renovation Dubai',
  serviceName: 'Villa Renovation & Modification Services in Dubai',
  seoTitle: 'Villa Renovation Dubai | Villa Renovation Company | ZXI',
  seoDescription:
    'Planning villa renovation in Dubai? ZXI offers tailored villa renovation solutions, interior upgrades and property modifications to transform your home.',
  keywords: [
    'Villa Renovation Dubai',
    'Villa Renovation in Dubai',
    'Villa Renovation Company Dubai',
  ],
  hero: {
    eyebrow: 'ZXI Interiors & Contracting LLC · Dubai',
    title: 'Villa Renovation Dubai – Transform Your Existing Home',
    lead: 'Give your villa a new beginning. From interior upgrades and space improvements to selected structural modifications, we help make existing homes more functional, comfortable and visually appealing.',
    image: '/services/turnkey-contracting-hero.webp',
    imageAlt: 'Turnkey villa renovation and interior contracting in Dubai by ZXI Interiors',
    primaryCta: { label: 'Discuss Your Villa Renovation Project', href: '/contact' },
    secondaryCta: { label: 'Explore Your Renovation Options', href: '/services/turnkey-contracting' },
  },
  intro: {
    eyebrow: 'Give your villa a new beginning',
    title: 'Rethink how your home functions.',
    paragraphs: [
      'Your home should continue to meet your needs as your lifestyle changes. An outdated layout, worn finishes, limited storage or spaces that no longer serve their purpose can make an otherwise beautiful villa feel less practical.',
      'At ZXI Interiors & Contracting LLC, we undertake villa renovation and modification projects tailored to the property’s existing condition and the homeowner’s requirements—whether a complete transformation or targeted improvements to specific areas.',
    ],
  },
  solutions: {
    eyebrow: 'Single room to complete villa',
    title: 'From a Single Room Upgrade to a Complete Villa Transformation',
    description:
      'Not every property requires the same level of renovation. ZXI discusses different renovation requirements based on the project scope and your priorities.',
    cta: { label: 'Tell Us What You Want to Renovate', href: '/contact' },
    items: [
      {
        title: 'Complete Villa Renovation',
        text: 'Reviewing the property as a whole and planning improvements across multiple areas—interior upgrades, layout changes, flooring, ceilings, joinery, finishes and relevant technical works.',
      },
      {
        title: 'Interior Villa Renovation',
        text: 'Updated living spaces, bedroom improvements, customised furniture, ceiling treatments, lighting and coordinated finishes.',
      },
      {
        title: 'Villa Kitchen Renovation',
        text: 'Improving the functionality and appearance of your kitchen through cabinetry, storage, countertops, finishes and layout considerations.',
      },
      {
        title: 'Villa Bathroom Renovation',
        text: 'Refreshing bathroom spaces with updated surfaces, sanitary fittings, vanity units, lighting and other suitable interior improvements.',
      },
      {
        title: 'Villa Living Room Renovation',
        text: 'Reconsidering furniture arrangements, wall features, flooring, ceilings and lighting to create a more comfortable and welcoming family environment.',
      },
      {
        title: 'Villa Modifications and Space Improvements',
        text: 'Exploring suitable changes to existing spaces, including layout improvements and selected modifications based on the property’s structural and technical requirements.',
      },
    ],
  },
  featureSplit: {
    eyebrow: 'Is your villa ready for a transformation?',
    title: 'Bringing Every Part of the Renovation Together',
    description:
      'Choosing a villa renovation company in Dubai involves understanding the proposed scope of work, the condition of the property and how renovation activities are coordinated. Every element is planned as part of one cohesive renovation rather than unrelated tasks.',
    image: '/projects/mr-khalid/01.webp',
    imageAlt: 'Completed villa interior renovation in Dubai by ZXI Interiors',
    bullets: [
      'Civil and Modification Works — selected changes subject to technical assessment and approvals.',
      'Interior Finishing — flooring, wall treatments, ceilings, painting and updated finishes.',
      'Custom Joinery and Storage — cabinetry, wardrobes, shelving and storage units.',
      'Electrical and Lighting Improvements — relevant provisions and lighting upgrades.',
      'Plumbing and Related Works — required modifications within the agreed scope.',
      'Interior Upgrades — living rooms, bedrooms, kitchens, bathrooms and other spaces.',
    ],
    cta: { label: 'Discuss Your Villa Renovation Requirements', href: '/contact' },
  },
  process: {
    eyebrow: 'How we approach a villa renovation',
    title: 'A Practical Framework for Planning the Work',
    description:
      'A successful renovation needs a clear understanding of the existing property and the changes required.',
    cta: { label: 'Start Planning Your Renovation', href: '/contact' },
    steps: [
      {
        title: 'Understanding Your Requirements',
        text: 'We begin by discussing your villa, the areas you want to improve, your preferred design direction and the objectives of the renovation.',
      },
      {
        title: 'Reviewing the Existing Property',
        text: 'The existing condition, layout and relevant site requirements are assessed to understand the work involved.',
      },
      {
        title: 'Defining the Renovation Scope',
        text: 'Proposed improvements are identified and organised into a project scope covering the relevant interior, civil and technical requirements.',
      },
      {
        title: 'Planning Design and Technical Requirements',
        text: 'Design details, materials, finishes and relevant technical considerations are developed. Where required, applicable approvals and permissions are addressed before work begins.',
      },
      {
        title: 'Renovation and Execution',
        text: 'The agreed renovation activities are coordinated according to the project scope, including relevant modifications, installations and finishing works.',
      },
      {
        title: 'Final Review and Handover',
        text: 'The completed work is reviewed against the agreed requirements, with outstanding finishing items addressed as applicable.',
      },
    ],
  },
  sectors: {
    eyebrow: 'Layout & exterior',
    title: 'A Better Layout & Complete Transformation',
    description:
      'Sometimes the biggest improvement comes from reconsidering how available space is used—alongside interior finishes and selected exterior enhancements.',
    items: [
      {
        title: 'Outdated Interiors & Wear',
        text: 'Refresh old flooring, ceilings, wall finishes and replace worn surfaces to give your villa a more contemporary appearance.',
      },
      {
        title: 'Changing Family Requirements & Functionality',
        text: 'Adapt existing spaces to accommodate new routines, improve room arrangements, circulation, storage and dedicated workspaces.',
      },
      {
        title: 'Interior Improvements',
        text: 'Flooring and wall finishes, ceiling and lighting upgrades, kitchen and bathroom improvements, custom wardrobes, joinery and layout modifications.',
      },
      {
        title: 'Exterior Improvements',
        text: 'Selected facade upgrades, external wall and surface improvements, entrance and boundary-area enhancements subject to property requirements.',
      },
    ],
  },
  detailSection: {
    eyebrow: 'Planning requirements & value',
    title: 'Understand Dubai Approvals & Why Renovating Makes Sense',
    description:
      'Villa renovation projects may involve requirements beyond interior design and construction. Depending on the type and extent of proposed work, building permissions, community approvals or technical drawings may be necessary.',
    lead: 'Useful official references to verify applicable requirements before construction begins:',
    bullets: [
      'Dubai Municipality – Building Publications — Official building-related publications and guidance.',
      'Dubai Development Authority — Information on the authority and its applicable development processes.',
      'Dubai Building Code — Technical reference for applicable building requirements.',
      'Why renovate instead of moving: make better use of existing space, update outdated interiors, improve everyday functionality and adapt the home to your family.',
    ],
    note: 'The relevant authority and approval process vary according to the property’s location, community and proposed modifications. Exterior and structural works should be confirmed during project assessment.',
    cta: { label: 'Plan Your Villa Transformation', href: '/contact' },
  },
  projectsSection: {
    eyebrow: 'Residential portfolio',
    title: 'Residential Projects by ZXI',
    items: [
      {
        title: 'Mr. Jafar',
        category: 'Residential',
        location: 'Dubai',
        image: '/projects/mr-jafar/01.jpg',
        href: '/projects/mr-jafar',
        alt: 'Mr. Jafar villa interior project in Dubai by ZXI Interiors',
      },
      {
        title: 'City Walk',
        category: 'Residential',
        location: 'Dubai',
        image: '/interior-fitout/city-walk.webp',
        href: '/projects/city-walk',
        alt: 'City Walk residential interior upgrade in Dubai',
        unoptimized: true,
      },
      {
        title: 'MBR Kitchen',
        category: 'Residential',
        location: 'MBR City, Dubai',
        image: '/projects/mbr-kitchen/01.jpg',
        href: '/projects/mbr-kitchen',
        alt: 'MBR Kitchen custom residential kitchen renovation in Dubai',
      },
    ],
  },
  relatedLinks: [
    {
      title: 'Construction and Villa Renovation Services',
      subtitle: 'Explore turnkey contracting and execution capabilities.',
      href: '/services/turnkey-contracting',
    },
    {
      title: 'Residential Interior Design',
      subtitle: 'Explore full residential and villa interior design services.',
      href: '/services/residential-interiors',
    },
    {
      title: 'Villa Interior Design Dubai',
      subtitle: 'Plan cohesive interiors for every room in your villa.',
      href: '/villa-interior-design-dubai',
    },
    {
      title: 'Our Projects',
      subtitle: 'Explore completed residential and commercial spaces.',
      href: '/projects',
    },
  ],
  faqTitle: 'Frequently Asked Questions About Villa Renovation in Dubai',
  faqSubtitle: 'Still planning your renovation? Contact ZXI to discuss your property and requirements.',
  faqs: [
    {
      question: 'How much does villa renovation in Dubai cost?',
      answer:
        'The cost of villa renovation depends on the property size, existing condition, renovation scope, materials, technical requirements and extent of modifications. A site assessment and clearly defined scope are important for preparing an accurate quotation.',
    },
    {
      question: 'What does a complete villa renovation include?',
      answer:
        'A complete villa renovation may include interior upgrades, flooring, ceilings, painting, kitchen and bathroom improvements, custom joinery, electrical and plumbing works and selected modifications. The actual scope depends on the property and project requirements.',
    },
    {
      question: 'How do I choose a villa renovation company in Dubai?',
      answer:
        'Consider the company’s relevant renovation experience, proposed scope, project approach, technical capabilities and previous work. It is also important to understand what is included in the quotation and how project changes and approvals will be handled.',
    },
    {
      question: 'Can I renovate only selected areas of my villa?',
      answer:
        'Yes. Depending on the existing property and project requirements, renovation can focus on specific areas such as kitchens, bathrooms, bedrooms, living rooms or selected interior finishes.',
    },
    {
      question: 'How long does a villa renovation take in Dubai?',
      answer:
        'The duration depends on the property size, extent of renovation, technical requirements, material availability and applicable approvals. A project-specific schedule can be established after reviewing the scope.',
    },
    {
      question: 'Do villa renovations in Dubai require approvals?',
      answer:
        'Some renovation works may require authority or community approvals, particularly where structural changes, extensions or other regulated modifications are involved. Requirements depend on the property’s location and the proposed work.',
    },
    {
      question: 'Can an old villa be converted into a modern home?',
      answer:
        'An older villa can often be updated through suitable interior improvements, revised layouts, new finishes, lighting and selected modifications. The possibilities depend on the existing building condition and technical feasibility.',
    },
    {
      question: 'Can villa renovation include kitchen and bathroom upgrades?',
      answer:
        'Yes. Kitchen and bathroom upgrades can be included as part of a partial or complete renovation, depending on the agreed project scope.',
    },
    {
      question: 'Do you provide villa renovation and interior design together?',
      answer:
        'Interior design and renovation requirements can be considered together where included in the agreed scope. This helps align the intended appearance of the property with the proposed improvements and execution requirements.',
    },
  ],
  closingCta: {
    eyebrow: 'Transform your home',
    title: 'Your Existing Villa Has More Potential',
    description:
      'A villa does not always need to be replaced to feel completely different. Whether you are considering a complete villa renovation or selected modifications, let’s discuss your ideas and the possibilities for your home.',
    primaryCta: { label: 'Request a Villa Renovation Consultation', href: '/contact' },
  },
};

export const metadata = buildExpertiseMetadata(PAGE);

export default function VillaRenovationDubaiPage() {
  return <ExpertisePageView page={PAGE} />;
}
