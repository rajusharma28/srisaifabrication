export type MainCategoryId = 'aluminium' | 'furniture' | 'fabrication';

export interface SubServiceGroup {
  id: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  items: string[];
}

export interface MainServiceCategory {
  id: MainCategoryId;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  buttonLabel: string;
  image: string;
  imageAlt: string;
  defaultWhatsAppMessage: string;
  groups: SubServiceGroup[];
}

export interface PopularServiceCard {
  id: string;
  category: MainCategoryId;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  image: string;
  imageAlt: string;
}

export const SERVICE_CATEGORIES: MainServiceCategory[] = [
  {
    id: 'aluminium',
    title: 'Aluminium Work',
    shortTitle: 'Aluminium',
    tagline: 'Architectural Systems & Partitions',
    description: 'Aluminium doors, windows, sliding systems, ceilings, partitions and custom aluminium solutions.',
    buttonLabel: 'Explore Aluminium Work',
    image: 'https://images.pexels.com/photos/13600834/pexels-photo-13600834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern home living room featuring slim aluminium sliding glass doors',
    defaultWhatsAppMessage: 'Hello SRISA FABRICATION, I am interested in Aluminium Sliding Doors. Please share details and quotation.',
    groups: [
      {
        id: 'alu-doors',
        title: 'Aluminium Doors',
        description: 'Heavy-duty main entrance, panel, glass, and bathroom aluminium door systems.',
        image: 'https://images.pexels.com/photos/8134818/pexels-photo-8134818.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Modern residence fitted with full-height aluminium framed glass doors',
        items: [
          'Aluminium Main Doors',
          'Aluminium Panel Doors',
          'Aluminium Glass Doors',
          'Double Aluminium Doors',
          'Bathroom Aluminium Doors',
          'Custom Aluminium Doors',
          'Door Installation',
          'Door Repair',
        ],
      },
      {
        id: 'alu-windows',
        title: 'Aluminium Windows',
        description: 'Multi-track sliding, casement, fixed, and mosquito mesh window installations.',
        image: 'https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Bright contemporary home room with tall aluminium windows',
        items: [
          'Sliding Windows',
          '2 Track Windows',
          '3 Track Windows',
          '4 Track Windows',
          'Casement Windows',
          'Fixed Windows',
          'Mosquito Mesh Windows',
          'Glass Replacement',
          'Window Repair',
        ],
      },
      {
        id: 'alu-sliding',
        title: 'Aluminium Sliding Doors',
        description: 'Smooth gliding balcony and patio multi-track sliding doors and roller service.',
        image: 'https://images.pexels.com/photos/8134763/pexels-photo-8134763.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Spacious open living area connected to terrace via sliding glass doors',
        items: [
          '2 Track Sliding Doors',
          '3 Track Sliding Doors',
          '4 Track Sliding Doors',
          'Balcony Sliding Doors',
          'Sliding Glass Doors',
          'Sliding Door Installation',
          'Roller Replacement',
          'Sliding Door Repair',
        ],
      },
      {
        id: 'alu-partitions',
        title: 'Aluminium Partitions',
        description: 'Acoustic and sleek commercial office cabins and residential glass partitions.',
        image: 'https://images.pexels.com/photos/34823912/pexels-photo-34823912.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Modern office workspace divided with aluminium and clear glass partitions',
        items: [
          'Office Partitions',
          'Glass Partitions',
          'Home Partitions',
          'Cabin Partitions',
          'Sliding Partitions',
          'Custom Partitions',
        ],
      },
      {
        id: 'alu-ceiling',
        title: 'Ceiling Work',
        description: 'Aluminium metal baffle, PVC, gypsum, and modular grid false ceilings.',
        image: 'https://images.pexels.com/photos/5511098/pexels-photo-5511098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Architectural grid ceiling installation inside modern office space',
        items: [
          'Aluminium Ceiling Panels',
          'Metal Ceiling',
          'PVC Ceiling',
          'Gypsum Ceiling',
          'False Ceiling',
          'Grid Ceiling',
          'Decorative Ceiling',
          'Ceiling Installation',
          'Ceiling Repair',
        ],
      },
      {
        id: 'alu-other',
        title: 'Other Aluminium Work',
        description: 'Architectural frames, safety grills, balcony handrails, and aluminium roofing.',
        image: 'https://images.pexels.com/photos/27775240/pexels-photo-27775240.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Exterior apartment facade with uniform aluminium balcony framing',
        items: [
          'Aluminium Frames',
          'Aluminium Grills',
          'Aluminium Railings',
          'Balcony Railings',
          'Aluminium Handrails',
          'Aluminium Shed',
          'Aluminium Roofing',
          'Custom Aluminium Fabrication',
        ],
      },
    ],
  },
  {
    id: 'furniture',
    title: 'Furniture Work',
    shortTitle: 'Furniture',
    tagline: 'Custom Interiors & Cabinetry',
    description: 'Custom furniture, sofas, beds, wardrobes, kitchen cabinets and modern interior furniture solutions.',
    buttonLabel: 'Explore Furniture Work',
    image: 'https://images.pexels.com/photos/7166929/pexels-photo-7166929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern living room showcasing custom sofa and tailored woodwork',
    defaultWhatsAppMessage: 'Hello SRISA FABRICATION, I am interested in Custom Furniture Work. Please share details and pricing.',
    groups: [
      {
        id: 'furn-sofa',
        title: 'Sofa Work',
        description: 'Tailor-made L-shaped, U-shaped, recliner sofas, cushion refilling, and upholstery.',
        image: 'https://images.pexels.com/photos/7546725/pexels-photo-7546725.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Minimalist living space with bespoke upholstered sofa beside cabinets',
        items: [
          'Custom Sofa Design',
          'Sofa Manufacturing',
          'L-Shaped Sofa',
          'U-Shaped Sofa',
          'Sofa Repair',
          'Sofa Fabric Replacement',
          'Cushion Replacement',
          'Recliner Sofa',
        ],
      },
      {
        id: 'furn-bedroom',
        title: 'Bedroom Furniture',
        description: 'Hydraulic storage beds, king and queen frames, bedside tables, and repair.',
        image: 'https://images.pexels.com/photos/14613398/pexels-photo-14613398.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Contemporary bedroom fitted with custom wooden bed and bedside storage',
        items: [
          'Custom Beds',
          'King Size Beds',
          'Queen Size Beds',
          'Storage Beds',
          'Hydraulic Beds',
          'Bedside Tables',
          'Bedroom Furniture Sets',
          'Bed Repair',
        ],
      },
      {
        id: 'furn-wardrobe',
        title: 'Wardrobe Work',
        description: 'Modular sliding and hinged wardrobes designed for exact wall dimensions.',
        image: 'https://images.pexels.com/photos/7546607/pexels-photo-7546607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Floor-to-ceiling custom bedroom wardrobe built into modern apartment',
        items: [
          'Modular Wardrobes',
          'Sliding Wardrobes',
          'Wooden Wardrobes',
          'Custom Wardrobes',
          'Built-in Wardrobes',
          'Storage Cabinets',
          'Wardrobe Installation',
        ],
      },
      {
        id: 'furn-kitchen',
        title: 'Kitchen & Cabinet Work',
        description: 'Ergonomic modular kitchen cabinets, loft storage, and durable finishes.',
        image: 'https://images.pexels.com/photos/30857234/pexels-photo-30857234.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Modern wooden modular kitchen cabinets and countertop joinery',
        items: [
          'Modular Kitchen Cabinets',
          'Kitchen Storage',
          'Kitchen Cabinet Design',
          'Custom Cabinets',
          'Wall Cabinets',
          'Storage Units',
          'Kitchen Cabinet Installation',
        ],
      },
      {
        id: 'furn-living',
        title: 'Living Room Furniture',
        description: 'Wall-mounted TV panels, bookshelves, display cabinets, shoe racks, and tables.',
        image: 'https://images.pexels.com/photos/6523298/pexels-photo-6523298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Living room featuring custom media unit, sofa, and storage',
        items: [
          'TV Units',
          'TV Cabinets',
          'Wall-Mounted TV Units',
          'Coffee Tables',
          'Side Tables',
          'Bookshelves',
          'Display Cabinets',
          'Shoe Racks',
        ],
      },
      {
        id: 'furn-dining',
        title: 'Dining Furniture',
        description: 'Solid wood dining tables, chairs, complete sets, and chair restoration.',
        image: 'https://images.pexels.com/photos/1571463/pexels-photo-1571463.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Wooden dining table and matching upholstered chairs set near daylight window',
        items: [
          'Dining Tables',
          'Wooden Dining Tables',
          'Dining Chairs',
          'Dining Sets',
          'Custom Dining Tables',
          'Dining Chair Repair',
        ],
      },
      {
        id: 'furn-office',
        title: 'Office Furniture',
        description: 'Executive desks, conference tables, modular workstations, and filing storage.',
        image: 'https://images.pexels.com/photos/7534168/pexels-photo-7534168.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Modern office workspace equipped with custom wooden table and chairs',
        items: [
          'Office Desks',
          'Office Chairs',
          'Workstations',
          'Conference Tables',
          'Office Cabinets',
          'Office Storage',
          'Custom Office Furniture',
        ],
      },
      {
        id: 'furn-custom',
        title: 'Custom Furniture',
        description: 'Space-saving furniture crafted accurately to room measurements.',
        image: 'https://images.pexels.com/photos/6920438/pexels-photo-6920438.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Clean minimalist interior with space-saving custom woodwork',
        items: [
          'Customized Furniture Design',
          'Furniture According to Measurements',
          'Space-Saving Furniture',
          'Modern Furniture Design',
          'Wooden Furniture',
          'Custom Storage Solutions',
          'Furniture Installation',
        ],
      },
    ],
  },
  {
    id: 'fabrication',
    title: 'Fabrication Work',
    shortTitle: 'Fabrication',
    tagline: 'Structural Steel & Metalwork',
    description: 'Custom metal fabrication, gates, grills, sheds, railings, welding and installation work.',
    buttonLabel: 'Explore Fabrication Work',
    image: 'https://images.pexels.com/photos/5845980/pexels-photo-5845980.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Craftsman welding heavy structural steel in fabrication workshop',
    defaultWhatsAppMessage: 'Hello SRISA FABRICATION, I am interested in Metal Fabrication Work. Please share details and quotation.',
    groups: [
      {
        id: 'fab-metal',
        title: 'Metal Fabrication',
        description: 'Heavy-duty mild steel and iron fabrication, structural frames, and welding.',
        image: 'https://images.pexels.com/photos/29224609/pexels-photo-29224609.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Metal fabrication artisan assembling steel structures with precision welder',
        items: [
          'Mild Steel Fabrication',
          'Iron Fabrication',
          'Custom Metal Fabrication',
          'Metal Frames',
          'Metal Structures',
          'Welding Work',
          'Custom Metal Projects',
        ],
      },
      {
        id: 'fab-gates',
        title: 'Gates & Grills',
        description: 'Main entrance gates, sliding driveway gates, and protective window safety grills.',
        image: 'https://images.pexels.com/photos/2457833/pexels-photo-2457833.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Minimalist powder-coated black steel main gate installed at residential property',
        items: [
          'Main Gates',
          'Metal Gates',
          'Sliding Gates',
          'Safety Grills',
          'Window Grills',
          'Balcony Grills',
          'Custom Gate Design',
        ],
      },
      {
        id: 'fab-railings',
        title: 'Railings',
        description: 'Durable mild steel and stainless steel staircase, balcony, and terrace railings.',
        image: 'https://images.pexels.com/photos/9456660/pexels-photo-9456660.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Exterior architectural facade featuring structured steel balcony railings',
        items: [
          'Staircase Railings',
          'Balcony Railings',
          'Terrace Railings',
          'Metal Handrails',
          'Custom Railing Work',
        ],
      },
      {
        id: 'fab-sheds',
        title: 'Shed & Roofing',
        description: 'Weatherproof metal terrace sheds, balcony covers, and polycarbonate roofing.',
        image: 'https://images.pexels.com/photos/27084611/pexels-photo-27084611.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Grinding and finishing structural steel frame components for roofing shed',
        items: [
          'Metal Shed',
          'Terrace Shed',
          'Balcony Shed',
          'Roofing Structures',
          'Polycarbonate Roofing',
          'Custom Shed Fabrication',
        ],
      },
      {
        id: 'fab-interior',
        title: 'Interior & Custom Fabrication',
        description: 'Metal furniture base frames, commercial shop display racks, and storage shelves.',
        image: 'https://images.pexels.com/photos/5483051/pexels-photo-5483051.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'Commercial space fitted with custom structural steel partition frames',
        items: [
          'Custom Metal Furniture Frames',
          'Shop Display Structures',
          'Custom Shelves',
          'Storage Racks',
          'Metal Partition Frames',
          'Commercial Fabrication',
        ],
      },
      {
        id: 'fab-repair',
        title: 'Repair & Installation',
        description: 'On-site welding repair, gate alignment, grill restoration, and fitting services.',
        image: 'https://images.pexels.com/photos/29385936/pexels-photo-29385936.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
        imageAlt: 'On-site metal welding and repair service on residential steel fixtures',
        items: [
          'Welding Repair',
          'Metal Repair',
          'Gate Repair',
          'Grill Repair',
          'Furniture Frame Repair',
          'Installation and Fitting',
        ],
      },
    ],
  },
];

export const POPULAR_SERVICES: PopularServiceCard[] = [
  {
    id: 'pop-sliding-doors',
    category: 'aluminium',
    title: 'Aluminium Sliding Doors',
    description: 'Smooth multi-track sliding doors engineered for natural light and durability.',
    image: 'https://images.pexels.com/photos/13600834/pexels-photo-13600834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern aluminium sliding glass doors',
  },
  {
    id: 'pop-alu-windows',
    category: 'aluminium',
    title: 'Aluminium Windows',
    description: '2-track, 3-track, and mesh aluminium windows crafted for homes and offices.',
    image: 'https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Bright contemporary interior with aluminium windows',
  },
  {
    id: 'pop-main-doors',
    category: 'aluminium',
    title: 'Aluminium Main Doors',
    description: 'Sturdy entrance doors with glass panels, locks, and powder-coated finish.',
    image: 'https://images.pexels.com/photos/8134818/pexels-photo-8134818.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Full-height aluminium framed glass entrance door',
  },
  {
    id: 'pop-false-ceiling',
    category: 'aluminium',
    title: 'False Ceiling',
    description: 'Clean metal grid, PVC, and gypsum ceilings tailored for clean lighting integration.',
    image: 'https://images.pexels.com/photos/5511098/pexels-photo-5511098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern office space with integrated grid false ceiling',
  },
  {
    id: 'pop-wardrobes',
    category: 'furniture',
    title: 'Custom Wardrobes',
    description: 'Floor-to-ceiling hinged and sliding wardrobes maximizing storage space.',
    image: 'https://images.pexels.com/photos/7546607/pexels-photo-7546607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Custom bedroom wardrobe cabinet design',
  },
  {
    id: 'pop-kitchen',
    category: 'furniture',
    title: 'Modular Kitchen',
    description: 'Organized base and wall cabinets with soft-close hardware and moisture resistance.',
    image: 'https://images.pexels.com/photos/30857234/pexels-photo-30857234.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern modular wooden kitchen cabinetry',
  },
  {
    id: 'pop-sofa',
    category: 'furniture',
    title: 'Sofa Work',
    description: 'Bespoke L-shaped and residential seating crafted from solid hardwood frames.',
    image: 'https://images.pexels.com/photos/7166929/pexels-photo-7166929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern tailored living room sofa set',
  },
  {
    id: 'pop-tv-units',
    category: 'furniture',
    title: 'TV Units',
    description: 'Floating entertainment panels with concealed wiring and lower storage drawers.',
    image: 'https://images.pexels.com/photos/6523298/pexels-photo-6523298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Living room featuring custom wall TV unit',
  },
  {
    id: 'pop-metal-gates',
    category: 'fabrication',
    title: 'Metal Gates',
    description: 'Strong mild steel and wrought iron driveway and pedestrian entrance gates.',
    image: 'https://images.pexels.com/photos/2457833/pexels-photo-2457833.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Minimalist custom-fabricated metal main gate',
  },
  {
    id: 'pop-railings',
    category: 'fabrication',
    title: 'Balcony Railings',
    description: 'Safe, clean-lined steel staircase and balcony railings for modern facades.',
    image: 'https://images.pexels.com/photos/9456660/pexels-photo-9456660.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Building balcony railings fabricated from painted steel',
  },
  {
    id: 'pop-fabrication',
    category: 'fabrication',
    title: 'Metal Fabrication',
    description: 'Custom welding structures, terrace sheds, window safety grills, and brackets.',
    image: 'https://images.pexels.com/photos/5845980/pexels-photo-5845980.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Workshop steel welding and structural fabrication',
  },
  {
    id: 'pop-custom-furniture',
    category: 'furniture',
    title: 'Custom Furniture',
    description: 'Made-to-measure beds, dining tables, study desks, and storage solutions.',
    image: 'https://images.pexels.com/photos/6920438/pexels-photo-6920438.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Clean minimalist interior with custom built furniture',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Sliding Doors & Windows Reference',
    category: 'Aluminium Work',
    image: 'https://images.pexels.com/photos/8134753/pexels-photo-8134753.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of full-height sliding glass doors',
  },
  {
    id: 'gal-2',
    title: 'Custom Wardrobe Design Reference',
    category: 'Furniture Work',
    image: 'https://images.pexels.com/photos/7546607/pexels-photo-7546607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of minimalist wooden wardrobe joinery',
  },
  {
    id: 'gal-3',
    title: 'Balcony Railing Fabrication Reference',
    category: 'Fabrication Work',
    image: 'https://images.pexels.com/photos/9456660/pexels-photo-9456660.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of balcony iron railing and architectural facade',
  },
  {
    id: 'gal-4',
    title: 'Modular Kitchen Joinery Reference',
    category: 'Furniture Work',
    image: 'https://images.pexels.com/photos/6920446/pexels-photo-6920446.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of modern modular kitchen cabinetry',
  },
  {
    id: 'gal-5',
    title: 'Metal Gate Fabrication Reference',
    category: 'Fabrication Work',
    image: 'https://images.pexels.com/photos/812526/pexels-photo-812526.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of architectural metal gate fabrication',
  },
  {
    id: 'gal-6',
    title: 'Glass Office Partitions Reference',
    category: 'Aluminium Work',
    image: 'https://images.pexels.com/photos/5511129/pexels-photo-5511129.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of office conference room glass partition',
  },
  {
    id: 'gal-7',
    title: 'Living Room TV Unit Reference',
    category: 'Furniture Work',
    image: 'https://images.pexels.com/photos/6523298/pexels-photo-6523298.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of modern living room wall TV panel',
  },
  {
    id: 'gal-8',
    title: 'Ornamental Balcony Handrail Reference',
    category: 'Fabrication Work',
    image: 'https://images.pexels.com/photos/15995384/pexels-photo-15995384.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Reference showcase of balcony steel railing and window framing',
  },
];
