/**
 * TradeUp B2B Platform Dataset
 * Comprehensive categories, products with tiered pricing, freight routes, and B2B payment methods.
 */

const B2B_DATA = {
  currencies: {
    USD: { symbol: '$', rate: 1.0, name: 'US Dollar' },
    EUR: { symbol: '€', rate: 0.92, name: 'Euro' },
    GBP: { symbol: '£', rate: 0.79, name: 'British Pound' },
    CNY: { symbol: '¥', rate: 7.23, name: 'Chinese Yuan' },
    INR: { symbol: '₹', rate: 86.5, name: 'Indian Rupee' }
  },

  categories: [
    {
      id: 'machinery',
      name: 'Industrial Machinery & Automation',
      slug: 'industrial-machinery',
      icon: 'cog',
      count: '14,280+ Products',
      avgLeadTime: '15-25 Days',
      minMoq: '1 Unit',
      heroImage: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      description: 'Precision CNC milling centers, 6-axis robotic arms, automated packaging lines, and hydraulic presses with CE/ISO certification.',
      subcategories: ['CNC Machining Centers', 'Industrial Robotic Arms', 'Hydraulic Press Systems', 'Automated Packaging Lines', 'Laser Cutting Machines']
    },
    {
      id: 'electronics',
      name: 'Electronics & Semiconductors',
      slug: 'electronics-semiconductors',
      icon: 'cpu',
      count: '38,900+ Products',
      avgLeadTime: '7-14 Days',
      minMoq: '500 Pcs',
      heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      description: 'Multi-layer PCB assemblies, automotive microcontrollers, industrial sensors, and GaN power management modules.',
      subcategories: ['PCB & PCBA Assemblies', 'Microcontrollers & ICs', 'Optoelectronic Sensors', 'Industrial Power Supplies', 'Embedded IoT Modules']
    },
    {
      id: 'cleanenergy',
      name: 'Commercial Clean Energy & Storage',
      slug: 'clean-energy',
      icon: 'zap',
      count: '9,450+ Products',
      avgLeadTime: '18-30 Days',
      minMoq: '10 Units',
      heroImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
      description: 'Utility-scale solar inverters, LiFePO4 rack-mount battery storage systems, and industrial EV charging stations.',
      subcategories: ['LiFePO4 Energy Storage (BESS)', 'Commercial Solar Inverters', 'High-Power EV DC Chargers', 'Wind Turbine Generators', 'Smart Grid Transformers']
    },
    {
      id: 'packaging',
      name: 'Sustainable Packaging & Printing',
      slug: 'packaging-printing',
      icon: 'box',
      count: '24,100+ Products',
      avgLeadTime: '10-20 Days',
      minMoq: '1,000 Pcs',
      heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      description: 'FSC-certified corrugated cartons, biodegradable PLA barrier films, custom embossed luxury rigid boxes, and tin canisters.',
      subcategories: ['Biodegradable PLA Pouches', 'Corrugated Shipping Master Cartons', 'Custom Rigid Gift Boxes', 'Thermal Barcode Labels', 'Aluminum & Tin Containers']
    },
    {
      id: 'chemicals',
      name: 'Raw Materials & Specialty Chemicals',
      slug: 'raw-materials-chemicals',
      icon: 'flask-conical',
      count: '11,800+ Products',
      avgLeadTime: '12-25 Days',
      minMoq: '5 Metric Tons',
      heroImage: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
      description: 'Virgin polymer granules (PP/HDPE/PET), industrial solvents, titanium dioxide pigment, and structural aluminum alloys.',
      subcategories: ['Virgin & Recycled Polymers', 'Titanium Dioxide Pigments', 'Industrial Solvents & Resins', 'Extruded Aluminum Profiles', 'Rare Earth Compounds']
    },
    {
      id: 'medical',
      name: 'Medical Devices & Lab Equipment',
      slug: 'medical-devices',
      icon: 'activity',
      count: '16,700+ Products',
      avgLeadTime: '10-18 Days',
      minMoq: '100 Units',
      heroImage: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
      description: 'FDA-cleared diagnostic autoclaves, digital ultrasound scanners, sterile surgical instrument sets, and PPE bulk crates.',
      subcategories: ['Diagnostic Imaging Systems', 'Hospital Autoclaves', 'Surgical Stainless Instruments', 'Class 100 Cleanroom Consumables', 'Multiparameter Patient Monitors']
    },
    {
      id: 'textiles',
      name: 'Technical Textiles & Workwear',
      slug: 'textiles-apparel',
      icon: 'shirt',
      count: '21,300+ Products',
      avgLeadTime: '20-35 Days',
      minMoq: '500 Pcs',
      heroImage: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
      description: 'Nomex flame-retardant industrial workwear, high-visibility EN ISO 20471 safety garments, and hydrophobic ripstop fabrics.',
      subcategories: ['Flame-Retardant Safety Wear', 'Hi-Vis Construction Vests', 'Ballistic Cordura Fabrics', 'Antistatic Cleanroom Suits', 'Recycled Polyester Yarn Spools']
    },
    {
      id: 'hardware',
      name: 'Construction Hardware & Fasteners',
      slug: 'construction-hardware',
      icon: 'wrench',
      count: '31,500+ Products',
      avgLeadTime: '14-22 Days',
      minMoq: '10,000 Pcs',
      heroImage: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
      description: 'Grade 8.8 & 10.9 structural bolts, stainless steel pipe fittings, architectural door hardware, and scaffolding clamps.',
      subcategories: ['High-Tensile Structural Bolts', 'Stainless 316 Flanges & Fittings', 'Heavy Scaffolding Couplers', 'Architectural Heavy Hinges', 'Diamond Core Drill Bits']
    }
  ],

  products: [
    {
      id: 'PRD-MCH-001',
      name: 'Precision 5-Axis CNC Milling Center with Siemens 840D Controller',
      categoryId: 'machinery',
      supplier: {
        name: 'Apex Precision Dynamics Co., Ltd.',
        country: 'Germany / Taiwan Joint Venture',
        rating: 4.9,
        reviewsCount: 142,
        verifiedYears: 12,
        tradeAssuranceLimit: 1200000,
        responseRate: '99.2%',
        certifications: ['ISO 9001:2015', 'CE Machinery Directive', 'TÜV Rheinland']
      },
      image: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80',
      leadTime: '25-35 Days',
      origin: 'Taichung, Taiwan',
      incoTerms: 'FOB / CIF / DDP',
      moq: 1,
      pricingTiers: [
        { min: 1, max: 2, price: 58500, label: '1 - 2 Units' },
        { min: 3, max: 5, price: 52900, label: '3 - 5 Units' },
        { min: 6, max: 99, price: 47800, label: '6+ Units (Fleet)' }
      ],
      specifications: {
        'Spindle Speed': '24,000 RPM Direct Drive',
        'Travel (X/Y/Z)': '650 x 520 x 480 mm',
        'Rotary Table': 'Ø 500 mm with Torque Motor',
        'Tool Magazine': '40-Tool Arm-type ATC',
        'Positioning Accuracy': '± 0.003 mm'
      },
      samplePrice: 62000,
      tags: ['Top Seller', 'CE Certified', 'Turnkey Solution'],
      inStock: 12
    },
    {
      id: 'PRD-MCH-002',
      name: '6-Axis Industrial Articulated Welding Robot Arm (20kg Payload)',
      categoryId: 'machinery',
      supplier: {
        name: 'SinoRobotics Automation Ltd.',
        country: 'Shenzhen, China',
        rating: 4.8,
        reviewsCount: 98,
        verifiedYears: 8,
        tradeAssuranceLimit: 850000,
        responseRate: '98.5%',
        certifications: ['CE', 'ISO 14001', 'RoHS']
      },
      image: 'https://images.unsplash.com/photo-1616401784845-180882ba9ba8?auto=format&fit=crop&w=800&q=80',
      leadTime: '15-20 Days',
      origin: 'Shenzhen, China',
      incoTerms: 'FOB / EXW / CIF',
      moq: 1,
      pricingTiers: [
        { min: 1, max: 3, price: 14800, label: '1 - 3 Units' },
        { min: 4, max: 9, price: 12900, label: '4 - 9 Units' },
        { min: 10, max: 99, price: 11200, label: '10+ Units' }
      ],
      specifications: {
        'Payload': '20 kg',
        'Reach': '1,820 mm Radius',
        'Repeatability': '± 0.04 mm',
        'Drive System': 'Japanese Harmonic Drive + AC Servos',
        'Communication': 'EtherCAT / PROFINET / Modbus TCP'
      },
      samplePrice: 16000,
      tags: ['Smart Factory', 'Rapid Dispatch'],
      inStock: 25
    },
    {
      id: 'PRD-ELE-001',
      name: 'Automotive Grade 32-Bit Microcontroller IC (LQFP-100, AEC-Q100)',
      categoryId: 'electronics',
      supplier: {
        name: 'Vanguard Microelectronics Corp.',
        country: 'Hsinchu, Taiwan',
        rating: 4.95,
        reviewsCount: 310,
        verifiedYears: 15,
        tradeAssuranceLimit: 2500000,
        responseRate: '100%',
        certifications: ['AEC-Q100 Grade 1', 'ISO/TS 16949', 'RoHS']
      },
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=800&q=80',
      leadTime: '7-12 Days',
      origin: 'Hsinchu, Taiwan',
      incoTerms: 'FCA / FOB / DDP Air Express',
      moq: 1000,
      pricingTiers: [
        { min: 1000, max: 4999, price: 4.85, label: '1,000 - 4,999 Pcs' },
        { min: 5000, max: 19999, price: 3.90, label: '5,000 - 19,999 Pcs' },
        { min: 20000, max: 999999, price: 3.15, label: '20,000+ Pcs' }
      ],
      specifications: {
        'Core': 'ARM Cortex-M7 @ 400 MHz',
        'Flash Memory': '2 MB Embedded Flash',
        'SRAM': '512 KB',
        'Operating Temp': '-40°C to +125°C',
        'Package': 'LQFP-100 Tray Pack (1,500/box)'
      },
      samplePrice: 95,
      tags: ['AEC-Q100', 'Direct Reel Tray', 'Zero Defect Policy'],
      inStock: 140000
    },
    {
      id: 'PRD-ELE-002',
      name: 'High-Density 8-Layer HDI PCB Assembly with Gold Plating (ENIG)',
      categoryId: 'electronics',
      supplier: {
        name: 'Shenzhen FastTurn PCB Solutions',
        country: 'Shenzhen, China',
        rating: 4.88,
        reviewsCount: 220,
        verifiedYears: 10,
        tradeAssuranceLimit: 950000,
        responseRate: '98.9%',
        certifications: ['IPC-A-610 Class 3', 'UL94V-0', 'ISO 9001']
      },
      image: 'https://images.unsplash.com/photo-1555680202-c86f0e12f086?auto=format&fit=crop&w=800&q=80',
      leadTime: '8-14 Days',
      origin: 'Shenzhen, China',
      incoTerms: 'FOB / DDP Air',
      moq: 200,
      pricingTiers: [
        { min: 200, max: 999, price: 28.50, label: '200 - 999 Boards' },
        { min: 1000, max: 4999, price: 19.80, label: '1,000 - 4,999 Boards' },
        { min: 5000, max: 99999, price: 14.20, label: '5,000+ Boards' }
      ],
      specifications: {
        'Layer Count': '8-Layer Any-layer Microvia',
        'Base Material': 'Isola FR408HR High-Tg 180°C',
        'Surface Finish': 'Electroless Nickel Immersion Gold (ENIG)',
        'Min Line/Space': '3 / 3 mil (0.075 mm)',
        'Impedance Control': '± 7% Single-ended & Differential'
      },
      samplePrice: 350,
      tags: ['SMT Turnkey', 'X-Ray Inspected', 'AOI Tested'],
      inStock: 5000
    },
    {
      id: 'PRD-ENE-001',
      name: 'Industrial LiFePO4 Battery Energy Storage System (BESS 215kWh Rack)',
      categoryId: 'cleanenergy',
      supplier: {
        name: 'VoltScale Power Systems GmbH',
        country: 'Munich, Germany',
        rating: 4.96,
        reviewsCount: 84,
        verifiedYears: 14,
        tradeAssuranceLimit: 3500000,
        responseRate: '99.5%',
        certifications: ['UL 9540A', 'IEC 62619', 'UN 38.3', 'CE']
      },
      image: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=800&q=80',
      leadTime: '20-30 Days',
      origin: 'Hamburg, Germany',
      incoTerms: 'CIF / DDP Sea Freight',
      moq: 1,
      pricingTiers: [
        { min: 1, max: 3, price: 38500, label: '1 - 3 Racks' },
        { min: 4, max: 9, price: 33200, label: '4 - 9 Racks' },
        { min: 10, max: 50, price: 28900, label: '10+ Racks (Megawatt)' }
      ],
      specifications: {
        'Nominal Capacity': '215 kWh per Cabinet',
        'Cell Chemistry': 'Grade-A 3.2V 280Ah LiFePO4',
        'Cycle Life': '> 6,500 Cycles @ 80% DoD',
        'Cooling System': 'Liquid Cooling with Thermal Runaway Isolation',
        'Fire Suppression': 'Integrated Aerosol Fire Extinguisher (NFPA 855)'
      },
      samplePrice: 42000,
      tags: ['UL9540A Tested', 'Liquid Cooled', '10-Yr Warranty'],
      inStock: 8
    },
    {
      id: 'PRD-ENE-002',
      name: 'Three-Phase 100kW Commercial Solar String Inverter (Grid-Tied)',
      categoryId: 'cleanenergy',
      supplier: {
        name: 'Solarix Energy Tech Co., Ltd.',
        country: 'Ningbo, China',
        rating: 4.87,
        reviewsCount: 165,
        verifiedYears: 9,
        tradeAssuranceLimit: 1100000,
        responseRate: '98.7%',
        certifications: ['VDE-AR-N 4105', 'IEC 62109', 'IEEE 1547', 'CE']
      },
      image: 'https://images.unsplash.com/photo-1545259741-2ea3ebf61fa3?auto=format&fit=crop&w=800&q=80',
      leadTime: '12-18 Days',
      origin: 'Ningbo, China',
      incoTerms: 'FOB / CIF',
      moq: 2,
      pricingTiers: [
        { min: 2, max: 9, price: 3450, label: '2 - 9 Units' },
        { min: 10, max: 29, price: 2980, label: '10 - 29 Units' },
        { min: 30, max: 200, price: 2540, label: '30+ Units' }
      ],
      specifications: {
        'Max AC Output': '110 kVA',
        'Max Efficiency': '98.8% (Euro 98.4%)',
        'MPPT Trackers': '9 Independent MPPTs / 18 Inputs',
        'Protection': 'IP66 Waterproof & C5 Corrosion Resistant',
        'Monitoring': '4G / Wi-Fi / RS485 Smart Cloud'
      },
      samplePrice: 3800,
      tags: ['High Efficiency', 'IP66 Outdoor', 'B2B Top Seller'],
      inStock: 45
    },
    {
      id: 'PRD-PKG-001',
      name: 'Custom Printed Biodegradable PLA Stand-Up Barrier Pouches with Degassing Valve',
      categoryId: 'packaging',
      supplier: {
        name: 'EcoPack Global Solutions BV',
        country: 'Rotterdam, Netherlands',
        rating: 4.92,
        reviewsCount: 280,
        verifiedYears: 11,
        tradeAssuranceLimit: 750000,
        responseRate: '99.1%',
        certifications: ['OK Compost Home (EN 13432)', 'BPI Certified', 'FDA 21 CFR']
      },
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=800&q=80',
      leadTime: '14-21 Days',
      origin: 'Rotterdam, Netherlands',
      incoTerms: 'FOB / DDP Europe/US',
      moq: 5000,
      pricingTiers: [
        { min: 5000, max: 19999, price: 0.38, label: '5,000 - 19,999 Pcs' },
        { min: 20000, max: 49999, price: 0.27, label: '20,000 - 49,999 Pcs' },
        { min: 50000, max: 500000, price: 0.18, label: '50,000+ Pcs' }
      ],
      specifications: {
        'Material Structure': 'Kraft Paper / PLA Barrier / Plant Bio-Resin',
        'Thickness': '130 microns',
        'Barrier Properties': 'High Oxygen & Moisture Barrier (<0.5 cc/m²/day)',
        'Print Method': '10-Color Rotogravure with Non-toxic Soy Inks',
        'Closure': 'Resealable Biodegradable Press-to-Close Zipper'
      },
      samplePrice: 45,
      tags: ['100% Compostable', 'Zero Microplastics', 'Food Contact Safe'],
      inStock: 250000
    },
    {
      id: 'PRD-PKG-002',
      name: 'Heavy-Duty Double-Wall Corrugated Master Shipping Boxes (ECT 48)',
      categoryId: 'packaging',
      supplier: {
        name: 'KraftWorks Industrial Packaging Co.',
        country: 'Mumbai, India',
        rating: 4.85,
        reviewsCount: 195,
        verifiedYears: 16,
        tradeAssuranceLimit: 600000,
        responseRate: '97.8%',
        certifications: ['FSC Recycled', 'ISO 14001', 'ISTA 3A Drop Tested']
      },
      image: 'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=800&q=80',
      leadTime: '10-15 Days',
      origin: 'Mumbai, India',
      incoTerms: 'FOB Nhava Sheva / CIF',
      moq: 2000,
      pricingTiers: [
        { min: 2000, max: 9999, price: 1.15, label: '2,000 - 9,999 Boxes' },
        { min: 10000, max: 24999, price: 0.88, label: '10,000 - 24,999 Boxes' },
        { min: 25000, max: 200000, price: 0.69, label: '25,000+ Boxes' }
      ],
      specifications: {
        'Flute Profile': 'BC Double Wall (approx 6.5 mm)',
        'Bursting Strength': '275 lbs/sq inch',
        'Edge Crush Test (ECT)': '48 lbs/inch',
        'Standard Pallet Size': '600 x 400 x 400 mm (Customizable)',
        'Water Resistance': 'Paraffin-Free Hydrophobic Coating'
      },
      samplePrice: 30,
      tags: ['FSC Certified', 'Stacking Rated 450kg', 'Export Standard'],
      inStock: 80000
    },
    {
      id: 'PRD-CHM-001',
      name: 'Virgin Polypropylene PP Granules (Injection Grade, Melt Flow 12)',
      categoryId: 'chemicals',
      supplier: {
        name: 'PetroChem Alliance International',
        country: 'Jubail, Saudi Arabia',
        rating: 4.93,
        reviewsCount: 176,
        verifiedYears: 18,
        tradeAssuranceLimit: 5000000,
        responseRate: '99.4%',
        certifications: ['ISO 9001', 'REACH Compliant', 'FDA 177.1520']
      },
      image: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=800&q=80',
      leadTime: '15-25 Days',
      origin: 'Jubail Commercial Port, KSA',
      incoTerms: 'FOB / CFR / CIF Major Global Ports',
      moq: 25,
      pricingTiers: [
        { min: 25, max: 74, price: 1120, label: '25 - 74 MT (1-3 Containers)' },
        { min: 75, max: 199, price: 1020, label: '75 - 199 MT (Bulk Sea)' },
        { min: 200, max: 2000, price: 940, label: '200+ Metric Tons' }
      ],
      specifications: {
        'Melt Mass-Flow Rate (MFR)': '12 g/10 min (230°C / 2.16 kg)',
        'Tensile Strength @ Yield': '34 MPa',
        'Flexural Modulus': '1,450 MPa',
        'Packaging': '25 kg Bags on Heat-treated Pallets (1 MT/pallet)',
        'Container Loading': '24.75 MT per 40ft High Cube Container'
      },
      samplePrice: 150,
      tags: ['Prime Virgin Grade', 'REACH Certified', 'Commodity Bulk'],
      inStock: 1200
    },
    {
      id: 'PRD-CHM-002',
      name: 'Chloride Process Titanium Dioxide Pigment (Rutile TiO2 R-996)',
      categoryId: 'chemicals',
      supplier: {
        name: 'Titan Chemical Minerals Group',
        country: 'Shandong, China',
        rating: 4.89,
        reviewsCount: 138,
        verifiedYears: 13,
        tradeAssuranceLimit: 1800000,
        responseRate: '98.9%',
        certifications: ['ISO 9001', 'ISO 14001', 'REACH registered']
      },
      image: 'https://images.unsplash.com/photo-1607613009820-a29f7bb81c04?auto=format&fit=crop&w=800&q=80',
      leadTime: '12-20 Days',
      origin: 'Qingdao Port, China',
      incoTerms: 'FOB / CIF',
      moq: 5,
      pricingTiers: [
        { min: 5, max: 19, price: 2350, label: '5 - 19 MT' },
        { min: 20, max: 49, price: 2150, label: '20 - 49 MT (FCL)' },
        { min: 50, max: 500, price: 1980, label: '50+ MT' }
      ],
      specifications: {
        'TiO2 Content': '≥ 94.5%',
        'Rutile Crystal Content': '≥ 98.2%',
        'Color (L* value)': '≥ 95.0',
        'Oil Absorption': '17 - 20 g/100g',
        'Applications': 'Automotive Coatings, Masterbatch Plastics, Paper'
      },
      samplePrice: 90,
      tags: ['High Whiteness', 'Chloride Process', 'Ultra Weatherability'],
      inStock: 350
    },
    {
      id: 'PRD-MED-001',
      name: 'Class B Medical Pre-Vacuum Autoclave Sterilizer (45L Capacity)',
      categoryId: 'medical',
      supplier: {
        name: 'MediTech Instruments Europe S.A.',
        country: 'Milan, Italy',
        rating: 4.97,
        reviewsCount: 112,
        verifiedYears: 17,
        tradeAssuranceLimit: 1500000,
        responseRate: '99.8%',
        certifications: ['EN 13060 Standard', 'CE 0123 Medical', 'FDA 510(k) Cleared']
      },
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&w=800&q=80',
      leadTime: '10-18 Days',
      origin: 'Milan, Italy',
      incoTerms: 'FOB Genoa / DDP Worldwide',
      moq: 5,
      pricingTiers: [
        { min: 5, max: 19, price: 2450, label: '5 - 19 Units' },
        { min: 20, max: 49, price: 2080, label: '20 - 49 Units' },
        { min: 50, max: 300, price: 1750, label: '50+ Units' }
      ],
      specifications: {
        'Chamber Volume': '45 Liters Medical Grade 316L Stainless Steel',
        'Sterilization Temp': '121°C / 134°C with Fractionated Pre-Vacuum',
        'Drying System': 'Active Heated Vacuum Pump with HEPA Filter',
        'Data Logging': 'Built-in Thermal Printer & USB Port',
        'Sterilization Cycles': 'Hollow, Porous, Prion, Liquid, Bowie-Dick Test'
      },
      samplePrice: 2800,
      tags: ['FDA 510(k)', 'Hospital Grade', 'Fractionated Vacuum'],
      inStock: 60
    },
    {
      id: 'PRD-MED-002',
      name: 'Multi-Parameter Intensive Care Bedside Patient Monitor (15-inch Touch)',
      categoryId: 'medical',
      supplier: {
        name: 'BioVital Systems Ltd.',
        country: 'Shenzhen, China',
        rating: 4.88,
        reviewsCount: 146,
        verifiedYears: 9,
        tradeAssuranceLimit: 900000,
        responseRate: '98.6%',
        certifications: ['CE 0482', 'ISO 13485', 'CFDA Registered']
      },
      image: 'https://images.unsplash.com/photo-1516549655169-df83a0774514?auto=format&fit=crop&w=800&q=80',
      leadTime: '8-14 Days',
      origin: 'Shenzhen, China',
      incoTerms: 'FOB / CIF / DDP Express',
      moq: 10,
      pricingTiers: [
        { min: 10, max: 29, price: 890, label: '10 - 29 Units' },
        { min: 30, max: 99, price: 740, label: '30 - 99 Units' },
        { min: 100, max: 1000, price: 610, label: '100+ Units' }
      ],
      specifications: {
        'Display': '15.6" Anti-glare Color TFT Touch Screen',
        'Parameters': 'ECG (3/5/12 lead), SpO2, NIBP, Dual Temp, Resp, PR',
        'Optional Add-ons': 'Dual IBP, EtCO2 (Microstream), Cardiac Output',
        'Battery Backup': 'Rechargeable Li-ion (Up to 6 hours continuous)',
        'Network Connectivity': 'Wi-Fi / LAN to Central Monitoring Station'
      },
      samplePrice: 1100,
      tags: ['CE Medical', 'Central Station Ready', 'Touch Screen'],
      inStock: 120
    },
    {
      id: 'PRD-TXT-001',
      name: 'Nomex Comfort Flame-Retardant Anti-Static Offshore Boiler Suit',
      categoryId: 'textiles',
      supplier: {
        name: 'Guardian Protective Wear Corp.',
        country: 'Karachi, Pakistan',
        rating: 4.91,
        reviewsCount: 204,
        verifiedYears: 14,
        tradeAssuranceLimit: 850000,
        responseRate: '99.0%',
        certifications: ['EN ISO 11612 (A1+A2, B1, C1)', 'EN 1149-5', 'NFPA 2112']
      },
      image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=800&q=80',
      leadTime: '20-28 Days',
      origin: 'Port of Karachi',
      incoTerms: 'FOB / CIF',
      moq: 500,
      pricingTiers: [
        { min: 500, max: 1999, price: 34.50, label: '500 - 1,999 Pcs' },
        { min: 2000, max: 4999, price: 28.20, label: '2,000 - 4,999 Pcs' },
        { min: 5000, max: 50000, price: 22.80, label: '5,000+ Pcs' }
      ],
      specifications: {
        'Fabric Composition': '93% Nomex / 5% Kevlar / 2% Carbon Antistatic',
        'Fabric Weight': '220 gsm (6.5 oz/yd²)',
        'Reflective Tape': '3M Scotchlite 8935 FR High-Visibility Tape (50mm)',
        'Zipper': 'YKK Heavy Duty Two-way Brass FR Concealed Zippers',
        'Sizes': 'Euro 44 - 66 (Custom Tall & Regular fits available)'
      },
      samplePrice: 65,
      tags: ['NFPA 2112', 'Offshore Rated', 'Inherent FR'],
      inStock: 15000
    },
    {
      id: 'PRD-HDW-001',
      name: 'Grade 10.9 Heavy Hex Structural Bolts with Nuts & Washers (Hot-Dip Galvanized)',
      categoryId: 'hardware',
      supplier: {
        name: 'Apex Fastener Manufacturing Group',
        country: 'Ningbo, China',
        rating: 4.86,
        reviewsCount: 168,
        verifiedYears: 12,
        tradeAssuranceLimit: 1200000,
        responseRate: '98.3%',
        certifications: ['ASTM A325 / A490', 'ISO 898-1', 'EN 14399 CE']
      },
      image: 'https://images.unsplash.com/photo-1581092335397-9583fe92d232?auto=format&fit=crop&w=800&q=80',
      leadTime: '15-22 Days',
      origin: 'Ningbo Port, China',
      incoTerms: 'FOB / CIF / CFR',
      moq: 10000,
      pricingTiers: [
        { min: 10000, max: 49999, price: 0.42, label: '10k - 49.9k Sets' },
        { min: 50000, max: 199999, price: 0.31, label: '50k - 199k Sets' },
        { min: 200000, max: 2000000, price: 0.23, label: '200k+ Sets (Bulk)' }
      ],
      specifications: {
        'Standard': 'ISO 4014 / DIN 931 / ASTM A325M',
        'Tensile Strength': '1,040 N/mm²',
        'Surface Coating': 'Hot Dip Galvanized (HDG ≥ 55 microns zinc)',
        'Salt Spray Resistance': '> 1,000 Hours without Red Rust',
        'Sizes': 'M16 to M36, Lengths 50mm to 280mm'
      },
      samplePrice: 50,
      tags: ['Grade 10.9', 'Structural Bridge Rated', '1000hr Salt Spray'],
      inStock: 850000
    }
  ],

  shipments: [
    {
      trackingNumber: 'TRD-882910-US',
      vesselName: 'Pacific Titan (IMO 9821445)',
      carrier: 'Ocean Network Express (ONE)',
      containerId: 'ONEU-9402194 (40ft High Cube Reefer)',
      origin: { name: 'Shenzhen Yantian Port, CN', lat: 22.575, lng: 114.276 },
      destination: { name: 'Port of Los Angeles, USA', lat: 33.743, lng: -118.267 },
      currentPosition: { lat: 28.45, lng: 172.18 },
      status: 'In Transit - Pacific Ocean',
      progressPercent: 68,
      speedKnots: 19.4,
      heading: '078° ENE',
      eta: '4 Days 8 Hours (Sep 12, 2026)',
      temperature: '-18.2°C (Set: -18.0°C)',
      cargo: '320 Units Industrial Automation & LiFePO4 Battery Systems',
      shipper: 'SinoRobotics Automation Ltd.',
      consignee: 'Global Dynamics Logistics LLC (Long Beach, CA)',
      waypoints: [
        { name: 'Factory Pick-up & Export Packaging', status: 'Completed', date: 'Aug 24, 2026', time: '09:30 CST', port: 'Dongguan Hub' },
        { name: 'Customs Cleared & Terminal Gate-In', status: 'Completed', date: 'Aug 26, 2026', time: '14:15 CST', port: 'Yantian Container Terminal' },
        { name: 'Vessel Loaded & Ocean Departure', status: 'Completed', date: 'Aug 28, 2026', time: '23:40 CST', port: 'Shenzhen Bay Departure' },
        { name: 'Mid-Pacific Waypoint Alpha', status: 'Current', date: 'Sep 08, 2026', time: '08:00 UTC', port: 'Pacific Route Point 172.18°E' },
        { name: 'US Customs Automated Manifest System (AMS) Clearance', status: 'Pending', date: 'Sep 11, 2026', time: 'Est. 12:00 PST', port: 'Los Angeles Entry' },
        { name: 'Vessel Berth & Terminal Discharge', status: 'Pending', date: 'Sep 12, 2026', time: 'Est. 18:00 PST', port: 'Pier 400, Port of LA' },
        { name: 'Intermodal Rail to Distribution Warehouse', status: 'Pending', date: 'Sep 14, 2026', time: 'Est. 10:00 PST', port: 'Inland Logistics Center' }
      ],
      routeCoordinates: [
        [22.575, 114.276],
        [21.800, 117.500],
        [23.200, 125.400],
        [26.100, 142.300],
        [28.450, 172.180], // Current
        [31.200, -160.500],
        [33.100, -135.200],
        [33.743, -118.267]
      ]
    },
    {
      trackingNumber: 'TRD-441029-EU',
      vesselName: 'Nordic Star (IMO 9734182)',
      carrier: 'Maersk Line A/S',
      containerId: 'MSKU-5510283 (2x 40ft General Cargo)',
      origin: { name: 'Port of Shanghai, CN', lat: 31.230, lng: 121.473 },
      destination: { name: 'Port of Rotterdam, Netherlands', lat: 51.924, lng: 4.477 },
      currentPosition: { lat: 12.58, lng: 43.32 },
      status: 'In Transit - Bab-el-Mandeb Strait',
      progressPercent: 44,
      speedKnots: 17.8,
      heading: '315° NW',
      eta: '9 Days 14 Hours (Sep 17, 2026)',
      temperature: 'Ambient (23.4°C)',
      cargo: '45,000 Sets Biodegradable Packaging & Technical Workwear',
      shipper: 'EcoPack Global Solutions BV',
      consignee: 'EuroTrade Logistics BV (Rotterdam Europoort)',
      waypoints: [
        { name: 'Cargo Consolidation & Loading', status: 'Completed', date: 'Aug 18, 2026', time: '11:00 CST', port: 'Shanghai Yangshan Port' },
        { name: 'China Export Customs Cleared', status: 'Completed', date: 'Aug 20, 2026', time: '16:30 CST', port: 'Yangshan Customs' },
        { name: 'Vessel Maiden Departure', status: 'Completed', date: 'Aug 22, 2026', time: '04:00 CST', port: 'East China Sea' },
        { name: 'Singapore Bunker & Transshipment Clearance', status: 'Completed', date: 'Aug 29, 2026', time: '21:00 SGT', port: 'Port of Singapore' },
        { name: 'Strait of Bab-el-Mandeb Transit', status: 'Current', date: 'Sep 08, 2026', time: '07:30 UTC', port: 'Red Sea Gate' },
        { name: 'Suez Canal Convoys Scheduled', status: 'Pending', date: 'Sep 11, 2026', time: 'Est. 06:00 EET', port: 'Port Said Northbound' },
        { name: 'Gibraltar Strait Entry', status: 'Pending', date: 'Sep 14, 2026', time: 'Est. 14:00 CET', port: 'North Atlantic' },
        { name: 'Berthing at ECT Delta Terminal Rotterdam', status: 'Pending', date: 'Sep 17, 2026', time: 'Est. 20:00 CET', port: 'Rotterdam Europoort' }
      ],
      routeCoordinates: [
        [31.230, 121.473],
        [18.500, 115.000],
        [4.200, 105.000],
        [1.290, 103.850], // Singapore
        [5.900, 80.500],  // Sri Lanka
        [12.580, 43.320], // Current (Bab-el-Mandeb)
        [27.800, 34.300], // Suez entrance
        [36.000, -5.300], // Gibraltar
        [48.500, -5.000], // English Channel
        [51.924, 4.477]   // Rotterdam
      ]
    },
    {
      trackingNumber: 'TRD-993201-IN',
      vesselName: 'Indus Express (IMO 9912044)',
      carrier: 'Hapag-Lloyd AG',
      containerId: 'HLXU-8821943 (4x 40ft High Cube)',
      origin: { name: 'Port of Hamburg, Germany', lat: 53.551, lng: 9.993 },
      destination: { name: 'Jawaharlal Nehru Port (JNPT), Mumbai', lat: 18.949, lng: 72.951 },
      currentPosition: { lat: 17.20, lng: 68.45 },
      status: 'Approaching Destination Port (120 NM Out)',
      progressPercent: 92,
      speedKnots: 15.2,
      heading: '110° ESE',
      eta: '14 Hours (Sep 08, 2026 23:30 IST)',
      temperature: 'Ambient (28.1°C)',
      cargo: '5-Axis CNC Milling Centers & Precision Tooling',
      shipper: 'Apex Precision Dynamics Co., Ltd.',
      consignee: 'Bharat Heavy Manufacturing Consortium (Pune)',
      waypoints: [
        { name: 'Machinery Export Crating & Inspection', status: 'Completed', date: 'Aug 14, 2026', time: '08:00 CET', port: 'Hamburg Waltershof' },
        { name: 'Vessel Departure Hamburg', status: 'Completed', date: 'Aug 16, 2026', time: '18:00 CET', port: 'Elbe River Transit' },
        { name: 'Suez Canal Transit Completed', status: 'Completed', date: 'Aug 27, 2026', time: '14:00 EET', port: 'Port Tewfik' },
        { name: 'Gulf of Aden Escort Transit', status: 'Completed', date: 'Aug 31, 2026', time: '09:00 UTC', port: 'Arabian Sea Corridor' },
        { name: 'Approaching Mumbai Outer Anchorage', status: 'Current', date: 'Sep 08, 2026', time: '09:00 IST', port: 'Arabian Sea, 120 NM from JNPT' },
        { name: 'Pilot Boarding & Berth 4 JNPT', status: 'Pending', date: 'Sep 08, 2026', time: 'Est. 23:30 IST', port: 'JNPT Navghar' },
        { name: 'Customs Examination & Duty Settlement', status: 'Pending', date: 'Sep 09, 2026', time: 'Est. 11:00 IST', port: 'Nhava Sheva CFS' }
      ],
      routeCoordinates: [
        [53.551, 9.993],
        [50.000, -2.000],
        [36.000, -5.300],
        [35.000, 18.000],
        [31.200, 32.300],
        [12.500, 44.000],
        [17.200, 68.450], // Current
        [18.949, 72.951]  // Mumbai JNPT
      ]
    }
  ],

  paymentMethods: [
    {
      id: 'trade_assurance_escrow',
      name: 'Trade Assurance Escrow (Milestone 30/40/30)',
      badge: 'Most Popular',
      riskLevel: 'Zero Risk for Buyer',
      fee: '1.2% Platform Fee',
      settlementTime: 'Conditional upon milestone inspections',
      description: 'Capital is held in a dual-custody escrow bank account. 30% released upon Purchase Order (PO) sign-off, 40% released after pre-shipment container loading inspection with certificate, and remaining 30% released upon Bill of Lading (B/L) arrival at destination port.',
      features: [
        '100% On-time dispatch guarantee',
        'Third-party SGS / Bureau Veritas inspection integration',
        'Refund guarantee if product deviates from signed specifications'
      ]
    },
    {
      id: 'letter_of_credit',
      name: 'Irrevocable Letter of Credit (L/C at Sight)',
      badge: 'Enterprise Standard',
      riskLevel: 'Bank-to-Bank Guaranteed',
      fee: '$250 + 0.5% Bank Fee',
      settlementTime: 'Presentation of Clean Shipping Documents',
      description: 'Documentary credit opened through tier-1 global banking institutions (HSBC, Citibank, Standard Chartered, BNP Paribas). Payment released strictly against compliant Commercial Invoice, Packing List, Clean On-Board Bill of Lading, and Certificate of Origin.',
      features: [
        'Uniform Customs and Practice for Documentary Credits (UCP 600)',
        'Zero upfront cash outflow until cargo is on high seas',
        'Ideal for orders exceeding $50,000'
      ]
    },
    {
      id: 'net_terms',
      name: 'TradeUp Corporate Credit (Net 30 / Net 60 Days)',
      badge: 'Pre-Approved Credit',
      riskLevel: 'Low Risk',
      fee: '0% Interest if settled within terms',
      settlementTime: '30 or 60 Days after Goods Receipt',
      description: 'Buy now and pay 30 to 60 days after cargo receipt at your warehouse. Backed by TradeUp Trade Credit Insurance (Euler Hermes / Allianz Trade syndicate). Fast credit line approval up to $250,000.',
      features: [
        'Preserves working capital for wholesale distributors',
        'Automatic D&B / Dun & Bradstreet credit underwriting',
        'Instant PO financing and inventory turnover optimization'
      ]
    },
    {
      id: 'swift_wire',
      name: 'International SWIFT / TT Wire Transfer',
      badge: 'Direct Wire',
      riskLevel: 'Verified Vendor Account',
      fee: 'Standard Interbank Wire Fee ($25-$40)',
      settlementTime: '1 - 3 Business Days',
      description: 'Direct wire transfer to TradeUp verified multi-currency virtual IBAN clearing accounts with automated real-time MT103 confirmation and instant Proforma reconciliation.',
      features: [
        'Multi-currency accounts: USD, EUR, GBP, JPY, CNH, SGD, INR',
        'Instant MT103 telegraphic tracking',
        'Automated digital commercial invoice matching'
      ]
    },
    {
      id: 'corporate_card',
      name: 'Corporate Purchasing Card / Direct Digital Clearing',
      badge: 'Instant Dispatch',
      riskLevel: 'Instant Settlement',
      fee: '2.5% Processing Fee',
      settlementTime: 'Instant Real-time Authorization',
      description: 'Instant corporate credit/debit card processing (Visa Business, Mastercard Corporate, American Express) or UPI / SEPA Instant for urgent production slots, sample purchases, and down payments.',
      features: [
        'Instant order production queue lock-in',
        'Full 3D-Secure 2.0 fraud defense',
        'Automated accounting sync with QuickBooks & SAP'
      ]
    }
  ],

  testimonials: [
    {
      author: 'Marcus Vance',
      role: 'VP of Global Sourcing',
      company: 'Nordic Industrials Group (Oslo, Norway)',
      quote: 'TradeUp’s milestone escrow and live maritime GPS tracking eliminated 95% of our supply chain uncertainty. When importing $800k of CNC equipment, knowing the funds only release upon SGS inspection is indispensable.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80'
    },
    {
      author: 'Elena Rostova',
      role: 'Director of Procurement',
      company: 'GreenBio Packaging Solutions (Berlin, Germany)',
      quote: 'The tiered pricing calculator with instant freight estimation cuts weeks of email back-and-forth into 2 minutes. We now manage all our multi-container packaging imports entirely through TradeUp.',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80'
    }
  ]
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = B2B_DATA;
}
