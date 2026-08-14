const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Destination = require("./models/Destination");
const Package = require("./models/Package");
const Hotel = require("./models/Hotel");

dotenv.config();

const seedData = [
  {
    destination: {
      name: "Ha Long Bay",
      city: "Ha Long",
      description: "Famous for its emerald waters and thousands of towering limestone islands topped by rainforests.",
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
      category: "BEACH",
      location: "Quang Ninh, Vietnam",
      bestTimeToVisit: "October to April",
      rating: 4.9,
    },
    hotel: {
      name: "Ha Long Bay Pearl Resort & Spa",
      city: "Ha Long",
      description: "Luxury bay-front resort featuring panoramic views of limestone karsts, outdoor infinity pool, and world-class spa.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 4500,
      rating: 4.9,
      totalRooms: 120,
      availableRooms: 45,
      amenities: ["Free WiFi", "Infinity Pool", "Ocean View", "Spa & Wellness", "Restaurant"],
      address: "Halong Road, Bai Chay, Ha Long, Vietnam",
    },
    package: {
      title: "Discover Ha Long Bay Tour Package",
      description: "Experience the best of Ha Long Bay with our guided luxury cruise package including kayaking, cave exploration, and 5-star resort stay.",
      image: "https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=800&q=80",
      durationDays: 4,
      durationNights: 3,
      price: 18999,
      maxTravelers: 20,
      availableSeats: 12,
      included: ["Resort Stay", "Cruise & Kayaking", "All Meals", "Airport Transfers"],
      excluded: ["Personal Expenses", "International Flights"],
    },
  },
  {
    destination: {
      name: "Phong Nha & Ninh Binh Adventure Caves",
      city: "Ninh Binh",
      description: "Thrill-seeking expedition through Vietnam's world-famous limestone karst caves, underground rivers, and rainforest trails.",
      image: "https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80",
      category: "ADVENTURE",
      location: "Ninh Binh & Phong Nha, Vietnam",
      bestTimeToVisit: "March to August",
      rating: 5.0,
    },
    hotel: {
      name: "Ninh Binh Hidden Charm Eco Resort",
      city: "Ninh Binh",
      description: "Luxury eco resort surrounded by majestic karst peaks, lotus ponds, and river kayaking docks.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 4200,
      rating: 4.9,
      totalRooms: 80,
      availableRooms: 25,
      amenities: ["Kayaking Dock", "Lotus Garden", "Spa", "Pool"],
      address: "Tam Coc, Ninh Binh, Vietnam",
    },
    package: {
      title: "Vietnam Adventure Tour Package",
      description: "Action-packed Vietnam expedition including cave kayaking, rainforest trekking, mountain pass motorbiking, and rock climbing.",
      image: "https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80",
      durationDays: 6,
      durationNights: 5,
      price: 24999,
      maxTravelers: 15,
      availableSeats: 10,
      included: ["Resort & Jungle Camp Stay", "Cave Kayaking Gear", "Pro Trekking Guide", "All Meals"],
      excluded: ["International Airfare"],
    },
  },
  {
    destination: {
      name: "Da Nang Golden Bridge",
      city: "Da Nang",
      description: "A coastal city known for sandy beaches, Ba Na Hills, and the iconic Golden Bridge held by gigantean stone hands.",
      image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80",
      category: "ADVENTURE",
      location: "Da Nang, Vietnam",
      bestTimeToVisit: "February to May",
      rating: 4.8,
    },
    hotel: {
      name: "Da Nang Sun Peninsula Resort",
      city: "Da Nang",
      description: "Stunning beach resort nestled on a private bay with private beach access, luxury dining, and sea view villas.",
      image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 5200,
      rating: 4.8,
      totalRooms: 90,
      availableRooms: 30,
      amenities: ["Private Beach", "Free Breakfast", "Infinity Pool", "Fitness Center"],
      address: "Son Tra Peninsula, Da Nang, Vietnam",
    },
    package: {
      title: "Discover Da Nang Golden Bridge Tour Package",
      description: "Unforgettable Ba Na Hills cable car tour, Golden Bridge sightseeing, and luxury beach resort accommodation.",
      image: "https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=800&q=80",
      durationDays: 4,
      durationNights: 3,
      price: 16999,
      maxTravelers: 25,
      availableSeats: 18,
      included: ["Beach Resort Stay", "Ba Na Hills Tickets", "Cable Car Pass", "Daily Breakfast"],
      excluded: ["Personal Expenses"],
    },
  },
  {
    destination: {
      name: "Hoi An Ancient Town",
      city: "Hoi An",
      description: "Exceptionally well-preserved example of a South-East Asian trading port dating from the 15th to the 19th century.",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
      category: "CULTURAL",
      location: "Quang Nam, Vietnam",
      bestTimeToVisit: "February to July",
      rating: 4.9,
    },
    hotel: {
      name: "Hoi An Riverside Lantern Boutique Hotel",
      city: "Hoi An",
      description: "Charming traditional Vietnamese boutique hotel situated along the Thu Bon river with night lantern views.",
      image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 3800,
      rating: 4.9,
      totalRooms: 60,
      availableRooms: 20,
      amenities: ["River View", "Free Bicycle Rental", "Outdoor Pool", "Spa"],
      address: "Nguyen Du Street, Hoi An Ancient Town, Vietnam",
    },
    package: {
      title: "Discover Hoi An Ancient Town Tour Package",
      description: "Immerse yourself in lantern-lit streets, historic architecture, food tours, and tailor-made clothing shopping.",
      image: "https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&w=800&q=80",
      durationDays: 3,
      durationNights: 2,
      price: 12999,
      maxTravelers: 15,
      availableSeats: 10,
      included: ["Boutique Hotel Stay", "Guided Walking Tour", "Lantern Making Workshop"],
      excluded: ["Flights"],
    },
  },
  {
    destination: {
      name: "Hanoi Old Quarter",
      city: "Hanoi",
      description: "The historic heart of Vietnam's capital, famous for centuries-old architecture and rich Asian, French and Chinese influences.",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      category: "CITY",
      location: "Hanoi, Vietnam",
      bestTimeToVisit: "Autumn (Sept-Nov)",
      rating: 4.7,
    },
    hotel: {
      name: "Hanoi Grand Heritage Hotel",
      city: "Hanoi",
      description: "Colonial-style luxury hotel located near Hoan Kiem Lake, boasting fine dining, rooftop lounge, and French architectural elegance.",
      image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 4200,
      rating: 4.7,
      totalRooms: 110,
      availableRooms: 35,
      amenities: ["Rooftop Bar", "Fine Dining", "Gym", "Concierge Service"],
      address: "Hang Trong Street, Hoan Kiem District, Hanoi, Vietnam",
    },
    package: {
      title: "Discover Hanoi Old Quarter Tour Package",
      description: "Explore water puppet shows, street food walking tours, historic temples, and French Quarter landmarks.",
      image: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80",
      durationDays: 3,
      durationNights: 2,
      price: 11999,
      maxTravelers: 15,
      availableSeats: 8,
      included: ["Heritage Hotel Stay", "Street Food Tour", "Water Puppet Ticket"],
      excluded: ["Personal Expenses"],
    },
  },
  {
    destination: {
      name: "Sapa Valley",
      city: "Sapa",
      description: "Nestled in the Hoang Lien Son Mountains, famous for breathtaking terraced rice fields and ethnic hill-tribe culture.",
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
      category: "MOUNTAIN",
      location: "Lao Cai, Vietnam",
      bestTimeToVisit: "March to May & Sept to Nov",
      rating: 4.8,
    },
    hotel: {
      name: "Sapa Mountain View Eco Lodge",
      city: "Sapa",
      description: "Mountain eco-lodge perched high above rice terraces offering breathtaking valley vistas, heated indoor pool, and cozy fireplaces.",
      image: "https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 3500,
      rating: 4.8,
      totalRooms: 50,
      availableRooms: 15,
      amenities: ["Valley View", "Heated Pool", "Fireplace", "Trekking Tours"],
      address: "Muong Hoa Valley, Sapa Town, Vietnam",
    },
    package: {
      title: "Discover Sapa Valley Tour Package",
      description: "Trek through lush green rice terraces, visit ethnic hill tribe villages, and stay at a serene mountain eco lodge.",
      image: "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=800&q=80",
      durationDays: 4,
      durationNights: 3,
      price: 15999,
      maxTravelers: 12,
      availableSeats: 7,
      included: ["Eco Lodge Stay", "Guided Trekking", "All Meals", "Train/Bus Transfers"],
      excluded: ["Personal Shopping"],
    },
  },
  {
    destination: {
      name: "Phu Quoc Island",
      city: "Phu Quoc",
      description: "Tropical island paradise boasting white-sand beaches, crystal clear waters, and lush national park forests.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      category: "BEACH",
      location: "Kien Giang, Vietnam",
      bestTimeToVisit: "November to April",
      rating: 4.9,
    },
    hotel: {
      name: "Phu Quoc Island Luxury Ocean Resort",
      city: "Phu Quoc",
      description: "5-star luxury island retreat features beachfront private villas, water sports center, and sunset ocean dining.",
      image: "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 6000,
      rating: 4.9,
      totalRooms: 150,
      availableRooms: 40,
      amenities: ["Private Beach", "Water Sports", "Spa", "Kids Club", "Rooftop Lounge"],
      address: "Long Beach, Ganh Dau, Phu Quoc Island, Vietnam",
    },
    package: {
      title: "Discover Phu Quoc Island Tour Package",
      description: "Relax on tropical white sand beaches, island hopping boat tours, snorkeling, and luxury oceanfront resort stay.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80",
      durationDays: 5,
      durationNights: 4,
      price: 22999,
      maxTravelers: 20,
      availableSeats: 14,
      included: ["Luxury Villa Stay", "Island Hopping Cruise", "Snorkeling Equipment"],
      excluded: ["International Airfare"],
    },
  },
  {
    destination: {
      name: "Ho Chi Minh City",
      city: "Ho Chi Minh City",
      description: "Vibrant financial hub of Vietnam, famous for French colonial landmarks, street food markets, and bustling night life.",
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80",
      category: "CITY",
      location: "Southern Vietnam",
      bestTimeToVisit: "December to April",
      rating: 4.6,
    },
    hotel: {
      name: "Saigon Palace Hotel & Suites",
      city: "Ho Chi Minh City",
      description: "Elegant downtown high-rise hotel featuring skyline infinity pool, executive lounges, and central access to Ben Thanh Market.",
      image: "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=800&q=80",
      pricePerNight: 4000,
      rating: 4.6,
      totalRooms: 140,
      availableRooms: 50,
      amenities: ["Skyline Pool", "Executive Lounge", "Gym", "Restaurant", "City View"],
      address: "Dong Khoi Street, District 1, Ho Chi Minh City, Vietnam",
    },
    package: {
      title: "Discover Ho Chi Minh City Tour Package",
      description: "Experience Saigon nightlife, Cu Chi Tunnels day tour, Mekong Delta river cruise, and luxury city center accommodation.",
      image: "https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=800&q=80",
      durationDays: 4,
      durationNights: 3,
      price: 15499,
      maxTravelers: 20,
      availableSeats: 11,
      included: ["Hotel Stay", "Cu Chi Tunnels Tour", "Mekong Delta Cruise"],
      excluded: ["Personal Expenses"],
    },
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/vietnam-tourism");
    console.log("Connected to MongoDB for Hotel & Destination Seeding...");

    for (const item of seedData) {
      // 1. Destination
      let dest = await Destination.findOne({ name: item.destination.name });
      if (!dest) {
        dest = await Destination.create(item.destination);
        console.log(`Created Destination: ${dest.name}`);
      } else {
        dest.image = item.destination.image;
        await dest.save();
        console.log(`Updated Destination: ${dest.name}`);
      }

      // 2. Hotel
      let hotel = await Hotel.findOne({ name: item.hotel.name });
      if (!hotel) {
        hotel = await Hotel.create({
          ...item.hotel,
          destination: dest._id,
        });
        console.log(`Created Hotel: ${hotel.name}`);
      } else {
        hotel.image = item.hotel.image;
        hotel.destination = dest._id;
        await hotel.save();
        console.log(`Updated Hotel: ${hotel.name}`);
      }

      // 3. Package
      let pkg = await Package.findOne({ title: item.package.title });
      if (!pkg) {
        await Package.create({
          ...item.package,
          destination: dest._id,
          hotels: [hotel._id],
        });
        console.log(`Created Package: ${item.package.title}`);
      } else {
        pkg.image = item.package.image;
        pkg.destination = dest._id;
        pkg.hotels = [hotel._id];
        await pkg.save();
        console.log(`Updated Package: ${pkg.title}`);
      }
    }

    console.log("Hotel Seeding complete successfully!");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
};

seedDB();
