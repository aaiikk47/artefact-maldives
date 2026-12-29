export type WorkFilter = 'All' | 'Residential' | 'Hospitality' | 'Interiors';

export interface ArtefactProject {
  id: string;
  title: string;
  location: string;
  category: Exclude<WorkFilter, 'All'>;
  scale: string;
  summary: string;
  image: string;
  alt: string;
}

export interface StudioStage {
  title: string;
  detail: string;
  image: string;
  alt: string;
}

export const ARTEFACT_INFO = {
  name: 'Artefact',
  principal: 'Ahmed Ameel Shakeel, M. Arch',
  education: "Taylor's University · Registered Architect in Malé since 2014",
  addressLine1: 'H. Neeloafaru Hiyaa, 4th Floor, Buruzu Magu',
  addressLine2: 'Malé 20076, Republic of Maldives',
  phone: '+960 779-5009',
  whatsappDigits: '9607795009',
  email: 'ameel.artefact@gmail.com',
  instagram: 'https://www.instagram.com/ameel.artefact/',
  instagramHandle: '@ameel.artefact',
  facebook: 'https://www.facebook.com/ameel.artefact',
  hours: 'Sat to Thu · 09:00 to 21:00 (Fri Closed)',
  rating: '4.9 / 5 on Google Maps',
};

export const ARTEFACT_PROJECTS: ArtefactProject[] = [
  {
    id: 'lot-10986',
    title: "Hulhumalé Lot 10986",
    location: "Hulhumalé Neighbourhood 3",
    category: 'Residential',
    scale: '6-Storey Corner Residence · Solar Roof',
    summary: 'Six-storey corner residence engineered around tropical cross-ventilation, a recessed half terrace, and rooftop solar integration.',
    image: '/images/hulhumale-lot-10986.jpg',
    alt: 'Six-storey corner residential building render on Hulhumale Lot 10986 by Artefact',
  },
  {
    id: 'evening-rose',
    title: 'Evening Rose Hotel',
    location: 'A.A. Rasdhoo',
    category: 'Hospitality',
    scale: '6-Storey Island Hotel · Pool & Restaurant',
    summary: 'Full architectural, structural, and building-services design for a six-storey island hotel with swimming pool, banquet deck, and restaurant.',
    image: '/images/evening-rose.jpg',
    alt: 'Evening Rose six-storey island hotel architectural visualization in AA Rasdhoo',
  },
  {
    id: 'noo-vilu',
    title: 'Noo Vilu Guest House',
    location: 'A.A. Rasdhoo',
    category: 'Hospitality',
    scale: '3-Storey Stereotomic Beachfront Inn',
    summary: 'Carved three-storey beachfront guesthouse crowned with a rooftop terrace and open-air dining looking out over the Rasdhoo lagoon.',
    image: '/images/noo-vilu.jpg',
    alt: 'Noo Vilu three-storey beachfront guesthouse architectural visualization in Rasdhoo',
  },
  {
    id: 'vilares-villa',
    title: 'Vilares Villa Guest House',
    location: 'S. Maradhoo, Addu City',
    category: 'Hospitality',
    scale: '16-Unit Guesthouse · Ground-Floor Pool',
    summary: 'Sixteen-key island hospitality scheme in Addu City balancing ground-floor pool courts, two luxury suites, and connecting family units.',
    image: '/images/vilares-villa.jpg',
    alt: 'Vilares Villa 16-unit guesthouse with ground-floor pool in S Maradhoo Addu City',
  },
  {
    id: 'valley-palm',
    title: 'Valley Palm Guest House',
    location: 'K. Guraidhoo',
    category: 'Hospitality',
    scale: '6-Storey · 22 Guest Rooms & Restaurant',
    summary: 'High-efficiency twenty-two-room local-island guesthouse maximizing natural daylight and shaded balconies on a compact Guraidhoo plot.',
    image: '/images/valley-palm.jpg',
    alt: 'Valley Palm six-storey 22-room guesthouse visualization in K Guraidhoo',
  },
  {
    id: 'ma-shaheen',
    title: 'Ma. Shaheen',
    location: 'Malé (Near Ahmadhiya School)',
    category: 'Residential',
    scale: '10-Storey Mixed-Use Urban Tower',
    summary: 'Ten-storey vertical residential and commercial tower proportioned for high-density Malé street frontage and clean facade articulation.',
    image: '/images/ma-shaheen.jpg',
    alt: 'Ma Shaheen ten-storey urban building render in Male by Artefact',
  },
  {
    id: 'm-noo-ruh',
    title: 'M. Noo Ruh',
    location: 'Binmaa Goalhi, Malé',
    category: 'Residential',
    scale: '10-Storey Residential Tower',
    summary: 'Ten-storey residential tower near Kaorukendi Magu pairing deep recessed balcony rhythms with weather-resistant tropical shading.',
    image: '/images/m-noo-ruh.jpg',
    alt: 'M Noo Ruh ten-storey residential building render in Male',
  },
  {
    id: 'narugis-villa',
    title: 'Narugis Villa',
    location: 'S. Maradhoo, Addu City',
    category: 'Residential',
    scale: '3-Storey Private Contemporary Villa',
    summary: 'Three-storey family residence sculpted with cantilevered volumes, shaded verandas, and calm coastal proportions.',
    image: '/images/narugis-villa.jpg',
    alt: 'Narugis Villa three-storey private residence render in S Maradhoo Addu City',
  },
  {
    id: 'pickles',
    title: 'Pickles Restaurant',
    location: 'Malé Grand Ground Floor',
    category: 'Interiors',
    scale: 'Completed F&B Interior · 2018',
    summary: 'Built contemporary dining room blending warm wood geometry, acoustic texture, and crisp guest circulation.',
    image: '/images/pickles-restaurant.jpg',
    alt: 'Pickles Restaurant completed interior design at Male Grand by Artefact',
  },
  {
    id: 'neeloafaru',
    title: 'H. Neeloafaru Hiyaa 4th Floor',
    location: 'Buruzu Magu, Malé',
    category: 'Interiors',
    scale: 'Residential Interior & Custom Furniture · 2019',
    summary: 'Complete apartment interior architecture, custom joinery, lighting choreography, and material finishes.',
    image: '/images/neeloafaru-hiyaa.jpg',
    alt: 'H Neeloafaru Hiyaa 4th floor residential interior and custom furniture design',
  },
  {
    id: 'turkish-bath',
    title: 'Turkish Style Bath (Lot 10986)',
    location: 'Hulhumalé',
    category: 'Interiors',
    scale: 'Private Hammam & Spa Visualization',
    summary: 'Bespoke private residence hammam bath uniting Moroccan tile geometry, sculpted cornice profiles, and soft indirect light.',
    image: '/images/turkish-bath.jpg',
    alt: 'Private Moroccan Turkish style hammam bathroom 3D visualization at Hulhumale Lot 10986',
  },
  {
    id: 'kulunu-clinic',
    title: 'Kulunu Medical Centre',
    location: 'Malé',
    category: 'Interiors',
    scale: 'Healthcare Interior · Completed 2018',
    summary: 'Clinical space planning and interior architecture covering consultation suites, digital X-ray room, and dental surgery.',
    image: '/images/kulunu-medical.jpg',
    alt: 'Kulunu Medical Centre completed clinic interior design by Artefact',
  },
  {
    id: 'akireyre-cafe',
    title: "Akireyre Café",
    location: 'Malé',
    category: 'Interiors',
    scale: 'Modern-Rustic Café & Open Bakery',
    summary: 'Street-front café interior visualization integrating an open bakery prep counter, textured timber, and intimate seating.',
    image: '/images/akireyre-cafe.jpg',
    alt: 'Akireyre Cafe interior design with open bakery counter visualization',
  },
];

export const STUDIO_DISCIPLINES: string[] = [
  'Architectural Design',
  'Structural Design & Analysis',
  'Interior Design & Space Planning',
  'Custom Furniture Design',
  '3D Exterior & Interior Rendering',
  '3D Architectural Animation Movies',
  'Planning & Building Consent Drawings',
  'Fire Safety & Contractor Working Drawings',
  'Quantity Surveying (QS) & BOQ Costing',
  'Building Surveys & Project Management',
  'As-Built & Land Division Drawings',
];

export const STUDIO_STAGES: StudioStage[] = [
  {
    title: 'Research & spatial framing',
    detail: 'Every project starts with plot orientation, tropical airflow, municipal height codes, and how occupants emotionally connect with light and form.',
    image: '/images/hulhumale-lot-10986.jpg',
    alt: 'Architectural massing study for Hulhumale corner plot',
  },
  {
    title: '3D visualization & interiors',
    detail: 'Photorealistic exterior stills, interior material studies, custom furniture detailing, and 3D architectural walkthroughs before a single block is laid.',
    image: '/images/turkish-bath.jpg',
    alt: 'Detailed 3D interior visualization study by Artefact',
  },
  {
    title: 'Consent, engineering & BOQ',
    detail: 'Full structural calculations, authority approval packages, fire-safety layouts, accurate Quantity Surveys, and contractor-ready working drawings.',
    image: '/images/evening-rose.jpg',
    alt: 'Six-storey hotel architectural and engineering concept in Rasdhoo',
  },
  {
    title: 'Site delivery & built craft',
    detail: 'Contract administration, quality monitoring, and on-site architectural supervision from Malé towers to outer-atoll guesthouses.',
    image: '/images/pickles-restaurant.jpg',
    alt: 'Completed restaurant interior project delivered in Male',
  },
];
