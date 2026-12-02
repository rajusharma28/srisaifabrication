export interface BlogArticle {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  image: string;
  imageAlt: string;
  excerpt: string;
  content: string[];
}

export const BLOG_CATEGORIES = [
  'All Articles',
  'Aluminium Doors',
  'Aluminium Windows',
  'Sliding Doors',
  'Furniture Design',
  'Wardrobe Design',
  'False Ceiling',
  'Fabrication Work',
  'Home Improvement',
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'modern-aluminium-sliding-door-designs',
    title: 'Modern Aluminium Sliding Door Designs',
    category: 'Sliding Doors',
    date: 'February 18, 2025',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/13600834/pexels-photo-13600834.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern home living room with slim aluminium sliding glass doors',
    excerpt: 'Choosing between 2-track, 3-track, and heavy-duty multi-panel sliding doors for balconies and living rooms.',
    content: [
      'Modern residential spaces increasingly favor wide openings that merge living rooms with balconies or patios. Aluminium sliding doors provide slim structural profiles capable of carrying large toughened glass panels without warping over time.',
      'Two-track sliding doors work well for standard openings, while three-track systems allow you to open up two-thirds of the width or incorporate an integrated pleated mosquito mesh panel. Selecting heavy-duty tandem rollers ensures effortless daily movement.',
      'Powder-coated matte black, charcoal gray, and champagne anodized finishes offer long-lasting corrosion resistance suitable for humid monsoon climates.',
    ],
  },
  {
    slug: 'best-aluminium-window-designs-for-homes',
    title: 'Best Aluminium Window Designs for Homes',
    category: 'Aluminium Windows',
    date: 'February 11, 2025',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/2030037/pexels-photo-2030037.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Airy apartment interior featuring clear glass aluminium windows',
    excerpt: 'Compare sliding windows, casement styles, and integrated mesh tracks for ventilation, daylight, and acoustic comfort.',
    content: [
      'Selecting the right window configuration improves natural ventilation, rain protection, and daylight across every room in your house.',
      'Three-track sliding windows remain the most versatile option for urban apartments because they combine two glass panels with one sliding wire mesh panel. Casement windows hinge outward and provide tight EPDM rubber gasket sealing against traffic noise and dust.',
      'When ordering custom windows, confirm glass thickness—typically 5mm clear or frosted for standard bays and 6mm to 8mm toughened glass for larger floor-to-ceiling spans.',
    ],
  },
  {
    slug: 'aluminium-main-door-design-ideas',
    title: 'Aluminium Main Door Design Ideas',
    category: 'Aluminium Doors',
    date: 'January 29, 2025',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/8134818/pexels-photo-8134818.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Contemporary house entrance with durable aluminium glass main door',
    excerpt: 'Combine sturdy extruded aluminium frames with decorative louvers, frosted glass, and multi-point locks.',
    content: [
      'Entrance doors endure daily foot traffic, direct sunlight, and rain exposure. Heavy-gauge extruded aluminium sections deliver structural stiffness without swelling or termite vulnerability.',
      'Popular styles include full-height frosted toughened glass panels for hallways, ACP-cladded solid flush doors for privacy, and wood-grain powder coating for traditional warmth combined with metal longevity.',
    ],
  },
  {
    slug: 'modern-false-ceiling-designs',
    title: 'Modern False Ceiling Designs',
    category: 'False Ceiling',
    date: 'January 19, 2025',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/5511098/pexels-photo-5511098.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern office workspace with structured grid ceiling and lighting',
    excerpt: 'Practical insights on gypsum, PVC, and aluminium grid ceilings for living rooms, kitchens, and commercial offices.',
    content: [
      'A well-planned false ceiling conceals electrical conduits, AC ducting, and structural beams while creating balanced recessed and cove lighting across the room.',
      'In homes, seamless gypsum boards frame sleek perimeter cove channels. In offices, retail stores, and humid washrooms, modular aluminium T-grid and PVC ceiling panels allow straightforward access for wiring maintenance.',
    ],
  },
  {
    slug: 'custom-furniture-ideas-for-small-homes',
    title: 'Custom Furniture Ideas for Small Homes',
    category: 'Furniture Design',
    date: 'January 12, 2025',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/7546725/pexels-photo-7546725.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Minimalist living space with tailored beige sofa and compact white storage cabinetry',
    excerpt: 'Maximize floor space with hydraulic storage beds, wall-mounted TV units, and made-to-measure sofas.',
    content: [
      'Standard retail furniture often leaves wasted gaps in compact apartments. Measuring exact wall corners allows custom cabinetry and seating to utilize every square inch efficiently.',
      'Consider beds with hydraulic box storage, sofa sets with under-seat compartments, wall-hung TV consoles that keep floor space visible, and fold-down dining units paired with sturdy timber benches.',
    ],
  },
  {
    slug: 'modern-wardrobe-design-ideas',
    title: 'Modern Wardrobe Design Ideas',
    category: 'Wardrobe Design',
    date: 'January 04, 2025',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/7546607/pexels-photo-7546607.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Built-in gray bedroom wardrobe extending to full ceiling height',
    excerpt: 'Organize storage cleanly with floor-to-ceiling loft wardrobes, sliding shutters, and smooth internal drawers.',
    content: [
      'Extending your wardrobe up to ceiling height eliminates dust traps on top of the unit and adds deep seasonal loft storage.',
      'In narrow bedrooms where swing doors hit the bed edge, aluminium-framed sliding wardrobe doors save up to two feet of clearance while offering mirror, frosted glass, or matte laminate finishes.',
    ],
  },
  {
    slug: 'aluminium-vs-wooden-windows',
    title: 'Aluminium vs Wooden Windows',
    category: 'Home Improvement',
    date: 'December 22, 2024',
    readTime: '5 min read',
    image: 'https://images.pexels.com/photos/7534230/pexels-photo-7534230.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern workplace window wall comparing sleek aluminium mullions with wooden accents',
    excerpt: 'Compare cost, weather resistance, sightlines, and long-term upkeep between extruded aluminium and timber frames.',
    content: [
      'While timber offers traditional character, it demands periodic polishing and expands during heavy rains. Extruded aluminium retains dimensional stability year after year.',
      'Slim aluminium profiles also allow larger glass areas per window opening, bringing in more natural daylight while resisting rust, rot, and termite damage.',
    ],
  },
  {
    slug: 'how-to-choose-a-custom-sofa',
    title: 'How to Choose a Custom Sofa',
    category: 'Furniture Design',
    date: 'December 14, 2024',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/7166929/pexels-photo-7166929.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Modern living room fitted with tailored leather sofa and clean timber flooring',
    excerpt: 'What to check regarding internal wood frame strength, cushion foam density, and stain-resistant upholstery fabrics.',
    content: [
      'A lasting custom sofa starts inside with seasoned hardwood framing rather than particle board, supported by elastic webbing and zigzag pocket springs.',
      'Always request high-density 40D PU foam cushions for seat retention paired with washable linen-blend, velvet, or leatherette fabrics suited for everyday family use.',
    ],
  },
  {
    slug: 'metal-gate-design-ideas',
    title: 'Metal Gate Design Ideas',
    category: 'Fabrication Work',
    date: 'December 05, 2024',
    readTime: '4 min read',
    image: 'https://images.pexels.com/photos/2457833/pexels-photo-2457833.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Minimalist modern fabricated black steel driveway gate',
    excerpt: 'Durable mild steel main gates, sliding driveway designs, and clean architectural slat patterns for property safety.',
    content: [
      'Modern perimeter gates favor horizontal mild steel slats, square tubular box sections, and laser-cut privacy screens coated with anti-rust epoxy primer before top finishing paint.',
      'If driveway clearance is tight inside the compound, installing a bottom-track sliding gate frees up parking length immediately.',
    ],
  },
  {
    slug: 'aluminium-window-maintenance-tips',
    title: 'Aluminium Window Maintenance Tips',
    category: 'Home Improvement',
    date: 'November 26, 2024',
    readTime: '3 min read',
    image: 'https://images.pexels.com/photos/6197111/pexels-photo-6197111.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    imageAlt: 'Clean glass window pane and aluminium track maintenance in sunlit home',
    excerpt: 'Simple steps to keep sliding tracks free from dust, inspect drainage slots, and protect locks and rollers.',
    content: [
      'Smooth sliding action depends mainly on clean lower tracks. Vacuum sand and grit from window grooves every few weeks using a brush attachment.',
      'Wipe anodized or powder-coated frames with mild soap and water rather than harsh abrasive cleaners, and inspect silicone weather stripping around glass panes before monsoon onset.',
    ],
  },
];
