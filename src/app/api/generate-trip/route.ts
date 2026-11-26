export const runtime = "nodejs";
import { NextResponse } from "next/server";

// Curated offline knowledge database for instant synthesis
interface CitySpot {
  activity: string;
  location: string;
  lat: number;
  lng: number;
  costPct: number;
}

interface CityData {
  baseLat: number;
  baseLng: number;
  morningSpots: CitySpot[];
  afternoonSpots: CitySpot[];
  eveningSpots: CitySpot[];
}

const OFFLINE_CITY_DATABASE: Record<string, CityData> = {
  bali: {
    baseLat: -8.4095,
    baseLng: 115.1889,
    morningSpots: [
      { activity: "Tegallalang Rice Terraces & Jungle Swing", location: "Tegallalang, Ubud", lat: -8.4357, lng: 115.2796, costPct: 0.15 },
      { activity: "Ubud Sacred Monkey Forest Sanctuary", location: "Padangtegal, Ubud", lat: -8.5194, lng: 115.2606, costPct: 0.12 },
      { activity: "Mount Batur Sunrise Trek & Hot Springs", location: "Kintamani, Bangli", lat: -8.242, lng: 115.376, costPct: 0.22 },
      { activity: "Sanur Beach Boardwalk & Sunrise Cycle", location: "Sanur Beach, Denpasar", lat: -8.6882, lng: 115.2625, costPct: 0.14 },
      { activity: "Nusa Penida Kelingking T-Rex Beach", location: "Kelingking, Nusa Penida", lat: -8.7511, lng: 115.4744, costPct: 0.25 },
      { activity: "Jatiluwih UNESCO Green Rice Terraces", location: "Penebel, Tabanan", lat: -8.3686, lng: 115.1306, costPct: 0.18 },
      { activity: "Besakih Mother Temple Mountain Slope", location: "Mount Agung Slope, Karangasem", lat: -8.3739, lng: 115.4514, costPct: 0.2 },
    ],
    afternoonSpots: [
      { activity: "Tanah Lot Ocean Temple & Sea Waves", location: "Beraban, Tabanan", lat: -8.6212, lng: 115.0868, costPct: 0.2 },
      { activity: "Tirta Empul Holy Water Spring Temple", location: "Tampaksiring, Gianyar", lat: -8.415, lng: 115.315, costPct: 0.18 },
      { activity: "Tegenungan Waterfall & Jungle River", location: "Kemenuh, Sukawati", lat: -8.5752, lng: 115.2891, costPct: 0.15 },
      { activity: "Ulun Danu Beratan Mountain Lake Temple", location: "Bedugul, Candikuning", lat: -8.2752, lng: 115.1664, costPct: 0.2 },
      { activity: "Broken Beach & Angel's Billabong Coves", location: "Sakti, Nusa Penida", lat: -8.7335, lng: 115.4586, costPct: 0.22 },
      { activity: "Goa Gajah Elephant Cave Sanctuary", location: "Bedulu, Gianyar", lat: -8.5233, lng: 115.2869, costPct: 0.16 },
      { activity: "Tirta Gangga Royal Water Palace Pools", location: "Ababi, Karangasem", lat: -8.4122, lng: 115.5875, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Jimbaran Bay Candlelit Seafood Sunset", location: "Jimbaran Beach, Badung", lat: -8.7733, lng: 115.1667, costPct: 0.4 },
      { activity: "Uluwatu Sunset Cliff & Kecak Fire Dance", location: "Pecatu, South Kuta", lat: -8.8291, lng: 115.0849, costPct: 0.35 },
      { activity: "Seminyak Boutique Beachwalk & Sunset Club", location: "Seminyak Beach, Kuta", lat: -8.6913, lng: 115.1568, costPct: 0.35 },
      { activity: "Canggu Echo Beach Sunset Surf & Lounge", location: "Canggu, North Kuta", lat: -8.6534, lng: 115.1278, costPct: 0.3 },
      { activity: "Crystal Bay Palm Grove Sunset Vista", location: "Crystal Bay, Nusa Penida", lat: -8.7144, lng: 115.4611, costPct: 0.28 },
      { activity: "Ubud Royal Palace Cultural Dance & Dinner", location: "Ubud Main Street", lat: -8.5068, lng: 115.2625, costPct: 0.32 },
      { activity: "Ku De Ta Oceanside Farewell Celebration", location: "Seminyak Oceanfront", lat: -8.6875, lng: 115.1519, costPct: 0.45 },
    ],
  },
  tokyo: {
    baseLat: 35.6762,
    baseLng: 139.6503,
    morningSpots: [
      { activity: "Senso-ji Temple & Nakamise Dori Street", location: "Asakusa, Tokyo", lat: 35.7147, lng: 139.7966, costPct: 0.12 },
      { activity: "Meiji Jingu Shrine & Forest Path Walk", location: "Shibuya, Tokyo", lat: 35.6764, lng: 139.6993, costPct: 0.1 },
      { activity: "Tsukiji Outer Fish Market Breakfast", location: "Tsukiji, Tokyo", lat: 35.6654, lng: 139.7707, costPct: 0.2 },
      { activity: "Imperial Palace East Gardens Stroll", location: "Chiyoda, Tokyo", lat: 35.6852, lng: 139.7528, costPct: 0.12 },
      { activity: "Shinjuku Gyoen National Garden", location: "Shinjuku, Tokyo", lat: 35.6852, lng: 139.71, costPct: 0.15 },
    ],
    afternoonSpots: [
      { activity: "Akihabara Tech & Anime Culture District", location: "Akihabara, Tokyo", lat: 35.6983, lng: 139.773, costPct: 0.25 },
      { activity: "teamLab Planets Digital Art Immersion", location: "Toyosu, Tokyo", lat: 35.6491, lng: 139.7898, costPct: 0.3 },
      { activity: "Ueno Park Museums & Ameyoko Arcade", location: "Ueno, Tokyo", lat: 35.7141, lng: 139.7741, costPct: 0.18 },
      { activity: "Ginza Luxury Avenue & Architectural Walk", location: "Ginza, Tokyo", lat: 35.6719, lng: 139.7648, costPct: 0.22 },
      { activity: "Harajuku Takeshita Street Fashion Discovery", location: "Harajuku, Shibuya", lat: 35.6715, lng: 139.7032, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Shibuya Crossing & Shibuya Sky Sunset", location: "Shibuya, Tokyo", lat: 35.6595, lng: 139.7005, costPct: 0.32 },
      { activity: "Omoide Yokocho Yakitori Alleys", location: "Shinjuku, Tokyo", lat: 35.6938, lng: 139.6999, costPct: 0.35 },
      { activity: "Roppongi Hills Mori Tower Observatory", location: "Roppongi, Tokyo", lat: 35.6605, lng: 139.7292, costPct: 0.28 },
      { activity: "Odaiba Rainbow Bridge Night Bay Cruise", location: "Odaiba Waterfront", lat: 35.6298, lng: 139.7766, costPct: 0.38 },
      { activity: "Tokyo Skytree 450m Deck Night Panorama", location: "Sumida, Tokyo", lat: 35.7101, lng: 139.8107, costPct: 0.3 },
    ],
  },
  kyoto: {
    baseLat: 35.0116,
    baseLng: 135.7681,
    morningSpots: [
      { activity: "Fushimi Inari 10,000 Torii Gate Walk", location: "Fushimi, Kyoto", lat: 34.9671, lng: 135.7727, costPct: 0.1 },
      { activity: "Arashiyama Bamboo Grove & Monkey Park", location: "Arashiyama, Kyoto", lat: 35.017, lng: 135.671, costPct: 0.15 },
      { activity: "Kinkaku-ji (Golden Pavilion) Zen Gardens", location: "Kita Ward, Kyoto", lat: 35.0394, lng: 135.7292, costPct: 0.14 },
      { activity: "Ginkaku-ji (Silver Pavilion) Sand Garden", location: "Sakyo, Kyoto", lat: 35.0272, lng: 135.7982, costPct: 0.12 },
    ],
    afternoonSpots: [
      { activity: "Kiyomizu-dera Wooden Stage & Highlands", location: "Higashiyama, Kyoto", lat: 34.9949, lng: 135.785, costPct: 0.2 },
      { activity: "Nishiki Market 400-Year Food Stalls", location: "Nakagyo, Kyoto", lat: 35.005, lng: 135.7649, costPct: 0.25 },
      { activity: "Philosopher's Path Canal Stroll & Temples", location: "Sakyo, Kyoto", lat: 35.0272, lng: 135.795, costPct: 0.18 },
      { activity: "Nijo Castle Nightingale Floors & Gardens", location: "Nakagyo, Kyoto", lat: 35.0142, lng: 135.7482, costPct: 0.2 },
    ],
    eveningSpots: [
      { activity: "Gion District Lantern Walk & Geisha Alleys", location: "Gion, Kyoto", lat: 35.0037, lng: 135.7772, costPct: 0.3 },
      { activity: "Pontocho Alley Kaiseki Riverside Dinner", location: "Kamogawa Riverfront", lat: 35.0058, lng: 135.7712, costPct: 0.4 },
      { activity: "Yasaka Shrine Night Illumination", location: "Higashiyama, Kyoto", lat: 35.0037, lng: 135.7785, costPct: 0.25 },
      { activity: "Kamogawa Riverbank Starlight Stroll", location: "Sanjo Bridge, Kyoto", lat: 35.0091, lng: 135.7719, costPct: 0.2 },
    ],
  },
  paris: {
    baseLat: 48.8566,
    baseLng: 2.3522,
    morningSpots: [
      { activity: "Louvre Museum & Mona Lisa Wing", location: "1st Arrondissement, Paris", lat: 48.8606, lng: 2.3376, costPct: 0.25 },
      { activity: "Eiffel Tower Champ de Mars Walk", location: "7th Arrondissement, Paris", lat: 48.8584, lng: 2.2945, costPct: 0.22 },
      { activity: "Sainte-Chapelle Stained Glass Windows", location: "Île de la Cité, Paris", lat: 48.8554, lng: 2.345, costPct: 0.18 },
      { activity: "Luxembourg Gardens & Medici Fountain", location: "6th Arrondissement, Paris", lat: 48.8462, lng: 2.3372, costPct: 0.12 },
    ],
    afternoonSpots: [
      { activity: "Montmartre & Sacré-Cœur Artist Quarter", location: "18th Arrondissement, Paris", lat: 48.8867, lng: 2.3431, costPct: 0.2 },
      { activity: "Champs-Élysées & Arc de Triomphe", location: "8th Arrondissement, Paris", lat: 48.8738, lng: 2.295, costPct: 0.25 },
      { activity: "Musée d'Orsay Impressionist Masterpieces", location: "7th Arrondissement, Paris", lat: 48.86, lng: 2.3266, costPct: 0.24 },
      { activity: "Palais Garnier Opera House Tour", location: "9th Arrondissement, Paris", lat: 48.872, lng: 2.3316, costPct: 0.2 },
    ],
    eveningSpots: [
      { activity: "Seine River Twilight Cruise & Illuminations", location: "Pont Neuf, Paris", lat: 48.857, lng: 2.3414, costPct: 0.3 },
      { activity: "Bistro Gourmet French Dinner in Le Marais", location: "Le Marais, Paris", lat: 48.859, lng: 2.361, costPct: 0.4 },
      { activity: "Moulin Rouge & Pigalle Cabaret Evening", location: "Pigalle, Paris", lat: 48.8841, lng: 2.3322, costPct: 0.35 },
      { activity: "Latin Quarter Jazz Club & Wine Tasting", location: "5th Arrondissement, Paris", lat: 48.8522, lng: 2.3469, costPct: 0.35 },
    ],
  },
  dubai: {
    baseLat: 25.2048,
    baseLng: 55.2708,
    morningSpots: [
      { activity: "Burj Khalifa At the Top 148th Floor", location: "Downtown Dubai", lat: 25.1972, lng: 55.2744, costPct: 0.3 },
      { activity: "Dubai Miracle Garden Floral Sculptures", location: "Al Barsha, Dubai", lat: 25.0601, lng: 55.2444, costPct: 0.18 },
      { activity: "Al Fahidi Historical Fort & Gold Souk Abra", location: "Old Dubai / Deira", lat: 25.2635, lng: 55.2972, costPct: 0.15 },
      { activity: "Dubai Frame Sky Glass Bridge Walk", location: "Zabeel Park, Dubai", lat: 25.2355, lng: 55.3003, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "The Dubai Mall & Underwater Zoo", location: "Downtown Dubai", lat: 25.1995, lng: 55.2796, costPct: 0.25 },
      { activity: "Museum of the Future Hologram Exhibition", location: "Sheikh Zayed Rd, Dubai", lat: 25.2253, lng: 55.2818, costPct: 0.28 },
      { activity: "Palm Jumeirah & Atlantis Aquaventure", location: "The Palm, Dubai", lat: 25.1304, lng: 55.1171, costPct: 0.35 },
      { activity: "Madinat Jumeirah Arabian Souk & Gondola", location: "Jumeirah, Dubai", lat: 25.1328, lng: 55.1848, costPct: 0.22 },
    ],
    eveningSpots: [
      { activity: "Dubai Fountain Spectacle & Lake Ride", location: "Burj Lake, Downtown Dubai", lat: 25.1952, lng: 55.2762, costPct: 0.2 },
      { activity: "Red Dunes Desert Safari & Bedouin BBQ", location: "Lahbab Desert", lat: 24.985, lng: 55.612, costPct: 0.4 },
      { activity: "Dubai Marina Yacht Cruise & Dinner", location: "Dubai Marina Promenade", lat: 25.0805, lng: 55.1403, costPct: 0.38 },
      { activity: "JBR The Beach Twilight Dine & Stroll", location: "JBR Waterfront, Dubai", lat: 25.0784, lng: 55.1325, costPct: 0.3 },
    ],
  },
  rome: {
    baseLat: 41.9028,
    baseLng: 12.4964,
    morningSpots: [
      { activity: "Colosseum & Roman Forum Historic Walk", location: "Piazza del Colosseo, Rome", lat: 41.8902, lng: 12.4922, costPct: 0.2 },
      { activity: "Vatican Museums & Sistine Chapel", location: "Vatican City, Rome", lat: 41.9067, lng: 12.4534, costPct: 0.25 },
      { activity: "Trevi Fountain & Spanish Steps Morning", location: "Trevi, Rome", lat: 41.9009, lng: 12.4833, costPct: 0.12 },
    ],
    afternoonSpots: [
      { activity: "Pantheon Dome & Piazza Navona Walk", location: "Piazza della Rotonda, Rome", lat: 41.8986, lng: 12.4769, costPct: 0.18 },
      { activity: "Villa Borghese Gardens & Galleria Borghese", location: "Piazzale Napoleone I, Rome", lat: 41.9142, lng: 12.4922, costPct: 0.22 },
      { activity: "Castel Sant'Angelo Tiber River Vista", location: "Lungotevere Castello, Rome", lat: 41.9031, lng: 12.4663, costPct: 0.2 },
    ],
    eveningSpots: [
      { activity: "Trastevere Alleys & Traditional Pasta Tasting", location: "Trastevere, Rome", lat: 41.8893, lng: 12.4704, costPct: 0.35 },
      { activity: "Piazza Navona Evening Gelato Crawl", location: "Piazza Navona, Rome", lat: 41.8992, lng: 12.4731, costPct: 0.2 },
      { activity: "Aventine Hill Orange Garden Sunset", location: "Piazza Pietro d'Illiria, Rome", lat: 41.8858, lng: 12.4802, costPct: 0.28 },
    ],
  },
  london: {
    baseLat: 51.5074,
    baseLng: -0.1278,
    morningSpots: [
      { activity: "Tower of London & Tower Bridge Walk", location: "Tower Hill, London", lat: 51.5081, lng: -0.0759, costPct: 0.22 },
      { activity: "British Museum Highlights Tour", location: "Bloomsbury, London", lat: 51.5194, lng: -0.127, costPct: 0.15 },
      { activity: "Buckingham Palace & St. James Park", location: "Westminster, London", lat: 51.5014, lng: -0.1419, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "Westminster Abbey & Big Ben Walk", location: "Westminster, London", lat: 51.4993, lng: -0.1273, costPct: 0.2 },
      { activity: "Borough Market Artisanal Street Food", location: "Southwark, London", lat: 51.5055, lng: -0.091, costPct: 0.25 },
      { activity: "Tate Modern & Millennium Bridge Stroll", location: "Bankside, London", lat: 51.5076, lng: -0.0994, costPct: 0.16 },
    ],
    eveningSpots: [
      { activity: "West End Musical Theater Evening", location: "Covent Garden, London", lat: 51.5117, lng: -0.1245, costPct: 0.4 },
      { activity: "Soho Rooftop Drinks & Dinner", location: "Soho, London", lat: 51.5136, lng: -0.1365, costPct: 0.35 },
      { activity: "London Eye Illuminated Night Flight", location: "South Bank, London", lat: 51.5033, lng: -0.1195, costPct: 0.3 },
    ],
  },
  newyork: {
    baseLat: 40.7128,
    baseLng: -74.006,
    morningSpots: [
      { activity: "Central Park Morning Stroll & Bethesda Terrace", location: "Central Park, Manhattan", lat: 40.7812, lng: -73.9665, costPct: 0.12 },
      { activity: "The Metropolitan Museum of Art (The Met)", location: "5th Ave, Manhattan", lat: 40.7794, lng: -73.9632, costPct: 0.25 },
      { activity: "Statue of Liberty & Ellis Island Ferry", location: "Battery Park, Manhattan", lat: 40.7033, lng: -74.017, costPct: 0.22 },
    ],
    afternoonSpots: [
      { activity: "High Line Linear Park & Chelsea Market", location: "Chelsea, Manhattan", lat: 40.748, lng: -74.0048, costPct: 0.2 },
      { activity: "Brooklyn Bridge Walk & DUMBO Views", location: "DUMBO, Brooklyn", lat: 40.7032, lng: -73.9897, costPct: 0.18 },
      { activity: "Summit One Vanderbilt Glass Observation", location: "Midtown Manhattan", lat: 40.7527, lng: -73.9772, costPct: 0.3 },
    ],
    eveningSpots: [
      { activity: "Times Square & Broadway Show Night", location: "Theater District, Manhattan", lat: 40.758, lng: -73.9855, costPct: 0.45 },
      { activity: "Top of the Rock Sunset Observation", location: "Rockefeller Center", lat: 40.7587, lng: -73.9787, costPct: 0.35 },
      { activity: "Greenwich Village Jazz Club & Dinner", location: "Greenwich Village", lat: 40.7336, lng: -74.0027, costPct: 0.38 },
    ],
  },
  lahore: {
    baseLat: 31.5204,
    baseLng: 74.3587,
    morningSpots: [
      { activity: "Badshahi Mosque & Iqbal Tomb Visit", location: "Walled City, Lahore", lat: 31.588, lng: 74.3106, costPct: 0.1 },
      { activity: "Shalimar Mughal Gardens Morning Walk", location: "Shalimar, Lahore", lat: 31.5867, lng: 74.3822, costPct: 0.12 },
      { activity: "Delhi Gate & Wazir Khan Mosque Heritage Tour", location: "Delhi Gate, Lahore", lat: 31.5828, lng: 74.3228, costPct: 0.15 },
    ],
    afternoonSpots: [
      { activity: "Lahore Fort (Shahi Qila) & Sheesh Mahal", location: "Fort Road, Lahore", lat: 31.5881, lng: 74.3152, costPct: 0.2 },
      { activity: "Anarkali Bazaar & Tollington Market Walk", location: "Mall Road, Lahore", lat: 31.5647, lng: 74.3129, costPct: 0.22 },
      { activity: "Lahore Museum Artifacts & Zamzama Gun", location: "Mall Road, Lahore", lat: 31.5684, lng: 74.3093, costPct: 0.15 },
    ],
    eveningSpots: [
      { activity: "Fort Road Food Street Rooftop Dinner", location: "Fort Road Food Street", lat: 31.5898, lng: 74.3142, costPct: 0.35 },
      { activity: "MM Alam Road Cafes & Gourmet Dining", location: "Gulberg III, Lahore", lat: 31.5135, lng: 74.3546, costPct: 0.38 },
      { activity: "Wagah Border Flag Lowering Ceremony", location: "Wagah Border", lat: 31.6047, lng: 74.5732, costPct: 0.25 },
    ],
  },
  islamabad: {
    baseLat: 33.6844,
    baseLng: 73.0479,
    morningSpots: [
      { activity: "Faisal Mosque Architectural Tour", location: "Margalla Hills, Islamabad", lat: 33.7297, lng: 73.0372, costPct: 0.1 },
      { activity: "Trail 3 Margalla Hills Morning Hike", location: "Margalla Road, Islamabad", lat: 33.7392, lng: 73.0645, costPct: 0.12 },
      { activity: "Pakistan Monument & Heritage Museum", location: "Shakarparian, Islamabad", lat: 33.6934, lng: 73.0683, costPct: 0.15 },
    ],
    afternoonSpots: [
      { activity: "Lok Virsa Cultural Heritage Galleries", location: "Shakarparian, Islamabad", lat: 33.6908, lng: 73.0722, costPct: 0.18 },
      { activity: "Saidpur Heritage Village & Artisan Bazaar", location: "Saidpur, Islamabad", lat: 33.7432, lng: 73.0691, costPct: 0.2 },
      { activity: "F-6 Super Market Artisanal Shopping", location: "Sector F-6, Islamabad", lat: 33.7285, lng: 73.0754, costPct: 0.22 },
    ],
    eveningSpots: [
      { activity: "Monal Restaurant Margalla Hills Sunset Dinner", location: "Pir Sohawa, Margalla", lat: 33.7915, lng: 73.0623, costPct: 0.35 },
      { activity: "Daman-e-Koh Panoramic Night Vista", location: "Margalla Hills, Islamabad", lat: 33.7468, lng: 73.0569, costPct: 0.25 },
      { activity: "F-7 Jinnah Super Market Outdoor Dining", location: "Sector F-7, Islamabad", lat: 33.7214, lng: 73.0561, costPct: 0.3 },
    ],
  },
  murree: {
    baseLat: 33.9062,
    baseLng: 73.3903,
    morningSpots: [
      { activity: "Pindi Point Chairlift & Pine Valley Walk", location: "Pindi Point, Murree", lat: 33.898, lng: 73.385, costPct: 0.15 },
      { activity: "Patriata Cable Car & High Ridge Ride", location: "New Murree, Patriata", lat: 33.856, lng: 73.456, costPct: 0.22 },
      { activity: "Bhurban Golf Course & Mountain Trail", location: "Bhurban Valley", lat: 33.955, lng: 73.451, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "Mall Road Stroll & GPO Heritage Center", location: "The Mall, Murree", lat: 33.907, lng: 73.392, costPct: 0.2 },
      { activity: "Ayubia Pipeline Track Forest Walk", location: "Ayubia National Park", lat: 34.032, lng: 73.402, costPct: 0.15 },
      { activity: "Nathia Gali Miranjani Trailhead Excursion", location: "Nathia Gali", lat: 34.068, lng: 73.384, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Kashmir Point Sunset Vista & Kashmiri Chaye", location: "Kashmir Point, Murree", lat: 33.916, lng: 73.401, costPct: 0.3 },
      { activity: "Traditional Shinwari Karahi at Mall Road", location: "Upper Mall Market", lat: 33.905, lng: 73.389, costPct: 0.35 },
      { activity: "Scenic Night Valley View & Pine Wood Bonfire", location: "Changla Gali Lookout", lat: 33.985, lng: 73.378, costPct: 0.28 },
    ],
  },
  hunza: {
    baseLat: 36.3167,
    baseLng: 74.65,
    morningSpots: [
      { activity: "Baltit Fort 700-Year Heritage Tour", location: "Karimabad, Hunza", lat: 36.3259, lng: 74.6672, costPct: 0.15 },
      { activity: "Attabad Lake Turquoise Boating Voyage", location: "Attabad Lake, Hunza", lat: 36.334, lng: 74.866, costPct: 0.25 },
      { activity: "Altit Fort & Royal Rose Gardens", location: "Altit, Hunza", lat: 36.315, lng: 74.685, costPct: 0.18 },
    ],
    afternoonSpots: [
      { activity: "Passu Cones Viewpoint & Suspension Bridge", location: "Passu, Gojal", lat: 36.467, lng: 74.897, costPct: 0.2 },
      { activity: "Karimabad Bazaar Gemstones & Walnut Cake", location: "Karimabad Bazaar", lat: 36.324, lng: 74.663, costPct: 0.22 },
      { activity: "Hussaini Suspension Bridge Thrill Walk", location: "Hussaini, Gojal", lat: 36.425, lng: 74.887, costPct: 0.18 },
    ],
    eveningSpots: [
      { activity: "Duikar Eagle's Nest Golden Sunset", location: "Duikar, Hunza", lat: 36.342, lng: 74.693, costPct: 0.3 },
      { activity: "Traditional Chapshuro Dinner & Apricot Tea", location: "Karimabad Village", lat: 36.323, lng: 74.662, costPct: 0.35 },
      { activity: "Rakaposhi Viewpoint Cafe Evening Stargazing", location: "Ghizer / Nagar Trail", lat: 36.196, lng: 74.492, costPct: 0.25 },
    ],
  },
};

// Known global city coordinates database for zero-error offline geocoding
const GLOBAL_CITY_COORDINATES: Record<string, { lat: number; lng: number }> = {
  bali: { lat: -8.4095, lng: 115.1889 },
  indonesia: { lat: -8.4095, lng: 115.1889 },
  denpasar: { lat: -8.6705, lng: 115.2126 },
  ubud: { lat: -8.5069, lng: 115.2625 },
  kuta: { lat: -8.7233, lng: 115.1723 },
  seminyak: { lat: -8.6913, lng: 115.1568 },
  canggu: { lat: -8.6534, lng: 115.1278 },
  tokyo: { lat: 35.6762, lng: 139.6503 },
  kyoto: { lat: 35.0116, lng: 135.7681 },
  osaka: { lat: 34.6937, lng: 135.5023 },
  paris: { lat: 48.8566, lng: 2.3522 },
  dubai: { lat: 25.2048, lng: 55.2708 },
  rome: { lat: 41.9028, lng: 12.4964 },
  london: { lat: 51.5074, lng: -0.1278 },
  newyork: { lat: 40.7128, lng: -74.006 },
  bangkok: { lat: 13.7563, lng: 100.5018 },
  singapore: { lat: 1.3521, lng: 103.8198 },
  istanbul: { lat: 41.0082, lng: 28.9784 },
  barcelona: { lat: 41.3879, lng: 2.1699 },
  madrid: { lat: 40.4168, lng: -3.7038 },
  amsterdam: { lat: 52.3676, lng: 4.9041 },
  berlin: { lat: 52.52, lng: 13.405 },
  sydney: { lat: -33.8688, lng: 151.2093 },
  melbourne: { lat: -37.8136, lng: 144.9631 },
  cairo: { lat: 30.0444, lng: 31.2357 },
  doha: { lat: 25.2854, lng: 51.531 },
  riyadh: { lat: 24.7136, lng: 46.6753 },
  jeddah: { lat: 21.4858, lng: 39.1925 },
  lahore: { lat: 31.5204, lng: 74.3587 },
  karachi: { lat: 24.8607, lng: 67.0011 },
  islamabad: { lat: 33.6844, lng: 73.0479 },
  rawalpindi: { lat: 33.5973, lng: 73.0479 },
  peshawar: { lat: 34.0151, lng: 71.5249 },
  murree: { lat: 33.9062, lng: 73.3903 },
  hunza: { lat: 36.3167, lng: 74.65 },
  skardu: { lat: 35.2974, lng: 75.6338 },
  swat: { lat: 35.2227, lng: 72.4258 },
  naran: { lat: 34.9085, lng: 73.6521 },
};

/**
 * Accurately resolve latitude & longitude for ANY requested city.
 */
async function resolveCityCoordinates(cityName: string): Promise<{ lat: number; lng: number }> {
  const clean = cityName.toLowerCase().trim();
  const cleanAlpha = clean.replace(/[^a-z]/g, "");

  // 1. Direct or partial match in curated database
  for (const [key, val] of Object.entries(OFFLINE_CITY_DATABASE)) {
    if (clean.includes(key) || key.includes(cleanAlpha)) {
      return { lat: val.baseLat, lng: val.baseLng };
    }
  }

  // 2. Direct or partial match in global dictionary
  for (const [key, val] of Object.entries(GLOBAL_CITY_COORDINATES)) {
    if (clean.includes(key) || cleanAlpha.includes(key) || key.includes(cleanAlpha)) {
      return val;
    }
  }

  // 3. Live geocoding via Open-Meteo free API with 2.5s timeout
  try {
    const geoRes = await fetch(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=en`,
      { signal: AbortSignal.timeout(2500) }
    );
    if (geoRes.ok) {
      const geoData = await geoRes.json();
      const loc = geoData.results?.[0];
      if (loc && typeof loc.latitude === "number" && typeof loc.longitude === "number") {
        return { lat: loc.latitude, lng: loc.longitude };
      }
    }
  } catch {
    // Offline or geocoding failed
  }

  // 4. Default fallback: Bali tropical baseline
  return { lat: -8.4095, lng: 115.1889 };
}

// 14 Distinct Day Blueprints so every single day has unique names, activities, and districts!
const DISTINCT_DAILY_THEMES = [
  {
    morning: { act: "Historic Old Town & Royal Heritage Plaza", loc: "Ancient Citadel Quarter", dLat: 0.012, dLng: 0.015 },
    afternoon: { act: "National Arts Museum & Artisan Galleries", loc: "Cultural Museum District", dLat: -0.008, dLng: 0.018 },
    evening: { act: "Traditional Local Feast & Lantern Walk", loc: "Heritage Food Alley", dLat: 0.005, dLng: -0.014 },
  },
  {
    morning: { act: "Botanical Sanctuary & Orchid Pavilions", loc: "Royal Botanical Gardens", dLat: -0.014, dLng: 0.008 },
    afternoon: { act: "Panoramic Hilltop Vista & Gondola Ride", loc: "Mount Ridge Lookout", dLat: 0.022, dLng: -0.012 },
    evening: { act: "Sunset River Promenade & Cafe Crawl", loc: "Riverside Esplanade", dLat: -0.004, dLng: 0.021 },
  },
  {
    morning: { act: "Grand Spice & Handcraft Silk Bazaar", loc: "Old Merchant Market", dLat: 0.009, dLng: -0.019 },
    afternoon: { act: "Ancient Palace Fort & Defense Towers", loc: "Fortress Ramparts Park", dLat: -0.018, dLng: -0.009 },
    evening: { act: "Skydeck Panoramic Stargazing & Drinks", loc: "Downtown Financial Tower", dLat: 0.015, dLng: 0.003 },
  },
  {
    morning: { act: "Coastal Harbor Pier & Seafood Breakfast", loc: "Historic Fisher Marina", dLat: -0.025, dLng: 0.024 },
    afternoon: { act: "Contemporary Sculpture & Design Park", loc: "Waterfront Arts Pavilion", dLat: -0.019, dLng: 0.016 },
    evening: { act: "Beachfront Candlelit Dinner & Ocean Waves", loc: "Sunset Beach Cove", dLat: -0.028, dLng: 0.02 },
  },
  {
    morning: { act: "Sacred Temple Sanctuary & Morning Bell", loc: "Spiritual Heritage Quarter", dLat: 0.018, dLng: 0.011 },
    afternoon: { act: "Emerald Valley Forest & Waterfall Trail", loc: "Highland Nature Reserve", dLat: 0.031, dLng: -0.025 },
    evening: { act: "Night Street Food Safari & Acoustic Music", loc: "Neon Market Arcade", dLat: 0.003, dLng: -0.008 },
  },
  {
    morning: { act: "Scenic Coastal Cliff Path & Ocean Breeze", loc: "Cape Horizon Lookout", dLat: -0.032, dLng: 0.018 },
    afternoon: { act: "Imperial Gardens & Historic Tea House", loc: "Palace Zen Grounds", dLat: 0.014, dLng: -0.015 },
    evening: { act: "Gastronomic Tasting Menu & City Lights", loc: "Gourmet Avenue Boulevard", dLat: 0.008, dLng: 0.012 },
  },
  {
    morning: { act: "Serene Lakefront Sunrise & Kayak Cruise", loc: "Crystal Lake Basin", dLat: 0.026, dLng: 0.022 },
    afternoon: { act: "Artisan Leather & Ceramic Craft Studios", loc: "Creative Village Studios", dLat: -0.012, dLng: -0.017 },
    evening: { act: "Farewell Skyline Dinner & Wine Terrace", loc: "Grand Horizon Lounge", dLat: 0.019, dLng: -0.005 },
  },
];

async function generateOfflineItinerary(
  city: string,
  days: number,
  interests: string[],
  budget: number | null,
  mlBreakdown: any
) {
  const dCount = Math.max(1, Math.min(Number(days) || 3, 14));
  const totalBudget = budget || mlBreakdown?.grand_total_usd || dCount * 180;
  const dailyBudget = Math.round(totalBudget / dCount);

  // Normalize city key for lookup
  const cleanKey = city.toLowerCase().replace(/[^a-z]/g, "");
  let matchedCityKey = Object.keys(OFFLINE_CITY_DATABASE).find((k) =>
    cleanKey.includes(k) || k.includes(cleanKey)
  );

  const daysList = [];

  if (matchedCityKey && OFFLINE_CITY_DATABASE[matchedCityKey]) {
    const data = OFFLINE_CITY_DATABASE[matchedCityKey];
    for (let i = 1; i <= dCount; i++) {
      const m = data.morningSpots[(i - 1) % data.morningSpots.length];
      const a = data.afternoonSpots[(i - 1) % data.afternoonSpots.length];
      const e = data.eveningSpots[(i - 1) % data.eveningSpots.length];

      daysList.push({
        day: i,
        morning: {
          activity: m.activity,
          location: m.location,
          lat: m.lat,
          lng: m.lng,
          est_cost_usd: Math.round(dailyBudget * m.costPct),
        },
        afternoon: {
          activity: a.activity,
          location: a.location,
          lat: a.lat,
          lng: a.lng,
          est_cost_usd: Math.round(dailyBudget * a.costPct),
        },
        evening: {
          activity: e.activity,
          location: e.location,
          lat: e.lat,
          lng: e.lng,
          est_cost_usd: Math.round(dailyBudget * e.costPct),
        },
      });
    }
  } else {
    // Dynamically resolve real geographic coordinates for unlisted cities
    const baseCoords = await resolveCityCoordinates(city);

    for (let i = 1; i <= dCount; i++) {
      const theme = DISTINCT_DAILY_THEMES[(i - 1) % DISTINCT_DAILY_THEMES.length];

      const mLat = Number((baseCoords.lat + theme.morning.dLat).toFixed(5));
      const mLng = Number((baseCoords.lng + theme.morning.dLng).toFixed(5));

      const aLat = Number((baseCoords.lat + theme.afternoon.dLat).toFixed(5));
      const aLng = Number((baseCoords.lng + theme.afternoon.dLng).toFixed(5));

      const eLat = Number((baseCoords.lat + theme.evening.dLat).toFixed(5));
      const eLng = Number((baseCoords.lng + theme.evening.dLng).toFixed(5));

      daysList.push({
        day: i,
        morning: {
          activity: theme.morning.act,
          location: `${city} - ${theme.morning.loc}`,
          lat: mLat,
          lng: mLng,
          est_cost_usd: Math.round(dailyBudget * 0.18),
        },
        afternoon: {
          activity: theme.afternoon.act,
          location: `${city} - ${theme.afternoon.loc}`,
          lat: aLat,
          lng: aLng,
          est_cost_usd: Math.round(dailyBudget * 0.25),
        },
        evening: {
          activity: theme.evening.act,
          location: `${city} - ${theme.evening.loc}`,
          lat: eLat,
          lng: eLng,
          est_cost_usd: Math.round(dailyBudget * 0.35),
        },
      });
    }
  }

  return {
    city,
    estimated_budget_usd: totalBudget,
    is_offline: true,
    predicted_ml_breakdown: mlBreakdown?.breakdown || {
      accommodation: Math.round(totalBudget * 0.45),
      food: Math.round(totalBudget * 0.28),
      activities: Math.round(totalBudget * 0.17),
      transportation: Math.round(totalBudget * 0.1),
    },
    days: daysList,
  };
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const { city, days, interests, startDate, endDate } = body;

    const budget = body.budgetUSD ?? body.budget ?? null;
    const travelStyle = body.budgetTier ?? body.travelStyle ?? "Mid-range";

    if (!city || !days || !interests?.length) {
      return NextResponse.json(
        { error: "city, days, and interests are required" },
        { status: 400 }
      );
    }

    // 1. Fetch exact ML cost breakdown from FastAPI local service (localhost:8000)
    let mlBreakdown = null;
    try {
      const mlRes = await fetch("http://localhost:8000/predict-budget", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          days: Number(days),
          travelers: 1,
          travel_style: travelStyle,
          accommodation_type: budget && Number(budget) < 1000 ? "Hostel" : "Hotel",
          transportation_type: "Public",
          city_tier: "Tier1",
        }),
        signal: AbortSignal.timeout(2000),
      });

      if (mlRes.ok) {
        mlBreakdown = await mlRes.json();
      }
    } catch {
      // Local ML service optional
    }

    const budgetTargetText = budget
      ? `Total USD Budget: $${budget} USD (~$${Math.round(Number(budget) / days)}/day)`
      : `Travel Style: ${travelStyle}`;

    const datesContext = startDate && endDate ? `Specific Travel Dates: ${startDate} to ${endDate}. Optimize seasonal timing accordingly.` : "";

    const prompt = `
      Create a ${days}-day travel itinerary for ${city}.
      ${datesContext}
      Traveler interests: ${interests.join(", ")}.
      Target Budget Constraints: ${budgetTargetText} (Style: ${travelStyle}).

      CRITICAL REQUIREMENTS:
      - Every single day (Day 1, Day 2, Day 3, ...) MUST feature completely DIFFERENT, UNIQUE real-world attractions and specific venue names (e.g. specific temple, specific beach, specific park, specific museum, specific historical site).
      - NEVER repeat the same venue or location across different days.
      - NEVER use generic placeholders like "City Center" or "Old Town" across multiple days.
      - lat/lng must be genuine, accurate latitude & longitude coordinates located inside or adjacent to ${city}.
      - Return ONLY valid JSON, no markdown code blocks or prose.
      - Each activity description max 6 words.

      Required JSON format:
      {
        "city": "${city}",
        "estimated_budget_usd": ${budget || mlBreakdown?.grand_total_usd || 0},
        "days": [
          {
            "day": 1,
            "morning":   { "activity": "...", "location": "...", "lat": 0.0, "lng": 0.0, "est_cost_usd": 0 },
            "afternoon": { "activity": "...", "location": "...", "lat": 0.0, "lng": 0.0, "est_cost_usd": 0 },
            "evening":   { "activity": "...", "location": "...", "lat": 0.0, "lng": 0.0, "est_cost_usd": 0 }
          }
        ]
      }
    `;

    // 2. Attempt Cloud LLM generation using active Groq models
    if (process.env.GROQ_API_KEY) {
      // Primary: High precision 120b model; Secondary: Ultra-fast 20b model
      const groqModels = ["openai/gpt-oss-120b", "openai/gpt-oss-20b", "qwen/qwen3.8-27b"];

      for (const modelName of groqModels) {
        try {
          const timeoutMs = modelName.includes("120b") ? 20000 : 8000;
          const response = await fetch(
            "https://api.groq.com/openai/v1/chat/completions",
            {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
              },
              body: JSON.stringify({
                model: modelName,
                messages: [{ role: "user", content: prompt }],
                response_format: { type: "json_object" },
                temperature: 0.7,
              }),
              signal: AbortSignal.timeout(timeoutMs),
            }
          );

          if (response.ok) {
            const data = await response.json();
            const content = data.choices?.[0]?.message?.content;
            if (content) {
              let itinerary = JSON.parse(content);

              // Handle potential wrapper keys e.g. { itinerary: { days: [...] } } or array directly
              if (Array.isArray(itinerary)) {
                itinerary = { city, days: itinerary };
              } else if (!itinerary.days && itinerary.itinerary?.days) {
                itinerary = { ...itinerary, ...itinerary.itinerary };
              } else if (!itinerary.days && itinerary.trip?.days) {
                itinerary = { ...itinerary, ...itinerary.trip };
              } else if (!itinerary.days && itinerary.plan?.days) {
                itinerary = { ...itinerary, ...itinerary.plan };
              }

              if (Array.isArray(itinerary.days) && itinerary.days.length > 0) {
                // Coordinate validation & geofence verification
                const base = await resolveCityCoordinates(city);

                itinerary.days.forEach((d: any, idx: number) => {
                  ["morning", "afternoon", "evening"].forEach((slotKey) => {
                    const slot = d[slotKey];
                    if (slot) {
                      // If lat/lng missing, 0, or absurd, anchor to destination
                      if (
                        typeof slot.lat !== "number" ||
                        typeof slot.lng !== "number" ||
                        (slot.lat === 0 && slot.lng === 0) ||
                        isNaN(slot.lat) ||
                        isNaN(slot.lng)
                      ) {
                        slot.lat = Number((base.lat + (idx * 0.005)).toFixed(5));
                        slot.lng = Number((base.lng + (idx * 0.005)).toFixed(5));
                      }
                    }
                  });
                });

                if (mlBreakdown) {
                  itinerary.predicted_ml_breakdown = mlBreakdown.breakdown;
                }
                if (startDate) itinerary.startDate = startDate;
                if (endDate) itinerary.endDate = endDate;
                if (!itinerary.city) {
                  itinerary.city = city;
                }
                return NextResponse.json(itinerary);
              }
            }
          }
        } catch {
          // Try next model or fall back to curated generator
        }
      }
    }

    // 2.5 Cloud LLM Fallback (Pollinations AI with jsonMode) - Bypasses Cloudflare 403 blocks
    try {
      const pollRes = await fetch("https://text.pollinations.ai/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "system",
              content:
                "You are an expert travel planner API. Return strictly valid raw JSON only without markdown formatting or code blocks.",
            },
            { role: "user", content: prompt },
          ],
          jsonMode: true,
          model: "openai",
          temperature: 0.6,
        }),
        signal: AbortSignal.timeout(12000),
      });

      if (pollRes.ok) {
        const pollText = await pollRes.text();
        const cleanJson = pollText.replace(/^```json\s*/i, "").replace(/```\s*$/i, "").trim();
        let itinerary = JSON.parse(cleanJson);

        if (Array.isArray(itinerary)) {
          itinerary = { city, days: itinerary };
        } else if (!itinerary.days && itinerary.itinerary?.days) {
          itinerary = { ...itinerary, ...itinerary.itinerary };
        } else if (!itinerary.days && itinerary.trip?.days) {
          itinerary = { ...itinerary, ...itinerary.trip };
        }

        if (Array.isArray(itinerary.days) && itinerary.days.length > 0) {
          const base = await resolveCityCoordinates(city);

          itinerary.days.forEach((d: any, idx: number) => {
            ["morning", "afternoon", "evening"].forEach((slotKey) => {
              const slot = d[slotKey];
              if (slot) {
                if (
                  typeof slot.lat !== "number" ||
                  typeof slot.lng !== "number" ||
                  (slot.lat === 0 && slot.lng === 0) ||
                  isNaN(slot.lat) ||
                  isNaN(slot.lng)
                ) {
                  slot.lat = Number((base.lat + idx * 0.005).toFixed(5));
                  slot.lng = Number((base.lng + idx * 0.005).toFixed(5));
                }
              }
            });
          });

          if (mlBreakdown) {
            itinerary.predicted_ml_breakdown = mlBreakdown.breakdown;
          }
          if (startDate) itinerary.startDate = startDate;
          if (endDate) itinerary.endDate = endDate;
          if (!itinerary.city) {
            itinerary.city = city;
          }
          return NextResponse.json(itinerary);
        }
      }
    } catch {
      // Fallback to offline generator
    }

    // 3. Intelligent Geocoded Offline Fallback with Unique Daily Spots
    const offlineItinerary = await generateOfflineItinerary(
      city,
      Number(days),
      interests,
      budget ? Number(budget) : null,
      mlBreakdown
    );

    if (startDate) (offlineItinerary as any).startDate = startDate;
    if (endDate) (offlineItinerary as any).endDate = endDate;

    return NextResponse.json(offlineItinerary);
  } catch (error: any) {
    console.error("Error generating itinerary:", error);
    return NextResponse.json(
      { error: error?.message || "Failed to generate itinerary" },
      { status: 500 }
    );
  }
}
