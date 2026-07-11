import { PrismaClient, Status, Region } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting comprehensive seed...');

  // ============================================
  // SITE SETTINGS
  // ============================================
  const siteSettings = await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      siteName: 'Visit Nepal',
      siteDescription: 'Discover the beauty of Nepal - Lifetime Experiences!',
      heroHeadline: 'Discover',
      heroSubheadline: 'Nepal',
      metaTitle: 'Visit Nepal - Official Tourism Portal',
      metaDescription: 'Explore the majestic Himalayas, ancient temples, and vibrant culture of Nepal. Plan your perfect trip with our comprehensive travel guide.',
      metaKeywords: 'Nepal tourism, travel Nepal, Himalayas, Kathmandu, Pokhara, trekking, adventure',
      address: 'Kathmandu, Nepal',
      email: 'info@visitnepal.com',
      phone: '+977-1-4423456',
      socialLinks: {
        facebook: 'https://facebook.com/visitnepal',
        instagram: 'https://instagram.com/visitnepal',
        twitter: 'https://twitter.com/visitnepal',
        youtube: 'https://youtube.com/visitnepal'
      },
      footerCopyright: '© 2026 Visit Nepal. All rights reserved.',
      primaryColor: '#2563eb',
      secondaryColor: '#f97316',
      navbarNationalCelebrationsImage: null,
      navbarSeasonalEventsImage: null,
      navbarTravelEssentialsImage: null,
    },
  });
  console.log('Site settings created');

  // ============================================
  // NAVIGATION ITEMS
  // ============================================
  const navItems = [
    { label: 'Places to go', href: '/destinations', order: 1, parentId: null },
    { label: 'Things to do', href: '/activities', order: 2, parentId: null },
    { label: 'Festivals & Events', href: '/events', order: 3, parentId: null },
    { label: 'Plan Your Trip', href: '/travel-info', order: 4, parentId: null },
    { label: 'Stories', href: '/stories', order: 5, parentId: null },
    { label: 'About', href: '/about', order: 6, parentId: null },
    { label: 'Contact', href: '/contact', order: 7, parentId: null },
  ];

  for (const item of navItems) {
    await prisma.navigationItem.upsert({
      where: { label_href: { label: item.label, href: item.href } },
      update: { order: item.order },
      create: item,
    } as any);
  }
  console.log('Navigation items created');

  // ============================================
  // PLACES TO GO CATEGORIES
  // ============================================
  const placesToGoCategories = [
    {
      name: 'Provinces',
      slug: 'provinces',
      contentType: 'province',
      order: 1,
    },
    {
      name: 'World Heritage (UNESCO)',
      slug: 'world-heritage',
      contentType: 'world-heritage',
      order: 2,
    },
    {
      name: 'Protected Areas',
      slug: 'protected-areas',
      contentType: 'protected-area',
      order: 3,
    },
    {
      name: 'Cities and Towns',
      slug: 'cities-towns',
      contentType: 'city',
      order: 4,
    },
    {
      name: 'Eight Thousanders',
      slug: 'eight-thousanders',
      contentType: 'eight-thousander',
      order: 5,
    },
    {
      name: 'Pilgrimage Sites',
      slug: 'pilgrimage-sites',
      contentType: 'pilgrimage-site',
      order: 6,
    },
    {
      name: 'Mid Hills',
      slug: 'mid-hills',
      contentType: 'mid-hill',
      order: 7,
    },
  ];

  for (const category of placesToGoCategories) {
    await prisma.placesToGoCategory.upsert({
      where: { slug: category.slug },
      update: { name: category.name, order: category.order },
      create: category,
    });
  }
  console.log('Places To Go categories created');

  // ============================================
  // PLACES TO GO ITEMS
  // ============================================
  // Get category IDs
  const worldHeritageCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'world-heritage' } });
  const protectedAreasCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'protected-areas' } });
  const citiesCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'cities-towns' } });
  const eightThousandersCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'eight-thousanders' } });
  const pilgrimageSitesCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'pilgrimage-sites' } });
  const midHillsCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'mid-hills' } });
  const provincesCategory = await prisma.placesToGoCategory.findUnique({ where: { slug: 'provinces' } });

  // Create items for World Heritage category
  if (worldHeritageCategory) {
    const worldHeritageItems = [
      { name: 'Kathmandu Durbar Square', imageUrl: '', linkUrl: '/world-heritage/kathmandu-durbar-square', order: 1, categoryId: worldHeritageCategory.id },
      { name: 'Patan Durbar Square', imageUrl: '', linkUrl: '/world-heritage/patan-durbar-square', order: 2, categoryId: worldHeritageCategory.id },
      { name: 'Bhaktapur Durbar Square', imageUrl: '', linkUrl: '/world-heritage/bhaktapur-durbar-square', order: 3, categoryId: worldHeritageCategory.id },
      { name: 'Swayambhunath', imageUrl: '', linkUrl: '/world-heritage/swayambhunath', order: 4, categoryId: worldHeritageCategory.id },
      { name: 'Boudhanath', imageUrl: '', linkUrl: '/world-heritage/boudhanath', order: 5, categoryId: worldHeritageCategory.id },
      { name: 'Pashupatinath Temple', imageUrl: '', linkUrl: '/world-heritage/pashupatinath-temple', order: 6, categoryId: worldHeritageCategory.id },
      { name: 'Changu Narayan', imageUrl: '', linkUrl: '/world-heritage/changu-narayan-temple', order: 7, categoryId: worldHeritageCategory.id },
      { name: 'Lumbini', imageUrl: '', linkUrl: '/world-heritage/lumbini', order: 8, categoryId: worldHeritageCategory.id },
      { name: 'Chitwan National Park', imageUrl: '', linkUrl: '/world-heritage/chitwan-national-park', order: 9, categoryId: worldHeritageCategory.id },
      { name: 'Sagarmatha National Park', imageUrl: '', linkUrl: '/world-heritage/sagarmatha-national-park', order: 10, categoryId: worldHeritageCategory.id },
    ];
    for (const item of worldHeritageItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }

  // Create items for Protected Areas category
  if (protectedAreasCategory) {
    const protectedAreaItems = [
      { name: 'Chitwan National Park', imageUrl: '', linkUrl: '/protected-areas/chitwan-national-park', order: 1, categoryId: protectedAreasCategory.id },
      { name: 'Sagarmatha National Park', imageUrl: '', linkUrl: '/protected-areas/sagarmatha-national-park', order: 2, categoryId: protectedAreasCategory.id },
      { name: 'Bardia National Park', imageUrl: '', linkUrl: '/protected-areas/bardia-national-park', order: 3, categoryId: protectedAreasCategory.id },
      { name: 'Langtang National Park', imageUrl: '', linkUrl: '/protected-areas/langtang-national-park', order: 4, categoryId: protectedAreasCategory.id },
      { name: 'Annapurna Conservation Area', imageUrl: '', linkUrl: '/protected-areas/annapurna-conservation-area', order: 5, categoryId: protectedAreasCategory.id },
      { name: 'Rara National Park', imageUrl: '', linkUrl: '/protected-areas/rara-national-park', order: 6, categoryId: protectedAreasCategory.id },
    ];
    for (const item of protectedAreaItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }

  // Create items for Cities category
  if (citiesCategory) {
    const cityItems = [
      { name: 'Kathmandu', imageUrl: '', linkUrl: '/cities-towns/kathmandu', order: 1, categoryId: citiesCategory.id },
      { name: 'Pokhara', imageUrl: '', linkUrl: '/cities-towns/pokhara', order: 2, categoryId: citiesCategory.id },
      { name: 'Lalitpur (Patan)', imageUrl: '', linkUrl: '/cities-towns/lalitpur-patan', order: 3, categoryId: citiesCategory.id },
      { name: 'Bhaktapur', imageUrl: '', linkUrl: '/cities-towns/bhaktapur', order: 4, categoryId: citiesCategory.id },
      { name: 'Biratnagar', imageUrl: '', linkUrl: '/cities-towns/biratnagar', order: 5, categoryId: citiesCategory.id },
    ];
    for (const item of cityItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }

  // Create items for Eight Thousanders category
  if (eightThousandersCategory) {
    const eightThousanderItems = [
      { name: 'Mount Everest', imageUrl: '', linkUrl: '/eight-thousanders/mount-everest', order: 1, categoryId: eightThousandersCategory.id },
      { name: 'Kangchenjunga', imageUrl: '', linkUrl: '/eight-thousanders/kangchenjunga', order: 2, categoryId: eightThousandersCategory.id },
      { name: 'Lhotse', imageUrl: '', linkUrl: '/eight-thousanders/lhotse', order: 3, categoryId: eightThousandersCategory.id },
      { name: 'Makalu', imageUrl: '', linkUrl: '/eight-thousanders/makalu', order: 4, categoryId: eightThousandersCategory.id },
      { name: 'Cho Oyu', imageUrl: '', linkUrl: '/eight-thousanders/cho-oyu', order: 5, categoryId: eightThousandersCategory.id },
      { name: 'Dhaulagiri I', imageUrl: '', linkUrl: '/eight-thousanders/dhaulagiri-i', order: 6, categoryId: eightThousandersCategory.id },
    ];
    for (const item of eightThousanderItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }

  // Create items for Pilgrimage Sites category
  if (pilgrimageSitesCategory) {
    const pilgrimageItems = [
      { name: 'Pashupatinath Temple', imageUrl: '', linkUrl: '/pilgrimage-sites/pashupatinath-temple', order: 1, categoryId: pilgrimageSitesCategory.id },
      { name: 'Swayambhunath', imageUrl: '', linkUrl: '/pilgrimage-sites/swayambhunath', order: 2, categoryId: pilgrimageSitesCategory.id },
      { name: 'Boudhanath', imageUrl: '', linkUrl: '/pilgrimage-sites/boudhanath', order: 3, categoryId: pilgrimageSitesCategory.id },
      { name: 'Lumbini', imageUrl: '', linkUrl: '/pilgrimage-sites/lumbini', order: 4, categoryId: pilgrimageSitesCategory.id },
      { name: 'Muktinath Temple', imageUrl: '', linkUrl: '/pilgrimage-sites/muktinath-temple', order: 5, categoryId: pilgrimageSitesCategory.id },
      { name: 'Janaki Mandir', imageUrl: '', linkUrl: '/pilgrimage-sites/janaki-mandir', order: 6, categoryId: pilgrimageSitesCategory.id },
    ];
    for (const item of pilgrimageItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }

  // Create items for Mid Hills category
  if (midHillsCategory) {
    const midHillItems = [
      { name: 'Tansen', imageUrl: '', linkUrl: '/mid-hills/tansen', order: 1, categoryId: midHillsCategory.id },
      { name: 'Bandipur', imageUrl: '', linkUrl: '/mid-hills/bandipur', order: 2, categoryId: midHillsCategory.id },
      { name: 'Gorkha', imageUrl: '', linkUrl: '/mid-hills/gorkha', order: 3, categoryId: midHillsCategory.id },
      { name: 'Ghandruk', imageUrl: '', linkUrl: '/mid-hills/ghandruk', order: 4, categoryId: midHillsCategory.id },
      { name: 'Sarangkot', imageUrl: '', linkUrl: '/mid-hills/sarangkot', order: 5, categoryId: midHillsCategory.id },
      { name: 'Panchase', imageUrl: '', linkUrl: '/mid-hills/panchase', order: 6, categoryId: midHillsCategory.id },
    ];
    for (const item of midHillItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }

  // Create items for Provinces category
  if (provincesCategory) {
    const provinceItems = [
      { name: 'Koshi Province', imageUrl: '', linkUrl: '/provinces/koshi-province', order: 1, categoryId: provincesCategory.id },
      { name: 'Madhesh Province', imageUrl: '', linkUrl: '/provinces/madhesh-province', order: 2, categoryId: provincesCategory.id },
      { name: 'Bagmati Province', imageUrl: '', linkUrl: '/provinces/bagmati-province', order: 3, categoryId: provincesCategory.id },
      { name: 'Gandaki Province', imageUrl: '', linkUrl: '/provinces/gandaki-province', order: 4, categoryId: provincesCategory.id },
      { name: 'Lumbini Province', imageUrl: '', linkUrl: '/provinces/lumbini-province', order: 5, categoryId: provincesCategory.id },
      { name: 'Karnali Province', imageUrl: '', linkUrl: '/provinces/karnali-province', order: 6, categoryId: provincesCategory.id },
      { name: 'Sudurpashchim Province', imageUrl: '', linkUrl: '/provinces/sudurpashchim-province', order: 7, categoryId: provincesCategory.id },
    ];
    for (const item of provinceItems) {
      await prisma.placesToGoItem.upsert({
        where: { categoryId_name: { categoryId: item.categoryId, name: item.name } },
        update: { order: item.order },
        create: item,
      } as any);
    }
  }
  console.log('Places To Go items created');

  // ============================================
  // WORLD HERITAGE SITES
  // ============================================
  const worldHeritageSites = [
    {
      name: 'Kathmandu Durbar Square',
      slug: 'kathmandu-durbar-square',
      location: 'Kathmandu',
      year: 1979,
      type: 'Cultural',
      description: 'A UNESCO World Heritage Site featuring ancient palaces, courtyards, and temples that showcase Newar architecture at its finest. The square was the royal seat of the Malla kings.',
      imageUrl: '',
      highlights: ['Hanuman Dhoka Palace', 'Kumari Ghar', 'Taleju Temple', 'Living Goddess Kumari'],
      visitingInfo: {
        openingHours: '9:00 AM - 5:00 PM',
        entryFee: 'NPR 1000 for foreigners',
        bestTime: 'September to November',
        duration: '2-3 hours'
      },
      nearbyAttractions: ['Swayambhunath', 'Thamel', 'Garden of Dreams'],
      order: 1,
    },
    {
      name: 'Patan Durbar Square',
      slug: 'patan-durbar-square',
      location: 'Patan (Lalitpur)',
      year: 1979,
      type: 'Cultural',
      description: 'Known for its exquisite Newar architecture, Patan Durbar Square is home to the former royal palace of Patan and numerous temples dedicated to Hindu and Buddhist deities.',
      imageUrl: '',
      highlights: ['Krishna Mandir', 'Patan Museum', 'Golden Temple', 'Bhimsen Temple'],
      visitingInfo: {
        openingHours: '9:00 AM - 5:00 PM',
        entryFee: 'NPR 1000 for foreigners',
        bestTime: 'September to November',
        duration: '2-3 hours'
      },
      nearbyAttractions: ['Bhaktapur Durbar Square', 'Swayambhunath'],
      order: 2,
    },
    {
      name: 'Bhaktapur Durbar Square',
      slug: 'bhaktapur-durbar-square',
      location: 'Bhaktapur',
      year: 1979,
      type: 'Cultural',
      description: 'The best-preserved of the three durbar squares, Bhaktapur is famous for its traditional pottery, medieval architecture, and the 55-Window Palace.',
      imageUrl: '',
      highlights: ['55-Window Palace', 'Nyatapola Temple', 'Dattatraya Temple', 'Pottery Square'],
      visitingInfo: {
        openingHours: '9:00 AM - 5:00 PM',
        entryFee: 'NPR 1500 for foreigners',
        bestTime: 'September to November',
        duration: '3-4 hours'
      },
      nearbyAttractions: ['Nagarkot', 'Changu Narayan'],
      order: 3,
    },
    {
      name: 'Swayambhunath',
      slug: 'swayambhunath',
      location: 'Kathmandu',
      year: 1979,
      type: 'Cultural',
      description: 'An ancient Buddhist stupa atop a hill, also known as the Monkey Temple due to the holy monkeys living in its northwest parts. Offers panoramic views of Kathmandu Valley.',
      imageUrl: '',
      highlights: ['The Stupa', 'Buddha Eyes', '365 Steps', 'Panoramic Views'],
      visitingInfo: {
        openingHours: '5:00 AM - 9:00 PM',
        entryFee: 'NPR 200 for foreigners',
        bestTime: 'Sunrise or Sunset',
        duration: '1-2 hours'
      },
      nearbyAttractions: ['Kathmandu Durbar Square', 'Budhanilkantha'],
      order: 4,
    },
    {
      name: 'Boudhanath',
      slug: 'boudhanath',
      location: 'Kathmandu',
      year: 1979,
      type: 'Cultural',
      description: 'One of the largest spherical stupas in Nepal and the holiest Tibetan Buddhist temple outside Tibet. A UNESCO World Heritage Site and center of Tibetan culture in Kathmandu.',
      imageUrl: '',
      highlights: ['The Great Stupa', 'Tibetan Monasteries', 'Prayer Wheels', 'Butter Lamps'],
      visitingInfo: {
        openingHours: '5:00 AM - 9:00 PM',
        entryFee: 'NPR 400 for foreigners',
        bestTime: 'Morning or Evening',
        duration: '1-2 hours'
      },
      nearbyAttractions: ['Pashupatinath Temple', 'Kopan Monastery'],
      order: 5,
    },
    {
      name: 'Pashupatinath Temple',
      slug: 'pashupatinath-temple',
      location: 'Kathmandu',
      year: 1979,
      type: 'Cultural',
      description: 'The most sacred Hindu temple in Nepal, dedicated to Lord Shiva. Located on the banks of the Bagmati River, it is a UNESCO World Heritage Site and important pilgrimage destination.',
      imageUrl: '',
      highlights: ['Main Temple', 'Pashupati Museum', 'Burning Ghats', 'Sadhus'],
      visitingInfo: {
        openingHours: '4:00 AM - 7:00 PM',
        entryFee: 'NPR 1000 for foreigners',
        bestTime: 'Morning Aarti',
        duration: '2-3 hours'
      },
      nearbyAttractions: ['Boudhanath', 'Guhyeshwari Temple'],
      order: 6,
    },
    {
      name: 'Changu Narayan',
      slug: 'changu-narayan-temple',
      location: 'Bhaktapur',
      year: 1979,
      type: 'Cultural',
      description: 'The oldest temple in Nepal, dedicated to Lord Vishnu. Located on a hilltop, it features ancient stone inscriptions and exquisite wood carvings.',
      imageUrl: '',
      highlights: ['Ancient Temple', 'Stone Inscriptions', 'Wood Carvings', 'Hilltop Views'],
      visitingInfo: {
        openingHours: '9:00 AM - 5:00 PM',
        entryFee: 'NPR 300 for foreigners',
        bestTime: 'September to November',
        duration: '1-2 hours'
      },
      nearbyAttractions: ['Bhaktapur Durbar Square', 'Nagarkot'],
      order: 7,
    },
    {
      name: 'Lumbini',
      slug: 'lumbini',
      location: 'Rupandehi District',
      year: 1997,
      type: 'Cultural',
      description: 'The birthplace of Lord Buddha, Lumbini is one of the holiest pilgrimage sites for Buddhists worldwide. The sacred garden features the Maya Devi Temple marking the exact birthplace of Buddha.',
      imageUrl: '',
      highlights: ['Maya Devi Temple', 'Ashoka Pillar', 'Sacred Garden', 'World Peace Flame'],
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        bestTime: 'October to November and March to May',
        duration: '2-3 hours'
      },
      nearbyAttractions: ['Kapilvastu', 'Ramagrama'],
      order: 8,
    },
    {
      name: 'Chitwan National Park',
      slug: 'chitwan-national-park',
      location: 'Chitwan',
      year: 1984,
      type: 'Natural',
      description: 'Nepal\'s first national park and a UNESCO World Heritage Site, known for its diverse wildlife including Bengal tigers, one-horned rhinoceros, and over 500 bird species.',
      imageUrl: '',
      highlights: ['Bengal Tigers', 'One-horned Rhinoceros', 'Elephant Safaris', 'Jungle Walks'],
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'NPR 1500 for foreigners',
        bestTime: 'October to March',
        duration: '2-3 days'
      },
      nearbyAttractions: ['Sauraha', 'Narayanghat'],
      order: 9,
    },
    {
      name: 'Sagarmatha National Park',
      slug: 'sagarmatha-national-park',
      location: 'Solukhumbu',
      year: 1979,
      type: 'Natural',
      description: 'Home to Mount Everest and several other peaks, this UNESCO World Heritage Site is renowned for its stunning Himalayan landscapes and unique Sherpa culture.',
      imageUrl: '',
      highlights: ['Mount Everest', 'Sherpa Culture', 'High Altitude Wildlife', 'Glaciers'],
      visitingInfo: {
        openingHours: 'Open year-round',
        entryFee: 'NPR 3000 for foreigners',
        bestTime: 'September to November',
        duration: '12-14 days'
      },
      nearbyAttractions: ['Namche Bazaar', 'Tengboche Monastery'],
      order: 10,
    },
  ];

  for (const site of worldHeritageSites) {
    await prisma.worldHeritageSite.upsert({
      where: { slug: site.slug },
      update: {},
      create: site,
    });
  }
  console.log('World Heritage sites created');

  // ============================================
  // PROTECTED AREAS
  // ============================================
  const protectedAreas = [
    // National Parks
    {
      name: 'Chitwan National Park',
      slug: 'chitwan-national-park',
      location: 'Chitwan District',
      area: '932 sq km',
      established: 1973,
      type: 'National Park',
      description: 'The oldest national park in Nepal, famous for its population of Bengal tigers, one-horned rhinoceros, and diverse bird life. Located in the Terai lowlands.',
      imageUrl: '',
      highlights: ['Bengal Tigers', 'One-horned Rhinoceros', 'Gharial Crocodiles', 'Over 500 bird species'],
      wildlife: ['Bengal Tiger', 'One-horned Rhinoceros', 'Asian Elephant', 'Gharial', 'Marsh Mugger', 'Leopard'],
      bestActivities: ['Elephant Safari', 'Jeep Safari', 'Canoe Ride', 'Jungle Walk', 'Bird Watching'],
      visitingInfo: {
        bestTime: 'October to March',
        access: 'By road from Kathmandu or flight to Bharatpur',
        accommodation: 'Resorts in Sauraha',
        permits: 'Required'
      },
      order: 1,
    },
    {
      name: 'Sagarmatha National Park',
      slug: 'sagarmatha-national-park',
      location: 'Solukhumbu District',
      area: '1,148 sq km',
      established: 1976,
      type: 'National Park',
      description: 'Home to Mount Everest and the Sherpa people, this park protects the unique Himalayan ecosystem and traditional Tibetan Buddhist culture.',
      imageUrl: '',
      highlights: ['Mount Everest', 'Sherpa Culture', 'High Altitude Flora', 'Glacial Lakes'],
      wildlife: ['Snow Leopard', 'Red Panda', 'Himalayan Tahr', 'Musk Deer', 'Himalayan Black Bear'],
      bestActivities: ['Trekking', 'Mountaineering', 'Cultural Tours', 'Photography'],
      visitingInfo: {
        bestTime: 'September to November, March to May',
        access: 'Flight to Lukla then trek',
        accommodation: 'Teahouses along trekking routes',
        permits: 'Sagarmatha National Park Permit required'
      },
      order: 2,
    },
    {
      name: 'Bardia National Park',
      slug: 'bardia-national-park',
      location: 'Bardiya District',
      area: '968 sq km',
      established: 1988,
      type: 'National Park',
      description: 'The largest and most undisturbed wilderness area in the Terai, known for its high density of Bengal tigers and pristine river ecosystems.',
      imageUrl: '',
      highlights: ['Bengal Tigers', 'Wild Elephants', 'River Dolphins', 'Remote Wilderness'],
      wildlife: ['Bengal Tiger', 'Asian Elephant', 'One-horned Rhinoceros', 'Gangetic Dolphin', 'Swamp Deer'],
      bestActivities: ['Jungle Safari', 'Fishing', 'Bird Watching', 'River Rafting'],
      visitingInfo: {
        bestTime: 'October to April',
        access: 'Flight to Nepalgunj then drive',
        accommodation: 'Jungle lodges',
        permits: 'Park entry permit required'
      },
      order: 3,
    },
    {
      name: 'Langtang National Park',
      slug: 'langtang-national-park',
      location: 'Rasuwa and Nuwakot Districts',
      area: '1,710 sq km',
      established: 1976,
      type: 'National Park',
      description: 'The nearest national park to Kathmandu, featuring high-altitude lakes, glaciers, and traditional Tamang villages.',
      imageUrl: '',
      highlights: ['Langtang Valley', 'Gosaikunda Lakes', 'Tamang Heritage', 'Glaciers'],
      wildlife: ['Red Panda', 'Snow Leopard', 'Himalayan Black Bear', 'Musk Deer'],
      bestActivities: ['Trekking', 'Pilgrimage to Gosaikunda', 'Cultural Tours'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Drive from Kathmandu to Syabrubesi',
        accommodation: 'Teahouses',
        permits: 'Langtang National Park Permit required'
      },
      order: 4,
    },
    {
      name: 'Khaptad National Park',
      slug: 'khaptad-national-park',
      location: 'Far Western Region',
      area: '225 sq km',
      established: 1984,
      type: 'National Park',
      description: 'A remote national park known for its religious significance and diverse flora and fauna. Home to the Khaptad Baba Ashram.',
      imageUrl: '',
      highlights: ['Khaptad Baba Ashram', 'Religious Significance', 'Diverse Flora', 'Alpine Meadows'],
      wildlife: ['Leopard', 'Black Bear', 'Himalayan Musk Deer', 'Blue Sheep'],
      bestActivities: ['Trekking', 'Pilgrimage', 'Bird Watching', 'Nature Walks'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Flight to Dhangadhi then drive',
        accommodation: 'Guesthouses and camping',
        permits: 'Park entry permit required'
      },
      order: 5,
    },
    {
      name: 'Makalu Barun National Park',
      slug: 'makalu-barun-national-park',
      location: 'Sankhuwasabha District',
      area: '1,500 sq km',
      established: 1992,
      type: 'National Park',
      description: 'A pristine wilderness area in the eastern Himalayas, featuring the world\'s fifth highest peak and diverse ecosystems.',
      imageUrl: '',
      highlights: ['Mount Makalu', 'Barun Valley', 'Pristine Wilderness', 'High Altitude Lakes'],
      wildlife: ['Red Panda', 'Snow Leopard', 'Clouded Leopard', 'Musk Deer'],
      bestActivities: ['Trekking', 'Mountaineering', 'Wildlife Viewing', 'Photography'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Flight to Tumlingtar then trek',
        accommodation: 'Camping and basic teahouses',
        permits: 'Makalu Barun National Park Permit required'
      },
      order: 6,
    },
    {
      name: 'Parsa National Park',
      slug: 'parsa-national-park',
      location: 'Parsa District',
      area: '637 sq km',
      established: 1984,
      type: 'National Park',
      description: 'Located in the central Terai, this park protects subtropical forests and wildlife including tigers and elephants.',
      imageUrl: '',
      highlights: ['Tiger Population', 'Elephant Breeding Center', 'Subtropical Forests', 'Sal Trees'],
      wildlife: ['Bengal Tiger', 'Asian Elephant', 'Leopard', 'Sloth Bear'],
      bestActivities: ['Jungle Safari', 'Jeep Safari', 'Bird Watching'],
      visitingInfo: {
        bestTime: 'October to March',
        access: 'By road from Kathmandu or Hetauda',
        accommodation: 'Basic lodges and camping',
        permits: 'Park entry permit required'
      },
      order: 7,
    },
    {
      name: 'Rara National Park',
      slug: 'rara-national-park',
      location: 'Mugu District',
      area: '106 sq km',
      established: 1976,
      type: 'National Park',
      description: 'Nepal\'s smallest national park, centered around the stunning Rara Lake, the largest lake in Nepal.',
      imageUrl: '',
      highlights: ['Rara Lake', 'Scenic Beauty', 'Pristine Environment', 'Remote Location'],
      wildlife: ['Red Panda', 'Himalayan Black Bear', 'Leopard', 'Musk Deer'],
      bestActivities: ['Boating', 'Trekking', 'Photography', 'Camping'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Flight to Talcha Airport or trek from Jumla',
        accommodation: 'Camping and basic guesthouses',
        permits: 'Rara National Park Permit required'
      },
      order: 8,
    },
    {
      name: 'Shey-Phoksando National Park',
      slug: 'shey-phoksando-national-park',
      location: 'Dolpa District',
      area: '3,555 sq km',
      established: 1984,
      type: 'National Park',
      description: 'The largest national park in Nepal, featuring the stunning Shey Phoksando Lake and traditional Tibetan culture.',
      imageUrl: '',
      highlights: ['Shey Phoksando Lake', 'Kanjiroba Peak', 'Tibetan Culture', 'Crystal Mountain'],
      wildlife: ['Snow Leopard', 'Blue Sheep', 'Tibetan Wolf', 'Yak'],
      bestActivities: ['Trekking', 'Cultural Tours', 'Wildlife Viewing', 'Photography'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Flight to Juphal then trek',
        accommodation: 'Teahouses and camping',
        permits: 'Shey Phoksando National Park Permit required'
      },
      order: 9,
    },
    {
      name: 'Shivapuri Nagarjun National Park',
      slug: 'shivapuri-nagarjun-national-park',
      location: 'Kathmandu, Nuwakot, Dhading, Sindhulpalchok Districts',
      area: '159 sq km',
      established: 2002,
      type: 'National Park',
      description: 'The closest national park to Kathmandu, protecting the water sources of the valley and diverse flora and fauna.',
      imageUrl: '',
      highlights: ['Water Source', 'Near Kathmandu', 'Bird Watching', 'Hiking Trails'],
      wildlife: ['Leopard', 'Himalayan Black Bear', 'Wild Boar', 'Various Bird Species'],
      bestActivities: ['Hiking', 'Bird Watching', 'Nature Walks', 'Camping'],
      visitingInfo: {
        bestTime: 'Year-round',
        access: 'Short drive from Kathmandu',
        accommodation: 'Day visits only',
        permits: 'Park entry permit required'
      },
      order: 10,
    },
    {
      name: 'Shuklaphanta National Park',
      slug: 'shuklaphanta-national-park',
      location: 'Kanchanpur District',
      area: '305 sq km',
      established: 1976,
      type: 'National Park',
      description: 'Located in the far western Terai, known for its herd of swamp deer and diverse grassland ecosystem.',
      imageUrl: '',
      highlights: ['Swamp Deer Herd', 'Grassland Ecosystem', 'Bengal Tigers', 'Bird Diversity'],
      wildlife: ['Bengal Tiger', 'One-horned Rhinoceros', 'Swamp Deer', 'Wild Elephant'],
      bestActivities: ['Jeep Safari', 'Bird Watching', 'Nature Walks', 'Photography'],
      visitingInfo: {
        bestTime: 'October to April',
        access: 'Flight to Dhangadhi then drive',
        accommodation: 'Jungle lodges',
        permits: 'Park entry permit required'
      },
      order: 11,
    },
    {
      name: 'Banke National Park',
      slug: 'banke-national-park',
      location: 'Banke District',
      area: '550 sq km',
      established: 2010,
      type: 'National Park',
      description: 'The newest national park in Nepal, serving as a buffer zone for Bardia National Park and protecting tiger habitat.',
      imageUrl: '',
      highlights: ['Tiger Conservation', 'Buffer Zone', 'River Ecosystems', 'Grasslands'],
      wildlife: ['Bengal Tiger', 'One-horned Rhinoceros', 'Asian Elephant', 'Leopard'],
      bestActivities: ['Jungle Safari', 'Bird Watching', 'Nature Walks', 'Photography'],
      visitingInfo: {
        bestTime: 'October to April',
        access: 'By road from Nepalgunj',
        accommodation: 'Basic lodges and camping',
        permits: 'Park entry permit required'
      },
      order: 12,
    },
    // Conservation Areas
    {
      name: 'Annapurna Conservation Area',
      slug: 'annapurna-conservation-area',
      location: 'Western Nepal',
      area: '7,629 sq km',
      established: 1986,
      type: 'Conservation Area',
      description: 'Nepal\'s largest protected area, encompassing the Annapurna mountain range and diverse ecosystems from subtropical to alpine.',
      imageUrl: '',
      highlights: ['Annapurna Circuit', 'Dhaulagiri', 'Machhapuchhre', 'Cultural Diversity'],
      wildlife: ['Snow Leopard', 'Blue Sheep', 'Himalayan Tahr', 'Red Panda'],
      bestActivities: ['Trekking', 'Mountain Biking', 'Cultural Tours', 'Wildlife Viewing'],
      visitingInfo: {
        bestTime: 'September to November, March to May',
        access: 'From Pokhara or Besi Sahar',
        accommodation: 'Teahouses and homestays',
        permits: 'ACAP Permit required'
      },
      order: 13,
    },
    {
      name: 'Api Nampa Conservation Area',
      slug: 'api-nampa-conservation-area',
      location: 'Darchula District',
      area: '1,903 sq km',
      established: 2010,
      type: 'Conservation Area',
      description: 'Located in the far west, protecting the Api Nampa peak and diverse ecosystems from subtropical to alpine.',
      imageUrl: '',
      highlights: ['Api Peak', 'Nampa Peak', 'Cultural Diversity', 'Remote Wilderness'],
      wildlife: ['Snow Leopard', 'Blue Sheep', 'Himalayan Black Bear', 'Musk Deer'],
      bestActivities: ['Trekking', 'Mountaineering', 'Cultural Tours', 'Photography'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Flight to Darchula then trek',
        accommodation: 'Camping and homestays',
        permits: 'ACAP Permit required'
      },
      order: 14,
    },
    {
      name: 'Gauri Shankar Conservation Area',
      slug: 'gauri-shankar-conservation-area',
      location: 'Ramechhap and Dolakha Districts',
      area: '1,590 sq km',
      established: 2010,
      type: 'Conservation Area',
      description: 'Protecting the Gauri Shankar Himal and the Rolwaling Valley, known for its biodiversity and cultural heritage.',
      imageUrl: '',
      highlights: ['Gauri Shankar Peak', 'Rolwaling Valley', 'Sherpa Culture', 'Glaciers'],
      wildlife: ['Snow Leopard', 'Red Panda', 'Himalayan Black Bear', 'Musk Deer'],
      bestActivities: ['Trekking', 'Mountaineering', 'Cultural Tours', 'Photography'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Drive from Kathmandu to Charikot then trek',
        accommodation: 'Teahouses and homestays',
        permits: 'Conservation Area Permit required'
      },
      order: 15,
    },
    {
      name: 'Kanchanjunga Conservation Area',
      slug: 'kanchanjunga-conservation-area',
      location: 'Taplejung District',
      area: '2,035 sq km',
      established: 1997,
      type: 'Conservation Area',
      description: 'Protecting the world\'s third highest peak and its surrounding ecosystem, rich in biodiversity and cultural heritage.',
      imageUrl: '',
      highlights: ['Kanchanjunga Peak', 'Red Panda Habitat', 'Limbu Culture', 'Rhododendron Forests'],
      wildlife: ['Red Panda', 'Snow Leopard', 'Himalayan Black Bear', 'Blue Sheep'],
      bestActivities: ['Trekking', 'Mountaineering', 'Cultural Tours', 'Wildlife Viewing'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Flight to Suketar then trek',
        accommodation: 'Camping and homestays',
        permits: 'Kanchanjunga Conservation Area Permit required'
      },
      order: 16,
    },
    {
      name: 'Krishnasaar Conservation Area',
      slug: 'krishnasaar-conservation-area',
      location: 'Dhanusha District',
      area: '16.95 sq km',
      established: 2011,
      type: 'Conservation Area',
      description: 'Established to protect the endangered blackbuck antelope, the only conservation area in the Terai region.',
      imageUrl: '',
      highlights: ['Blackbuck Antelope', 'Grassland Ecosystem', 'Bird Watching', 'Conservation Success'],
      wildlife: ['Blackbuck Antelope', 'Blue Bull', 'Various Bird Species', 'Small Mammals'],
      bestActivities: ['Wildlife Viewing', 'Bird Watching', 'Nature Walks', 'Photography'],
      visitingInfo: {
        bestTime: 'October to March',
        access: 'By road from Janakpur',
        accommodation: 'Local guesthouses',
        permits: 'Conservation Area Permit required'
      },
      order: 17,
    },
    {
      name: 'Manaslu Conservation Area',
      slug: 'manaslu-conservation-area',
      location: 'Gorkha District',
      area: '1,663 sq km',
      established: 1998,
      type: 'Conservation Area',
      description: 'Protecting the Manaslu region and its unique biodiversity, featuring the Manaslu Circuit trekking route.',
      imageUrl: '',
      highlights: ['Manaslu Peak', 'Manaslu Circuit', 'Nubri Valley', 'Cultural Heritage'],
      wildlife: ['Snow Leopard', 'Red Panda', 'Himalayan Tahr', 'Blue Sheep'],
      bestActivities: ['Trekking', 'Mountaineering', 'Cultural Tours', 'Photography'],
      visitingInfo: {
        bestTime: 'March to May, September to November',
        access: 'Drive from Kathmandu to Arughat then trek',
        accommodation: 'Teahouses and homestays',
        permits: 'Manaslu Conservation Area Permit required'
      },
      order: 18,
    },
    // Wildlife Reserve
    {
      name: 'Koshi Tappu Wildlife Reserve',
      slug: 'koshi-tappu-wildlife-reserve',
      location: 'Sunsari District',
      area: '175 sq km',
      established: 1976,
      type: 'Wildlife Reserve',
      description: 'A wetland reserve in the eastern Terai, important for waterfowl and home to the last remaining wild water buffalo population.',
      imageUrl: '',
      highlights: ['Water Buffalo', 'Wetland Ecosystem', 'Bird Watching', 'Dolphin Watching'],
      wildlife: ['Wild Water Buffalo', 'Gangetic Dolphin', 'Crocodiles', 'Over 400 bird species'],
      bestActivities: ['Bird Watching', 'Boating', 'Wildlife Viewing', 'Photography'],
      visitingInfo: {
        bestTime: 'October to March',
        access: 'By road from Biratnagar',
        accommodation: 'Resorts and tented camps',
        permits: 'Reserve entry permit required'
      },
      order: 19,
    },
    // Hunting Reserve
    {
      name: 'Dhorpatan Hunting Reserve',
      slug: 'dhorpatan-hunting-reserve',
      location: 'Baglung, Myagdi, Rukum, Rolpa Districts',
      area: '1,325 sq km',
      established: 1987,
      type: 'Hunting Reserve',
      description: 'The only hunting reserve in Nepal, allowing controlled hunting of blue sheep while conserving the ecosystem.',
      imageUrl: '',
      highlights: ['Blue Sheep Hunting', 'Himalayan Scenery', 'Remote Wilderness', 'Cultural Diversity'],
      wildlife: ['Blue Sheep', 'Himalayan Black Bear', 'Leopard', 'Red Panda'],
      bestActivities: ['Hunting (with permit)', 'Trekking', 'Wildlife Viewing', 'Photography'],
      visitingInfo: {
        bestTime: 'September to November, March to May',
        access: 'Drive from Pokhara or fly to Baglung',
        accommodation: 'Camping and basic lodges',
        permits: 'Hunting license and reserve permit required'
      },
      order: 20,
    },
  ];

  for (const area of protectedAreas) {
    await prisma.protectedArea.upsert({
      where: { slug: area.slug },
      update: {},
      create: area,
    });
  }
  console.log('Protected areas created');

  // ============================================
  // CITIES
  // ============================================
  const cities = [
    {
      name: 'Kathmandu',
      slug: 'kathmandu',
      province: 'Bagmati Province',
      population: '1.5 million',
      type: 'Capital City',
      description: 'The capital and largest city of Nepal, Kathmandu is a vibrant metropolis that blends ancient temples with modern development. It serves as the cultural, political, and economic heart of the country.',
      imageUrl: '',
      bestTime: 'September to November and March to May',
      transportation: 'Tribhuvan International Airport, public buses, taxis, rickshaws',
      order: 1,
    },
    {
      name: 'Pokhara',
      slug: 'pokhara',
      province: 'Gandaki Province',
      population: '500,000',
      type: 'Tourist City',
      description: 'Known as the "City of Lakes," Pokhara is Nepal\'s second-largest city and a major tourist destination. It offers stunning views of the Annapurna mountain range and serves as the gateway to popular trekking routes.',
      imageUrl: '',
      bestTime: 'September to November and March to May',
      transportation: 'Domestic flights, tourist buses, taxis',
      order: 2,
    },
    {
      name: 'Lalitpur (Patan)',
      slug: 'lalitpur-patan',
      province: 'Bagmati Province',
      population: '300,000',
      type: 'Historic City',
      description: 'Famous for its exquisite Newar architecture and traditional crafts, Lalitpur is home to Patan Durbar Square and numerous temples. It\'s known for its metalwork, woodcarving, and traditional art.',
      imageUrl: '',
      bestTime: 'September to November and March to May',
      transportation: 'Public buses, taxis, walking',
      order: 3,
    },
    {
      name: 'Bhaktapur',
      slug: 'bhaktapur',
      province: 'Bagmati Province',
      population: '100,000',
      type: 'Historic City',
      description: 'The best-preserved medieval city in Nepal, Bhaktapur is famous for its traditional pottery, medieval architecture, and the 55-Window Palace. It feels like a living museum.',
      imageUrl: '',
      bestTime: 'September to November and March to May',
      transportation: 'Public buses, taxis',
      order: 4,
    },
    {
      name: 'Biratnagar',
      slug: 'biratnagar',
      province: 'Koshi Province',
      population: '250,000',
      type: 'Industrial City',
      description: 'Nepal\'s second-largest city by population and an important industrial hub. It serves as the gateway to eastern Nepal and is close to the tea gardens of Ilam.',
      imageUrl: '',
      bestTime: 'October to March',
      transportation: 'Biratnagar Airport, buses, trains',
      order: 5,
    },
  ];

  for (const city of cities) {
    await prisma.city.upsert({
      where: { slug: city.slug },
      update: {},
      create: city,
    });
  }
  console.log('Cities created');

  // ============================================
  // EIGHT THOUSANDERS
  // ============================================
  const eightThousanders = [
    {
      name: 'Mount Everest',
      slug: 'mount-everest',
      nepaliName: 'Sagarmatha',
      height: '8,848.86 m',
      location: 'Solukhumbu District',
      firstClimbed: 1953,
      difficulty: 'Extreme',
      description: 'The world\'s highest mountain, Mount Everest stands at 8,848.86 meters above sea level. First climbed by Sir Edmund Hillary and Tenzing Norgay Sherpa in 1953, it remains the ultimate challenge for mountaineers.',
      imageUrl: '',
      highlights: ['Summit of the World', 'Khumbu Icefall', 'South Col', 'Hillary Step'],
      bestSeason: 'April-May and September-October',
      duration: '60-75 days',
      permitRequired: true,
      baseCamp: 'Everest Base Camp (5,364m)',
      order: 1,
    },
    {
      name: 'Kangchenjunga',
      slug: 'kangchenjunga',
      nepaliName: 'Kangchenjunga',
      height: '8,586 m',
      location: 'Taplejung District',
      firstClimbed: 1955,
      difficulty: 'Very Difficult',
      description: 'The third-highest mountain in the world, Kangchenjunga straddles the border between Nepal and India. It\'s considered sacred by local people and climbing is prohibited within a few meters of the summit.',
      imageUrl: '',
      highlights: ['Four Peaks', 'Yalung Glacier', 'Remote Wilderness', 'Cultural Diversity'],
      bestSeason: 'April-May and September-October',
      duration: '50-60 days',
      permitRequired: true,
      baseCamp: 'Kangchenjunga Base Camp (5,140m)',
      order: 2,
    },
    {
      name: 'Lhotse',
      slug: 'lhotse',
      nepaliName: 'Lhotse',
      height: '8,516 m',
      location: 'Solukhumbu District',
      firstClimbed: 1956,
      difficulty: 'Very Difficult',
      description: 'The fourth-highest mountain in the world, Lhotse is connected to Mount Everest via the South Col. Its south face is one of the steepest and most difficult climbs in the world.',
      imageUrl: '',
      highlights: ['South Face', 'Lhotse Middle', 'Lhotse Shar', 'Everest Connection'],
      bestSeason: 'April-May and September-October',
      duration: '55-65 days',
      permitRequired: true,
      baseCamp: 'Everest Base Camp (5,364m)',
      order: 3,
    },
    {
      name: 'Makalu',
      slug: 'makalu',
      nepaliName: 'Makalu',
      height: '8,485 m',
      location: 'Sankhuwasabha District',
      firstClimbed: 1955,
      difficulty: 'Very Difficult',
      description: 'The fifth-highest mountain in the world, Makalu is an isolated peak shaped like a four-sided pyramid. It\'s known for its steep ridges and challenging climbing conditions.',
      imageUrl: '',
      highlights: ['Pyramid Shape', 'Makalu-Barun Valley', 'Steep Ridges', 'Remote Location'],
      bestSeason: 'April-May and September-October',
      duration: '50-60 days',
      permitRequired: true,
      baseCamp: 'Makalu Base Camp (4,800m)',
      order: 4,
    },
    {
      name: 'Cho Oyu',
      slug: 'cho-oyu',
      nepaliName: 'Cho Oyu',
      height: '8,188 m',
      location: 'Solukhumbu District',
      firstClimbed: 1954,
      difficulty: 'Moderate to Difficult',
      description: 'The sixth-highest mountain in the world, Cho Oyu is considered one of the most accessible eight-thousanders. It\'s a popular choice for climbers attempting their first 8,000-meter peak.',
      imageUrl: '',
      highlights: ['Accessible Route', 'Nangpa La', 'Glacier Views', 'Tibet Border'],
      bestSeason: 'April-May and September-October',
      duration: '45-55 days',
      permitRequired: true,
      baseCamp: 'Cho Oyu Base Camp (5,700m)',
      order: 5,
    },
    {
      name: 'Dhaulagiri I',
      slug: 'dhaulagiri-i',
      nepaliName: 'Dhaulagiri',
      height: '8,167 m',
      location: 'Myagdi District',
      firstClimbed: 1960,
      difficulty: 'Very Difficult',
      description: 'The seventh-highest mountain in the world, Dhaulagiri I means "White Mountain" in Sanskrit. It\'s known for its dramatic south face and challenging climbing routes.',
      imageUrl: '',
      highlights: ['South Face', 'Dhaulagiri Circuit', 'Hidden Valley', 'French Pass'],
      bestSeason: 'April-May and September-October',
      duration: '50-60 days',
      permitRequired: true,
      baseCamp: 'Dhaulagiri Base Camp (4,750m)',
      order: 6,
    },
    {
      name: 'Manaslu',
      slug: 'manaslu',
      nepaliName: 'Manaslu',
      height: '8,163 m',
      location: 'Gorkha District',
      firstClimbed: 1956,
      difficulty: 'Difficult',
      description: 'The eighth-highest mountain in the world, Manaslu means "Mountain of the Spirit." The Manaslu Circuit trek is a popular alternative to the Annapurna Circuit.',
      imageUrl: '',
      highlights: ['Manaslu Circuit', 'Nubri Valley', 'Larkya La Pass', 'Cultural Heritage'],
      bestSeason: 'April-May and September-October',
      duration: '45-55 days',
      permitRequired: true,
      baseCamp: 'Manaslu Base Camp (4,800m)',
      order: 7,
    },
    {
      name: 'Annapurna I',
      slug: 'annapurna-i',
      nepaliName: 'Annapurna',
      height: '8,091 m',
      location: 'Kaski District',
      firstClimbed: 1950,
      difficulty: 'Very Difficult',
      description: 'The tenth-highest mountain in the world, Annapurna I was the first 8,000-meter peak to be successfully climbed. It\'s known for its high fatality rate and challenging climbing conditions.',
      imageUrl: '',
      highlights: ['Annapurna Sanctuary', 'North Face', 'Glacier Dome', 'Annapurna Circuit'],
      bestSeason: 'April-May and September-October',
      duration: '40-50 days',
      permitRequired: true,
      baseCamp: 'Annapurna Base Camp (4,130m)',
      order: 8,
    },
  ];

  for (const peak of eightThousanders) {
    await prisma.eightThousander.upsert({
      where: { slug: peak.slug },
      update: {},
      create: peak,
    });
  }
  console.log('Eight thousanders created');

  // ============================================
  // PILGRIMAGE SITES
  // ============================================
  const pilgrimageSites = [
    // Kathmandu
    {
      name: 'Pashupatinath Temple',
      slug: 'pashupatinath-temple',
      location: 'Kathmandu',
      religion: 'Hinduism',
      significance: 'One of the most sacred Hindu temples in the world, dedicated to Lord Shiva. It is a UNESCO World Heritage Site and important pilgrimage destination.',
      description: 'The Pashupatinath Temple complex on the banks of the Bagmati River is one of the holiest Hindu sites in Nepal. The main temple features a pagoda-style architecture with golden roof and silver doors.',
      imageUrl: '',
      highlights: ['Main Temple', 'Burning Ghats', 'Sadhus', 'Shiva Lingam'],
      bestTime: 'February-March (Shivaratri) and year-round',
      visitingInfo: {
        openingHours: '4:00 AM - 7:00 PM',
        entryFee: 'NPR 1000 for foreigners',
        dressCode: 'Conservative dress required',
        photography: 'Not allowed inside main temple'
      },
      order: 1,
    },
    {
      name: 'Swayambhunath Stupa',
      slug: 'swayambhunath-stupa',
      location: 'Kathmandu',
      religion: 'Buddhism',
      significance: 'An ancient Buddhist stupa and one of the most important religious sites in Nepal, believed to be over 2,000 years old.',
      description: 'Perched atop a hill overlooking Kathmandu, Swayambhunath is also known as the Monkey Temple due to the holy monkeys that inhabit the area. The stupa features the iconic Buddha eyes on all four sides.',
      imageUrl: '',
      highlights: ['The Stupa', 'Buddha Eyes', '365 Steps', 'Panoramic Views'],
      bestTime: 'Early morning or sunset',
      visitingInfo: {
        openingHours: '5:00 AM - 9:00 PM',
        entryFee: 'NPR 200 for foreigners',
        dressCode: 'Modest dress recommended',
        photography: 'Allowed'
      },
      order: 2,
    },
    {
      name: 'Boudhanath Stupa',
      slug: 'boudhanath-stupa',
      location: 'Kathmandu',
      religion: 'Buddhism',
      significance: 'One of the largest spherical stupas in the world and the holiest Tibetan Buddhist temple outside Tibet.',
      description: 'Boudhanath is a UNESCO World Heritage Site and the center of Tibetan culture in Kathmandu. The stupa is surrounded by Tibetan monasteries and shops selling Tibetan artifacts.',
      imageUrl: '',
      highlights: ['The Great Stupa', 'Tibetan Monasteries', 'Prayer Wheels', 'Butter Lamps'],
      bestTime: 'Morning or evening prayers',
      visitingInfo: {
        openingHours: '5:00 AM - 9:00 PM',
        entryFee: 'NPR 400 for foreigners',
        dressCode: 'Modest dress recommended',
        photography: 'Allowed'
      },
      order: 3,
    },
    {
      name: 'Changu Narayan Temple',
      slug: 'changu-narayan-temple',
      location: 'Kathmandu',
      religion: 'Hinduism',
      significance: 'The oldest temple in Nepal, dedicated to Lord Vishnu. A UNESCO World Heritage Site.',
      description: 'Located on a hilltop in Bhaktapur, Changu Narayan features ancient stone inscriptions and exquisite wood carvings dating back to the 4th century.',
      imageUrl: '',
      highlights: ['Ancient Temple', 'Stone Inscriptions', 'Wood Carvings', 'Hilltop Views'],
      bestTime: 'September to November',
      visitingInfo: {
        openingHours: '9:00 AM - 5:00 PM',
        entryFee: 'NPR 300 for foreigners',
        dressCode: 'Modest dress required',
        photography: 'Allowed'
      },
      order: 4,
    },
    {
      name: 'Budhanilkantha',
      slug: 'budhanilkantha',
      location: 'Kathmandu',
      religion: 'Hinduism',
      significance: 'Famous for the reclining statue of Lord Vishnu on a bed of serpents in a sacred pond.',
      description: 'The Budhanilkantha temple features a 5-meter long stone statue of Lord Vishnu lying on the coils of the cosmic serpent Shesha, floating in a sacred pond.',
      imageUrl: '',
      highlights: ['Reclining Vishnu Statue', 'Sacred Pond', 'Temple Complex', 'Morning Prayers'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 7:00 PM',
        entryFee: 'Free',
        dressCode: 'Modest dress required',
        photography: 'Allowed outside temple'
      },
      order: 5,
    },
    {
      name: 'Dakshinkali Temple',
      slug: 'dakshinkali-temple',
      location: 'Kathmandu',
      religion: 'Hinduism',
      significance: 'Dedicated to the goddess Kali, one of the most important Hindu goddesses.',
      description: 'Located in the southern part of Kathmandu Valley, Dakshinkali is famous for animal sacrifices during the Dashain festival. The temple is surrounded by beautiful scenery.',
      imageUrl: '',
      highlights: ['Kali Temple', 'Animal Sacrifice', 'Scenic Location', 'Festival Celebrations'],
      bestTime: 'Dashain festival and Saturdays',
      visitingInfo: {
        openingHours: '7:00 AM - 7:00 PM',
        entryFee: 'Free',
        dressCode: 'Modest dress required',
        photography: 'Allowed'
      },
      order: 6,
    },
    {
      name: 'Kapan Monastery',
      slug: 'kapan-monastery',
      location: 'Kathmandu',
      religion: 'Buddhism',
      significance: 'A major Tibetan Buddhist monastery and meditation center.',
      description: 'Kapan Monastery is home to hundreds of monks and offers meditation courses to visitors. It\'s a peaceful retreat on the outskirts of Kathmandu.',
      imageUrl: '',
      highlights: ['Monastery Complex', 'Meditation Courses', 'Monk Life', 'Mountain Views'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '9:00 AM - 5:00 PM',
        entryFee: 'Free',
        dressCode: 'Modest dress recommended',
        photography: 'Allowed in certain areas'
      },
      order: 7,
    },
    // Central Region
    {
      name: 'Namobuddha',
      slug: 'namobuddha',
      location: 'Kavre',
      religion: 'Buddhism',
      significance: 'One of the holiest Buddhist sites in Nepal, where Buddha is said to have offered his body to a starving tigress.',
      description: 'Namobuddha is an important pilgrimage site for Buddhists, featuring a stupa and monastery. The site offers panoramic views of the Himalayas.',
      imageUrl: '',
      highlights: ['Stupa', 'Monastery', 'Panoramic Views', 'Buddhist Legend'],
      bestTime: 'March-May and September-November',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        dressCode: 'Modest dress recommended',
        photography: 'Allowed'
      },
      order: 8,
    },
    {
      name: 'Palanchowk Bhagawati',
      slug: 'palanchowk-bhagawati',
      location: 'Kavre',
      religion: 'Hinduism',
      significance: 'Dedicated to Goddess Bhagawati, one of the most important Hindu goddesses.',
      description: 'The temple houses a beautiful three-foot tall stone idol of Goddess Bhagawati. It\'s an important pilgrimage site, especially during the Navratri festival.',
      imageUrl: '',
      highlights: ['Goddess Idol', 'Temple Architecture', 'Navratri Festival', 'Mountain Views'],
      bestTime: 'Navratri festival and year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 7:00 PM',
        entryFee: 'Free',
        dressCode: 'Modest dress required',
        photography: 'Allowed'
      },
      order: 9,
    },
    {
      name: 'Gosainkunda',
      slug: 'gosainkunda',
      location: 'Rasuwa',
      religion: 'Hinduism',
      significance: 'A sacred alpine lake believed to be created by Lord Shiva.',
      description: 'Gosainkunda is a holy lake at 4,380 meters altitude. According to Hindu mythology, Lord Shiva created the lake by thrusting his trident into the mountain to obtain water to quench his thirst.',
      imageUrl: '',
      highlights: ['Sacred Lake', 'High Altitude', 'Shiva Legend', 'Trekking Route'],
      bestTime: 'June-August (Janai Purnima)',
      visitingInfo: {
        openingHours: 'Open year-round',
        entryFee: 'Free',
        access: 'Trek from Dhunche or Sundarijal',
        altitude: '4,380m - trekking required'
      },
      order: 10,
    },
    {
      name: 'Devghat',
      slug: 'devghat',
      location: 'Chitwan',
      religion: 'Hinduism',
      significance: 'A sacred confluence of the Trishuli and Kaligandaki rivers.',
      description: 'Devghat is a holy pilgrimage site where two sacred rivers meet. It\'s believed that taking a dip here washes away sins. The area has numerous temples and ashrams.',
      imageUrl: '',
      highlights: ['River Confluence', 'Temples', 'Ashrams', 'Religious Ceremonies'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'By road from Kathmandu or Narayanghat',
        dressCode: 'Modest dress required'
      },
      order: 11,
    },
    {
      name: 'Janaki Mandir',
      slug: 'janaki-mandir',
      location: 'Janakpur, Dhanusha',
      religion: 'Hinduism',
      significance: 'Dedicated to Goddess Sita, the wife of Lord Rama, and believed to be her birthplace.',
      description: 'The Janaki Temple in Janakpur is a beautiful example of Hindu-Mughal architecture. It\'s an important pilgrimage site, especially during the Vivah Panchami festival.',
      imageUrl: '',
      highlights: ['Temple Architecture', 'Mithila Art', 'Vivah Panchami Festival', 'Ram Sita Marriage Site'],
      bestTime: 'November-December (Vivah Panchami)',
      visitingInfo: {
        openingHours: '6:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'By road from Kathmandu',
        specialEvents: 'Ram Navami and Vivah Panchami'
      },
      order: 12,
    },
    {
      name: 'Jaleshwar Mahadev',
      slug: 'jaleshwar-mahadev',
      location: 'Mahottari',
      religion: 'Hinduism',
      significance: 'An ancient Shiva temple with a natural water source.',
      description: 'Jaleshwar Mahadev is an important Shiva temple in the Terai region. The temple features a natural water source that never dries up, making it a unique pilgrimage site.',
      imageUrl: '',
      highlights: ['Shiva Temple', 'Natural Water Source', 'Ancient Architecture', 'Religious Fairs'],
      bestTime: 'Maha Shivaratri and year-round',
      visitingInfo: {
        openingHours: '5:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'By road from Janakpur',
        dressCode: 'Modest dress required'
      },
      order: 13,
    },
    // Eastern Region
    {
      name: 'Pathivara',
      slug: 'pathivara',
      location: 'Taplejung',
      religion: 'Hinduism',
      significance: 'A sacred temple dedicated to Goddess Pathivara Devi.',
      description: 'Located at 3,794 meters, Pathivara is a major pilgrimage site in eastern Nepal. Devotees believe that wishes are fulfilled after worshipping here.',
      imageUrl: '',
      highlights: ['High Altitude Temple', 'Mountain Views', 'Religious Significance', 'Trekking Route'],
      bestTime: 'March-May and September-November',
      visitingInfo: {
        openingHours: 'Open year-round',
        entryFee: 'Free',
        access: 'Trek from Taplejung or Phungling',
        altitude: '3,794m - trekking required'
      },
      order: 14,
    },
    {
      name: 'Barah Kshetra',
      slug: 'barah-kshetra',
      location: 'Sunsari',
      religion: 'Hinduism',
      significance: 'Dedicated to Lord Vishnu in his boar incarnation.',
      description: 'Barah Kshetra is an important Hindu pilgrimage site where Lord Vishnu is believed to have appeared in his boar incarnation to rescue the earth.',
      imageUrl: '',
      highlights: ['Vishnu Temple', 'Boar Incarnation', 'River Confluence', 'Religious Fairs'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'By road from Biratnagar',
        dressCode: 'Modest dress required'
      },
      order: 15,
    },
    {
      name: 'Budhasubba',
      slug: 'budhasubba',
      location: 'Sunsari',
      religion: 'Hinduism',
      significance: 'A sacred site dedicated to the Limbu deity Budhasubba.',
      description: 'Budhasubba is an important religious site for the Limbu community. The temple is known for its unique architecture and cultural significance.',
      imageUrl: '',
      highlights: ['Limbu Deity', 'Cultural Significance', 'Temple Architecture', 'Local Traditions'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'By road from Dharan',
        dressCode: 'Modest dress recommended'
      },
      order: 16,
    },
    {
      name: 'Tengboche Monastery',
      slug: 'tengboche-monastery',
      location: 'Solu',
      religion: 'Buddhism',
      significance: 'The largest monastery in the Khumbu region and an important Buddhist pilgrimage site.',
      description: 'Tengboche Monastery is a famous Tibetan Buddhist monastery in the Everest region. It offers stunning views of Everest, Ama Dablam, and other peaks.',
      imageUrl: '',
      highlights: ['Monastery', 'Mountain Views', 'Mani Rimdu Festival', 'Sherpa Culture'],
      bestTime: 'March-May and September-November',
      visitingInfo: {
        openingHours: '8:00 AM - 5:00 PM',
        entryFee: 'Free',
        access: 'Trek from Namche Bazaar',
        altitude: '3,867m - trekking required'
      },
      order: 17,
    },
    // Western Region
    {
      name: 'Lumbini',
      slug: 'lumbini',
      location: 'Rupandehi',
      religion: 'Buddhism',
      significance: 'The birthplace of Lord Buddha, one of the holiest pilgrimage sites for Buddhists.',
      description: 'Lumbini is a UNESCO World Heritage Site where Lord Buddha was born. The sacred garden features the Maya Devi Temple marking the exact birthplace.',
      imageUrl: '',
      highlights: ['Maya Devi Temple', 'Ashoka Pillar', 'Sacred Garden', 'World Peace Flame'],
      bestTime: 'October to November and March to May',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'By road from Kathmandu or flight to Bhairahawa',
        dressCode: 'Modest dress recommended'
      },
      order: 18,
    },
    {
      name: 'Manakamana Temple',
      slug: 'manakamana-temple',
      location: 'Gorkha',
      religion: 'Hinduism',
      significance: 'Dedicated to the wish-fulfilling goddess Manakamana.',
      description: 'Manakamana Temple is believed to fulfill the wishes of devotees. It\'s accessible by cable car and offers beautiful views of the Trishuli River valley.',
      imageUrl: '',
      highlights: ['Cable Car Ride', 'Temple Views', 'River Valley', 'Wish Fulfillment'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '7:00 AM - 7:00 PM',
        entryFee: 'Cable car ticket required',
        access: 'Cable car from Kurintar',
        dressCode: 'Modest dress required'
      },
      order: 19,
    },
    {
      name: 'Muktinath Temple',
      slug: 'muktinath-temple',
      location: 'Mustang',
      religion: 'Hinduism & Buddhism',
      significance: 'A sacred temple for both Hindus and Buddhists, located at 3,710 meters altitude.',
      description: 'Muktinath is a unique pilgrimage site where both Hindus and Buddhists worship. The temple complex features 108 water spouts and an eternal flame fed by natural gas.',
      imageUrl: '',
      highlights: ['108 Water Spouts', 'Eternal Flame', 'Vishnu Temple', 'Mountain Views'],
      bestTime: 'March-May and September-November',
      visitingInfo: {
        openingHours: '7:00 AM - 7:00 PM',
        entryFee: 'Free',
        access: 'Flight to Jomsom then trek or jeep',
        altitude: '3,710m - acclimatization required'
      },
      order: 20,
    },
    {
      name: 'Bindhyabasini Temple',
      slug: 'bindhyabasini-temple',
      location: 'Kaski',
      religion: 'Hinduism',
      significance: 'Dedicated to Goddess Bindhyabasini, a form of Goddess Durga.',
      description: 'Located in Pokhara, Bindhyabasini Temple is one of the oldest temples in the city. It offers panoramic views of the Himalayas and Pokhara Valley.',
      imageUrl: '',
      highlights: ['Goddess Temple', 'Mountain Views', 'Pokhara Valley', 'Religious Ceremonies'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'Short walk from Pokhara city center',
        dressCode: 'Modest dress required'
      },
      order: 21,
    },
    {
      name: 'Taal Barahi Temple',
      slug: 'taal-barahi-temple',
      location: 'Kaski',
      religion: 'Hinduism',
      significance: 'A temple dedicated to Goddess Barahi, located on an island in Phewa Lake.',
      description: 'Taal Barahi Temple is situated on a small island in the middle of Phewa Lake in Pokhara. Devotees take boats to reach the temple.',
      imageUrl: '',
      highlights: ['Island Temple', 'Phewa Lake', 'Boat Ride', 'Scenic Location'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'Boat ride from Lakeside, Pokhara',
        dressCode: 'Modest dress required'
      },
      order: 22,
    },
    {
      name: 'Ridi',
      slug: 'ridi',
      location: 'Gulmi',
      religion: 'Hinduism',
      significance: 'A sacred pilgrimage site at the confluence of Ridi Khola and Kaligandaki rivers.',
      description: 'Ridi is an important pilgrimage site with temples dedicated to Lord Vishnu and Goddess Riddheshwari. The scenic location adds to its spiritual significance.',
      imageUrl: '',
      highlights: ['River Confluence', 'Vishnu Temple', 'Scenic Beauty', 'Religious Fairs'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'By road from Pokhara or Butwal',
        dressCode: 'Modest dress required'
      },
      order: 23,
    },
    // Mid & Far Western Region
    {
      name: 'Bageshwari Temple',
      slug: 'bageshwari-temple',
      location: 'Banke',
      religion: 'Hinduism',
      significance: 'Dedicated to Goddess Bageshwari, a form of the goddess Durga.',
      description: 'Bageshwari Temple is an important religious site in the far western region of Nepal. The temple attracts devotees from Nepal and India.',
      imageUrl: '',
      highlights: ['Goddess Temple', 'Religious Fairs', 'Cultural Significance', 'Border Location'],
      bestTime: 'Navratri festival and year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'By road from Nepalgunj',
        dressCode: 'Modest dress required'
      },
      order: 24,
    },
    {
      name: 'Swargadwari',
      slug: 'swargadwari',
      location: 'Pyuthan',
      religion: 'Hinduism',
      significance: 'A sacred pilgrimage site believed to be the gateway to heaven.',
      description: 'Swargadwari is a hilltop pilgrimage site with a temple dedicated to Lord Krishna. The name means "Gateway to Heaven" and it\'s believed that visiting here leads to salvation.',
      imageUrl: '',
      highlights: ['Hilltop Temple', 'Krishna Temple', 'Panoramic Views', 'Religious Significance'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'Trek from Pyuthan or drive',
        dressCode: 'Modest dress required'
      },
      order: 25,
    },
    {
      name: 'Chandannath Temple',
      slug: 'chandannath-temple',
      location: 'Jumla',
      religion: 'Hinduism',
      significance: 'An ancient temple dedicated to Lord Shiva in the remote Karnali region.',
      description: 'Chandannath Temple is one of the most important religious sites in the Karnali region. The temple features ancient architecture and is surrounded by scenic beauty.',
      imageUrl: '',
      highlights: ['Shiva Temple', 'Ancient Architecture', 'Remote Location', 'Cultural Heritage'],
      bestTime: 'March-May and September-November',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'Flight to Jumla then drive',
        dressCode: 'Modest dress required'
      },
      order: 26,
    },
    {
      name: 'Baidyanath Temple',
      slug: 'baidyanath-temple',
      location: 'Achham',
      religion: 'Hinduism',
      significance: 'A sacred Shiva temple in the far western region.',
      description: 'Baidyanath Temple is an important pilgrimage site dedicated to Lord Shiva. The temple is known for its religious significance and beautiful location.',
      imageUrl: '',
      highlights: ['Shiva Temple', 'Religious Significance', 'Scenic Location', 'Local Culture'],
      bestTime: 'Maha Shivaratri and year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'By road from Dadeldhura',
        dressCode: 'Modest dress required'
      },
      order: 27,
    },
    {
      name: 'Badi Malika',
      slug: 'badi-malika',
      location: 'Bajura',
      religion: 'Hinduism',
      significance: 'A sacred temple dedicated to Goddess Malika.',
      description: 'Badi Malika is an important pilgrimage site in the far western region. The temple is located at a high altitude and offers beautiful mountain views.',
      imageUrl: '',
      highlights: ['Goddess Temple', 'High Altitude', 'Mountain Views', 'Religious Fairs'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 6:00 PM',
        entryFee: 'Free',
        access: 'Trek from Bajura district headquarters',
        dressCode: 'Modest dress required'
      },
      order: 28,
    },
    {
      name: 'Shaileshwari Temple',
      slug: 'shaileshwari-temple',
      location: 'Doti',
      religion: 'Hinduism',
      significance: 'Dedicated to Goddess Shaileshwari, the patron deity of Doti.',
      description: 'Shaileshwari Temple is the most important religious site in Doti district. The temple is believed to protect the region and its people.',
      imageUrl: '',
      highlights: ['Goddess Temple', 'Patron Deity', 'Cultural Significance', 'Religious Fairs'],
      bestTime: 'Year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'By road from Dhangadhi',
        dressCode: 'Modest dress required'
      },
      order: 29,
    },
    {
      name: 'Ugratara Temple',
      slug: 'ugratara-temple',
      location: 'Dandeldhura',
      religion: 'Hinduism',
      significance: 'Dedicated to Goddess Ugratara, a form of the goddess Durga.',
      description: 'Ugratara Temple is an important pilgrimage site in the far western region. The temple attracts devotees from Nepal and India during festivals.',
      imageUrl: '',
      highlights: ['Goddess Temple', 'Religious Fairs', 'Border Location', 'Cultural Heritage'],
      bestTime: 'Navratri festival and year-round',
      visitingInfo: {
        openingHours: '6:00 AM - 8:00 PM',
        entryFee: 'Free',
        access: 'By road from Dhangadhi',
        dressCode: 'Modest dress required'
      },
      order: 30,
    },
  ];

  for (const site of pilgrimageSites) {
    await prisma.pilgrimageSite.upsert({
      where: { slug: site.slug },
      update: {},
      create: site,
    });
  }
  console.log('Pilgrimage sites created');

  // ============================================
  // MID HILL REGIONS
  // ============================================
  const midHillRegions = [
    {
      name: 'Tansen',
      slug: 'tansen',
      province: 'Lumbini Province',
      altitude: '1,370m',
      population: '30,000',
      description: 'A historic hilltop town in Palpa district, Tansen is known for its traditional Newar architecture, ancient temples, and panoramic views of the Himalayas including Dhaulagiri and Annapurna.',
      imageUrl: '',
      highlights: ['Traditional Architecture', 'Srinagar Hill', 'Palpali Dhaka Fabric', 'Mountain Views'],
      bestTime: 'September to November and March to May',
      access: 'By road from Pokhara or Butwal (2-3 hours)',
      order: 1,
    },
    {
      name: 'Bandipur',
      slug: 'bandipur',
      province: 'Gandaki Province',
      altitude: '1,030m',
      population: '15,000',
      description: 'A charming hilltop village that has preserved its traditional Newar architecture and culture. Located between Kathmandu and Pokhara, it offers stunning views of the Himalayas.',
      imageUrl: '',
      highlights: ['Traditional Newar Architecture', 'Mountain Views', 'Siddha Cave', 'Ranikot Fort'],
      bestTime: 'September to November and March to May',
      access: 'By road from Kathmandu or Pokhara (4-5 hours)',
      order: 2,
    },
    {
      name: 'Baglung',
      slug: 'baglung',
      province: 'Gandaki Province',
      altitude: '1,020m',
      population: '100,000',
      description: 'A major town in western Nepal, Baglung serves as a gateway to the Dhaulagiri region and is known for its religious significance and traditional culture.',
      imageUrl: '',
      highlights: ['Kalika Temple', 'River Confluence', 'Dhaulagiri Views', 'Traditional Culture'],
      bestTime: 'September to November and March to May',
      access: 'By road from Pokhara (2-3 hours)',
      order: 3,
    },
    {
      name: 'Kushma',
      slug: 'kushma',
      province: 'Gandaki Province',
      altitude: '1,100m',
      population: '50,000',
      description: 'The headquarters of Parbat district, Kushma is famous for the world\'s second highest bungee jump and stunning views of the Kali Gandaki Gorge.',
      imageUrl: '',
      highlights: ['Bungee Jumping', 'Kali Gandaki Gorge', 'Suspension Bridge', 'Mountain Views'],
      bestTime: 'September to November and March to May',
      access: 'By road from Pokhara (2 hours)',
      order: 4,
    },
    {
      name: 'Ridi',
      slug: 'ridi',
      province: 'Lumbini Province',
      altitude: '650m',
      population: '10,000',
      description: 'A sacred pilgrimage site at the confluence of Ridi Khola and Kaligandaki rivers, Ridi is known for its temples and scenic beauty.',
      imageUrl: '',
      highlights: ['River Confluence', 'Riddheshwari Temple', 'Scenic Beauty', 'Religious Fairs'],
      bestTime: 'Year-round',
      access: 'By road from Pokhara or Butwal',
      order: 5,
    },
    {
      name: 'Mangalsen',
      slug: 'mangalsen',
      province: 'Sudurpashchim Province',
      altitude: '1,320m',
      population: '20,000',
      description: 'The headquarters of Achham district, Mangalsen offers a glimpse into traditional far-western culture and stunning views of the surrounding hills.',
      imageUrl: '',
      highlights: ['Traditional Culture', 'Hilltop Views', 'Local Architecture', 'Rural Life'],
      bestTime: 'September to November and March to May',
      access: 'By road from Dhangadhi or Surkhet',
      order: 6,
    },
    {
      name: 'Dailekh',
      slug: 'dailekh',
      province: 'Karnali Province',
      altitude: '1,450m',
      population: '50,000',
      description: 'A historic town in Karnali province, Dailekh is known for its ancient temples, traditional culture, and as a gateway to the Karnali region.',
      imageUrl: '',
      highlights: ['Dullu Ancient City', 'Temple Complexes', 'Traditional Culture', 'Hilltop Views'],
      bestTime: 'September to November and March to May',
      access: 'By road from Surkhet or Nepalgunj',
      order: 7,
    },
    {
      name: 'Gorkha',
      slug: 'gorkha',
      province: 'Gandaki Province',
      altitude: '1,150m',
      population: '100,000',
      description: 'The historic hometown of the Shah dynasty and birthplace of Prithvi Narayan Shah, Gorkha is famous for its ancient palace and stunning views of Manaslu and Himalchuli.',
      imageUrl: '',
      highlights: ['Gorkha Durbar', 'Manakamana Temple', 'Manaslu Views', 'Historic Significance'],
      bestTime: 'September to November and March to May',
      access: 'By road from Kathmandu or Pokhara (4-5 hours)',
      order: 8,
    },
    {
      name: 'Ghalegaun and Ghanpokhara',
      slug: 'ghalegaun-ghanpokhara',
      province: 'Gandaki Province',
      altitude: '2,100m',
      population: '5,000',
      description: 'Twin Gurung villages known for their traditional culture, homestay tourism, and stunning views of the Annapurna and Lamjung Himal ranges.',
      imageUrl: '',
      highlights: ['Gurung Culture', 'Homestay Tourism', 'Mountain Views', 'Traditional Architecture'],
      bestTime: 'September to November and March to May',
      access: 'Trek from Besisahar (3-4 hours)',
      order: 9,
    },
    {
      name: 'Panchase',
      slug: 'panchase',
      province: 'Gandaki Province',
      altitude: '2,500m',
      population: '3,000',
      description: 'A scenic hilltop area offering panoramic views of the Annapurna range, Phewa Lake, and Pokhara Valley. Popular for sunrise views and short treks.',
      imageUrl: '',
      highlights: ['Sunrise Views', 'Annapurna Panorama', 'Phewa Lake Views', 'Short Trek'],
      bestTime: 'September to November and March to May',
      access: 'Short trek from Pokhara or boat across Phewa Lake',
      order: 10,
    },
    {
      name: 'Ghandruk',
      slug: 'ghandruk',
      province: 'Gandaki Province',
      altitude: '2,012m',
      population: '8,000',
      description: 'A beautiful Gurung village on the Annapurna trekking route, known for its traditional culture, stunning mountain views, and welcoming hospitality.',
      imageUrl: '',
      highlights: ['Gurung Culture', 'Annapurna Views', 'Traditional Museum', 'Teahouses'],
      bestTime: 'September to November and March to May',
      access: 'Trek from Nayapul or Pokhara (4-5 hours)',
      order: 11,
    },
    {
      name: 'Sarangkot',
      slug: 'sarangkot',
      province: 'Gandaki Province',
      altitude: '1,600m',
      population: '15,000',
      description: 'Famous for its spectacular sunrise views over the Annapurna and Dhaulagiri ranges, and as a paragliding destination overlooking Phewa Lake and Pokhara.',
      imageUrl: '',
      highlights: ['Sunrise Views', 'Paragliding', 'Mountain Panorama', 'Phewa Lake Views'],
      bestTime: 'September to November and March to May',
      access: 'Short drive from Pokhara (30 minutes)',
      order: 12,
    },
    {
      name: 'Sirubari',
      slug: 'sirubari',
      province: 'Gandaki Province',
      altitude: '1,700m',
      population: '2,000',
      description: 'A model Gurung village known for its successful community-based homestay tourism and well-preserved traditional culture.',
      imageUrl: '',
      highlights: ['Homestay Tourism', 'Gurung Culture', 'Traditional Life', 'Community Hospitality'],
      bestTime: 'September to November and March to May',
      access: 'Trek from Pokhara (4-5 hours)',
      order: 13,
    },
    {
      name: 'Beni',
      slug: 'beni',
      province: 'Gandaki Province',
      altitude: '830m',
      population: '25,000',
      description: 'A major trading town at the confluence of Kali Gandaki and Myagdi rivers, serving as the gateway to the Annapurna and Dhaulagiri trekking regions.',
      imageUrl: '',
      highlights: ['River Confluence', 'Trading Hub', 'Gateway to Trekking', 'Local Markets'],
      bestTime: 'September to November and March to May',
      access: 'By road from Pokhara (3-4 hours)',
      order: 14,
    },
  ];

  for (const region of midHillRegions) {
    await prisma.midHillRegion.upsert({
      where: { slug: region.slug },
      update: {},
      create: region,
    });
  }
  console.log('Mid hill regions created');

  // ============================================
  // PROVINCES
  // ============================================
  const provinces = [
    {
      name: 'Koshi Province',
      slug: 'koshi-province',
      capital: 'Biratnagar',
      area: '25,905 sq km',
      population: '4.5 million',
      description: 'The easternmost province of Nepal, Koshi Province is known for its tea gardens, diverse ethnic communities, and proximity to India. It includes the third-highest peak, Kangchenjunga.',
      imageUrl: '',
      districts: ['Taplejung', 'Panchthar', 'Ilam', 'Jhapa', 'Morang', 'Sunsari', 'Dhankuta', 'Terhathum', 'Sankhuwasabha', 'Bhojpur', 'Khotang', 'Solukhumbu', 'Okhaldhunga', 'Udayapur'],
      highlights: ['Tea Gardens of Ilam', 'Kangchenjunga', 'Biratnagar Industry', 'Ethnic Diversity'],
      attractions: {
        natural: ['Kangchenjunga', 'Koshi Tappu Wildlife Reserve', 'Pathivara Temple'],
        cultural: ['Tea Gardens', 'Traditional Villages', 'Religious Sites']
      },
      order: 1,
    },
    {
      name: 'Madhesh Province',
      slug: 'madhesh-province',
      capital: 'Janakpur',
      area: '9,661 sq km',
      population: '6.1 million',
      description: 'Located in the southern Terai region, Madhesh Province is known for its fertile plains, agricultural production, and rich Maithili culture. It\'s an important religious and cultural center.',
      imageUrl: '',
      districts: ['Saptari', 'Siraha', 'Dhanusha', 'Mahottari', 'Sarlahi', 'Rautahat', 'Bara', 'Parsa'],
      highlights: ['Janaki Temple', 'Agricultural Hub', 'Maithili Culture', 'Religious Sites'],
      attractions: {
        natural: ['Chitwan National Park', 'River Systems'],
        cultural: ['Janaki Temple', 'Traditional Villages', 'Religious Festivals']
      },
      order: 2,
    },
    {
      name: 'Bagmati Province',
      slug: 'bagmati-province',
      capital: 'Hetauda',
      area: '20,300 sq km',
      population: '6.1 million',
      description: 'The most populous province, Bagmati Province includes the capital Kathmandu and major cities. It\'s the political, economic, and cultural heart of Nepal with numerous UNESCO World Heritage Sites.',
      imageUrl: '',
      districts: ['Kathmandu', 'Lalitpur', 'Bhaktapur', 'Dhading', 'Makwanpur', 'Nuwakot', 'Rasuwa', 'Sindhupalchok', 'Kavrepalanchok', 'Sindhuli', 'Chitwan'],
      highlights: ['Kathmandu Valley', 'UNESCO Sites', 'Economic Hub', 'Cultural Diversity'],
      attractions: {
        natural: ['Langtang National Park', 'Chitwan National Park', 'Nagarjun Forest'],
        cultural: ['Kathmandu Durbar Square', 'Patan Durbar Square', 'Bhaktapur Durbar Square']
      },
      order: 3,
    },
    {
      name: 'Gandaki Province',
      slug: 'gandaki-province',
      capital: 'Pokhara',
      area: '21,504 sq km',
      population: '2.7 million',
      description: 'Home to the tourist city of Pokhara and the Annapurna mountain range, Gandaki Province is a major destination for trekking and adventure tourism. It features stunning lakes and mountain views.',
      imageUrl: '',
      districts: ['Gorkha', 'Lamjung', 'Tanahun', 'Kaski', 'Syangja', 'Manang', 'Mustang', 'Parbat', 'Myagdi', 'Baglung', 'Nawalpur'],
      highlights: ['Pokhara', 'Annapurna Range', 'Phewa Lake', 'Gurung Culture'],
      attractions: {
        natural: ['Annapurna Conservation Area', 'Phewa Lake', 'Fewa Tal'],
        cultural: ['Gurung Villages', 'Traditional Culture', 'Historic Sites']
      },
      order: 4,
    },
    {
      name: 'Lumbini Province',
      slug: 'lumbini-province',
      capital: 'Deukhuri',
      area: '22,288 sq km',
      population: '5.1 million',
      description: 'Named after the birthplace of Lord Buddha, Lumbini Province is an important pilgrimage destination. It features the sacred garden of Lumbini and diverse landscapes from Terai to Himalayas.',
      imageUrl: '',
      districts: ['Rupandehi', 'Kapilvastu', 'Nawalparasi (East)', 'Palpa', 'Arghakhanchi', 'Gulmi', 'Pyuthan', 'Rolpa', 'Dang', 'Banke', 'Bardiya'],
      highlights: ['Lumbini', 'Palpa', 'Bardiya National Park', 'Tharu Culture'],
      attractions: {
        natural: ['Bardiya National Park', 'River Systems'],
        cultural: ['Lumbini', 'Palpa Durbar', 'Traditional Villages']
      },
      order: 5,
    },
    {
      name: 'Karnali Province',
      slug: 'karnali-province',
      capital: 'Birendranagar',
      area: '24,453 sq km',
      population: '1.7 million',
      description: 'The largest but least populated province, Karnali is known for its pristine wilderness, Rara Lake, and traditional Tibetan-influenced culture. It offers remote trekking and cultural experiences.',
      imageUrl: '',
      districts: ['Dolpa', 'Mugu', 'Humla', 'Jumla', 'Kalikot', 'Jajarkot', 'Dailekh', 'Surkhet', 'Salyan', 'Rukum (West)'],
      highlights: ['Rara Lake', 'Shey Phoksando National Park', 'Remote Trekking', 'Traditional Culture'],
      attractions: {
        natural: ['Rara Lake', 'Shey Phoksando National Park', 'Karnali River'],
        cultural: ['Traditional Villages', 'Tibetan Culture', 'Remote Communities']
      },
      order: 6,
    },
    {
      name: 'Sudurpashchim Province',
      slug: 'sudurpashchim-province',
      capital: 'Godawari',
      area: '19,539 sq km',
      population: '2.6 million',
      description: 'The westernmost province, Sudurpashchim is known for its diverse landscapes from Terai to Himalayas, the Khaptad National Park, and the Api Nampa Conservation Area.',
      imageUrl: '',
      districts: ['Kanchanpur', 'Kailali', 'Doti', 'Achham', 'Dailekh', 'Bajura', 'Bajhang', 'Darchula', 'Baitadi'],
      highlights: ['Khaptad National Park', 'Api Nampa', 'Far Western Culture', 'Remote Trekking'],
      attractions: {
        natural: ['Khaptad National Park', 'Api Nampa Conservation Area', 'Shuklaphanta Wildlife Reserve'],
        cultural: ['Traditional Villages', 'Far Western Culture', 'Religious Sites']
      },
      order: 7,
    },
  ];

  for (const province of provinces) {
    await prisma.province.upsert({
      where: { slug: province.slug },
      update: {},
      create: province,
    });
  }
  console.log('Provinces created');

  // ============================================
  // THINGS TO DO CATEGORIES
  // ============================================
  const thingsToDoCategories = [
    {
      name: 'Wellness',
      slug: 'wellness',
      imageUrl: '',
      order: 1,
    },
    {
      name: 'Adventure',
      slug: 'adventure',
      imageUrl: '',
      order: 2,
    },
    {
      name: 'Culture',
      slug: 'culture',
      imageUrl: '',
      order: 3,
    },
    {
      name: 'Nature',
      slug: 'nature',
      imageUrl: '',
      order: 4,
    },
    {
      name: 'Others',
      slug: 'others',
      imageUrl: '',
      order: 5,
    },
  ];

  for (const category of thingsToDoCategories) {
    await prisma.thingsToDoCategory.upsert({
      where: { slug: category.slug },
      update: { name: category.name, order: category.order },
      create: category,
    });
  }
  console.log('Things To Do categories created');

  // ============================================
  // THINGS TO DO ITEMS
  // ============================================
  const thingsToDoItems = [
    // Wellness
    { name: 'Meditation', tag: 'Meditation', order: 1, categoryId: 'wellness' },
    { name: 'Ayurveda', tag: 'Ayurveda', order: 2, categoryId: 'wellness' },
    { name: 'Faith Healing', tag: 'Faith Healing', order: 3, categoryId: 'wellness' },
    { name: 'Panchakarma Treatment', tag: 'Panchakarma Treatment', order: 4, categoryId: 'wellness' },
    { name: 'Sound Meditation', tag: 'Sound Meditation', order: 5, categoryId: 'wellness' },
    { name: 'Natural Hot Water Springs', tag: 'Natural Hot Water Springs', order: 6, categoryId: 'wellness' },
    { name: 'Pilgrimage Tours', tag: 'Pilgrimage Tours', order: 7, categoryId: 'wellness' },
    // Adventure
    { name: 'Trekking', tag: 'Trekking', order: 1, categoryId: 'adventure' },
    { name: 'Zip Flying', tag: 'Zip Flying', order: 2, categoryId: 'adventure' },
    { name: 'Sky Diving', tag: 'Sky Diving', order: 3, categoryId: 'adventure' },
    { name: 'Bungee Jumping', tag: 'Bungee Jumping', order: 4, categoryId: 'adventure' },
    { name: 'Motor Biking', tag: 'Motor Biking', order: 5, categoryId: 'adventure' },
    { name: 'Rafting & Kayaking', tag: 'Rafting & Kayaking', order: 6, categoryId: 'adventure' },
    { name: 'Canyoning', tag: 'Canyoning', order: 7, categoryId: 'adventure' },
    { name: 'Mountain Biking', tag: 'Mountain Biking', order: 8, categoryId: 'adventure' },
    { name: 'Paragliding', tag: 'Paragliding', order: 9, categoryId: 'adventure' },
    { name: 'Hiking', tag: 'Hiking', order: 10, categoryId: 'adventure' },
    { name: 'Camping', tag: 'Camping', order: 11, categoryId: 'adventure' },
    { name: 'Cave Exploration', tag: 'Cave Exploration', order: 12, categoryId: 'adventure' },
    { name: 'Hot Air Balloon', tag: 'Hot Air Balloon', order: 13, categoryId: 'adventure' },
    // Nature
    { name: 'Bird Watching', tag: 'Bird Watching', order: 1, categoryId: 'nature' },
    { name: 'Mountain Viewing', tag: 'Mountain Viewing', order: 2, categoryId: 'nature' },
    { name: 'Jungle Discovery', tag: 'Jungle Discovery', order: 3, categoryId: 'nature' },
    { name: 'Butterfly Watching', tag: 'Butterfly Watching', order: 4, categoryId: 'nature' },
    { name: 'Nagarkot Sunrise and Sunset', tag: 'Nagarkot Sunrise and Sunset', order: 5, categoryId: 'nature' },
    { name: 'Wetlands', tag: 'Wetlands', order: 6, categoryId: 'nature' },
    // Culture
    { name: 'Traditional Crafts', tag: 'Traditional Crafts', order: 1, categoryId: 'culture' },
    { name: 'Meet the People', tag: 'Meet the People', order: 2, categoryId: 'culture' },
    { name: 'Village Tours', tag: 'Village Tours', order: 3, categoryId: 'culture' },
    { name: 'Food & Culinary', tag: 'Food & Culinary', order: 4, categoryId: 'culture' },
    { name: 'Cultural Tours', tag: 'Cultural Tours', order: 5, categoryId: 'culture' },
    { name: 'Homestay', tag: 'Homestay', order: 6, categoryId: 'culture' },
    { name: 'Heritage Walk', tag: 'Heritage Walk', order: 7, categoryId: 'culture' },
    { name: 'Museum Tours', tag: 'Museum Tours', order: 8, categoryId: 'culture' },
    // Others
    { name: 'Destination Wedding', tag: 'Destination Wedding', order: 1, categoryId: 'others' },
    { name: 'MICE', tag: 'MICE', order: 2, categoryId: 'others' },
    { name: 'Golf', tag: 'Golf', order: 3, categoryId: 'others' },
  ];

  const wellnessCat = await prisma.thingsToDoCategory.findUnique({ where: { slug: 'wellness' } });
  const adventureCat = await prisma.thingsToDoCategory.findUnique({ where: { slug: 'adventure' } });
  const cultureCat = await prisma.thingsToDoCategory.findUnique({ where: { slug: 'culture' } });
  const natureCat = await prisma.thingsToDoCategory.findUnique({ where: { slug: 'nature' } });
  const othersCat = await prisma.thingsToDoCategory.findUnique({ where: { slug: 'others' } });

  const categoryMap: Record<string, string | undefined> = {
    wellness: wellnessCat?.id,
    adventure: adventureCat?.id,
    culture: cultureCat?.id,
    nature: natureCat?.id,
    others: othersCat?.id,
  };

  for (const item of thingsToDoItems) {
    const categoryId = categoryMap[item.categoryId];
    if (categoryId) {
      try {
        await prisma.thingsToDoItem.create({
          data: {
            name: item.name,
            tag: item.tag,
            order: item.order,
            categoryId: categoryId,
          },
        });
      } catch (e) {
        // Item already exists
      }
    }
  }
  console.log('Things To Do items created');

  // ============================================
  // DESTINATIONS
  // ============================================
  const destinations = [
    {
      slug: 'kathmandu-valley',
      title: 'Kathmandu Valley',
      shortDesc: 'The cultural and historical heart of Nepal, home to ancient temples, palaces, and UNESCO World Heritage Sites.',
      content: {
        overview: 'Kathmandu Valley is the historical, cultural, and political center of Nepal. The valley contains three durbar squares (Kathmandu, Patan, and Bhaktapur), all UNESCO World Heritage Sites, along with numerous temples, stupas, and palaces.',
        highlights: ['Kathmandu Durbar Square', 'Patan Durbar Square', 'Bhaktapur Durbar Square', 'Swayambhunath', 'Boudhanath', 'Pashupatinath'],
        bestTimeToVisit: 'September to November and March to May',
        gettingThere: 'Tribhuvan International Airport in Kathmandu',
        thingsToDo: ['Temple visits', 'Cultural tours', 'Shopping in Thamel', 'Mountain flights'],
        accommodation: 'Range from budget guesthouses to luxury hotels',
        cuisine: 'Newari cuisine, dal bhat, momos',
      },
      region: Region.HILLS,
      coverImageUrl: '',
      coverImagePublicId: '',
      latitude: 27.7172,
      longitude: 85.3240,
      altitude: '1,400m',
      bestSeason: 'September to November, March to May',
      metaTitle: 'Kathmandu Valley - Cultural Heart of Nepal',
      metaDescription: 'Explore the ancient temples, UNESCO World Heritage Sites, and vibrant culture of Kathmandu Valley. Discover Nepal\'s historical and cultural treasures.',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'pokhara',
      title: 'Pokhara',
      shortDesc: 'The city of lakes and mountains, gateway to the Annapurna region and adventure capital of Nepal.',
      content: {
        overview: 'Pokhara is Nepal\'s second-largest city and a major tourist destination. Known for its stunning lakeside setting, panoramic mountain views, and adventure activities, it serves as the gateway to the Annapurna trekking region.',
        highlights: ['Phewa Lake', 'World Peace Pagoda', 'Sarangkot', 'Davis Falls', 'Gupteshwor Cave', 'International Mountain Museum'],
        bestTimeToVisit: 'September to November and March to May',
        gettingThere: 'Domestic flights from Kathmandu or tourist buses',
        thingsToDo: ['Boating on Phewa Lake', 'Paragliding', 'Sunrise at Sarangkot', 'Mountain biking', 'Cave exploration'],
        accommodation: 'Range from budget guesthouses to luxury resorts',
        cuisine: 'International and Nepali cuisine, lakeside dining',
      },
      region: Region.HILLS,
      coverImageUrl: '',
      coverImagePublicId: '',
      latitude: 28.2096,
      longitude: 83.9856,
      altitude: '827m',
      bestSeason: 'September to November, March to May',
      metaTitle: 'Pokhara - City of Lakes and Mountains',
      metaDescription: 'Discover Pokhara, the adventure capital of Nepal. Enjoy Phewa Lake, mountain views, paragliding, and gateway to Annapurna treks.',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'chitwan-national-park-destination',
      title: 'Chitwan National Park',
      shortDesc: 'UNESCO World Heritage site and home to Bengal tigers, one-horned rhinoceros, and diverse wildlife.',
      content: {
        overview: 'Chitwan National Park is Nepal\'s first national park and a UNESCO World Heritage Site. Located in the Terai lowlands, it\'s famous for its population of Bengal tigers, one-horned rhinoceros, and over 500 bird species.',
        highlights: ['Bengal Tigers', 'One-horned Rhinoceros', 'Elephant Safaris', 'Jeep Safaris', 'Canoe Rides', 'Jungle Walks'],
        bestTimeToVisit: 'October to March',
        gettingThere: 'By road from Kathmandu (5-6 hours) or flight to Bharatpur',
        thingsToDo: ['Elephant safari', 'Jeep safari', 'Bird watching', 'Canoe ride', 'Tharu cultural program'],
        accommodation: 'Jungle lodges and resorts in Sauraha',
        cuisine: 'Traditional Tharu cuisine, continental food',
      },
      region: Region.TERAI,
      coverImageUrl: '',
      coverImagePublicId: '',
      latitude: 27.5167,
      longitude: 84.4500,
      altitude: '200m',
      bestSeason: 'October to March',
      metaTitle: 'Chitwan National Park - Wildlife Safari in Nepal',
      metaDescription: 'Experience wildlife safaris in Chitwan National Park. See Bengal tigers, rhinoceros, and diverse wildlife in Nepal\'s premier national park.',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'nagarkot',
      title: 'Nagarkot',
      shortDesc: 'Hill station near Kathmandu famous for panoramic Himalayan views and spectacular sunrises.',
      content: {
        overview: 'Nagarkot is a hill station located 32 km east of Kathmandu. Famous for its panoramic views of the Himalayan range, including Mount Everest on clear days, it\'s a popular destination for sunrise viewing and nature walks.',
        highlights: ['Himalayan Views', 'Sunrise Views', 'Nature Walks', 'Mountain Biking', 'Peaceful Environment'],
        bestTimeToVisit: 'October to December and March to May',
        gettingThere: 'By road from Kathmandu (1.5 hours)',
        thingsToDo: ['Sunrise viewing', 'Hiking', 'Mountain biking', 'Photography'],
        accommodation: 'Resorts and hotels with mountain views',
        cuisine: 'Nepali and international cuisine',
      },
      region: Region.HILLS,
      coverImageUrl: '',
      coverImagePublicId: '',
      latitude: 27.7167,
      longitude: 85.5167,
      altitude: '2,175m',
      bestSeason: 'October to December, March to May',
      metaTitle: 'Nagarkot - Himalayan Views and Sunrise',
      metaDescription: 'Visit Nagarkot for spectacular Himalayan views and sunrise. A perfect hill station near Kathmandu for nature lovers and photographers.',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'bandipur',
      title: 'Bandipur',
      shortDesc: 'Traditional Newar hilltop village with preserved architecture and stunning mountain views.',
      content: {
        overview: 'Bandipur is a charming hilltop village that has preserved its traditional Newar architecture and culture. Located between Kathmandu and Pokhara, it offers stunning views of the Himalayas and a glimpse into traditional Nepali village life.',
        highlights: ['Traditional Newar Architecture', 'Mountain Views', 'Siddha Cave', 'Ranikot Fort', 'Peaceful Atmosphere'],
        bestTimeToVisit: 'September to November and March to May',
        gettingThere: 'By road from Kathmandu or Pokhara (4-5 hours)',
        thingsToDo: ['Village walks', 'Cave exploration', 'Photography', 'Mountain viewing'],
        accommodation: 'Traditional Newar guesthouses and hotels',
        cuisine: 'Traditional Newari cuisine',
      },
      region: Region.HILLS,
      coverImageUrl: '',
      coverImagePublicId: '',
      latitude: 27.9333,
      longitude: 84.4167,
      altitude: '1,030m',
      bestSeason: 'September to November, March to May',
      metaTitle: 'Bandipur - Traditional Newar Village',
      metaDescription: 'Experience traditional Newar culture in Bandipur. Explore preserved architecture, enjoy mountain views, and discover authentic village life.',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
  ];

  for (const dest of destinations) {
    try {
      await prisma.destination.create({
        data: dest,
      });
    } catch (e) {
      // Destination already exists
    }
  }
  console.log('Destinations created');

  // ============================================
  // ACTIVITIES
  // ============================================
  const activities = [
    {
      slug: 'everest-base-camp-trek',
      title: 'Everest Base Camp Trek',
      description: {
        overview: 'The classic trek to the foot of the world\'s highest mountain, following in the footsteps of legendary mountaineers.',
        difficulty: 'Challenging',
        duration: '12-14 days',
        highlights: ['Kala Patthar viewpoint (5,545m)', 'Everest Base Camp (5,364m)', 'Sherpa culture', 'Glacier crossings', 'Mountain vistas'],
        itinerary: 'Kathmandu -> Lukla -> Namche -> Tengboche -> Dingboche -> Lobuche -> EBC -> Kala Patthar -> Return',
        bestTime: 'March-May, September-November',
        cost: 'USD 1,200-2,000',
        fitness: 'Excellent physical fitness required',
        gear: 'Warm clothing, trekking boots, sleeping bag, trekking poles',
      },
      difficulty: 'Hard',
      durationDays: 14,
      priceMin: 1200,
      priceMax: 2000,
      coverImageUrl: '',
      status: Status.PUBLISHED,
    },
    {
      slug: 'annapurna-circuit',
      title: 'Annapurna Circuit Trek',
      description: {
        overview: 'One of the most diverse trekking routes in the world, crossing the Thorong La Pass at 5,416m.',
        difficulty: 'Moderate to Hard',
        duration: '15-20 days',
        highlights: ['Thorong La Pass (5,416m)', 'Muktinath Temple', 'Diverse landscapes', 'Cultural villages', 'Annapurna views'],
        itinerary: 'Besi Sahar -> Manang -> Thorong La -> Muktinath -> Jomsom -> Pokhara',
        bestTime: 'March-May, September-November',
        cost: 'USD 1,000-1,800',
        fitness: 'Good physical fitness required',
        gear: 'Warm clothing, trekking boots, sleeping bag, trekking poles',
      },
      difficulty: 'Moderate',
      durationDays: 18,
      priceMin: 1000,
      priceMax: 1800,
      coverImageUrl: '',
      status: Status.PUBLISHED,
    },
    {
      slug: 'white-water-rafting',
      title: 'White Water Rafting',
      description: {
        overview: 'Exciting rafting adventures on Nepal\'s rivers, from gentle floats to adrenaline-pumping rapids.',
        difficulty: 'Easy to Moderate',
        duration: '1-3 days',
        highlights: ['Trishuli River', 'Bhote Koshi River', 'Sun Koshi River', 'Scenic canyons', 'Team building'],
        bestTime: 'September-November, March-May',
        cost: 'USD 50-150 per day',
        fitness: 'Basic swimming skills helpful',
        gear: 'Provided by tour operator',
        safety: 'Professional guides and safety equipment included',
      },
      difficulty: 'Easy',
      durationDays: 2,
      priceMin: 50,
      priceMax: 150,
      coverImageUrl: '',
      status: Status.PUBLISHED,
    },
    {
      slug: 'paragliding-pokhara',
      title: 'Paragliding in Pokhara',
      description: {
        overview: 'Soar above the beautiful Phewa Lake with stunning views of the Annapurna mountain range.',
        difficulty: 'Easy',
        duration: '30 minutes - 1 hour',
        highlights: ['Aerial views of Phewa Lake', 'Annapurna mountain views', 'Sunrise flights', 'Tandem flights available'],
        bestTime: 'September-November, March-May',
        cost: 'USD 80-120',
        fitness: 'No special fitness required',
        gear: 'Provided by tour operator',
        safety: 'Professional pilots and certified equipment',
      },
      difficulty: 'Easy',
      durationDays: 1,
      priceMin: 80,
      priceMax: 120,
      coverImageUrl: '',
      status: Status.PUBLISHED,
    },
    {
      slug: 'bungee-jumping',
      title: 'Bungee Jumping',
      description: {
        overview: 'Experience the thrill of bungee jumping at one of the world\'s most scenic locations.',
        difficulty: 'Moderate',
        duration: 'Half day',
        highlights: ['160m jump over Bhote Koshi', 'Scenic canyon location', 'Professional safety standards', 'Adrenaline rush'],
        bestTime: 'Year-round',
        cost: 'USD 100-150',
        fitness: 'Good health required',
        gear: 'Provided by tour operator',
        safety: 'International safety standards followed',
      },
      difficulty: 'Moderate',
      durationDays: 1,
      priceMin: 100,
      priceMax: 150,
      coverImageUrl: '',
      status: Status.PUBLISHED,
    },
  ];

  for (const activity of activities) {
    try {
      await prisma.activity.create({
        data: activity,
      });
    } catch (e) {
      // Activity already exists
    }
  }
  console.log('Activities created');

  // ============================================
  // TAGS
  // ============================================
  const tags = [
    'Trekking', 'Adventure', 'Culture', 'Nature', 'Wildlife', 'Heritage', 'Mountains', 'Lakes',
    'Temples', 'Spiritual', 'Photography', 'Family', 'Couples', 'Budget', 'Luxury', 'Offbeat'
  ];

  for (const tagName of tags) {
    try {
      await prisma.tag.create({
        data: { name: tagName },
      });
    } catch (e) {
      // Tag already exists
    }
  }
  console.log('Tags created');

  // ============================================
  // EVENTS
  // ============================================
  const events = [
    {
      slug: 'buddha-jayanti-2026',
      title: 'Buddha Jayanti',
      description: 'Celebrating the birth, enlightenment, and death of Lord Buddha, the founder of Buddhism. Observed with great devotion at Buddhist temples throughout Nepal, especially in Lumbini and Kathmandu.',
      category: 'Religious Festival',
      startDate: new Date('2026-05-12'),
      endDate: new Date('2026-05-12'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'sawane-sankranti-2026',
      title: 'Sawane Sankranti',
      description: 'The first day of the month of Sawan, marking the beginning of the monsoon season. Devotees offer prayers to Lord Shiva and visit temples.',
      category: 'Religious Festival',
      startDate: new Date('2026-07-17'),
      endDate: new Date('2026-07-17'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'nag-panchami-2026',
      title: 'Nag Panchami',
      description: 'A festival dedicated to serpent gods, believed to protect against snake bites and bring prosperity. Devotees offer milk and prayers to snake images and visit temples.',
      category: 'Religious Festival',
      startDate: new Date('2026-07-29'),
      endDate: new Date('2026-07-29'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'janai-purnima-2026',
      title: 'Janai Purnima',
      description: 'The sacred thread changing festival for Brahmin and Chhetri men. Devotees also visit Gosainkunda Lake and tie sacred threads for protection.',
      category: 'Religious Festival',
      startDate: new Date('2026-08-09'),
      endDate: new Date('2026-08-09'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'gai-jatra-2026',
      title: 'Gai Jatra',
      description: 'The festival of cows, observed to honor those who have passed away in the past year. Features processions, satire, and cultural performances in Kathmandu Valley.',
      category: 'Cultural Festival',
      startDate: new Date('2026-08-10'),
      endDate: new Date('2026-08-10'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'krishna-ashtami-2026',
      title: 'Krishna Ashtami',
      description: 'Celebrating the birth of Lord Krishna, the eighth incarnation of Lord Vishnu. Devotees fast, visit Krishna temples, and participate in religious ceremonies.',
      category: 'Religious Festival',
      startDate: new Date('2026-08-16'),
      endDate: new Date('2026-08-16'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'kushe-aunsi-2026',
      title: 'Kushe Aunsi',
      description: 'Father\'s Day in Nepal, when children honor their fathers with gifts and special meals. Also known as Gokarna Aunsi, devotees visit Gokarna for religious ceremonies.',
      category: 'Cultural Festival',
      startDate: new Date('2026-08-23'),
      endDate: new Date('2026-08-23'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'haritalika-teej-2026',
      title: 'Haritalika Teej',
      description: 'A women\'s festival celebrating marital bliss and the union of Lord Shiva and Parvati. Women fast, dance, wear red, and celebrate together for the well-being of their husbands.',
      category: 'Religious Festival',
      startDate: new Date('2026-08-26'),
      endDate: new Date('2026-08-26'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'indra-jatra-2026',
      title: 'Indra Jatra',
      description: 'The biggest religious street festival in Kathmandu, celebrating Indra, the king of heaven. Features chariot processions of Kumari, masked dances, and cultural performances.',
      category: 'Cultural Festival',
      startDate: new Date('2026-09-06'),
      endDate: new Date('2026-09-06'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'dashain-2026',
      title: 'Dashain',
      description: 'The biggest and most important festival in Nepal, celebrating the victory of good over evil. Features family gatherings, tika ceremonies, and cultural celebrations over 15 days.',
      category: 'Religious Festival',
      startDate: new Date('2026-09-22'),
      endDate: new Date('2026-10-02'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'tihar-2026',
      title: 'Tihar',
      description: 'The festival of lights, celebrating the bond between humans, animals, and gods. Features worship of crows, dogs, cows, and brothers, with beautiful decorations and lights.',
      category: 'Religious Festival',
      startDate: new Date('2026-10-19'),
      endDate: new Date('2026-10-23'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'mha-puja-2026',
      title: 'Mha Puja',
      description: 'The Newar festival of self-worship, celebrating the body as a temple of the soul. A day of spiritual purification and renewal for the Newar community.',
      category: 'Cultural Festival',
      startDate: new Date('2026-10-22'),
      endDate: new Date('2026-10-22'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'chhat-parva-2026',
      title: 'Chhat Parva',
      description: 'A major festival dedicated to the Sun God, celebrated mainly in the Terai region. Devotees fast and offer prayers to the setting and rising sun at river banks.',
      category: 'Religious Festival',
      startDate: new Date('2026-10-27'),
      endDate: new Date('2026-10-27'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'vivah-panchami-2026',
      title: 'Vivah Panchami',
      description: 'Celebrating the marriage of Lord Ram and Goddess Sita in Janakpur. Features grand processions, cultural programs, and religious ceremonies at the Janaki Temple.',
      category: 'Religious Festival',
      startDate: new Date('2026-11-25'),
      endDate: new Date('2026-11-25'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'udhauli-parva-2026',
      title: 'Udhauli Parva',
      description: 'A festival celebrated by the Kirat community, marking the migration from higher to lower altitudes. Features traditional dances, cultural programs, and community gatherings.',
      category: 'Cultural Festival',
      startDate: new Date('2026-12-01'),
      endDate: new Date('2026-12-01'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'yomari-punhi-2026',
      title: 'Yomari Punhi',
      description: 'A Newar festival celebrating the end of the rice harvest. Families prepare yomari, a special fish-shaped dumpling, and offer it to gods and share with loved ones.',
      category: 'Cultural Festival',
      startDate: new Date('2026-12-04'),
      endDate: new Date('2026-12-04'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'tamu-lhosar-2026',
      title: 'Tamu Lhosar',
      description: 'The Gurung New Year festival, celebrated with traditional dances, music, feasts, and cultural programs. A vibrant celebration of Gurung heritage and culture.',
      category: 'Cultural Festival',
      startDate: new Date('2026-12-30'),
      endDate: new Date('2026-12-30'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'ghode-jatra-2027',
      title: 'Ghode Jatra',
      description: 'The festival of horses, celebrated in Kathmandu with horse races, parades, and cultural performances. Believed to ward off evil spirits and bring good fortune.',
      category: 'Cultural Festival',
      startDate: new Date('2027-03-18'),
      endDate: new Date('2027-03-18'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'eid-ul-fitr-2027',
      title: 'Unity in Spirit: Celebrating Eid-ul-Fitr Across the Nepalese Landscape',
      description: 'The Muslim festival marking the end of Ramadan, celebrated with prayers, feasts, and community gatherings across Nepal. A celebration of unity and spiritual renewal.',
      category: 'Religious Festival',
      startDate: new Date('2027-03-21'),
      endDate: new Date('2027-03-21'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
    {
      slug: 'eid-al-adha-2027',
      title: 'Eid al-Adha',
      description: 'The festival of sacrifice, commemorating the willingness of Ibrahim to sacrifice his son. Celebrated with prayers, animal sacrifices, and sharing with the poor.',
      category: 'Religious Festival',
      startDate: new Date('2027-05-11'),
      endDate: new Date('2027-05-27'),
      recurringYearly: true,
      coverImageUrl: '',
      coverImagePublicId: '',
    },
  ];

  for (const event of events) {
    try {
      await prisma.event.create({
        data: event,
      });
    } catch (e) {
      // Event already exists
    }
  }
  console.log('Events created');

  // ============================================
  // TRAVEL INFO
  // ============================================
  const travelInfo = [
    // Trip Ideas
    {
      slug: 'travel-with-children',
      title: 'Travel with Children',
      category: 'trip-ideas',
      subcategory: 'family-travel',
      content: {
        overview: 'Nepal offers family-friendly experiences from cultural tours in Kathmandu to wildlife safaris in Chitwan.',
        details: 'Family-friendly destinations include Kathmandu Valley (easy cultural sites), Pokhara (lakeside activities), Chitwan (wildlife safari), and Nagarkot (mountain views). Short treks suitable for children available.',
        tips: 'Plan shorter travel days. Choose family-friendly accommodations. Pack appropriately for children.',
        destinations: ['Kathmandu Valley', 'Pokhara', 'Chitwan National Park', 'Nagarkot'],
      },
      order: 1,
      status: Status.PUBLISHED,
    },
    {
      slug: 'ganesh-himal-trek',
      title: 'Ganesh Himal Trek',
      category: 'trip-ideas',
      subcategory: 'trekking',
      content: {
        overview: 'A beautiful trek to the Ganesh Himal region offering stunning mountain views and cultural experiences.',
        details: 'The Ganesh Himal trek takes you through traditional Tamang villages, terraced fields, and offers spectacular views of Ganesh Himal, Langtang, and Manaslu ranges. Less crowded than popular trekking routes.',
        tips: 'Best time: March-May and September-November. Moderate fitness required. Permits needed.',
        duration: '7-12 days',
        difficulty: 'Moderate',
      },
      order: 2,
      status: Status.PUBLISHED,
    },
    {
      slug: 'chandragiri-chitlang-kulekhani',
      title: 'Chandragiri - Chitlang - Kulekhani',
      category: 'trip-ideas',
      subcategory: 'short-trips',
      content: {
        overview: 'A scenic route combining hilltop views, traditional villages, and lake experiences near Kathmandu.',
        details: 'Start with a cable car ride to Chandragiri for panoramic views, visit the traditional Newar village of Chitlang, and end at Kulekhani Lake. Perfect for a 2-3 day getaway from Kathmandu.',
        tips: 'Can be done as a weekend trip. Cable car tickets available on-site. Homestay options in Chitlang.',
        duration: '2-3 days',
        highlights: ['Cable car ride', 'Traditional village', 'Lake views', 'Short hiking'],
      },
      order: 3,
      status: Status.PUBLISHED,
    },
    {
      slug: 'pilgrimage-doleshwar-mahadev',
      title: 'Pilgrimage to Doleshwar Mahadev Temple',
      category: 'trip-ideas',
      subcategory: 'pilgrimage',
      content: {
        overview: 'Visit the sacred Doleshwar Mahadev Temple, believed to be the head of Kedarnath from the Mahabharata.',
        details: 'Located in Suryabinayak, Bhaktapur, this temple is an important pilgrimage site for Hindus. The temple houses a large Shiva lingam and offers spiritual experiences and mountain views.',
        tips: 'Best visited early morning. Dress modestly. Combine with Bhaktapur Durbar Square visit.',
        significance: 'Sacred Shiva temple, believed to be connected to Kedarnath',
      },
      order: 4,
      status: Status.PUBLISHED,
    },
    // About Nepal
    {
      slug: 'geography',
      title: 'Geography',
      category: 'about-nepal',
      subcategory: 'geography',
      content: {
        overview: 'Nepal is a landlocked country in South Asia, known for its diverse geography from Terai plains to Himalayan peaks.',
        details: 'Nepal covers 147,516 sq km with three main regions: Terai (plains), Hill (middle mountains), and Himalaya (high mountains). Home to 8 of the world\'s 14 highest peaks including Mount Everest.',
        facts: ['Area: 147,516 sq km', 'Highest point: Mount Everest (8,848m)', 'Lowest point: Kechana Kalan (59m)', 'Bordering countries: India and China'],
      },
      order: 1,
      status: Status.PUBLISHED,
    },
    {
      slug: 'wildlife',
      title: 'Wildlife',
      category: 'about-nepal',
      subcategory: 'wildlife',
      content: {
        overview: 'Nepal is home to diverse wildlife including endangered species like Bengal tigers and one-horned rhinoceros.',
        details: 'Protected areas include national parks, conservation areas, and wildlife reserves. Notable species: Bengal tiger, one-horned rhinoceros, red panda, snow leopard, and over 900 bird species.',
        parks: ['Chitwan National Park', 'Sagarmatha National Park', 'Bardia National Park', 'Koshi Tappu Wildlife Reserve'],
      },
      order: 2,
      status: Status.PUBLISHED,
    },
    {
      slug: 'climate',
      title: 'Climate',
      category: 'about-nepal',
      subcategory: 'climate',
      content: {
        overview: 'Nepal has diverse climates ranging from tropical in the Terai to alpine in the Himalayas.',
        details: 'Four main seasons: Spring (March-May), Summer/Monsoon (June-August), Autumn (September-November), Winter (December-February). Temperature varies by altitude.',
        seasons: ['Spring: Pleasant, blooming', 'Summer: Monsoon, humid', 'Autumn: Clear, best views', 'Winter: Cold, dry'],
      },
      order: 3,
      status: Status.PUBLISHED,
    },
    {
      slug: 'people',
      title: 'People',
      category: 'about-nepal',
      subcategory: 'people',
      content: {
        overview: 'Nepal is a multicultural nation with over 125 ethnic groups and 123 languages.',
        details: 'Major ethnic groups include Brahmin, Chhetri, Newar, Gurung, Magar, Tamang, Rai, Limbu, Sherpa, Tharu, and others. Each group has distinct traditions, languages, and cultures.',
        diversity: ['125+ ethnic groups', '123 languages spoken', 'Hinduism and Buddhism major religions', 'Rich cultural heritage'],
      },
      order: 4,
      status: Status.PUBLISHED,
    },
    {
      slug: 'culture',
      title: 'Culture',
      category: 'about-nepal',
      subcategory: 'culture',
      content: {
        overview: 'Nepali culture is a blend of Hindu and Buddhist traditions with diverse ethnic influences.',
        details: 'Festivals like Dashain, Tihar, Holi, and Teej celebrated nationwide. Traditional arts, music, dance, and cuisine vary by region. UNESCO World Heritage Sites showcase cultural heritage.',
        festivals: ['Dashain', 'Tihar', 'Holi', 'Teej', 'Indra Jatra'],
        heritage: ['UNESCO World Heritage Sites', 'Traditional architecture', 'Living goddess Kumari', 'Religious harmony'],
      },
      order: 5,
      status: Status.PUBLISHED,
    },
    // Travel Details
    {
      slug: 'tourist-visa',
      title: 'Tourist Visa',
      category: 'travel-details',
      subcategory: 'visa',
      content: {
        overview: 'Most visitors can obtain a visa on arrival at Tribhuvan International Airport or land borders.',
        details: 'Visa fees: $25 for 15 days, $40 for 30 days, $100 for 90 days. Multiple entry visas available. Visa-free entry for Indian citizens. Visa on arrival available at major entry points.',
        requirements: ['Valid passport (6 months validity)', 'Passport-sized photos', 'Visa fee in USD', 'Return flight ticket'],
      },
      order: 1,
      status: Status.PUBLISHED,
    },
    {
      slug: 'local-transportation',
      title: 'Local Transportation',
      category: 'travel-details',
      subcategory: 'transportation',
      content: {
        overview: 'Various transportation options available including buses, taxis, domestic flights, and rental vehicles.',
        details: 'Tourist buses connect major cities. Local buses are cheaper but less comfortable. Taxis available in cities. Domestic flights to remote areas. Motorcycle rental available in tourist areas.',
        options: ['Tourist buses', 'Local buses', 'Taxis', 'Domestic flights', 'Motorcycle rental', 'Private vehicles'],
      },
      order: 2,
      status: Status.PUBLISHED,
    },
    {
      slug: 'tims-card',
      title: 'TIMS Card',
      category: 'travel-details',
      subcategory: 'permits',
      content: {
        overview: 'Trekkers\' Information Management System (TIMS) card is required for most trekking routes in Nepal.',
        details: 'TIMS card helps track trekkers for safety. Required for popular trekking areas. Available through TAAN or registered trekking agencies. Two types: Individual and Group.',
        cost: 'Individual: NPR 2,000, Group: NPR 1,000 per person',
        where: 'TAAN office Kathmandu/Pokhara or registered trekking agencies',
      },
      order: 3,
      status: Status.PUBLISHED,
    },
    {
      slug: 'trekking-permit',
      title: 'Trekking Permit',
      category: 'travel-details',
      subcategory: 'permits',
      content: {
        overview: 'Special permits required for restricted trekking areas and national parks.',
        details: 'Restricted area permits needed for Mustang, Manaslu, Kanchanjunga, Upper Dolpo. National park permits required for Sagarmatha, Langtang, Annapurna, etc. Obtain from Department of Immigration or park offices.',
        permits: ['Restricted Area Permit', 'National Park Permit', 'Conservation Area Permit'],
        areas: ['Mustang', 'Manaslu', 'Kanchanjunga', 'Upper Dolpo', 'Annapurna', 'Sagarmatha'],
      },
      order: 4,
      status: Status.PUBLISHED,
    },
    {
      slug: 'park-entry-fees',
      title: 'Park Entry Fees',
      category: 'travel-details',
      subcategory: 'fees',
      content: {
        overview: 'Entry fees apply to national parks, conservation areas, and wildlife reserves.',
        details: 'Fees vary by protected area. Generally NPR 1,000-3,000 for foreigners. Lower fees for SAARC nationals. Free for Nepali citizens. Fees support conservation efforts.',
        examples: ['Chitwan: NPR 1,500', 'Sagarmatha: NPR 3,000', 'Annapurna: NPR 2,000', 'Bardia: NPR 1,500'],
      },
      order: 5,
      status: Status.PUBLISHED,
    },
    {
      slug: 'heritage-site-entry-fees',
      title: 'Heritage Site Entry Fees',
      category: 'travel-details',
      subcategory: 'fees',
      content: {
        overview: 'Entry fees apply to UNESCO World Heritage Sites and major cultural monuments.',
        details: 'UNESCO sites in Kathmandu Valley charge NPR 1,000-1,500 for foreigners. Lumbini is free. Other temples and monuments may have small fees. SAARC nationals pay lower fees.',
        fees: ['Kathmandu Durbar Square: NPR 1,000', 'Patan Durbar Square: NPR 1,000', 'Bhaktapur Durbar Square: NPR 1,500', 'Swayambhunath: NPR 200'],
      },
      order: 6,
      status: Status.PUBLISHED,
    },
    {
      slug: 'tourist-police',
      title: 'Tourist Police',
      category: 'travel-details',
      subcategory: 'safety',
      content: {
        overview: 'Tourist Police units assist travelers with safety, information, and emergency assistance.',
        details: 'Tourist Police available in Kathmandu, Pokhara, and other major tourist areas. They help with lost documents, scams, disputes, and emergencies. Contact them if you encounter problems.',
        locations: ['Kathmandu (Bhrikutimandap)', 'Pokhara (Lakeside)', 'Chitwan (Sauraha)', 'Nepal Police hotline: 100'],
      },
      order: 7,
      status: Status.PUBLISHED,
    },
    {
      slug: 'safety-in-mountains',
      title: 'Safety in the Mountains',
      category: 'travel-details',
      subcategory: 'safety',
      content: {
        overview: 'Important safety guidelines for trekking and mountaineering in Nepal\'s mountains.',
        details: 'Acclimatize properly to prevent altitude sickness. Hire registered guides and porters. Check weather conditions. Carry appropriate gear. Travel insurance with helicopter evacuation recommended.',
        tips: ['Acclimatize gradually', 'Stay hydrated', 'Recognize AMS symptoms', 'Have emergency contacts', 'Use registered guides'],
      },
      order: 8,
      status: Status.PUBLISHED,
    },
    // Book Your Trip
    {
      slug: 'book-experience',
      title: 'Book Experience',
      category: 'book-your-trip',
      subcategory: 'booking',
      content: {
        overview: 'Book tours, treks, and experiences through registered operators for safety and quality.',
        details: 'Choose registered tour operators and trekking agencies. Read reviews and compare prices. Book in advance during peak seasons. Ensure operators have proper licenses and insurance.',
        tips: ['Check operator credentials', 'Read customer reviews', 'Compare multiple quotes', 'Book early in peak season', 'Get written confirmation'],
      },
      order: 1,
      status: Status.PUBLISHED,
    },
    {
      slug: 'flights',
      title: 'Flights',
      category: 'book-your-trip',
      subcategory: 'flights',
      content: {
        overview: 'International and domestic flights to and within Nepal.',
        details: 'Tribhuvan International Airport (KTM) is the main international gateway. Direct flights from major cities. Domestic flights connect Pokhara, Bharatpur, Lukla, and other destinations. Book in advance.',
        airlines: ['Nepal Airlines', 'Buddha Air', 'Yeti Airlines', 'Qatar Airways', 'Emirates', 'Thai Airways'],
        tips: ['Book early for better rates', 'Check baggage allowances', 'Allow connection time', 'Consider travel insurance'],
      },
      order: 2,
      status: Status.PUBLISHED,
    },
  ];

  for (const info of travelInfo) {
    await prisma.travelInfo.upsert({
      where: { slug: info.slug },
      update: {
        title: info.title,
        category: info.category,
        subcategory: info.subcategory,
        content: info.content,
        status: info.status,
        order: info.order,
      },
      create: info,
    });
  }
  console.log('Travel Info created');

  // ============================================
  // PAGES
  // ============================================
  const pages = [
    {
      slug: 'about',
      title: 'About Us',
      blocks: [
        {
          type: 'hero',
          data: { headline: 'Discover Nepal', subheadline: 'Your Gateway to the Himalayas' }
        },
        {
          type: 'text',
          data: {
            title: 'Our Mission',
            content: 'We are dedicated to showcasing the beauty, culture, and adventure that Nepal has to offer to the world. Our mission is to provide authentic, sustainable, and memorable travel experiences.'
          }
        },
        {
          type: 'text',
          data: {
            title: 'Our Story',
            content: 'Founded with a passion for Nepal, we have been connecting travelers with authentic experiences for over a decade. Our team of local experts ensures every journey is unique and unforgettable.'
          }
        },
        {
          type: 'text',
          data: {
            title: 'Our Values',
            content: 'Sustainability, authenticity, and cultural respect are at the core of everything we do. We believe in responsible tourism that benefits local communities and preserves Nepal\'s natural and cultural heritage.'
          }
        }
      ],
      status: Status.PUBLISHED,
    },
    {
      slug: 'contact',
      title: 'Contact Us',
      blocks: [
        {
          type: 'hero',
          data: { headline: 'Get in Touch', subheadline: 'We\'re here to help you plan your perfect Nepal adventure' }
        },
        {
          type: 'text',
          data: {
            title: 'Contact Information',
            content: 'Email: info@visitnepal.com | Phone: +977-1-4423456 | Address: Kathmandu, Nepal'
          }
        },
        {
          type: 'text',
          data: {
            title: 'Send us a message',
            content: 'Fill out the form below and we\'ll get back to you within 24 hours. We\'re happy to answer any questions about traveling to Nepal.'
          }
        }
      ],
      status: Status.PUBLISHED,
    },
    {
      slug: 'privacy-policy',
      title: 'Privacy Policy',
      blocks: [
        {
          type: 'hero',
          data: { headline: 'Privacy Policy', subheadline: 'Your privacy is important to us' }
        },
        {
          type: 'text',
          data: {
            title: 'Data Collection',
            content: 'We collect information you provide directly to us, such as when you create an account, make a booking, or contact us. This may include your name, email address, phone number, and travel preferences.'
          }
        },
        {
          type: 'text',
          data: {
            title: 'Data Use',
            content: 'We use the information we collect to provide, maintain, and improve our services, to communicate with you, and to comply with legal obligations.'
          }
        }
      ],
      status: Status.PUBLISHED,
    },
    {
      slug: 'terms-of-service',
      title: 'Terms of Service',
      blocks: [
        {
          type: 'hero',
          data: { headline: 'Terms of Service', subheadline: 'Terms and conditions for using our platform' }
        },
        {
          type: 'text',
          data: {
            title: 'Acceptance of Terms',
            content: 'By accessing and using this website, you accept and agree to be bound by the terms and provisions of this agreement.'
          }
        },
        {
          type: 'text',
          data: {
            title: 'User Responsibilities',
            content: 'Users are responsible for maintaining the confidentiality of their account information and for all activities that occur under their account.'
          }
        }
      ],
      status: Status.PUBLISHED,
    },
  ];

  for (const page of pages) {
    await prisma.page.upsert({
      where: { slug: page.slug },
      update: {
        title: page.title,
        status: page.status,
        blocks: page.blocks,
      },
      create: page,
    });
  }
  console.log('Pages created');

  // ============================================
  // STORIES
  // ============================================
  const stories = [
    {
      slug: 'maghe-sankranti',
      title: 'Maghe Sankranti',
      excerpt: 'Celebrate the winter festival marking the end of the cold season with traditional foods and rituals.',
      content: {
        overview: 'Maghe Sankranti is one of the most important festivals in Nepal, celebrated with ghee, chaku, and other traditional foods. It marks the beginning of longer days and the end of winter.',
        highlights: ['Traditional foods', 'Holy bathing', 'Family gatherings', 'Cultural celebrations'],
        tips: 'Try ghee and chaku, visit river banks for holy dips, enjoy family time'
      },
      coverImage: '',
      category: 'Festival',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'butterflies-watching-kathmandu',
      title: 'Butterflies Watching in Kathmandu',
      excerpt: 'Discover the diverse butterfly species in Kathmandu Valley and their beautiful habitats.',
      content: {
        overview: 'Kathmandu Valley is home to numerous butterfly species, especially in the Shivapuri Nagarjun National Park and other green areas. A paradise for nature enthusiasts.',
        highlights: ['Diverse species', 'Shivapuri National Park', 'Nature photography', 'Seasonal migrations'],
        tips: 'Visit during spring and autumn, bring binoculars and camera, hire a guide'
      },
      coverImage: '',
      category: 'Nature',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'tamu-lhosar',
      title: 'Tamu Lhosar',
      excerpt: 'Celebrate the Gurung New Year with traditional dances, music, and cultural festivities.',
      content: {
        overview: 'Tamu Lhosar is the New Year festival of the Gurung community, celebrated with traditional dances, music, and feasts. A vibrant cultural experience.',
        highlights: ['Traditional dances', 'Cultural music', 'Community feasts', 'Gurung heritage'],
        tips: 'Visit Gurung villages, participate in celebrations, try traditional food'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'glaciers-khumbu-region',
      title: 'The Glaciers in the Khumbu Region of Nepal Himalaya',
      excerpt: 'Explore the majestic glaciers of the Khumbu region and their impact on the ecosystem.',
      content: {
        overview: 'The Khumbu region is home to some of the most spectacular glaciers in the world, including the Khumbu Glacier. These glaciers are vital to the ecosystem and water supply.',
        highlights: ['Khumbu Glacier', 'Climate change impact', 'Glacial lakes', 'Mountain views'],
        tips: 'Visit during dry season, hire experienced guides, be prepared for high altitude'
      },
      coverImage: '',
      category: 'Nature',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'nepal-premier-league',
      title: 'Nepal Premier League',
      excerpt: 'Experience the excitement of Nepal\'s premier football league and its growing popularity.',
      content: {
        overview: 'The Nepal Premier League is the top-tier football league in Nepal, featuring teams from across the country. A celebration of sports and national pride.',
        highlights: ['Football matches', 'National teams', 'Sports enthusiasm', 'Growing popularity'],
        tips: 'Check match schedules, book tickets in advance, support local teams'
      },
      coverImage: '',
      category: 'Sports',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'janakpur-vivah-panchami',
      title: 'Janakpur and Vivah Panchami',
      excerpt: 'Witness the grand celebration of Lord Ram and Sita\'s marriage in the sacred city of Janakpur.',
      content: {
        overview: 'Vivah Panchami celebrates the marriage of Lord Ram and Sita in Janakpur, their birthplace. The festival features grand processions, cultural programs, and religious ceremonies.',
        highlights: ['Janaki Temple', 'Marriage procession', 'Cultural programs', 'Mithila art'],
        tips: 'Visit Janakpur during the festival, witness the procession, explore Mithila culture'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'things-to-do-dhankuta',
      title: 'Top Things to Do Around Dhankuta',
      excerpt: 'Discover the hidden gems and attractions around the beautiful town of Dhankuta.',
      content: {
        overview: 'Dhankuta offers a mix of natural beauty, cultural heritage, and adventure activities. From tea gardens to traditional villages, there\'s something for everyone.',
        highlights: ['Tea gardens', 'Traditional villages', 'Mountain views', 'Local culture'],
        tips: 'Visit tea estates, explore local markets, enjoy mountain views'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'cake-mixing-ceremonies',
      title: 'The Rise of Cake-Mixing Ceremonies in Nepal',
      excerpt: 'Explore the modern trend of cake-mixing ceremonies in Nepali weddings and celebrations.',
      content: {
        overview: 'Cake-mixing ceremonies have become a popular modern tradition in Nepali weddings, symbolizing the blending of families and cultures. A sweet addition to traditional ceremonies.',
        highlights: ['Modern tradition', 'Wedding ceremonies', 'Cultural fusion', 'Sweet celebrations'],
        tips: 'Attend a wedding ceremony, learn about the tradition, enjoy the festivities'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'mundhum-trail',
      title: 'Mundhum Trail: Nepal\'s Hidden Cultural',
      excerpt: 'Discover the ancient Kirati culture through the Mundhum Trail in eastern Nepal.',
      content: {
        overview: 'The Mundhum Trail offers a journey into the ancient Kirati culture, featuring traditional villages, sacred sites, and the rich heritage of the Kirati people.',
        highlights: ['Kirati culture', 'Traditional villages', 'Sacred sites', 'Cultural heritage'],
        tips: 'Hire local guides, respect local customs, learn about Kirati traditions'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'kopche-dhankuta',
      title: 'Kopche of Dhankuta is Ready to Welcome Tourists',
      excerpt: 'Explore the newly developed Kopche area in Dhankuta and its tourism potential.',
      content: {
        overview: 'Kopche in Dhankuta is emerging as a new tourist destination with beautiful landscapes, cultural sites, and adventure opportunities. Ready to welcome visitors.',
        highlights: ['New destination', 'Beautiful landscapes', 'Cultural sites', 'Adventure opportunities'],
        tips: 'Visit Kopche, explore the area, support local tourism'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'journey-art-faith-tradition',
      title: 'A Journey into Art, Faith, and Tradition',
      excerpt: 'Explore the intersection of art, faith, and tradition in Nepal\'s cultural landscape.',
      content: {
        overview: 'Nepal\'s rich cultural tapestry weaves together art, faith, and tradition in beautiful ways. From religious art to traditional crafts, discover the spiritual in the artistic.',
        highlights: ['Religious art', 'Traditional crafts', 'Spiritual heritage', 'Cultural fusion'],
        tips: 'Visit art galleries, explore temples, meet local artisans'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'guardians-himalayas',
      title: 'Honoring the Guardians of the Himalayas',
      excerpt: 'Pay tribute to the unsung heroes who protect and preserve the Himalayan region.',
      content: {
        overview: 'The Himalayas are protected by dedicated individuals and communities who work tirelessly to preserve this fragile ecosystem. Honor their dedication and commitment.',
        highlights: ['Conservation heroes', 'Mountain communities', 'Environmental protection', 'Preservation efforts'],
        tips: 'Support conservation efforts, respect local communities, learn about their work'
      },
      coverImage: '',
      category: 'Nature',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'kukur-tihar',
      title: 'Kukur Tihar: Nepal\'s Festival Honoring Dogs',
      excerpt: 'Celebrate the special bond between humans and dogs during the Kukur Tihar festival.',
      content: {
        overview: 'Kukur Tihar is a day dedicated to honoring dogs, believed to be messengers of Yamaraj. Dogs are garlanded, fed special treats, and worshipped.',
        highlights: ['Dog worship', 'Garlands and treats', 'Cultural significance', 'Animal welfare'],
        tips: 'Participate in celebrations, feed stray dogs, learn about the tradition'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'mha-puja',
      title: 'Mha Puja: A Festival of Inner Light and Renewal',
      excerpt: 'Experience the Newar festival of self-worship and spiritual purification.',
      content: {
        overview: 'Mha Puja is a Newar festival where people worship themselves, celebrating the body as a temple of the soul. A day of spiritual purification and renewal.',
        highlights: ['Self-worship', 'Newar tradition', 'Spiritual purification', 'Family gathering'],
        tips: 'Join Newar families, learn about the tradition, participate in rituals'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'tharu-culture-chitwan',
      title: 'Exploring Tharu Culture in Chitwan',
      excerpt: 'Discover the rich cultural heritage of the Tharu community in Chitwan National Park.',
      content: {
        overview: 'The Tharu community of Chitwan has a unique culture with traditional dances, music, and customs. Experience their way of life and connection to the land.',
        highlights: ['Traditional dances', 'Tharu music', 'Cultural heritage', 'Traditional villages'],
        tips: 'Visit Tharu villages, watch cultural programs, stay in homestays'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'global-monastic-landscape',
      title: 'A Global Monastic Landscape of Peace',
      excerpt: 'Explore the monastic traditions and peaceful practices in Nepal\'s Buddhist communities.',
      content: {
        overview: 'Nepal is home to numerous monasteries representing different Buddhist traditions. These centers of peace and meditation offer spiritual solace and cultural insight.',
        highlights: ['Buddhist monasteries', 'Meditation centers', 'Peaceful practices', 'Spiritual traditions'],
        tips: 'Visit monasteries, join meditation sessions, respect monastic life'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'shakti-peeths',
      title: 'Shakti Peeths and Shakti Shrines of Nepal',
      excerpt: 'Discover the sacred Shakti Peeths and their significance in Hindu mythology.',
      content: {
        overview: 'Nepal is home to several Shakti Peeths, sacred sites where parts of Goddess Sati are believed to have fallen. These shrines are important pilgrimage destinations.',
        highlights: ['Sacred sites', 'Hindu mythology', 'Pilgrimage destinations', 'Goddess worship'],
        tips: 'Visit during festivals, learn about mythology, respect religious practices'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'beauty-pokhara-autumn',
      title: 'The Beauty of Pokhara in Autumn',
      excerpt: 'Experience the stunning beauty of Pokhara during the autumn season with clear mountain views.',
      content: {
        overview: 'Autumn is the best time to visit Pokhara, with clear skies offering spectacular views of the Annapurna range reflected in Phewa Lake. Perfect for outdoor activities.',
        highlights: ['Mountain views', 'Phewa Lake', 'Clear skies', 'Outdoor activities'],
        tips: 'Visit in October-November, enjoy boating, go hiking'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'serene-lake-nepal',
      title: 'Exploring Nepal\'s Most Serene Lake',
      excerpt: 'Discover the tranquility and beauty of Nepal\'s most peaceful lakes.',
      content: {
        overview: 'From Phewa Lake in Pokhara to Rara Lake in the far west, Nepal\'s lakes offer serene beauty and peaceful retreats. Perfect for relaxation and reflection.',
        highlights: ['Rara Lake', 'Phewa Lake', 'Gosainkunda', 'Serene beauty'],
        tips: 'Visit multiple lakes, enjoy boating, camp by the lakeside'
      },
      coverImage: '',
      category: 'Nature',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'top-trekking-destinations',
      title: 'Top Trekking Destination in Nepal for the Ultimate Himalayan Experience',
      excerpt: 'Discover the best trekking destinations in Nepal for unforgettable Himalayan adventures.',
      content: {
        overview: 'Nepal offers world-class trekking destinations from Everest Base Camp to the Annapurna Circuit. Each trek offers unique experiences and breathtaking mountain views.',
        highlights: ['Everest Base Camp', 'Annapurna Circuit', 'Langtang Valley', 'Manaslu Circuit'],
        tips: 'Choose based on fitness, prepare properly, hire guides'
      },
      coverImage: '',
      category: 'Trekking',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'visit-nepal-dashain',
      title: 'Why Visit Nepal During Dashain: The Perfect Time for Culture and Adventure',
      excerpt: 'Experience Nepal\'s biggest festival Dashain and combine it with adventure activities.',
      content: {
        overview: 'Dashain is Nepal\'s biggest and most important festival, celebrated with family gatherings, religious ceremonies, and cultural events. A perfect time to experience Nepali culture.',
        highlights: ['Family gatherings', 'Cultural events', 'Religious ceremonies', 'Festival atmosphere'],
        tips: 'Join family celebrations, witness tika ceremony, enjoy the festive mood'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'naag-panchami',
      title: 'Naag Panchami',
      excerpt: 'Worship serpent gods during the Naag Panchami festival and learn about snake mythology.',
      content: {
        overview: 'Naag Panchami is dedicated to worshipping serpent gods, believed to protect against snake bites and bring prosperity. Devotees offer milk and prayers to snake images.',
        highlights: ['Serpent worship', 'Snake mythology', 'Religious rituals', 'Traditional beliefs'],
        tips: 'Visit temples, learn about mythology, respect the tradition'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'nyatapole-bhaktapur',
      title: 'Nyatapole: Pride of Bhaktapur',
      excerpt: 'Explore the magnificent Nyatapole Temple, the tallest temple in Nepal and pride of Bhaktapur.',
      content: {
        overview: 'Nyatapole Temple is a five-story pagoda temple in Bhaktapur, built in the 18th century. It\'s a masterpiece of Newar architecture and a UNESCO World Heritage Site.',
        highlights: ['Five-story pagoda', 'Newar architecture', 'UNESCO site', 'Historic significance'],
        tips: 'Visit Bhaktapur Durbar Square, climb the temple, admire the architecture'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'anggi-wahyuda-ebc-trek',
      title: 'Anggi Wahyuda\'s - An inspiring trek to EBC',
      excerpt: 'Follow Anggi Wahyuda\'s inspiring journey to Everest Base Camp and the lessons learned.',
      content: {
        overview: 'Anggi Wahyuda\'s trek to Everest Base Camp is an inspiring story of determination, perseverance, and the transformative power of the Himalayas. A journey of self-discovery.',
        highlights: ['Personal journey', 'EBC trek', 'Inspirational story', 'Self-discovery'],
        tips: 'Read the full story, get inspired, plan your own trek'
      },
      coverImage: '',
      category: 'Trekking',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'maurice-herzog-annapurna',
      title: 'Maurice Herzog and the Climb of Annapurna',
      excerpt: 'Learn about Maurice Herzog\'s historic first ascent of Annapurna I in 1950.',
      content: {
        overview: 'Maurice Herzog led the first successful ascent of Annapurna I in 1950, making history as the first 8,000-meter peak to be climbed. A story of courage and exploration.',
        highlights: ['First ascent', 'Historic climb', 'Annapurna I', 'Mountaineering history'],
        tips: 'Read about the expedition, visit Annapurna region, learn about mountaineering'
      },
      coverImage: '',
      category: 'History',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'echoes-vanishing-ice',
      title: 'Echoes of the Vanishing Ice',
      excerpt: 'Explore the impact of climate change on Nepal\'s glaciers and the urgent need for action.',
      content: {
        overview: 'Nepal\'s glaciers are rapidly disappearing due to climate change, threatening water supplies and ecosystems. This story highlights the urgent need for environmental action.',
        highlights: ['Climate change', 'Glacial retreat', 'Environmental impact', 'Urgent action'],
        tips: 'Support conservation efforts, reduce carbon footprint, spread awareness'
      },
      coverImage: '',
      category: 'Nature',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'community-connect-2025',
      title: 'Community Connect 2025',
      excerpt: 'Join the Community Connect 2025 event and connect with like-minded travelers and locals.',
      content: {
        overview: 'Community Connect 2025 is an event bringing together travelers, locals, and tourism professionals to share experiences, build connections, and promote sustainable tourism.',
        highlights: ['Community event', 'Networking', 'Sustainable tourism', 'Cultural exchange'],
        tips: 'Register for the event, participate in sessions, make connections'
      },
      coverImage: '',
      category: 'Events',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'tenchi-festival',
      title: 'Tenchi Festival',
      excerpt: 'Experience the unique Tenchi Festival celebrated in the remote regions of Nepal.',
      content: {
        overview: 'The Tenchi Festival is a unique cultural celebration in remote Nepal, featuring traditional rituals, dances, and community gatherings. A glimpse into authentic local culture.',
        highlights: ['Remote festival', 'Traditional rituals', 'Cultural dances', 'Community gathering'],
        tips: 'Visit during the festival, respect local customs, learn about the tradition'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'badimalika-bajura',
      title: 'Discover the Beauty of Badimalika in Bajura',
      excerpt: 'Explore the sacred Badimalika temple and the stunning landscapes of Bajura district.',
      content: {
        overview: 'Badimalika is a sacred temple in Bajura district, dedicated to Goddess Malika. The area offers stunning mountain views and a unique cultural experience in far-western Nepal.',
        highlights: ['Sacred temple', 'Mountain views', 'Far-western culture', 'Pilgrimage site'],
        tips: 'Visit during festivals, explore the area, respect local traditions'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'responsible-tourism',
      title: '5 Ways to Travel as Responsible Tourists',
      excerpt: 'Learn how to travel responsibly and minimize your environmental and cultural impact.',
      content: {
        overview: 'Responsible tourism is about making positive choices that benefit local communities and preserve the environment. Here are 5 ways to be a more responsible traveler in Nepal.',
        highlights: ['Sustainable practices', 'Local support', 'Environmental protection', 'Cultural respect'],
        tips: 'Support local businesses, reduce waste, respect customs, choose eco-friendly options'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'ratharohan-rato-machindranath',
      title: 'Ratharohan of Rato Machindranath',
      excerpt: 'Witness the grand chariot procession of Rato Machindranath in Patan.',
      content: {
        overview: 'The Ratharohan of Rato Machindranath is a grand chariot procession in Patan, celebrating the rain god. The festival features a massive chariot pulled by devotees through the streets.',
        highlights: ['Chariot procession', 'Rain god worship', 'Patan festival', 'Cultural celebration'],
        tips: 'Visit Patan during the festival, witness the procession, participate in celebrations'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'jacarandas-bloom',
      title: 'Jacarandas in Bloom',
      excerpt: 'Experience the beautiful purple jacaranda blooms in Kathmandu during spring.',
      content: {
        overview: 'Spring in Kathmandu brings beautiful purple jacaranda blooms, transforming the city into a purple paradise. The best time for photography and nature walks.',
        highlights: ['Purple blooms', 'Spring beauty', 'Photography', 'Nature walks'],
        tips: 'Visit in April-May, bring camera, enjoy the purple streets'
      },
      coverImage: '',
      category: 'Nature',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'sustainable-fashion-icon',
      title: 'A Sustainable Fashion Icon',
      excerpt: 'Discover Nepal\'s sustainable fashion movement and its impact on the industry.',
      content: {
        overview: 'Nepal is emerging as a hub for sustainable fashion, with designers using traditional materials and eco-friendly practices. A movement towards conscious consumerism.',
        highlights: ['Sustainable fashion', 'Traditional materials', 'Eco-friendly practices', 'Conscious consumerism'],
        tips: 'Support local designers, choose sustainable options, learn about the movement'
      },
      coverImage: '',
      category: 'Fashion',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'mata-tirtha-aausi',
      title: 'Mata Tirtha Aausi',
      excerpt: 'Honor mothers on Mata Tirtha Aausi, Nepali Mother\'s Day, with special rituals and offerings.',
      content: {
        overview: 'Mata Tirtha Aausi is Nepali Mother\'s Day, when children honor their mothers with special rituals, gifts, and offerings. A day of gratitude and family bonding.',
        highlights: ['Mother\'s Day', 'Family bonding', 'Gratitude rituals', 'Special offerings'],
        tips: 'Honor your mother, visit Mata Tirtha, participate in rituals'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'dashamahavidhya-siddhapeeth',
      title: 'Dashamahavidhya Siddhapeeth',
      excerpt: 'Explore the sacred sites dedicated to the ten Mahavidyas in Nepal.',
      content: {
        overview: 'The Dashamahavidhya Siddhapeeths are sacred sites dedicated to the ten forms of Goddess Durga. These temples are important pilgrimage destinations for devotees.',
        highlights: ['Ten Mahavidyas', 'Goddess Durga', 'Sacred temples', 'Pilgrimage sites'],
        tips: 'Visit the temples, learn about the Mahavidyas, respect religious practices'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'top-shiva-temples-kathmandu',
      title: 'Top 5 Shiva Temples in Kathmandu',
      excerpt: 'Discover the most important Shiva temples in Kathmandu and their spiritual significance.',
      content: {
        overview: 'Kathmandu is home to numerous Shiva temples, each with unique spiritual significance. From Pashupatinath to smaller neighborhood shrines, explore Shiva worship in the valley.',
        highlights: ['Pashupatinath', 'Neighborhood shrines', 'Spiritual significance', 'Shiva worship'],
        tips: 'Visit during Shivaratri, explore different temples, learn about Shiva worship'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'divine-aura-pashupatinath',
      title: 'Discover the Divine Aura Pashupatinath',
      excerpt: 'Experience the spiritual power and divine aura of Nepal\'s most sacred Shiva temple.',
      content: {
        overview: 'Pashupatinath Temple is the most sacred Shiva temple in Nepal, believed to be one of the holiest Hindu sites in the world. Experience its divine aura and spiritual power.',
        highlights: ['Sacred temple', 'Divine aura', 'Spiritual power', 'Hindu heritage'],
        tips: 'Visit during morning aarti, respect temple rules, experience the spirituality'
      },
      coverImage: '',
      category: 'Culture',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'discover-nepal-spiritual-journey',
      title: 'Discover Nepal: Your Next Spiritual Journey',
      excerpt: 'Embark on a spiritual journey through Nepal\'s sacred sites and religious traditions.',
      content: {
        overview: 'Nepal is a spiritual destination with numerous sacred sites, from Hindu temples to Buddhist monasteries. Discover your spiritual path in the land of the Himalayas.',
        highlights: ['Sacred sites', 'Spiritual traditions', 'Religious diversity', 'Himalayan spirituality'],
        tips: 'Plan a spiritual tour, visit sacred sites, experience religious diversity'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
    {
      slug: 'kathmandu-spiritual-rejuvenation',
      title: 'Kathmandu for Spiritual Rejuvenation',
      excerpt: 'Find spiritual peace and rejuvenation in the sacred spaces of Kathmandu Valley.',
      content: {
        overview: 'Kathmandu Valley offers numerous opportunities for spiritual rejuvenation, from ancient temples to meditation centers. Find peace and renewal in this spiritual heartland.',
        highlights: ['Sacred spaces', 'Meditation centers', 'Spiritual peace', 'Ancient temples'],
        tips: 'Visit temples, join meditation sessions, explore spiritual sites'
      },
      coverImage: '',
      category: 'Travel',
      status: Status.PUBLISHED,
      publishAt: new Date(),
    },
  ];

  // Get destinations for linking
  const kathmanduDest = await prisma.destination.findUnique({ where: { slug: 'kathmandu-valley' } });
  const chitwanDest = await prisma.destination.findUnique({ where: { slug: 'chitwan-national-park-destination' } });

  for (const story of stories) {
    try {
      await prisma.story.create({
        data: story,
      });
    } catch (e) {
      // Story already exists
    }
  }
  console.log('Stories created');

  // ============================================
  // OPERATORS
  // ============================================
  const operators = [
    {
      name: 'Nepal Adventure Treks',
      type: 'Tour Operator',
      description: 'Specializing in trekking and mountaineering expeditions across Nepal with experienced Sherpa guides.',
      contactEmail: 'info@nepaladventure.com',
      contactPhone: '+977-1-4423456',
      website: 'https://nepaladventure.com',
      verified: true,
      approved: true,
    },
    {
      name: 'Himalayan Expeditions',
      type: 'Tour Operator',
      description: 'Premium adventure travel company offering customized trekking, cultural tours, and wildlife safaris.',
      contactEmail: 'contact@himalayanexpeditions.com',
      contactPhone: '+977-1-4423457',
      website: 'https://himalayanexpeditions.com',
      verified: true,
      approved: true,
    },
    {
      name: 'Kathmandu Travels',
      type: 'Travel Agency',
      description: 'Full-service travel agency providing flight bookings, hotel reservations, and tour packages.',
      contactEmail: 'bookings@kathmandutravels.com',
      contactPhone: '+977-1-4423458',
      website: 'https://kathmandutravels.com',
      verified: true,
      approved: true,
    },
  ];

  for (const operator of operators) {
    try {
      await prisma.operator.create({
        data: operator,
      });
    } catch (e) {
      // Operator already exists
    }
  }
  console.log('Operators created');

  console.log('Comprehensive seed completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
