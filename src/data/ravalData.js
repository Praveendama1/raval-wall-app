// El Raval Barcelona Urban Wall Reformation Dataset

export const RAVAL_WALL_ZONES = [
  {
    id: 'macba-mural',
    name: 'MACBA North Wall (Montalegre)',
    catalanName: 'Mur del MACBA',
    location: 'Carrer de Montalegre',
    status: 'Transforming',
    area: '450 m²',
    votes: 1420,
    beforeImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b3?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    problemDesc: 'Long concrete perimeter wall created a cold barrier between the museum plaza and residential alleyways, causing acoustic reverberation and spatial exclusion.',
    solutionDesc: 'Integration of a vibrant public AIDS-awareness mural (inspired by Keith Haring), acoustic timber slats, and vertical pocket planters.',
    keyLandmarks: ['MACBA Plaza', 'CCCB Cultural Center', 'Skate Plaza']
  },
  {
    id: 'rambla-raval-border',
    name: 'Rambla del Raval Industrial Boundary',
    catalanName: 'Límit Industrial de la Rambla',
    location: 'Rambla del Raval 42',
    status: 'Voting Active',
    area: '380 m²',
    votes: 980,
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1584467541268-b040f83be3fd?auto=format&fit=crop&w=1200&q=80',
    problemDesc: 'A 12-meter tall windowless brick wall left over from a 19th-century textile mill blocked afternoon sunlight and isolated local residents from the main boulevard.',
    solutionDesc: 'Converting 380m² of dead vertical surface into a hydroponic Mediterranean vertical garden fed by rainwater harvesting tanks.',
    keyLandmarks: ['Fernando Botero Cat Sculpture', 'Rambla Promenade', 'Local Produce Stalls']
  },
  {
    id: 'voltes-cires',
    name: 'Jardins de les Voltes d\'en Cirés',
    catalanName: 'Jardins de les Voltes',
    location: 'Carrer Nou de la Rambla',
    status: 'Approved',
    area: '290 m²',
    votes: 1250,
    beforeImage: 'https://images.unsplash.com/photo-1517581177682-a085bb7ffb15?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=80',
    problemDesc: 'Narrow passageway flanked by cracked masonry walls with frequent graffiti tagging and low night lighting.',
    solutionDesc: 'Installation of solar-powered luminescent ceramic tiles and an open-air community gallery for neighborhood youth art.',
    keyLandmarks: ['Palau Güell (Gaudí)', 'Gran Teatre del Liceu', 'Sant Pau del Camp']
  },
  {
    id: 'riera-baixa-market',
    name: 'Riera Baixa Vintage Market Wall',
    catalanName: 'Mur de la Riera Baixa',
    location: 'Carrer de la Riera Baixa',
    status: 'In Review',
    area: '210 m²',
    votes: 840,
    beforeImage: 'https://images.unsplash.com/photo-1569050467447-ce54b3bbc37d?auto=format&fit=crop&w=1200&q=80',
    afterImage: 'https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1200&q=80',
    problemDesc: 'High pedestrian market street impeded by a blank wall at the northern turn causing bottlenecking.',
    solutionDesc: 'Adding foldable seating benches, vertical vine trellises, and an interactive neighborhood chalkboard event bulletin.',
    keyLandmarks: ['Vintage Vinyl Shops', 'Artisan Clothing Boutiques', 'Carrer Hospital']
  }
];

export const INITIAL_PROPOSALS = [
  {
    id: 'prop-1',
    title: 'Hydroponic Jasmine & Ivy Vertical Garden',
    author: 'Elena Pujol (Raval Resident)',
    location: 'Rambla del Raval Boundary',
    votes: 342,
    tag: 'Vertical Forest',
    status: 'Approved',
    budget: '€18,500',
    desc: 'Install self-watering vertical planter trays populated with star jasmine, English ivy, and lavender to reduce urban heat island effects and purify air quality.'
  },
  {
    id: 'prop-2',
    title: 'Solar-Luminescent Youth Ceramic Mural',
    author: 'Mateo Rossi (MACBA Urban Lab)',
    location: 'Jardins de les Voltes',
    votes: 289,
    tag: 'Community Art',
    status: 'In Review',
    budget: '€12,000',
    desc: 'Handcrafted ceramic tiles made by local Raval schoolchildren, inlaid with solar glow pigment to illuminate narrow alleyways safely without light pollution.'
  },
  {
    id: 'prop-3',
    title: 'Open-Air Neighborhood Cinema Projection Wall',
    author: 'Associació de Veïns del Raval',
    location: 'MACBA North Wall',
    votes: 415,
    tag: 'Culture Space',
    status: 'Community Funded',
    budget: '€9,800',
    desc: 'Smooth white lime plaster finish over 150m² of wall surface to serve as a weekly projector screen for community outdoor cinema and documentary nights.'
  }
];

export const TRANSFORMATION_TYPES = [
  { id: 'green', name: 'Vertical Botanical Forest', icon: '🌿', desc: 'Hydroponic flora, ivy trellises & air purification' },
  { id: 'mural', name: 'Community Street Art Mural', icon: '🎨', desc: 'Local artists & youth collaborative mural painting' },
  { id: 'solar', name: 'Solar Luminescent Wall', icon: '☀️', desc: 'Glow ceramic tiles & eco-friendly night illumination' },
  { id: 'gallery', name: 'Open Artisan Exhibition', icon: '🏛️', desc: 'Foldable seating benches & neighborhood event boards' }
];
