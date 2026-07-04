import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, Mountain, ArrowLeft, Building2, Calendar, TreePine, Thermometer } from "lucide-react";
import { notFound } from "next/navigation";

const districtsData: Record<string, {
  name: string;
  province: string;
  area: string;
  population: string | number;
  description: string;
  image: string;
  headquarters: string;
  altitude: string;
  climate: string;
  attractions: Array<{ name: string; type: string; image: string }>;
}> = {
  "taplejung": {
    name: "Taplejung",
    province: "Province No. 1",
    area: "3,646 km²",
    population: "127,000",
    description: "Home to the world's third highest peak, Kanchenjunga, Taplejung offers stunning mountain views and rich Limbu culture. The district is known for its tea gardens, cardamom farming, and trekking routes to Kanchenjunga Base Camp.",
    image: "/images/everest_mountains.png",
    headquarters: "Taplejung",
    altitude: "1,200m",
    climate: "Cool temperate to alpine",
    attractions: [
      { name: "Kanchenjunga Base Camp", type: "Adventure", image: "/images/everest_mountains.png" },
      { name: "Pathibhara Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Taplejung Bazaar", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "panchthar": {
    name: "Panchthar",
    province: "Province No. 1",
    area: "1,241 km²",
    population: "200,000",
    description: "Known for its scenic beauty and agricultural prosperity, Panchthar features terraced fields, tea gardens, and traditional Limbu villages. The district offers panoramic views of the Himalayas.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Phidim",
    altitude: "1,200m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Phidim Bazaar", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Tea Estates", type: "Natural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Viewpoints", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "ilam": {
    name: "Ilam",
    province: "Province No. 1",
    area: "1,703 km²",
    population: "290,000",
    description: "Famous for its tea gardens and scenic beauty, Ilam is Nepal's tea capital. The district features rolling hills, tea estates, and rich cultural heritage. It's a popular destination for nature lovers and tea enthusiasts.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Ilam",
    altitude: "1,200m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Kanyam Tea Estate", type: "Natural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mai Pokhari", type: "Natural", image: "/images/pokhara_lake_boat.png" },
      { name: "Antu Danda", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "jhapa": {
    name: "Jhapa",
    province: "Province No. 1",
    area: "1,606 km²",
    population: "990,000",
    description: "The easternmost district of Nepal, Jhapa is known for its fertile plains, tea gardens, and diverse ethnic communities. It's an important agricultural hub with significant tea production.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Bhadrapur",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Kankai Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Tea Gardens", type: "Natural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mechi River", type: "Natural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "morang": {
    name: "Morang",
    province: "Province No. 1",
    area: "1,855 km²",
    population: "1.2 million",
    description: "One of the most developed districts in eastern Nepal, Morang features the industrial city of Biratnagar. The district has diverse industries, agricultural lands, and significant cultural heritage.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Biratnagar",
    altitude: "70m",
    climate: "Subtropical",
    attractions: [
      { name: "Koshi Tappu Wildlife Reserve", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Biratnagar City", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Hattisar", type: "Historical", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "sunsari": {
    name: "Sunsari",
    province: "Province No. 1",
    area: "1,257 km²",
    population: "760,000",
    description: "Located in the eastern Terai, Sunsari features the city of Itahari and important religious sites. The district has fertile agricultural land and significant industrial development.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Inaruwa",
    altitude: "80m",
    climate: "Subtropical",
    attractions: [
      { name: "Baraha Chhetra", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Dharan", type: "Urban", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Koshi Barrage", type: "Engineering", image: "/images/chitwan_rhino.png" }
    ]
  },
  "dhankuta": {
    name: "Dhankuta",
    province: "Province No. 1",
    area: "891 km²",
    population: "170,000",
    description: "A hill district known for its scenic beauty and pleasant climate, Dhankuta was once a major trading center. The district features terraced fields, traditional villages, and mountain views.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Dhankuta",
    altitude: "1,150m",
    climate: "Temperate",
    attractions: [
      { name: "Dhankuta Bazaar", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Bhedetar Viewpoint", type: "Scenic", image: "/images/everest_mountains.png" },
      { name: "Hile", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "sankhuwasabha": {
    name: "Sankhuwasabha",
    province: "Province No. 1",
    area: "3,480 km²",
    population: "160,000",
    description: "Home to Makalu Base Camp and rich biodiversity, Sankhuwasabha offers pristine natural beauty. The district features diverse ecosystems from tropical to alpine regions.",
    image: "/images/everest_mountains.png",
    headquarters: "Khandbari",
    altitude: "1,000m",
    climate: "Tropical to alpine",
    attractions: [
      { name: "Makalu Base Camp", type: "Adventure", image: "/images/everest_mountains.png" },
      { name: "Arun Valley", type: "Natural", image: "/images/chitwan_rhino.png" },
      { name: "Tumlingtar", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "terhathum": {
    name: "Terhathum",
    province: "Province No. 1",
    area: "679 km²",
    population: "100,000",
    description: "A small hill district known for its cardamom farming and scenic beauty, Terhathum features traditional Limbu villages and panoramic mountain views.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Myanglung",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Myanglung Bazaar", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Cardamom Fields", type: "Agricultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Hyatrung Waterfall", type: "Natural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "bhojpur": {
    name: "Bhojpur",
    province: "Province No. 1",
    area: "1,507 km²",
    population: "180,000",
    description: "Known for its traditional khukuri knives and rice farming, Bhojpur features terraced fields and rich Rai culture. The district offers scenic mountain views and traditional craftsmanship.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Bhojpur",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Bhojpur Bazaar", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Khukuri Workshops", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Siddhakali Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "khotang": {
    name: "Khotang",
    province: "Province No. 1",
    area: "1,594 km²",
    population: "200,000",
    description: "A remote hill district with rich Rai culture, Khotang features traditional villages and scenic landscapes. The district is known for its agricultural terraces and cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Diktel",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Diktel Bazaar", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Rai Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Scenic Viewpoints", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "solu": {
    name: "Solukhumbu",
    province: "Province No. 1",
    area: "3,312 km²",
    population: "110,000",
    description: "Home to Mount Everest and the Sherpa people, Solukhumbu is world-famous for trekking and mountaineering. The district features Namche Bazaar, Tengboche Monastery, and Everest Base Camp.",
    image: "/images/everest_mountains.png",
    headquarters: "Salleri",
    altitude: "2,400m",
    climate: "Alpine",
    attractions: [
      { name: "Everest Base Camp", type: "Adventure", image: "/images/everest_mountains.png" },
      { name: "Namche Bazaar", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Tengboche Monastery", type: "Religious", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "okhaldhunga": {
    name: "Okhaldhunga",
    province: "Province No. 1",
    area: "1,074 km²",
    population: "150,000",
    description: "A hill district known for its agricultural terraces and traditional villages, Okhaldhunga features scenic landscapes and rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Okhaldhunga",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Okhaldhunga Bazaar", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Terraced Fields", type: "Agricultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "udayapur": {
    name: "Udayapur",
    province: "Province No. 1",
    area: "2,063 km²",
    population: "320,000",
    description: "Known for the Triyuga River and diverse landscapes, Udayapur features both hilly and Terai regions. The district has significant agricultural and industrial activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Gaighat",
    altitude: "200m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Triyuga River", type: "Natural", image: "/images/chitwan_rhino.png" },
      { name: "Gaighat", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Rauta Village", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "sindhupalchok": {
    name: "Sindhupalchok",
    province: "Bagmati Province",
    area: "2,542 km²",
    population: "300,000",
    description: "Known for the Langtang National Park and scenic beauty, Sindhupalchok offers trekking routes and natural hot springs. The district features diverse landscapes from Himalayan peaks to river valleys.",
    image: "/images/everest_mountains.png",
    headquarters: "Chautara",
    altitude: "1,500m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Langtang National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Tatopani Hot Springs", type: "Natural", image: "/images/chitwan_rhino.png" },
      { name: "Bhotekoshi River", type: "Adventure", image: "/images/chitwan_rhino.png" }
    ]
  },
  "nuwakot": {
    name: "Nuwakot",
    province: "Bagmati Province",
    area: "1,121 km²",
    population: "280,000",
    description: "Historically significant as the former capital of Nepal, Nuwakot features the historic Nuwakot Palace and scenic mountain views. The district has rich cultural heritage and traditional villages.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Bidur",
    altitude: "1,000m",
    climate: "Temperate",
    attractions: [
      { name: "Nuwakot Palace", type: "Historical", image: "/images/kathmandu_durbar_square.png" },
      { name: "Trishuli River", type: "Natural", image: "/images/chitwan_rhino.png" },
      { name: "Fulbari Village", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "rasuwa": {
    name: "Rasuwa",
    province: "Bagmati Province",
    area: "1,544 km²",
    population: "70,000",
    description: "Home to the Langtang region and Gosainkunda Lake, Rasuwa offers stunning mountain scenery and trekking opportunities. The district has significant Tamang culture and Buddhist heritage.",
    image: "/images/everest_mountains.png",
    headquarters: "Dhunche",
    altitude: "2,000m",
    climate: "Alpine",
    attractions: [
      { name: "Gosainkunda Lake", type: "Religious", image: "/images/pokhara_lake_boat.png" },
      { name: "Langtang Valley", type: "Adventure", image: "/images/everest_mountains.png" },
      { name: "Dhunche", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "dhading": {
    name: "Dhading",
    province: "Bagmati Province",
    area: "1,926 km²",
    population: 340000,
    description: "A gateway district to the Annapurna region, Dhading features diverse landscapes from low hills to high mountains. The district has significant agricultural and cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Dhading Besi",
    altitude: "800m",
    climate: "Subtropical to alpine",
    attractions: [
      { name: "Dhading Besi", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "makwanpur": {
    name: "Makwanpur",
    province: "Bagmati Province",
    area: "2,426 km²",
    population: "420,000",
    description: "Known for the Chitwan National Park buffer zone and Hetauda industrial city, Makwanpur features diverse ecosystems from Terai to hills. The district has significant industrial and agricultural activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Hetauda",
    altitude: "400m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Hetauda City", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Chitwan Buffer Zone", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Industrial Estate", type: "Industrial", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "kavrepalanchok": {
    name: "Kavrepalanchok",
    province: "Bagmati Province",
    area: "1,396 km²",
    population: "380,000",
    description: "Known for its scenic beauty and proximity to Kathmandu, Kavrepalanchok features the historic town of Dhulikhel and panoramic mountain views. The district has rich cultural heritage and traditional Newari villages.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Dhulikhel",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Dhulikhel", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Namo Buddha", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Panauti", type: "Cultural", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "sindhuli": {
    name: "Sindhuli",
    province: "Bagmati Province",
    area: "2,491 km²",
    population: "300,000",
    description: "Historically significant for the Battle of Sindhuli, the district features diverse landscapes from hills to Terai. Sindhuli has rich cultural heritage and traditional villages.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Kamalamai",
    altitude: "800m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Sindhuli Gadhi", type: "Historical", image: "/images/kathmandu_durbar_square.png" },
      { name: "Kamalamai", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "ramechhap": {
    name: "Ramechhap",
    province: "Bagmati Province",
    area: "1,546 km²",
    population: "250,000",
    description: "Known for the Manthali airport and scenic beauty, Ramechhap features traditional villages and mountain views. The district serves as an alternative gateway to the Everest region.",
    image: "/images/everest_mountains.png",
    headquarters: "Manthali",
    altitude: "1,200m",
    climate: "Temperate",
    attractions: [
      { name: "Manthali Airport", type: "Transport", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "dolakha": {
    name: "Dolakha",
    province: "Bagmati Province",
    area: "2,191 km²",
    population: "200,000",
    description: "Home to the historic Dolakha Bhimsen Temple and Gaurishankar Conservation Area, Dolakha offers rich cultural heritage and natural beauty. The district features traditional villages and mountain landscapes.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Charikot",
    altitude: "1,500m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Dolakha Bhimsen Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Charikot", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Gaurishankar", type: "Natural", image: "/images/everest_mountains.png" }
    ]
  },
  "chitwan": {
    name: "Chitwan",
    province: "Bagmati Province",
    area: "2,238 km²",
    population: "680,000",
    description: "Home to the famous Chitwan National Park and Bharatpur city, Chitwan offers wildlife experiences and urban amenities. The district features diverse ecosystems from Terai plains to Churia hills.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Bharatpur",
    altitude: "200m",
    climate: "Subtropical",
    attractions: [
      { name: "Chitwan National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Bharatpur City", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Sauraha", type: "Tourism", image: "/images/chitwan_rhino.png" }
    ]
  },
  "bhaktapur": {
    name: "Bhaktapur",
    province: "Bagmati Province",
    area: "119 km²",
    population: "300,000",
    description: "Known for its well-preserved ancient architecture and Bhaktapur Durbar Square, this UNESCO World Heritage Site features traditional Newari culture, pottery, and religious festivals.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Bhaktapur",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Bhaktapur Durbar Square", type: "Heritage", image: "/images/kathmandu_durbar_square.png" },
      { name: "Nyatapola Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Pottery Square", type: "Cultural", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "lalitpur": {
    name: "Lalitpur",
    province: "Bagmati Province",
    area: "385 km²",
    population: "500,000",
    description: "Known as the City of Fine Arts, Lalitpur (Patan) features Patan Durbar Square, traditional handicrafts, and rich Newari culture. It's a UNESCO World Heritage Site with ancient temples and palaces.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Patan",
    altitude: "1,300m",
    climate: "Temperate",
    attractions: [
      { name: "Patan Durbar Square", type: "Heritage", image: "/images/kathmandu_durbar_square.png" },
      { name: "Golden Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Handicraft Centers", type: "Cultural", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "kathmandu": {
    name: "Kathmandu",
    province: "Bagmati Province",
    area: "495 km²",
    population: "1.5 million",
    description: "The capital and largest city of Nepal, Kathmandu features Kathmandu Durbar Square, Swayambhunath, Pashupatinath, and Boudhanath. It's a UNESCO World Heritage Site with ancient temples, palaces, and vibrant culture.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Kathmandu",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Kathmandu Durbar Square", type: "Heritage", image: "/images/kathmandu_durbar_square.png" },
      { name: "Swayambhunath", type: "Religious", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Pashupatinath", type: "Religious", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "gorkha": {
    name: "Gorkha",
    province: "Gandaki Province",
    area: "3,610 km²",
    population: "270,000",
    description: "Historically significant as the birthplace of Prithvi Narayan Shah and the unification of Nepal, Gorkha features the historic Gorkha Durbar and Manakamana Temple. The district offers stunning mountain views and rich cultural heritage.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Gorkha",
    altitude: "1,100m",
    climate: "Subtropical to alpine",
    attractions: [
      { name: "Gorkha Durbar", type: "Historical", image: "/images/kathmandu_durbar_square.png" },
      { name: "Manakamana Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Historic Museum", type: "Cultural", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "lamjung": {
    name: "Lamjung",
    province: "Gandaki Province",
    area: "1,692 km²",
    population: "170,000",
    description: "Known for its Gurung culture and Annapurna mountain views, Lamjung features traditional villages and scenic landscapes. The district is a gateway to the Annapurna Circuit.",
    image: "/images/everest_mountains.png",
    headquarters: "Besisahar",
    altitude: "800m",
    climate: "Subtropical to alpine",
    attractions: [
      { name: "Besisahar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Gurung Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "tanahun": {
    name: "Tanahun",
    province: "Gandaki Province",
    area: "1,546 km²",
    population: "330,000",
    description: "Located between Pokhara and Kathmandu, Tanahun features the historic town of Bandipur and scenic landscapes. The district has rich cultural heritage and traditional Newari villages.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Byas",
    altitude: "600m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Bandipur", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Byas", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "kaski": {
    name: "Kaski",
    province: "Gandaki Province",
    area: "2,017 km²",
    population: "500,000",
    description: "Home to the beautiful city of Pokhara and Phewa Lake, Kaski is Nepal's tourism capital. The district features stunning mountain views, adventure activities, and the World Peace Pagoda.",
    image: "/images/pokhara_lake_boat.png",
    headquarters: "Pokhara",
    altitude: "900m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Phewa Lake", type: "Natural", image: "/images/pokhara_lake_boat.png" },
      { name: "World Peace Pagoda", type: "Religious", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Sarangkot", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "manang": {
    name: "Manang",
    province: "Gandaki Province",
    area: "2,246 km²",
    population: "10,000",
    description: "A high-altitude district on the Annapurna Circuit, Manang features stunning mountain scenery and traditional Tibetan culture. The district offers unique trekking experiences and ancient monasteries.",
    image: "/images/everest_mountains.png",
    headquarters: "Chame",
    altitude: "3,500m",
    climate: "Alpine",
    attractions: [
      { name: "Manang Village", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Tilicho Lake", type: "Natural", image: "/images/pokhara_lake_boat.png" },
      { name: "Thorong La Pass", type: "Adventure", image: "/images/everest_mountains.png" }
    ]
  },
  "mustang": {
    name: "Mustang",
    province: "Gandaki Province",
    area: "3,573 km²",
    population: "15,000",
    description: "Known as the Forbidden Kingdom, Upper Mustang features ancient Tibetan culture, desert landscapes, and the historic walled city of Lo Manthang. The district offers unique cultural and trekking experiences.",
    image: "/images/everest_mountains.png",
    headquarters: "Jomsom",
    altitude: "2,700m",
    climate: "Alpine to desert",
    attractions: [
      { name: "Lo Manthang", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Muktinath", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Jomsom", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "myagdi": {
    name: "Myagdi",
    province: "Gandaki Province",
    area: "2,297 km²",
    population: "120,000",
    description: "Known for the Annapurna region and natural hot springs, Myagdi features scenic landscapes and traditional villages. The district is a gateway to the Annapurna Circuit.",
    image: "/images/everest_mountains.png",
    headquarters: "Beni",
    altitude: "900m",
    climate: "Subtropical to alpine",
    attractions: [
      { name: "Beni", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Tatopani Hot Springs", type: "Natural", image: "/images/chitwan_rhino.png" },
      { name: "Annapurna Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "parbat": {
    name: "Parbat",
    province: "Gandaki Province",
    area: "494 km²",
    population: "160,000",
    description: "A hill district known for its scenic beauty and traditional villages, Parbat features terraced fields and mountain views. The district has rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Kusma",
    altitude: "1,200m",
    climate: "Temperate",
    attractions: [
      { name: "Kusma", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "syangja": {
    name: "Syangja",
    province: "Gandaki Province",
    area: "1,164 km²",
    population: "230,000",
    description: "Known for its scenic beauty and traditional villages, Syangja features terraced fields and mountain views. The district has rich cultural heritage and agricultural prosperity.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Putalibazar",
    altitude: "1,000m",
    climate: "Temperate",
    attractions: [
      { name: "Putalibazar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Terraced Fields", type: "Agricultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "baglung": {
    name: "Baglung",
    province: "Gandaki Province",
    area: "1,784 km²",
    population: "270,000",
    description: "Known as the Town of Temples, Baglung features religious sites and scenic landscapes. The district has rich cultural heritage and traditional villages.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Baglung",
    altitude: "1,000m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Baglung Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Kalika Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "nawalpur": {
    name: "Nawalpur",
    province: "Gandaki Province",
    area: "908 km²",
    population: "300,000",
    description: "A newly formed district known for its agricultural lands and proximity to Chitwan National Park, Nawalpur features diverse landscapes and cultural heritage.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Kawasoti",
    altitude: "200m",
    climate: "Subtropical",
    attractions: [
      { name: "Kawasoti", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "rupandehi": {
    name: "Rupandehi",
    province: "Lumbini Province",
    area: "1,360 km²",
    population: "880,000",
    description: "Home to the sacred birthplace of Buddha at Lumbini, Rupandehi features religious significance and cultural heritage. The district has fertile agricultural lands and diverse communities.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Butwal",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Lumbini Garden", type: "Religious", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Maya Devi Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Butwal City", type: "Urban", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "nawalparasi": {
    name: "Nawalparasi",
    province: "Lumbini Province",
    area: "2,162 km²",
    population: "650,000",
    description: "Known for Chitwan National Park and religious sites, Nawalparasi features diverse ecosystems and cultural heritage. The district has significant wildlife and agricultural activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Parasi",
    altitude: "150m",
    climate: "Subtropical",
    attractions: [
      { name: "Chitwan National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Religious Sites", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "parasi": {
    name: "Parasi",
    province: "Lumbini Province",
    area: "1,048 km²",
    population: "350,000",
    description: "A newly formed district known for its proximity to Chitwan National Park and agricultural lands, Parasi features diverse landscapes and cultural heritage.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Parasi",
    altitude: "150m",
    climate: "Subtropical",
    attractions: [
      { name: "Parasi Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "kapilvastu": {
    name: "Kapilvastu",
    province: "Lumbini Province",
    area: "1,738 km²",
    population: "570,000",
    description: "Historically significant as the childhood home of Buddha, Kapilvastu features ancient archaeological sites and cultural heritage. The district has rich Buddhist history.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Kapilvastu",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Tilaurakot", type: "Historical", image: "/images/kathmandu_durbar_square.png" },
      { name: "Archaeological Sites", type: "Historical", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Kapilvastu Museum", type: "Cultural", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "palpa": {
    name: "Palpa",
    province: "Lumbini Province",
    area: "1,373 km²",
    population: "260,000",
    description: "Known for the historic Palpa Durbar and Tansen town, Palpa features traditional Newari architecture and scenic mountain views. The district has rich cultural heritage.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Tansen",
    altitude: "1,300m",
    climate: "Temperate",
    attractions: [
      { name: "Tansen", type: "Cultural", image: "/images/kathmandu_durbar_square.png" },
      { name: "Palpa Durbar", type: "Historical", image: "/images/kathmandu_durbar_square.png" },
      { name: "Srinagar Hill", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "arghakhanchi": {
    name: "Arghakhanchi",
    province: "Lumbini Province",
    area: "1,193 km²",
    population: "200,000",
    description: "A hill district known for its scenic beauty and traditional villages, Arghakhanchi features terraced fields and mountain views. The district has rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Sandhikharka",
    altitude: "1,200m",
    climate: "Temperate",
    attractions: [
      { name: "Sandhikharka", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "gulmi": {
    name: "Gulmi",
    province: "Lumbini Province",
    area: "1,149 km²",
    population: "280,000",
    description: "Known for its scenic beauty and traditional villages, Gulmi features terraced fields and mountain views. The district has rich cultural heritage and agricultural prosperity.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Tamghas",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Tamghas", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Resunga Hill", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "pyuthan": {
    name: "Pyuthan",
    province: "Lumbini Province",
    area: "1,309 km²",
    population: "230,000",
    description: "A hill district known for its scenic beauty and traditional villages, Pyuthan features terraced fields and mountain views. The district has rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Pyuthan",
    altitude: "1,000m",
    climate: "Temperate",
    attractions: [
      { name: "Pyuthan Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "rolpa": {
    name: "Rolpa",
    province: "Lumbini Province",
    area: "1,891 km²",
    population: "220,000",
    description: "A remote hill district known for its Magar culture and scenic beauty, Rolpa features traditional villages and mountain landscapes. The district has rich cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Liwang",
    altitude: "1,300m",
    climate: "Temperate",
    attractions: [
      { name: "Liwang", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Magar Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "dang": {
    name: "Dang",
    province: "Lumbini Province",
    area: "2,955 km²",
    population: "550,000",
    description: "Known for its fertile agricultural lands and cultural heritage, Dang features diverse landscapes from Terai to hills. The district has significant agricultural and cultural activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Ghorahi",
    altitude: "200m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Ghorahi", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Ambikeshwori Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "banke": {
    name: "Banke",
    province: "Lumbini Province",
    area: "1,877 km²",
    population: "500,000",
    description: "Known for its proximity to Bardia National Park and agricultural lands, Banke features diverse ecosystems and cultural heritage. The district has significant wildlife and agricultural activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Nepalgunj",
    altitude: "150m",
    climate: "Subtropical",
    attractions: [
      { name: "Bardia National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Nepalgunj", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "bardia": {
    name: "Bardiya",
    province: "Lumbini Province",
    area: "2,025 km²",
    population: "380,000",
    description: "Home to Bardia National Park and pristine wilderness, Bardiya offers exceptional wildlife experiences. The district features diverse ecosystems and Tharu culture.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Guleriya",
    altitude: "150m",
    climate: "Subtropical",
    attractions: [
      { name: "Bardia National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Tharu Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Karnali River", type: "Natural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "rukum-east": {
    name: "Rukum East",
    province: "Karnali Province",
    area: "1,236 km²",
    population: "100,000",
    description: "A newly formed district known for its scenic beauty and traditional villages, Rukum East features mountain landscapes and cultural heritage.",
    image: "/images/everest_mountains.png",
    headquarters: "Musikot",
    altitude: "1,400m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Musikot", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "rukum-west": {
    name: "Rukum West",
    province: "Karnali Province",
    area: "1,504 km²",
    population: "80,000",
    description: "A newly formed district known for its scenic beauty and traditional villages, Rukum West features mountain landscapes and cultural heritage.",
    image: "/images/everest_mountains.png",
    headquarters: "Chaurjahari",
    altitude: "1,500m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Chaurjahari", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "salyan": {
    name: "Salyan",
    province: "Karnali Province",
    area: "1,462 km²",
    population: "240,000",
    description: "A hill district known for its scenic beauty and traditional villages, Salyan features mountain landscapes and cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Khalanga",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Khalanga", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "jajarkot": {
    name: "Jajarkot",
    province: "Karnali Province",
    area: "2,230 km²",
    population: "170,000",
    description: "A remote hill district known for its traditional villages and cultural heritage, Jajarkot features mountain landscapes and rural beauty.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Khalanga",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Khalanga", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "dolpa": {
    name: "Dolpa",
    province: "Karnali Province",
    area: "7,889 km²",
    population: "36,000",
    description: "The largest district in Nepal, Dolpa features the pristine Shey Phoksando National Park and ancient Tibetan culture. The district offers unique trekking experiences and high-altitude landscapes.",
    image: "/images/everest_mountains.png",
    headquarters: "Dunai",
    altitude: "2,800m",
    climate: "Alpine",
    attractions: [
      { name: "Shey Phoksando National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Phoksando Lake", type: "Natural", image: "/images/pokhara_lake_boat.png" },
      { name: "Dolpa Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "humla": {
    name: "Humla",
    province: "Karnali Province",
    area: "5,655 km²",
    population: "50,000",
    description: "A remote district known for its ancient Tibetan culture and the sacred Mount Kailash pilgrimage route, Humla features high-altitude landscapes and traditional villages.",
    image: "/images/everest_mountains.png",
    headquarters: "Simikot",
    altitude: "3,000m",
    climate: "Alpine",
    attractions: [
      { name: "Simikot", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Limi Valley", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mount Kailash Route", type: "Religious", image: "/images/everest_mountains.png" }
    ]
  },
  "mugu": {
    name: "Mugu",
    province: "Karnali Province",
    area: "3,528 km²",
    population: "55,000",
    description: "Home to the pristine Rara Lake and remote wilderness, Mugu offers unique natural beauty and traditional culture. The district features high-altitude landscapes and rural charm.",
    image: "/images/pokhara_lake_boat.png",
    headquarters: "Gamgadhi",
    altitude: "2,500m",
    climate: "Alpine",
    attractions: [
      { name: "Rara Lake", type: "Natural", image: "/images/pokhara_lake_boat.png" },
      { name: "Rara National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "kalikot": {
    name: "Kalikot",
    province: "Karnali Province",
    area: "1,742 km²",
    population: "140,000",
    description: "A remote hill district known for its traditional villages and cultural heritage, Kalikot features mountain landscapes and rural beauty.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Manma",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Manma", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "dailekh": {
    name: "Dailekh",
    province: "Karnali Province",
    area: "1,502 km²",
    population: "260,000",
    description: "A hill district known for its scenic beauty and traditional villages, Dailekh features mountain landscapes and cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Narayan",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Narayan", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "surkhet": {
    name: "Surkhet",
    province: "Karnali Province",
    area: "2,451 km²",
    population: "350,000",
    description: "The capital of Karnali Province, Surkhet features the scenic Bheri River and diverse landscapes. The district serves as a gateway to remote western Nepal.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Birendranagar",
    altitude: "700m",
    climate: "Subtropical to temperate",
    attractions: [
      { name: "Birendranagar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Bheri River", type: "Natural", image: "/images/chitwan_rhino.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "kanchanpur": {
    name: "Kanchanpur",
    province: "Sudurpashchim Province",
    area: "1,617 km²",
    population: "450,000",
    description: "Known for Shuklaphanta Wildlife Reserve and agricultural lands, Kanchanpur features diverse ecosystems and cultural heritage. The district has significant wildlife and agricultural activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Mahendranagar",
    altitude: "200m",
    climate: "Subtropical",
    attractions: [
      { name: "Shuklaphanta Wildlife Reserve", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Mahendranagar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "kailali": {
    name: "Kailali",
    province: "Sudurpashchim Province",
    area: "3,235 km²",
    population: "780,000",
    description: "Known for its agricultural lands and cultural diversity, Kailali features diverse landscapes from Terai to hills. The district has significant agricultural and cultural activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Dhangadhi",
    altitude: "200m",
    climate: "Subtropical",
    attractions: [
      { name: "Dhangadhi", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Ghodaghodi Lake", type: "Natural", image: "/images/pokhara_lake_boat.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  },
  "doti": {
    name: "Doti",
    province: "Sudurpashchim Province",
    area: "2,025 km²",
    population: "210,000",
    description: "A hill district known for its scenic beauty and traditional villages, Doti features mountain landscapes and cultural heritage. The district has rich cultural traditions.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Dipayal",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Dipayal", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "achham": {
    name: "Achham",
    province: "Sudurpashchim Province",
    area: "1,692 km²",
    population: "260,000",
    description: "A hill district known for its scenic beauty and traditional villages, Achham features mountain landscapes and cultural heritage. The district has rich cultural traditions.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Mangalsen",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Mangalsen", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "dailekh-west": {
    name: "Dailekh",
    province: "Sudurpashchim Province",
    area: "1,502 km²",
    population: "260,000",
    description: "A hill district known for its scenic beauty and traditional villages, Dailekh features mountain landscapes and cultural heritage.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Narayan",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Narayan", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "bajura": {
    name: "Bajura",
    province: "Sudurpashchim Province",
    area: "2,188 km²",
    population: "140,000",
    description: "A remote hill district known for its traditional villages and cultural heritage, Bajura features mountain landscapes and rural beauty.",
    image: "/images/everest_mountains.png",
    headquarters: "Martadi",
    altitude: "1,600m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Martadi", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "bajhang": {
    name: "Bajhang",
    province: "Sudurpashchim Province",
    area: "2,022 km²",
    population: "200,000",
    description: "A remote hill district known for its traditional villages and cultural heritage, Bajhang features mountain landscapes and rural beauty.",
    image: "/images/everest_mountains.png",
    headquarters: "Chainpur",
    altitude: "1,500m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Chainpur", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "darchula": {
    name: "Darchula",
    province: "Sudurpashchim Province",
    area: "2,322 km²",
    population: "130,000",
    description: "A remote district known for the sacred Mount Kailash pilgrimage route and traditional villages, Darchula features high-altitude landscapes and cultural heritage.",
    image: "/images/everest_mountains.png",
    headquarters: "Darchula",
    altitude: "1,600m",
    climate: "Temperate to alpine",
    attractions: [
      { name: "Darchula Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "baitadi": {
    name: "Baitadi",
    province: "Sudurpashchim Province",
    area: "1,519 km²",
    population: "250,000",
    description: "A hill district known for its scenic beauty and traditional villages, Baitadi features mountain landscapes and cultural heritage. The district has rich cultural traditions.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Baitadi",
    altitude: "1,500m",
    climate: "Temperate",
    attractions: [
      { name: "Baitadi Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "dadeldhura": {
    name: "Dadeldhura",
    province: "Sudurpashchim Province",
    area: "1,892 km²",
    population: "150,000",
    description: "A hill district known for its scenic beauty and traditional villages, Dadeldhura features mountain landscapes and cultural heritage. The district has rich cultural traditions.",
    image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
    headquarters: "Dadeldhura",
    altitude: "1,400m",
    climate: "Temperate",
    attractions: [
      { name: "Dadeldhura Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Mountain Views", type: "Scenic", image: "/images/everest_mountains.png" }
    ]
  },
  "saptari": {
    name: "Saptari",
    province: "Madhesh Province",
    area: "1,363 km²",
    population: "640,000",
    description: "A Terai district known for its fertile agricultural lands and cultural heritage, Saptari features diverse communities and traditional villages.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Rajbiraj",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Rajbiraj", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "siraha": {
    name: "Siraha",
    province: "Madhesh Province",
    area: "1,188 km²",
    population: "630,000",
    description: "A Terai district known for its fertile agricultural lands and cultural heritage, Siraha features diverse communities and traditional villages.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Siraha",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Siraha Bazaar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "dhanusha": {
    name: "Dhanusha",
    province: "Madhesh Province",
    area: "1,180 km²",
    population: "750,000",
    description: "Known for the historic Janaki Temple and Mithila culture, Dhanusha features rich cultural heritage and traditional villages. The district has significant religious importance.",
    image: "/images/kathmandu_durbar_square.png",
    headquarters: "Janakpur",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Janaki Temple", type: "Religious", image: "/images/kathmandu_durbar_square.png" },
      { name: "Janakpur City", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Mithila Art", type: "Cultural", image: "/images/kathmandu_durbar_square.png" }
    ]
  },
  "mahottari": {
    name: "Mahottari",
    province: "Madhesh Province",
    area: "1,002 km²",
    population: "630,000",
    description: "A Terai district known for its fertile agricultural lands and cultural heritage, Mahottari features diverse communities and traditional villages.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Jaleswar",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Jaleswar", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "sarlahi": {
    name: "Sarlahi",
    province: "Madhesh Province",
    area: "1,259 km²",
    population: "770,000",
    description: "A Terai district known for its fertile agricultural lands and cultural heritage, Sarlahi features diverse communities and traditional villages.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Lalbandi",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Lalbandi", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "rautahat": {
    name: "Rautahat",
    province: "Madhesh Province",
    area: "1,126 km²",
    population: "690,000",
    description: "A Terai district known for its fertile agricultural lands and cultural heritage, Rautahat features diverse communities and traditional villages.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Gaur",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Gaur", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "bara": {
    name: "Bara",
    province: "Madhesh Province",
    area: "1,190 km²",
    population: "690,000",
    description: "A Terai district known for its fertile agricultural lands and cultural heritage, Bara features diverse communities and traditional villages. The district has proximity to India.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Kalaiya",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Kalaiya", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" },
      { name: "Agricultural Fields", type: "Agricultural", image: "/images/chitwan_rhino.png" }
    ]
  },
  "parsa": {
    name: "Parsa",
    province: "Madhesh Province",
    area: "1,353 km²",
    population: "600,000",
    description: "Known for Chitwan National Park and Birgunj industrial city, Parsa features diverse ecosystems and cultural heritage. The district has significant wildlife and industrial activities.",
    image: "/images/chitwan_rhino.png",
    headquarters: "Birgunj",
    altitude: "100m",
    climate: "Subtropical",
    attractions: [
      { name: "Birgunj", type: "Urban", image: "/images/kathmandu_durbar_square.png" },
      { name: "Chitwan National Park", type: "Nature", image: "/images/chitwan_rhino.png" },
      { name: "Traditional Villages", type: "Cultural", image: "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80" }
    ]
  }
};

export async function generateStaticParams() {
  return Object.keys(districtsData).map((slug) => ({
    slug: slug,
  }));
}

export default async function DistrictPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const district = districtsData[slug];

  if (!district) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="relative h-[60vh]">
        <Image
          src={district.image}
          alt={district.name}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 container mx-auto px-6 flex flex-col justify-end pb-16">
          <Link
            href="/provinces"
            className="inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors mb-6 w-fit"
          >
            <ArrowLeft className="h-5 w-5" />
            <span>Back to Provinces</span>
          </Link>
          <h1 className="text-5xl lg:text-6xl font-bold text-white mb-4">
            {district.name}
          </h1>
          <div className="flex items-center gap-2 text-white/90 text-lg">
            <MapPin className="h-6 w-6" />
            <span>{district.province}</span>
          </div>
        </div>
      </div>

      {/* District Details */}
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">About</h2>
              <p className="text-gray-600 text-lg leading-relaxed">
                {district.description}
              </p>
            </section>

            {/* Attractions */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Top Attractions</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {district.attractions.map((attraction, index) => (
                  <div key={index} className="group">
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-3">
                      <Image
                        src={attraction.image}
                        alt={attraction.name}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, 50vw"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium text-gray-900">
                          {attraction.type}
                        </span>
                      </div>
                    </div>
                    <h3 className="font-semibold text-gray-900">{attraction.name}</h3>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Facts */}
            <div className="bg-gray-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Facts</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="text-xs text-gray-500">Headquarters</div>
                    <div className="font-semibold text-gray-900">{district.headquarters}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="text-xs text-gray-500">Province</div>
                    <div className="font-semibold text-gray-900">{district.province}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mountain className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="text-xs text-gray-500">Area</div>
                    <div className="font-semibold text-gray-900">{district.area}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Users className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="text-xs text-gray-500">Population</div>
                    <div className="font-semibold text-gray-900">{district.population}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Mountain className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="text-xs text-gray-500">Altitude</div>
                    <div className="font-semibold text-gray-900">{district.altitude}</div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Thermometer className="h-5 w-5 text-gray-600" />
                  <div>
                    <div className="text-xs text-gray-500">Climate</div>
                    <div className="font-semibold text-gray-900">{district.climate}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
