import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const BRAND = {
  green: '#4D9221', aqua: '#009DC4', gold: '#D4AF37', navy: '#003B64', teal: '#007B83', white: '#FFFFFF',
};

async function main() {
  console.log('Seeding IYWAN database...');

  // Admin user
  const passwordHash = await bcrypt.hash('Iyw@n2026!', 10);
  await prisma.adminUser.upsert({
    where: { email: 'admin@iywan.org' },
    update: {},
    create: { name: 'IYWAN Administrator', email: 'admin@iywan.org', passwordHash, role: Role.SUPER_ADMIN },
  });

  // Themes
  await prisma.themeConfiguration.createMany({
    data: [
      { name: 'IYWAN Institutional', isDefault: true, isActive: true, primaryColor: BRAND.navy, secondaryColor: BRAND.aqua, accentColor: BRAND.green, goldColor: BRAND.gold, tealColor: BRAND.teal, fontFamily: 'Inter', borderRadius: 12 },
      { name: 'Modern Corporate', primaryColor: '#1e3a8a', secondaryColor: '#0ea5e9', accentColor: '#16a34a', fontFamily: 'Manrope', borderRadius: 8 },
      { name: 'Clean Minimal', primaryColor: '#111827', secondaryColor: '#6b7280', accentColor: '#4D9221', fontFamily: 'Plus Jakarta Sans', borderRadius: 4 },
      { name: 'Dark Professional', primaryColor: '#0f172a', secondaryColor: '#334155', accentColor: '#D4AF37', fontFamily: 'Inter', darkMode: true, borderRadius: 10 },
    ],
    skipDuplicates: true,
  });

  // Navigation
  const header = await prisma.navigationMenu.upsert({
    where: { id: 'header-main' }, update: {}, create: { id: 'header-main', name: 'Header', location: 'HEADER' },
  }).catch(() => prisma.navigationMenu.findFirst({ where: { location: 'HEADER' } }) ||
    prisma.navigationMenu.create({ data: { name: 'Header', location: 'HEADER' } }));

  const footer = await prisma.navigationMenu.findFirst({ where: { location: 'FOOTER' } })
    || await prisma.navigationMenu.create({ data: { name: 'Footer', location: 'FOOTER' } });

  const headerItems: [string, string][] = [
    ['Home', '/'], ['About Us', '/about'], ['Our Networks', '/networks'], ['Our Team', '/team'],
    ['Partnerships', '/partnerships'], ['Events', '/events'], ['Our Impact', '/impact'], ['Contact', '/contact'],
  ];
  for (let i = 0; i < headerItems.length; i++) {
    const [label, url] = headerItems[i];
    const exists = await prisma.navigationItem.findFirst({ where: { menuId: header.id, label, parentId: null } });
    if (!exists) await prisma.navigationItem.create({ data: { menuId: header.id, label, url, order: i } });
  }

  const footerGroups: { label: string; children: [string, string][] }[] = [
    { label: 'Discover', children: [['About Us', '/about'], ['Our Networks', '/networks'], ['Our Team', '/team'], ['Our Impact', '/impact']] },
    { label: 'IYWAN Connect', children: [['Overview', '/connect'], ['IYWAN Market', '/connect#market'], ['IYWAN Global Trade', '/connect#global-trade'], ['IYWAN Pro', '/connect#pro'], ['IYWAN Enterprise', '/connect#enterprise']] },
    { label: 'Engage', children: [['Become a Member', '/contact?enquiry=membership'], ['Become a Global Supplier', '/contact?enquiry=supplier'], ['Partnerships', '/partnerships'], ['Events', '/events'], ['Contact Us', '/contact']] },
  ];
  for (let i = 0; i < footerGroups.length; i++) {
    const g = footerGroups[i];
    let group = await prisma.navigationItem.findFirst({ where: { menuId: footer.id, label: g.label, parentId: null } });
    if (!group) group = await prisma.navigationItem.create({ data: { menuId: footer.id, label: g.label, url: '#', order: i } });
    for (let j = 0; j < g.children.length; j++) {
      const [label, url] = g.children[j];
      const exists = await prisma.navigationItem.findFirst({ where: { menuId: footer.id, label, parentId: group.id } });
      if (!exists) await prisma.navigationItem.create({ data: { menuId: footer.id, label, url, parentId: group.id, order: j } });
    }
  }

  // Countries
  const countries = [
    { name: 'Kenya', region: 'East Africa', classification: 'Regional Secretariat', model: 'Intensive community network partnerships, enterprise support, national stakeholder engagement and digital adoption.', coverage: '10 counties', representative: null },
    { name: 'Zambia', region: 'Southern Africa', classification: 'Country Office', model: 'Intensive community network partnerships, commercial enterprise development and national stakeholder engagement.', coverage: '3 districts', representative: 'Henry Shoko — Managing Director' },
    { name: 'Democratic Republic of Congo', region: 'Central Africa', classification: 'Partnership-led engagement', model: 'Association partnerships, country representation, stakeholder events and membership mobilisation.', coverage: null, representative: 'Gilles Mukusa — Country Representative' },
    { name: "Côte d'Ivoire", region: 'West Africa', classification: 'Partnership-led engagement', model: 'Association partnerships, country representation, stakeholder events and membership mobilisation.', coverage: null, representative: 'Junior Die — Country Representative' },
  ];
  for (let i = 0; i < countries.length; i++) {
    const c = countries[i];
    await prisma.country.upsert({
      where: { slug: c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-') },
      update: c,
      create: { ...c, slug: c.name.toLowerCase().replace(/[^a-z0-9]+/g, '-'), order: i, isPublished: true },
    });
  }

  // Team
  const team = [
    { name: 'Veyrl Adell', title: 'Founder & CEO', category: 'LEADERSHIP', order: 0 },
    { name: 'Joshua Oseno', title: 'Co-founder & COO', category: 'LEADERSHIP', order: 1 },
    { name: 'Gabriel Jakinda', title: 'Co-founder & Youth Coordination Lead', category: 'LEADERSHIP', order: 2 },
    { name: 'Simon Muturi', title: 'Chief Technology Officer — IYWAN Connect & Integrations', category: 'REGIONAL', order: 3 },
    { name: 'Christine Arunga', title: 'Lead, Regional Networks', category: 'REGIONAL', order: 4 },
    { name: 'Faith Nabuchi', title: 'Regional Operations Manager', category: 'REGIONAL', order: 5 },
    { name: 'Benjamin', title: 'Regional Digital Manager — E-commerce & Professional Services', category: 'REGIONAL', order: 6 },
    { name: 'Chichi Chona', title: 'Lead, Regional Digital Marketing', category: 'REGIONAL', order: 7 },
    { name: 'Henry Shoko', title: 'Managing Director, Zambia', category: 'COUNTRY', order: 8 },
    { name: 'Gilles Mukusa', title: 'Country Representative, DRC', category: 'COUNTRY', order: 9 },
    { name: "Junior Die", title: "Country Representative, Côte d'Ivoire", category: 'COUNTRY', order: 10 },
  ];
  for (const m of team) {
    const exists = await prisma.teamMember.findFirst({ where: { name: m.name } });
    if (!exists) await prisma.teamMember.create({ data: { ...m, isPublished: true } });
  }

  // Events
  const events = [
    { title: 'IYWAN International Aquaculture Summit 2028', type: 'SUMMIT', status: 'PLANNED' as const, isFeatured: true, description: "Connecting Africa's aquaculture enterprises with global investors, manufacturers, governments, researchers, technology providers and international development partners. From community enterprises to global commercial opportunities. Dates and venue to be announced.", location: 'To be announced' },
    { title: 'Community Networking Events', type: 'COMMUNITY', status: 'UPCOMING' as const, description: 'Monthly member engagement, practical demonstrations, business networking and learning.', location: 'Community networks' },
    { title: 'National Stakeholder Roundtables', type: 'ROUNDTABLE', status: 'UPCOMING' as const, description: 'Enterprise development, policy dialogue, investment and national industry coordination.' },
    { title: 'Trade Exhibitions & Supplier Showcases', type: 'EXHIBITION', status: 'UPCOMING' as const, description: "Connecting local and international suppliers with African enterprises and commercial partners." },
    { title: 'Technical Workshops', type: 'WORKSHOP', status: 'UPCOMING' as const, description: 'Skills development, innovation, technology demonstrations and knowledge exchange.' },
  ];
  for (const e of events) {
    const exists = await prisma.eventItem.findFirst({ where: { title: e.title } });
    if (!exists) await prisma.eventItem.create({ data: { ...e, slug: e.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') } });
  }

  // Impact indicators (targets/placeholders only — no invented stats)
  const indicators = [
    'Membership Growth', 'Network Sustainability', 'Enterprise Development', 'Trade Performance',
    'Global Supplier Participation', 'Employment', 'Enterprise Performance', 'Investment',
    'Digital Adoption', 'Skills & Innovation', 'Policy & Institutional Change', 'Economic Empowerment',
  ];
  for (let i = 0; i < indicators.length; i++) {
    const exists = await prisma.impactIndicator.findFirst({ where: { name: indicators[i] } });
    if (!exists) await prisma.impactIndicator.create({ data: { name: indicators[i], isTarget: true, order: i, isPublished: true } });
  }

  // Site content settings used by the public site
  const content: Record<string, any> = {
    'site.tagline': 'Connecting People. Creating Opportunities. Transforming Aquaculture.',
    'site.name': 'International Women and Youth in Aquaculture Network',
    'site.hero.eyebrow': 'FROM PRODUCTION TO PLATE. FROM COMMUNITY TO CONTINENT.',
    'site.hero.title': "Transforming Africa's Aquaculture Future",
    'site.hero.subtitle': 'Empowering women. Enabling youth. Connecting enterprises. Unlocking global opportunities.',
    'home.stats': [
      { value: 4, label: 'Initial countries' },
      { value: 13, label: 'Planned community network partnerships' },
      { value: 4, label: 'Integrated digital solutions' },
      { value: 2035, label: 'Continental vision' },
    ],
    'home.valueChain': [
      { name: 'Production & Farming', desc: 'Hatcheries, fish farmers, outgrowers and commercial production enterprises.' },
      { name: 'Inputs & Supplies', desc: 'Local and international suppliers of feed, fingerlings, equipment and technology.' },
      { name: 'Processing & Value Addition', desc: 'Processing, preservation, packaging, cold-chain solutions and product innovation.' },
      { name: 'Trade & Markets', desc: 'Local traders, distributors, commercial buyers and digital commerce.' },
      { name: 'Food & Hospitality', desc: 'Eateries, restaurants, food businesses and consumer markets.' },
      { name: 'Technology & Professional Services', desc: 'Research, technical expertise, digital innovation, employment and entrepreneurship.' },
    ],
    'connect.solutions': [
      { id: 'market', name: 'IYWAN Market', tagline: 'Buy local. Sell local. Grow together.', description: 'A digital marketplace connecting fish farmers, traders, processors, eateries, distributors and consumers within local markets. It enables women and youth enterprises to establish a digital presence, showcase products, discover customers and expand commercial opportunities.', cta: 'Explore IYWAN Market' },
      { id: 'global-trade', name: 'IYWAN Global Trade', tagline: 'Source globally. Trade regionally. Grow locally.', description: "An international B2B marketplace connecting African aquaculture enterprises with manufacturers, distributors, suppliers and technology providers worldwide.", cta: 'Explore Global Trade' },
      { id: 'pro', name: 'IYWAN Pro', tagline: 'Connecting talent to opportunity.', description: 'A professional services and employment marketplace connecting aquaculture enterprises with skilled professionals, technical specialists, consultants and emerging talent.', cta: 'Explore IYWAN Pro' },
      { id: 'enterprise', name: 'IYWAN Enterprise', tagline: 'Manage smarter. Grow stronger.', description: 'An integrated ERP solution helping aquaculture businesses manage operations, strengthen financial performance and prepare for investment.', cta: 'Explore IYWAN Enterprise' },
    ],
    'about.vision': 'A thriving, inclusive, sustainable and globally connected aquaculture ecosystem where women and youth are drivers of economic growth, enterprise and innovation.',
    'about.mission': 'To empower women and youth across the aquaculture value chain by connecting them to knowledge, technology, markets, professional opportunities, investment and strategic partnerships.',
    'about.objectives': [
      { title: 'Enterprise Development & Climate Resilience', desc: 'Support women and youth to establish and grow commercially viable enterprises through sustainable production, climate-smart solutions, value addition and outgrower models.' },
      { title: 'Investment & Access to Finance', desc: 'Build credible enterprise pipelines, strengthen investment readiness and connect entrepreneurs to financial institutions, investors and commercial partners.' },
      { title: 'Education, Skills & Innovation', desc: 'Connect education, research and industry to develop relevant skills, promote innovation and prepare the next generation of aquaculture professionals.' },
      { title: 'Digital Transformation', desc: 'Harness digital commerce, enterprise management systems, emerging technologies and data-driven solutions to improve productivity, market access and competitiveness.' },
      { title: 'Employment & Livelihoods', desc: 'Create pathways to decent employment, entrepreneurship, professional service provision and sustainable incomes across the aquaculture value chain.' },
      { title: 'Policy & Advocacy', desc: 'Amplify the voices of women and youth, strengthen institutional collaboration and advocate for policies that enable inclusive and sustainable aquaculture development.' },
    ],
    'about.model': [
      { level: 'LEVEL 01 — OUR FOUNDATION', title: 'Community-Based Networks', desc: "Our primary delivery mechanism for reaching farmers, entrepreneurs, suppliers, workers, processors, traders and eateries. IYWAN identifies suitable local partners and provides operational guidelines, SOPs, initial funding, technical support and digital tools. These networks mobilise members, facilitate monthly engagements and progressively sustain themselves through membership subscriptions and relevant services." },
      { level: 'LEVEL 02 — NATIONAL', title: 'National Networks', desc: 'National networks bring together high-level stakeholders capable of addressing systemic challenges and unlocking opportunities for community enterprises — government departments, policymakers, investors, financial institutions, commercial enterprises, universities, research institutions and development partners.' },
      { level: 'LEVEL 03 — REGIONAL', title: 'Regional Partnerships', desc: 'IYWAN connects national networks through partnerships with regional economic communities, industry associations, regional financial institutions and private sector organisations, facilitating cross-border trade, regional investment, innovation, technology transfer and knowledge exchange.' },
      { level: 'LEVEL 04 — CONTINENTAL & INTERNATIONAL', title: 'Global Strategic Partnerships', desc: "IYWAN seeks strategic collaboration with continental bodies, African Union institutions, governments, international development partners, global investors, multinational manufacturers and commercial enterprises." },
    ],
    'about.networkSteps': [
      'Identify suitable existing or emerging locally owned network partners.',
      'Provide standard operating procedures, operational guidelines, initial funding and digital tools.',
      'Acquire and register members across the entire aquaculture value chain.',
      'Facilitate monthly networking events, learning activities and commercial opportunities.',
      'Collect membership subscriptions and develop relevant member services.',
      'Transition towards independently financed networks connected to the wider IYWAN ecosystem.',
    ],
    'networks.journey': [
      { year: '2027', title: 'Activate', desc: 'Operationalise our four-country engagement model, digital ecosystem, community network partnerships and national stakeholder platforms.' },
      { year: '2028', title: 'Consolidate', desc: 'Strengthen sustainable membership models, demonstrate economic outcomes and convene our first planned international summit.' },
      { year: '2029–2031', title: 'Replicate', desc: 'Expand into additional African countries through locally owned networks, national associations and regional partnerships.' },
      { year: '2032–2035', title: 'Scale', desc: 'Deepen continental integration, global commercial relationships, investment mobilisation and inclusive aquaculture development.' },
    ],
    'partnerships.categories': [
      { name: 'Government & Policymakers', desc: 'Enabling policies, regulatory frameworks, extension services and public programmes.' },
      { name: 'Regional & Continental Bodies', desc: 'Strategic alignment, regional integration, policy collaboration and cross-border opportunities.' },
      { name: 'Private Sector', desc: 'Commercial partnerships, manufacturing, distribution, outgrower schemes and market access.' },
      { name: 'Investors & Financial Institutions', desc: 'Enterprise investment, financial products and credible business pipelines.' },
      { name: 'Development Partners', desc: 'Catalytic financing, technical assistance and inclusive development programmes.' },
      { name: 'Education & Research Institutions', desc: 'Skills development, innovation, research and industry collaboration.' },
      { name: 'Global Technology Partners', desc: 'Digital infrastructure, smart aquaculture, technology transfer and innovation.' },
      { name: 'Community Network Partners', desc: 'Grassroots mobilisation, member services and locally owned sustainable delivery.' },
    ],
    'events.types': [
      { name: 'Community Networking Events', desc: 'Monthly member engagement, practical demonstrations, business networking and learning.' },
      { name: 'National Stakeholder Roundtables', desc: 'Enterprise development, policy dialogue, investment and national industry coordination.' },
      { name: 'Trade Exhibitions & Supplier Showcases', desc: 'Connecting local and international suppliers with African enterprises and commercial partners.' },
      { name: 'Technical Workshops', desc: 'Skills development, innovation, technology demonstrations and knowledge exchange.' },
    ],
    'contact.locations': [
      { name: 'Regional Secretariat', detail: 'Nairobi, Kenya' },
      { name: 'Zambia Country Office', detail: 'Zambia' },
      { name: 'Country Representation', detail: 'Democratic Republic of Congo and Côte d’Ivoire' },
    ],
    'connect.enterprise.features': ['Production management', 'Inventory & procurement', 'Financial management', 'Sales & invoicing', 'Human resources', 'Smart aquaculture', 'Business intelligence', 'Investment readiness'],
    'connect.market.categories': ['Fresh fish', 'Smoked & dried fish', 'Processed products', 'Ready-to-eat meals', 'Fish retailers', 'Eateries'],
    'connect.trade.categories': ['Feed & nutrition', 'Hatchery supplies', 'Pumps & aerators', 'Farm infrastructure', 'Smart aquaculture', 'Processing equipment', 'Cold-chain solutions', 'Renewable energy', 'Production systems'],
    'connect.pro.categories': ['Technical & production services', 'Engineering & infrastructure', 'Business & professional services', 'Technology & digital services', 'Research & education', 'Jobs & career opportunities'],
  };

  for (const [key, value] of Object.entries(content)) {
    await prisma.siteSettings.upsert({ where: { key }, update: { value }, create: { key, value } });
  }

  // Pages (shells — content rendered from structured site data + sections)
  const pages = [
    { title: 'Home', slug: 'home', isHomepage: true, sortOrder: 0 },
    { title: 'About Us', slug: 'about', sortOrder: 1 },
    { title: 'Our Networks', slug: 'networks', sortOrder: 2 },
    { title: 'Our Team', slug: 'team', sortOrder: 3 },
    { title: 'Partnerships', slug: 'partnerships', sortOrder: 4 },
    { title: 'Events', slug: 'events', sortOrder: 5 },
    { title: 'Our Impact', slug: 'impact', sortOrder: 6 },
    { title: 'IYWAN Connect', slug: 'connect', sortOrder: 7 },
    { title: 'Contact Us', slug: 'contact', sortOrder: 8 },
    { title: 'Privacy Policy', slug: 'privacy-policy', sortOrder: 20 },
    { title: 'Terms of Use', slug: 'terms-of-use', sortOrder: 21 },
    { title: 'Membership Guidelines', slug: 'membership-guidelines', sortOrder: 22 },
  ];
  for (const p of pages) {
    const exists = await prisma.page.findFirst({ where: { slug: p.slug } });
    if (!exists) {
      await prisma.page.create({
        data: {
          ...p, status: 'PUBLISHED', publishedAt: new Date(),
          seoTitle: `${p.title} — IYWAN`,
          seoDescription: 'International Women and Youth in Aquaculture Network — Connecting People. Creating Opportunities. Transforming Aquaculture.',
        },
      });
    }
  }

  console.log('Seed complete.');
  console.log('Admin login: admin@iywan.org / Iyw@n2026!');
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());
