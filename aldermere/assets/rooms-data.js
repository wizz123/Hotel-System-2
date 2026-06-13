// Aldermere House — room inventory
// Shared by rooms.html and booking.html

const ALDERMERE_ROOMS = [
  {
    id: 'garden-room',
    number: '14',
    name: 'The Garden Room',
    category: 'classic',
    size: '24 m²',
    occupancy: 2,
    bed: 'Queen bed',
    price: 6800,
    description: 'A quiet corner room facing the courtyard fig trees, with original 1930s parquet and a deep reading chair.',
    amenities: ['Courtyard view', 'Rainfall shower', 'Writing desk', 'Free minibar']
  },
  {
    id: 'library-suite',
    number: '21',
    name: 'The Library Suite',
    category: 'suite',
    size: '38 m²',
    occupancy: 2,
    bed: 'King bed',
    price: 11200,
    description: 'Built around a wall of salvaged shelving from the old hotel archive, with a separate sitting area and brass reading lamps.',
    amenities: ['Courtyard view', 'Soaking tub', 'Sitting area', 'Record player']
  },
  {
    id: 'rooftop-loft',
    number: '32',
    name: 'The Rooftop Loft',
    category: 'suite',
    size: '46 m²',
    occupancy: 3,
    bed: 'King bed + daybed',
    price: 14500,
    description: 'Top-floor loft with exposed timber beams and a private terrace looking over the rooftops toward the bay.',
    amenities: ['Private terrace', 'City view', 'Soaking tub', 'Espresso bar']
  },
  {
    id: 'corner-twin',
    number: '08',
    name: 'The Corner Twin',
    category: 'classic',
    size: '26 m²',
    occupancy: 2,
    bed: 'Twin beds',
    price: 7200,
    description: 'Two tall windows on adjoining walls fill this corner room with morning light. A favourite for friends travelling together.',
    amenities: ['Street view', 'Rainfall shower', 'Writing desk', 'Free minibar']
  },
  {
    id: 'conservatory-suite',
    number: '27',
    name: 'The Conservatory Suite',
    category: 'suite',
    size: '42 m²',
    occupancy: 4,
    bed: 'King bed + sofa bed',
    price: 13800,
    description: 'A glazed sitting room extends this suite into the old conservatory, filled with potted citrus and cane furniture.',
    amenities: ['Courtyard view', 'Soaking tub', 'Sitting area', 'Free minibar']
  },
  {
    id: 'attic-single',
    number: '41',
    name: 'The Attic Room',
    category: 'classic',
    size: '19 m²',
    occupancy: 1,
    bed: 'Double bed',
    price: 5400,
    description: 'Tucked under the old roofline with a sloped ceiling and a single dormer window, ideal for solo travellers.',
    amenities: ['Skylight', 'Rainfall shower', 'Writing desk']
  }
];

function aldermereFormatPrice(value) {
  return 'PHP ' + Number(value).toLocaleString('en-PH', { maximumFractionDigits: 0 });
}
