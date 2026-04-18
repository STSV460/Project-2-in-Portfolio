export const products = [
  // ── AUDIO ──────────────────────────────────────────────
  {
    id: 'prod_001',
    name: 'Aether Pro Earbuds',
    shortDesc: 'Active noise cancellation. 32-hour total battery.',
    description:
      'Engineered for the discerning listener. Aether Pro delivers studio-grade ANC in a form factor that disappears into your day. Adaptive EQ profiles, multipoint Bluetooth 5.3 pairing, and a 10mm beryllium-coated driver that makes everything else sound approximate.',
    price: 189,
    category: 'audio',
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=800&q=85',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=800&q=85',
      'https://images.unsplash.com/photo-1585298723682-7115561c51b7?w=800&q=85',
    ],
    specs: [
      { label: 'Battery', value: '32 Hours' },
      { label: 'Driver', value: '10mm Beryllium' },
      { label: 'Connectivity', value: 'Bluetooth 5.3' },
      { label: 'Weight', value: '5.4g each' },
    ],
    inStock: true,
  },
  {
    id: 'prod_002',
    name: 'Obsidian Over-Ear',
    shortDesc: 'Planar magnetic. 80-hour battery. Zero compromise.',
    description:
      'Planar magnetic drivers in a frame built to last a decade. The Obsidian delivers a soundstage that headphone enthusiasts argue about in forums. Foldable aluminum yoke, memory foam protein leather earpads, and USB-C charging that takes 15 minutes to last all day.',
    price: 349,
    category: 'audio',
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&q=85',
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=800&q=85',
    ],
    specs: [
      { label: 'Battery', value: '80 Hours' },
      { label: 'Driver', value: '40mm Planar' },
      { label: 'Impedance', value: '32 Ohm' },
      { label: 'Weight', value: '285g' },
    ],
    inStock: true,
  },
  {
    id: 'prod_003',
    name: 'Drift Speaker',
    shortDesc: 'IP68 waterproof. 360° sound. 24-hour battery.',
    description:
      'Take it everywhere. The Drift is machined from a single aluminum billet, IP68 rated for submersion up to 3 meters, and tuned by a mastering engineer who spends weekends in a studio. Passive radiator bass, dual tweeters, 24-hour playtime at 80% volume.',
    price: 129,
    category: 'audio',
    badge: null,
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=85',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?w=800&q=85',
      'https://images.unsplash.com/photo-1558089687-f282ffcbc126?w=800&q=85',
    ],
    specs: [
      { label: 'Battery', value: '24 Hours' },
      { label: 'Water Rating', value: 'IP68' },
      { label: 'Output', value: '20W RMS' },
      { label: 'Weight', value: '480g' },
    ],
    inStock: true,
  },

  // ── WORKSPACE ──────────────────────────────────────────
  {
    id: 'prod_004',
    name: 'Apex 65 Keyboard',
    shortDesc: 'Hot-swap linear switches. Gasket-mounted. Aluminum.',
    description:
      'The Apex 65 is what happens when a mechanical keyboard obsessive gets access to a CNC machine. Gasket-mounted 65% layout, full aluminum top and bottom case, hot-swappable Gateron Yellow linears, and a silicone dampening layer that makes the sound of typing genuinely satisfying.',
    price: 219,
    category: 'workspace',
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&q=85',
      'https://images.unsplash.com/photo-1595044426077-d36d9236d54a?w=800&q=85',
      'https://images.unsplash.com/photo-1529958030586-3aae4ca485ff?w=800&q=85',
    ],
    specs: [
      { label: 'Layout', value: '65% (68 Keys)' },
      { label: 'Switches', value: 'Gateron Yellow' },
      { label: 'Case', value: 'CNC Aluminum' },
      { label: 'Connection', value: 'USB-C / Wireless' },
    ],
    inStock: true,
  },
  {
    id: 'prod_005',
    name: 'Vela Mouse',
    shortDesc: 'PAW3395 sensor. 26K DPI. 95g ultralight.',
    description:
      'Precision without the weight tax. The Vela houses a PAW3395 optical sensor in a honeycomb magnesium shell that weighs 95 grams. Sub-1ms polling rate over the 2.4GHz dongle, 70-hour battery, and an ambidextrous shape that fits most grip styles without compromise.',
    price: 89,
    category: 'workspace',
    badge: null,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=85',
      'https://images.unsplash.com/photo-1615750173599-e0be6a60e97c?w=800&q=85',
      'https://images.unsplash.com/photo-1563770557593-e96a2fe61166?w=800&q=85',
    ],
    specs: [
      { label: 'Sensor', value: 'PAW3395' },
      { label: 'Max DPI', value: '26,000' },
      { label: 'Weight', value: '95g' },
      { label: 'Battery', value: '70 Hours' },
    ],
    inStock: true,
  },
  {
    id: 'prod_006',
    name: 'Monolith Stand',
    shortDesc: 'Aluminum monitor arm. Dual display. Cable management.',
    description:
      'Clean desk theology. The Monolith arm eliminates every visible cable and holds dual 32" monitors at exactly the angle your neck prefers. Full articulation, tool-free adjustment, and a tensioning system precise enough to hold position within half a degree.',
    price: 159,
    category: 'workspace',
    badge: null,
    image: 'https://images.unsplash.com/photo-1593640408182-31c228b57cd8?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1593640408182-31c228b57cd8?w=800&q=85',
      'https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=800&q=85',
      'https://images.unsplash.com/photo-1547082299-de196ea013d6?w=800&q=85',
    ],
    specs: [
      { label: 'Max Load', value: '9kg per arm' },
      { label: 'VESA', value: '75x75 / 100x100' },
      { label: 'Material', value: 'CNC Aluminum' },
      { label: 'Cable Mgmt', value: 'Internal routing' },
    ],
    inStock: true,
  },

  // ── CARRY ──────────────────────────────────────────────
  {
    id: 'prod_007',
    name: 'Carbon Slim Wallet',
    shortDesc: 'Carbon fiber + titanium. RFID blocking. 4mm profile.',
    description:
      'Carry exactly what you need and nothing else. The Carbon Slim is milled from a single piece of carbon fiber with a Grade 5 titanium money clip. 4mm thin when loaded with 6 cards, RFID shielded, and built to outlast every phone you will own.',
    price: 79,
    category: 'carry',
    badge: 'New',
    image: 'https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&q=85',
      'https://images.unsplash.com/photo-1604428372963-2a68eba0a7d4?w=800&q=85',
      'https://images.unsplash.com/photo-1578874691223-64558a3ca096?w=800&q=85',
    ],
    specs: [
      { label: 'Material', value: 'Carbon Fiber' },
      { label: 'Clip', value: 'Grade 5 Titanium' },
      { label: 'Thickness', value: '4mm (6 cards)' },
      { label: 'RFID', value: 'Shielded' },
    ],
    inStock: true,
  },
  {
    id: 'prod_008',
    name: 'Volta Ti Pen',
    shortDesc: 'Grade 5 titanium. Bolt-action. Machined to ±0.01mm.',
    description:
      'The Volta is machined to aerospace tolerances from a single rod of Grade 5 titanium. The bolt-action mechanism clicks with a precision that makes airport security feel like applause. Refill with any Parker-style cartridge. Carry for life.',
    price: 95,
    category: 'carry',
    badge: null,
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=800&q=85',
      'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=800&q=85',
      'https://images.unsplash.com/photo-1471107340929-a87cd0f5b5f3?w=800&q=85',
    ],
    specs: [
      { label: 'Material', value: 'Grade 5 Titanium' },
      { label: 'Mechanism', value: 'Bolt-Action' },
      { label: 'Tolerance', value: '±0.01mm' },
      { label: 'Refill', value: 'Parker-Compatible' },
    ],
    inStock: true,
  },
  {
    id: 'prod_009',
    name: 'Cord Keeper Pro',
    shortDesc: 'Full-grain leather. 6 cable slots. Magnetic snap.',
    description:
      'Stop untangling your life every morning. The Cord Keeper Pro organizes six cables in individual slots, snaps shut magnetically, and lays flat so it doesn\'t waste space in your bag. Full-grain vegetable-tanned leather that ages better than you do.',
    price: 49,
    category: 'carry',
    badge: null,
    image: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=800&q=85',
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=85',
      'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=85',
    ],
    specs: [
      { label: 'Material', value: 'Full-Grain Leather' },
      { label: 'Cable Slots', value: '6 Slots' },
      { label: 'Closure', value: 'Magnetic Snap' },
      { label: 'Dimensions', value: '16 × 10 × 1.5cm' },
    ],
    inStock: true,
  },

  // ── POWER ──────────────────────────────────────────────
  {
    id: 'prod_010',
    name: 'Nano 140W GaN',
    shortDesc: 'GaN III. 140W total. Smaller than a golf ball.',
    description:
      'Third-generation gallium nitride technology packs 140W of USB-C and USB-A output into a charger smaller than a standard adapter. Charge a MacBook Pro at full speed while simultaneously charging your phone and earbuds. One outlet. Done.',
    price: 69,
    category: 'power',
    badge: 'Best Seller',
    image: 'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1615526675159-e248c3021d3f?w=800&q=85',
      'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=85',
      'https://images.unsplash.com/photo-1631281956016-3cdc1b2fe5fb?w=800&q=85',
    ],
    specs: [
      { label: 'Total Output', value: '140W' },
      { label: 'Technology', value: 'GaN III' },
      { label: 'Ports', value: '2x USB-C + 1x USB-A' },
      { label: 'Size', value: '45 × 45 × 30mm' },
    ],
    inStock: true,
  },
  {
    id: 'prod_011',
    name: 'Halo Charge Pad',
    shortDesc: 'Qi2 15W. Simultaneous triple device. Ultra-thin.',
    description:
      'Three devices, one surface. The Halo intelligently routes up to 15W to your phone, 5W to your earbuds, and 5W to your watch — simultaneously. Built with aerospace-grade aluminum and a microfiber charging surface that doesn\'t scratch anything.',
    price: 59,
    category: 'power',
    badge: null,
    image: 'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1614624532983-4ce03382d63d?w=800&q=85',
      'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=800&q=85',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800&q=85',
    ],
    specs: [
      { label: 'Standard', value: 'Qi2 15W' },
      { label: 'Devices', value: '3 Simultaneous' },
      { label: 'Surface', value: 'Microfiber' },
      { label: 'Base', value: 'Aerospace Aluminum' },
    ],
    inStock: true,
  },
  {
    id: 'prod_012',
    name: 'Sol Power Bank',
    shortDesc: '20,000mAh. Solar + 65W USB-C. Ruggedized.',
    description:
      'Off-grid power, civilized. The Sol packs 20,000mAh behind a monocrystalline solar panel that can top off the battery over a full day of sun exposure. 65W USB-C output charges a laptop at half speed. MIL-STD-810H drop-rated. Works in rain.',
    price: 119,
    category: 'power',
    badge: 'Sale',
    image: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=600&q=80',
    images: [
      'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&q=85',
      'https://images.unsplash.com/photo-1563770557593-e96a2fe61166?w=800&q=85',
      'https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&q=85',
    ],
    specs: [
      { label: 'Capacity', value: '20,000mAh' },
      { label: 'Max Output', value: '65W USB-C' },
      { label: 'Solar Panel', value: 'Monocrystalline' },
      { label: 'Rating', value: 'MIL-STD-810H' },
    ],
    inStock: true,
  },
];
