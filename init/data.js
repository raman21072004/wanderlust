const sampleListings = [
  {
    title: "Cozy Beachfront Cottage",
    description: "A cozy cottage right on the beach with relaxing ocean views.",
    image:"https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    price: 120,
    locality: "Goa",
    country: "India"
  },
  {
    title: "Modern Loft in Downtown",
    description: "Stylish loft in the heart of downtown with modern interiors.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=400",
    price: 140,
    locality: "New York",
    country: "USA"
  },
  {
    title: "Mountain Retreat",
    description: "Peaceful retreat surrounded by mountains and fresh air.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400",
    price: 100,
    locality: "Manali",
    country: "India"
  },
  {
    title: "Historic Villa in Tuscany",
    description: "Elegant historic villa with classic Italian architecture.",
    image: "https://images.unsplash.com/photo-1512214109612-d4953c8b5e41?w=500&h=400",
    price: 300,
    locality: "Tuscany",
    country: "Italy"
  },
  {
    title: "Secluded Treehouse Getaway",
    description: "A quiet treehouse hidden in lush green forest.",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=500&h=400",
    price: 110,
    locality: "Kerala",
    country: "India"
  },
  {
    title: "Beachfront Paradise",
    description: "Luxury stay with direct beach access and stunning sunsets.",
    image: "https://images.unsplash.com/photo-1511884642898-4c92249e20b6?w=500&h=400",
    price: 220,
    locality: "Maldives",
    country: "Maldives"
  },
  {
    title: "Rustic Cabin by the Lake",
    description: "Wooden cabin with peaceful lake views.",
    image: "https://images.unsplash.com/photo-1518684029980-cf7db02f8003?w=500&h=400",
    price: 95,
    locality: "Canada",
    country: "Canada"
  },
  {
    title: "Luxury Penthouse with City Views",
    description: "Top floor penthouse with amazing skyline views.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=500&h=400",
    price: 350,
    locality: "Dubai",
    country: "UAE"
  },
  {
    title: "Ski-In/Ski-Out Chalet",
    description: "Perfect winter stay with direct ski access.",
    image: "https://images.unsplash.com/photo-1542401886-65d27afda266?w=500&h=400",
    price: 200,
    locality: "Aspen",
    country: "USA"
  },
  {
    title: "Safari Lodge in the Serengeti",
    description: "Stay close to wildlife in a luxurious safari lodge.",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?w=500&h=400",
    price: 280,
    locality: "Serengeti",
    country: "Tanzania"
  },
  {
    title: "Historic Canal House",
    description: "Classic canal-side home with vintage charm.",
    image: "https://images.unsplash.com/photo-1512453594822-d1f6a4f3c2a4?w=500&h=400",
    price: 190,
    locality: "Amsterdam",
    country: "Netherlands"
  },
  {
    title: "Private Island Retreat",
    description: "Exclusive private island for a luxury experience.",
    image: "https://images.unsplash.com/photo-1505142468610-359e7d316be0?w=500&h=400",
    price: 500,
    locality: "Bahamas",
    country: "Bahamas"
  },
  {
    title: "Charming Cottage in the Cotswolds",
    description: "Beautiful English cottage in peaceful countryside.",
    image: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=500&h=400",
    price: 180,
    locality: "Cotswolds",
    country: "UK"
  },
  {
    title: "Historic Brownstone in Boston",
    description: "Classic American brownstone with historic charm.",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=400",
    price: 210,
    locality: "Boston",
    country: "USA"
  },
  {
    title: "Beachfront Bungalow in Bali",
    description: "Relaxing bungalow with beach access.",
    image: "https://images.unsplash.com/photo-1511084189022-fa7b3e63d635?w=500&h=400",
    price: 230,
    locality: "Bali",
    country: "Indonesia"
  },
  {
    title: "Mountain View Cabin in Banff",
    description: "Cabin with breathtaking mountain views.",
    image: "https://images.unsplash.com/photo-1530521954074-e64f47babe48?w=500&h=400",
    price: 160,
    locality: "Banff",
    country: "Canada"
  },
  {
    title: "Art Deco Apartment in Miami",
    description: "Stylish apartment in Miami’s famous Art Deco district.",
    image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=500&h=400",
    price: 170,
    locality: "Miami",
    country: "USA"
  },
  {
    title: "Tropical Villa in Phuket",
    description: "Luxury tropical villa with private pool.",
    image: "https://images.unsplash.com/photo-1584887252407-6a4cb4e55484?w=500&h=400",
    price: 260,
    locality: "Phuket",
    country: "Thailand"
  },
  {
    title: "Historic Castle in Scotland",
    description: "Live like royalty in a historic castle.",
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=400",
    price: 400,
    locality: "Scotland",
    country: "UK"
  },
  {
    title: "Desert Oasis in Dubai",
    description: "Luxury stay in the middle of desert dunes.",
    image: "https://images.unsplash.com/photo-1560045537-cade87982e81?w=500&h=400",
    price: 240,
    locality: "Dubai",
    country: "UAE"
  },
  {
    title: "Rustic Log Cabin in Montana",
    description: "Cozy log cabin surrounded by nature.",
    image: "https://images.unsplash.com/photo-1487730116645-74489c95b41b?w=500&h=400",
    price: 130,
    locality: "Montana",
    country: "USA"
  },
  {
    title: "Beachfront Villa in Greece",
    description: "Beautiful villa overlooking the Mediterranean sea.",
    image: "https://images.unsplash.com/photo-1610521537394-8b7abf91e38c?w=500&h=400",
    price: 300,
    locality: "Santorini",
    country: "Greece"
  },
  {
    title: "Eco-Friendly Treehouse Retreat",
    description: "Sustainable treehouse stay in nature.",
    image: "https://images.unsplash.com/photo-1469022563149-aa64dbd37dae?w=500&h=400",
    price: 120,
    locality: "Bali",
    country: "Indonesia"
  },
  {
    title: "Historic Cottage in Charleston",
    description: "Charming historic home with southern style.",
    image: "https://images.unsplash.com/photo-1570129477492-45a003537e15?w=500&h=400",
    price: 150,
    locality: "Charleston",
    country: "USA"
  },
  {
    title: "Modern Apartment in Tokyo",
    description: "Compact and modern living in Tokyo city.",
    image: "https://images.unsplash.com/photo-1622708323590-d24dbb6b0267?w=500&h=400",
    price: 180,
    locality: "Tokyo",
    country: "Japan"
  },
  {
    title: "Lakefront Cabin in New Hampshire",
    description: "Cabin right beside a peaceful lake.",
    image: "https://images.unsplash.com/photo-1457235291383-cc961e6b0e8f?w=500&h=400",
    price: 140,
    locality: "New Hampshire",
    country: "USA"
  },
  {
    title: "Luxury Villa in the Maldives",
    description: "Overwater villa with crystal clear views.",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=500&h=400",
    price: 600,
    locality: "Maldives",
    country: "Maldives"
  },
  {
    title: "Ski Chalet in Aspen",
    description: "Premium ski chalet for winter adventures.",
    image: "https://images.unsplash.com/photo-1551632786-e91b90b7e167?w=500&h=400",
    price: 320,
    locality: "Aspen",
    country: "USA"
  },
  {
    title: "Secluded Beach House in Costa Rica",
    description: "Private beach house surrounded by nature.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    price: 210,
    locality: "Costa Rica",
    country: "Costa Rica"
  }
];

module.exports = { data: sampleListings };
