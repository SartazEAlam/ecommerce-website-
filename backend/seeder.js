import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from './models/Product.js';
import User from './models/User.js';
import connectDB from './config/db.js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config();
connectDB();

const rawProducts = [
  {
    id: "e43638ce-6aa0-4b85-b27f-e1d07eb678c6",
    image: "images/products/athletic-cotton-socks-6-pairs.jpg",
    name: "Black and Gray Athletic Cotton Socks - 6 Pairs",
    rating: { stars: 4.5, count: 87 },
    priceCents: 1090,
    keywords: ["socks", "sports", "apparel"]
  },
  {
    id: "15b6fc6f-327a-4ec4-896f-486349e85a3d",
    image: "images/products/intermediate-composite-basketball.jpg",
    name: "Intermediate Size Basketball",
    rating: { stars: 4, count: 127 },
    priceCents: 2095,
    keywords: ["sports", "basketballs"]
  },
  {
    id: "83d4ca15-0f35-48f5-b7a3-1ea210004f2e",
    image: "images/products/adults-plain-cotton-tshirt-2-pack-teal.jpg",
    name: "Adults Plain Cotton T-Shirt - 2 Pack",
    rating: { stars: 4.5, count: 56 },
    priceCents: 799,
    keywords: ["tshirts", "apparel", "mens"],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png",
    variations: [
      {
        type: "Color",
        options: [
          { name: "Teal", image: "/images/products/variations/adults-plain-cotton-tshirt-2-pack-teal.jpg", price: 799 },
          { name: "Black", image: "/images/products/variations/adults-plain-cotton-tshirt-2-pack-black.jpg", price: 799 },
          { name: "Red", image: "/images/products/variations/adults-plain-cotton-tshirt-2-pack-red.jpg", price: 799 }
        ]
      },
      {
        type: "Size",
        options: [
          { name: "S", price: 799 },
          { name: "M", price: 799 },
          { name: "L", price: 799 }
        ]
      }
    ]
  },
  {
    id: "54e0eccd-8f36-462b-b68a-8182611d9add",
    image: "images/products/black-2-slot-toaster.jpg",
    name: "2 Slot Toaster - Black",
    rating: { stars: 5, count: 2197 },
    priceCents: 1899,
    keywords: ["toaster", "kitchen", "appliances"]
  },
  {
    id: "3ebe75dc-64d2-4137-8860-1f5a963e534b",
    image: "images/products/6-piece-white-dinner-plate-set.jpg",
    name: "6 Piece White Dinner Plate Set",
    rating: { stars: 4, count: 37 },
    priceCents: 2067,
    keywords: ["plates", "kitchen", "dining"]
  },
  {
    id: "8c9c52b5-5a19-4bcb-a5d1-158a74287c53",
    image: "images/products/6-piece-non-stick-baking-set.webp",
    name: "6-Piece Nonstick, Carbon Steel Oven Bakeware Baking Set",
    rating: { stars: 4.5, count: 175 },
    priceCents: 3499,
    keywords: ["kitchen", "cookware"]
  },
  {
    id: "dd82ca78-a18b-4e2a-9250-31e67412f98d",
    image: "images/products/plain-hooded-fleece-sweatshirt-yellow.jpg",
    name: "Plain Hooded Fleece Sweatshirt",
    rating: { stars: 4.5, count: 317 },
    priceCents: 2400,
    keywords: ["hoodies", "sweaters", "apparel"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Yellow", image: "/images/products/variations/plain-hooded-fleece-sweatshirt-yellow.jpg", price: 2400 },
          { name: "Teal", image: "/images/products/variations/plain-hooded-fleece-sweatshirt-teal.jpg", price: 2400 }
        ]
      }
    ]
  },
  {
    id: "77919bbe-0e56-475b-adde-4f24dfed3a04",
    image: "images/products/luxury-tower-set-6-piece.jpg",
    name: "Luxury Towel Set - Graphite Gray",
    rating: { stars: 4.5, count: 144 },
    priceCents: 3599,
    keywords: ["bathroom", "washroom", "restroom", "towels", "bath towels"],
    variations: [
      {
        type: "Set Size",
        options: [
          { name: "6-Piece", image: "/images/products/variations/luxury-tower-set-6-piece.jpg", price: 3599 },
          { name: "4-Piece", image: "/images/products/variations/luxury-tower-set-4-piece.jpg", price: 2599 }
        ]
      }
    ]
  },
  {
    id: "3fdfe8d6-9a15-4979-b459-585b0d0545b9",
    image: "images/products/liquid-laundry-detergent-plain.jpg",
    name: "Liquid Laundry Detergent, 110 Loads, 82.5 Fl Oz",
    rating: { stars: 4.5, count: 305 },
    priceCents: 2899,
    keywords: ["bathroom", "cleaning"],
    variations: [
      {
        type: "Scent",
        options: [
          { name: "Plain", image: "/images/products/variations/liquid-laundry-detergent-plain.jpg", price: 2899 },
          { name: "Lavender", image: "/images/products/variations/liquid-laundry-detergent-lavender.jpg", price: 2899 }
        ]
      }
    ]
  },
  {
    id: "58b4fc92-e98c-42aa-8c55-b6b79996769a",
    image: "images/products/knit-athletic-sneakers-gray.jpg",
    name: "Waterproof Knit Athletic Sneakers - Gray",
    rating: { stars: 4, count: 89 },
    priceCents: 3390,
    keywords: ["shoes", "running shoes", "footwear"]
  },
  {
    id: "5968897c-4d27-4872-89f6-5bcb052746d7",
    image: "images/products/women-chiffon-beachwear-coverup-black.jpg",
    name: "Women's Chiffon Beachwear Cover Up - Black",
    rating: { stars: 4.5, count: 235 },
    priceCents: 2070,
    keywords: ["robe", "swimsuit", "swimming", "bathing", "apparel"],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png"
  },
  {
    id: "aad29d11-ea98-41ee-9285-b916638cac4a",
    image: "images/products/round-sunglasses-black.jpg",
    name: "Round Sunglasses",
    rating: { stars: 4.5, count: 30 },
    priceCents: 1560,
    keywords: ["accessories", "shades"],
    variations: [
      {
        type: "Frame Color",
        options: [
          { name: "Black", image: "/images/products/variations/round-sunglasses-black.jpg", price: 1560 },
          { name: "Gold", image: "/images/products/variations/round-sunglasses-gold.jpg", price: 1860 }
        ]
      }
    ]
  },
  {
    id: "04701903-bc79-49c6-bc11-1af7e3651358",
    image: "images/products/women-beach-sandals.jpg",
    name: "Women's Two Strap Buckle Sandals - Tan",
    rating: { stars: 4.5, count: 562 },
    priceCents: 2499,
    keywords: ["footwear", "sandals", "womens", "beach", "summer"]
  },
  {
    id: "901eb2ca-386d-432e-82f0-6fb1ee7bf969",
    image: "images/products/blackout-curtain-set-beige.webp",
    name: "Blackout Curtains Set 4-Pack - Beige",
    rating: { stars: 4.5, count: 232 },
    priceCents: 4599,
    keywords: ["bedroom", "curtains", "home"]
  },
  {
    id: "82bb68d7-ebc9-476a-989c-c78a40ee5cd9",
    image: "images/products/men-slim-fit-summer-shorts-gray.jpg",
    name: "Men's Slim-Fit Summer Shorts",
    rating: { stars: 4, count: 160 },
    priceCents: 1699,
    keywords: ["shorts", "apparel", "mens"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Gray", image: "/images/products/variations/men-slim-fit-summer-shorts-gray.jpg", price: 1699 },
          { name: "Beige", image: "/images/products/variations/men-slim-fit-summer-shorts-beige.jpg", price: 1699 },
          { name: "Black", image: "/images/products/variations/men-slim-fit-summer-shorts-black.jpg", price: 1699 }
        ]
      }
    ]
  },
  {
    id: "c2a82c5e-aff4-435f-9975-517cfaba2ece",
    image: "images/products/electric-glass-and-steel-hot-water-kettle.webp",
    name: "Electric Glass and Steel Hot Tea Water Kettle - 1.7-Liter",
    rating: { stars: 5, count: 846 },
    priceCents: 3074,
    keywords: ["water boiler", "appliances", "kitchen"]
  },
  {
    id: "6b07d4e7-f540-454e-8a1e-363f25dbae7d",
    image: "images/products/facial-tissue-2-ply-18-boxes.jpg",
    name: "Ultra Soft Tissue 2-Ply - 18 Box",
    rating: { stars: 4, count: 99 },
    priceCents: 2374,
    keywords: ["kleenex", "tissues", "kitchen", "tissues box", "napkins"]
  },
  {
    id: "a82c6bac-3067-4e68-a5ba-d827ac0be010",
    image: "images/products/straw-sunhat.webp",
    name: "Straw Lifeguard Sun Hat",
    rating: { stars: 4, count: 215 },
    priceCents: 2200,
    keywords: ["hats", "straw hats", "summer", "apparel"]
  },
  {
    id: "e4f64a65-1377-42bc-89a5-e572d19252e2",
    image: "images/products/sky-flower-stud-earrings.webp",
    name: "Sterling Silver Sky Flower Stud Earrings",
    rating: { stars: 4.5, count: 52 },
    priceCents: 1799,
    keywords: ["jewelry", "accessories", "womens"]
  },
  {
    id: "b0f17cc5-8b40-4ca5-9142-b61fe3d98c85",
    image: "images/products/women-stretch-popover-hoodie-black.jpg",
    name: "Women's Stretch Popover Hoodie",
    rating: { stars: 4.5, count: 2465 },
    priceCents: 1374,
    keywords: ["hooded", "hoodies", "sweaters", "womens", "apparel"],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png",
    variations: [
      {
        type: "Color",
        options: [
          { name: "Black", image: "/images/products/variations/women-stretch-popover-hoodie-black.jpg", price: 1374 },
          { name: "Blue", image: "/images/products/variations/women-stretch-popover-hoodie-blue.jpg", price: 1374 },
          { name: "Gray", image: "/images/products/variations/women-stretch-popover-hoodie-gray.jpg", price: 1374 }
        ]
      }
    ]
  },
  {
    id: "a93a101d-79ef-4cf3-a6cf-6dbe532a1b4a",
    image: "images/products/bathroom-rug.jpg",
    name: "Bathroom Bath Rug Mat 20 x 31 Inch - Grey",
    rating: { stars: 4.5, count: 119 },
    priceCents: 1250,
    keywords: ["bathmat", "bathroom", "home"]
  },
  {
    id: "4f4fbcc2-4e72-45cc-935c-9e13d79cc57f",
    image: "images/products/women-knit-ballet-flat-black.jpg",
    name: "Women's Knit Ballet Flat",
    rating: { stars: 4, count: 326 },
    priceCents: 2640,
    keywords: ["shoes", "flats", "womens", "footwear"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Black", image: "/images/products/variations/women-knit-ballet-flat-black.jpg", price: 2640 },
          { name: "Gray", image: "/images/products/variations/women-knit-ballet-flat-gray.jpg", price: 2640 },
          { name: "Leopard", image: "/images/products/variations/women-knit-ballet-flat-leopard.jpg", price: 2940 }
        ]
      }
    ]
  },
  {
    id: "8b5a2ee1-6055-422a-a666-b34ba28b76d4",
    image: "images/products/men-golf-polo-t-shirt-blue.jpg",
    name: "Men's Regular-Fit Quick-Dry Golf Polo Shirt",
    rating: { stars: 4.5, count: 2556 },
    priceCents: 1599,
    keywords: ["tshirts", "shirts", "apparel", "mens"],
    type: "clothing",
    sizeChartLink: "images/clothing-size-chart.png",
    variations: [
      {
        type: "Color",
        options: [
          { name: "Blue", image: "/images/products/variations/men-golf-polo-t-shirt-blue.jpg", price: 1599 },
          { name: "Black", image: "/images/products/variations/men-golf-polo-t-shirt-black.jpg", price: 1599 },
          { name: "Red", image: "/images/products/variations/men-golf-polo-t-shirt-red.jpg", price: 1599 }
        ]
      }
    ]
  },
  {
    id: "b86ddc8b-3501-4b17-9889-a3bad6fb585f",
    image: "images/products/trash-can-with-foot-pedal-50-liter.jpg",
    name: "Trash Can with Foot Pedal - Brushed Stainless Steel",
    rating: { stars: 4.5, count: 2286 },
    priceCents: 8300,
    keywords: ["garbage", "bins", "cans", "kitchen"],
    variations: [
      {
        type: "Size",
        options: [
          { name: "50-Liter", image: "/images/products/variations/trash-can-with-foot-pedal-50-liter.jpg", price: 8300 },
          { name: "30-Liter", image: "/images/products/variations/trash-can-with-foot-pedal-30-liter-tall.jpg", price: 6300 }
        ]
      }
    ]
  },
  {
    id: "19c6a64a-5463-4d45-9af8-e41140a4100c",
    image: "images/products/duvet-cover-set-blue-twin.jpg",
    name: "Duvet Cover Set with Zipper Closure",
    rating: { stars: 4, count: 456 },
    priceCents: 2399,
    keywords: ["bedroom", "bed sheets", "sheets", "covers", "home"],
    variations: [
      {
        type: "Color & Size",
        options: [
          { name: "Blue Twin", image: "/images/products/variations/duvet-cover-set-blue-twin.jpg", price: 2399 },
          { name: "Blue Queen", image: "/images/products/variations/duvet-cover-set-blue-queen.jpg", price: 3399 },
          { name: "Red Twin", image: "/images/products/variations/duvet-cover-set-red-twin.jpg", price: 2399 },
          { name: "Red Queen", image: "/images/products/variations/duvet-cover-set-red-queen.jpg", price: 3399 }
        ]
      }
    ]
  },
  {
    id: "d2785924-743d-49b3-8f03-ec258e640503",
    image: "images/products/women-chunky-beanie-gray.webp",
    name: "Women's Chunky Cable Beanie - Gray",
    rating: { stars: 5, count: 83 },
    priceCents: 1250,
    keywords: ["hats", "winter hats", "beanies", "tuques", "apparel", "womens"]
  },
  {
    id: "ee1f7c56-f977-40a4-9642-12ba5072e2b0",
    image: "images/products/men-chino-pants-beige.jpg",
    name: "Men's Classic-fit Pleated Chino Pants",
    rating: { stars: 4.5, count: 9017 },
    priceCents: 2290,
    keywords: ["pants", "apparel", "mens"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Beige", image: "/images/products/variations/men-chino-pants-beige.jpg", price: 2290 },
          { name: "Black", image: "/images/products/variations/men-chino-pants-black.jpg", price: 2290 },
          { name: "Green", image: "/images/products/variations/men-chino-pants-green.jpg", price: 2290 }
        ]
      }
    ]
  },
  {
    id: "1c079479-8586-494f-ab53-219325432536",
    image: "images/products/men-athletic-shoes-green.jpg",
    name: "Men's Athletic Sneaker",
    rating: { stars: 4, count: 229 },
    priceCents: 3890,
    keywords: ["shoes", "running shoes", "footwear", "mens"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Green", image: "/images/products/variations/men-athletic-shoes-green.jpg", price: 3890 },
          { name: "Black", image: "/images/products/variations/men-athletic-shoes-black.jpg", price: 3890 }
        ]
      }
    ]
  },
  {
    id: "4df68c27-fd59-4a6a-bbd1-e754ddb6d53c",
    image: "images/products/men-navigator-sunglasses-brown.jpg",
    name: "Men's Navigator Sunglasses Pilot",
    rating: { stars: 3.5, count: 42 },
    priceCents: 1690,
    keywords: ["sunglasses", "glasses", "accessories", "shades"],
    variations: [
      {
        type: "Frame Color",
        options: [
          { name: "Brown", image: "/images/products/variations/men-navigator-sunglasses-brown.jpg", price: 1690 },
          { name: "Silver", image: "/images/products/variations/men-navigator-sunglasses-silver.jpg", price: 1690 }
        ]
      }
    ]
  },
  {
    id: "4e37dd03-3b23-4bc6-9ff8-44e112a92c64",
    image: "images/products/non-stick-cooking-set-15-pieces.webp",
    name: "Non-Stick Cookware Set, Pots, Pans and Utensils - 15 Pieces",
    rating: { stars: 4.5, count: 511 },
    priceCents: 6797,
    keywords: ["cooking set", "kitchen"]
  },
  {
    id: "a434b69f-1bc1-482d-9ce7-cd7f4a66ce8d",
    image: "images/products/vanity-mirror-silver.jpg",
    name: "Vanity Mirror with Heavy Base - Chrome",
    rating: { stars: 4.5, count: 130 },
    priceCents: 1649,
    keywords: ["bathroom", "washroom", "mirrors", "home"]
  },
  {
    id: "a45cfa0a-66d6-4dc7-9475-e2b01595f7d7",
    image: "images/products/women-french-terry-fleece-jogger-camo.jpg",
    name: "Women's Fleece Jogger Sweatpant",
    rating: { stars: 4.5, count: 248 },
    priceCents: 2400,
    keywords: ["pants", "sweatpants", "jogging", "apparel", "womens"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Camo", image: "/images/products/variations/women-french-terry-fleece-jogger-camo.jpg", price: 2400 },
          { name: "Gray", image: "/images/products/variations/women-french-terry-fleece-jogger-gray.jpg", price: 2400 }
        ]
      }
    ]
  },
  {
    id: "d339adf3-e004-4c20-a120-40e8874c66cb",
    image: "images/products/double-elongated-twist-french-wire-earrings.webp",
    name: "Double Oval Twist French Wire Earrings - Gold",
    rating: { stars: 4.5, count: 117 },
    priceCents: 2400,
    keywords: ["accessories", "womens"]
  },
  {
    id: "d37a651a-d501-483b-aae6-a9659b0757a0",
    image: "images/products/round-airtight-food-storage-containers.jpg",
    name: "Round Airtight Food Storage Containers - 5 Piece",
    rating: { stars: 4, count: 126 },
    priceCents: 2899,
    keywords: ["boxes", "food containers", "kitchen"]
  },
  {
    id: "0d7f9afa-2efe-4fd9-b0fd-ba5663e0a524",
    image: "images/products/coffeemaker-with-glass-carafe-black.jpg",
    name: "Coffeemaker with Glass Carafe and Reusable Filter - 25 Oz, Black",
    rating: { stars: 4.5, count: 1211 },
    priceCents: 2250,
    keywords: ["coffeemakers", "kitchen", "appliances"]
  },
  {
    id: "02e3a47e-dd68-467e-9f71-8bf6f723fdae",
    image: "images/products/blackout-curtains-black.jpg",
    name: "Blackout Curtains Set 42 x 84-Inch - Black, 2 Panels",
    rating: { stars: 4.5, count: 363 },
    priceCents: 3099,
    keywords: ["bedroom", "home"]
  },
  {
    id: "8a53b080-6d40-4a65-ab26-b24ecf700bce",
    image: "images/products/cotton-bath-towels-teal.webp",
    name: "100% Cotton Bath Towels - 2 Pack, Light Teal",
    rating: { stars: 4.5, count: 93 },
    priceCents: 2110,
    keywords: ["bathroom", "home", "towels"]
  },
  {
    id: "10ed8504-57db-433c-b0a3-fc71a35c88a1",
    image: "images/products/knit-athletic-sneakers-pink.webp",
    name: "Waterproof Knit Athletic Sneakers - Pink",
    rating: { stars: 4, count: 89 },
    priceCents: 3390,
    keywords: ["shoes", "running shoes", "footwear", "womens"]
  },
  {
    id: "77a845b1-16ed-4eac-bdf9-5b591882113d",
    image: "images/products/countertop-blender-64-oz.jpg",
    name: "Countertop Blender - 64oz, 1400 Watts",
    rating: { stars: 4, count: 3 },
    priceCents: 10747,
    keywords: ["food blenders", "kitchen", "appliances"]
  },
  {
    id: "36c64692-677f-4f58-b5ec-0dc2cf109e27",
    image: "images/products/floral-mixing-bowl-set.jpg",
    name: "10-Piece Mixing Bowl Set with Lids - Floral",
    rating: { stars: 5, count: 679 },
    priceCents: 3899,
    keywords: ["mixing bowls", "baking", "cookware", "kitchen"]
  },
  {
    id: "aaa65ef3-8d6f-4eb3-bc9b-a6ea49047d8f",
    image: "images/products/kitchen-paper-towels-30-pack.jpg",
    name: "2-Ply Kitchen Paper Towels - 30 Pack",
    rating: { stars: 4.5, count: 1045 },
    priceCents: 5799,
    keywords: ["kitchen", "kitchen towels", "tissues"]
  },
  {
    id: "bc2847e9-5323-403f-b7cf-57fde044a955",
    image: "images/products/men-cozy-fleece-zip-up-hoodie-red.jpg",
    name: "Men's Full-Zip Hooded Fleece Sweatshirt",
    rating: { stars: 4.5, count: 3157 },
    priceCents: 2400,
    keywords: ["sweaters", "hoodies", "apparel", "mens"],
    variations: [
      {
        type: "Color",
        options: [
          { name: "Red", image: "/images/products/variations/men-cozy-fleece-zip-up-hoodie-red.jpg", price: 2400 },
          { name: "Black", image: "/images/products/variations/men-cozy-fleece-zip-up-hoodie-black.jpg", price: 2400 }
        ]
      }
    ]
  }
];

const importData = async () => {
  try {
    let adminUser = await User.findOne({ isAdmin: true });
    
    if (!adminUser) {
      adminUser = await User.create({
        name: 'Admin User',
        email: 'admin@example.com',
        password: 'password123',
        isAdmin: true
      });
      console.log('Created dummy admin user');
    }

    const getStandardCategory = (keywords, type, name) => {
      const kw = (keywords || []).map(k => k.toLowerCase());
      const t = (type || '').toLowerCase();
      const n = (name || '').toLowerCase();
      
      if (kw.some(k => ['clothing', 'apparel', 'shirts', 'shoes', 'footwear', 'hats', 'pants', 'shorts', 'sweaters', 'hoodies', 'clothings'].includes(k)) || t === 'clothing' || t === 'clothings') return 'Clothing';
      if (kw.some(k => ['kitchen', 'cookware', 'appliances', 'food containers', 'baking', 'coffeemakers', 'mixing bowls'].includes(k))) return 'Kitchen';
      if (kw.some(k => ['bathroom', 'bedroom', 'home', 'towels', 'curtains', 'furniture'].includes(k))) return 'Home';
      if (kw.some(k => ['accessories', 'jewelry', 'sunglasses', 'glasses', 'shades'].includes(k))) return 'Accessories';
      if (kw.some(k => ['sports', 'basketballs'].includes(k))) return 'Sports';
      if (kw.some(k => ['electronics', 'phones', 'laptops', 'mobiles'].includes(k)) || t === 'mobiles' || t === 'laptops') return 'Electronics';
      if (kw.some(k => ['beauty', 'tissues'].includes(k)) || t === 'beauty') return 'Beauty';
      if (kw.some(k => ['dining', 'plates'].includes(k))) return 'Dining';
      if (t === 'books') return 'Books';
      
      return 'Other';
    };

    const generateDescription = (name, brand) => {
      return `Elevate your lifestyle with the ${name} by ${brand !== 'Generic' ? brand : 'our premium collection'}. Carefully designed with high-quality materials and meticulous attention to detail, this product offers exceptional durability and performance. Whether you're upgrading your daily routine or looking for the perfect gift, it seamlessly blends modern design with reliable functionality to meet all your needs.`;
    };

    const mappedProducts = rawProducts.map(p => {
      const brand = p.keywords && p.keywords.length > 0 ? p.keywords[p.keywords.length - 1] : 'Generic';
      const category = getStandardCategory(p.keywords, p.type, p.name);
      let price = (p.priceCents / 100) * 80; // Simple conversion to ₹ approx
      
      if (price < 100) {
        if (category === 'Clothing') price = Math.floor(Math.random() * 1500) + 499;
        else if (category === 'Electronics') price = Math.floor(Math.random() * 15000) + 5000;
        else price = Math.floor(Math.random() * 3000) + 299;
      }

      // Format variations to use correct rupee prices
      const formattedVariations = p.variations ? p.variations.map(v => ({
        type: v.type,
        options: v.options.map(opt => ({
          name: opt.name,
          image: opt.image,
          price: opt.price ? (opt.price > 100 ? opt.price : (opt.price * 80 / 100)) : price
        }))
      })) : [];

      return {
        user: adminUser._id,
        name: p.name,
        image: `/${p.image}`,
        images: [`/${p.image}`],
        brand: brand,
        category: category,
        description: generateDescription(p.name, brand),
        rating: p.rating ? p.rating.stars : 0,
        numReviews: p.rating ? p.rating.count : 0,
        price: price,
        variations: formattedVariations,
        countInStock: Math.floor(Math.random() * 50) + 10
      };
    });

    // Read newProducts.json and merge
    try {
      const newProductsPath = path.join(__dirname, 'newProducts.json');
      if (fs.existsSync(newProductsPath)) {
        const newProductsData = JSON.parse(fs.readFileSync(newProductsPath, 'utf8'));
        if (newProductsData && newProductsData.products) {
          const newMappedProducts = newProductsData.products.map(p => {
            const brand = p.Brand || 'Generic';
            const name = p.title || p.name;
            const category = getStandardCategory([], p.category, name);
            let desc = p.specs ? (Array.isArray(p.specs) ? p.specs.join(' ') : p.specs) : '';
            if (!desc || desc.trim() === '') {
              desc = generateDescription(name, brand);
            }
            let price = p.price || 0;
            if (price < 100) {
              if (category === 'Electronics') price = Math.floor(Math.random() * 30000) + 9999;
              else if (category === 'Clothing') price = Math.floor(Math.random() * 2500) + 799;
              else price = Math.floor(Math.random() * 5000) + 1499;
            }

            return {
              user: adminUser._id,
              name: name,
              image: (p.imgs && p.imgs.length > 0) ? `/images/products/${p.imgs[0].split('/').pop()}` : (p.image ? `/images/products/${p.image.split('/').pop()}` : '/images/products/sample.jpg'),
              images: p.imgs ? p.imgs.map(img => `/images/products/${img.split('/').pop()}`) : [],
              brand: brand,
              category: category,
              description: desc,
              variations: category === 'Electronics' ? [
                { type: 'RAM', options: [{ name: p.RAM || '4GB', price: price }, { name: '8GB', price: price + 5000 }] },
                { type: 'Storage', options: [{ name: '128GB', price: price }, { name: '256GB', price: price + 10000 }] }
              ] : category === 'Clothing' ? [
                { type: 'Size', options: [{ name: 'S', price: price }, { name: 'M', price: price }, { name: 'L', price: price }, { name: 'XL', price: price + 500 }] }
              ] : [],
              rating: p.rating || 0,
              numReviews: p.reviews ? p.reviews.length : 0,
              price: price,
              countInStock: p.inStock || Math.floor(Math.random() * 50) + 10
            };
          });
          mappedProducts.push(...newMappedProducts);
        }
      }
    } catch (err) {
      console.error('Error merging additional products:', err.message);
    }

    await Product.deleteMany();
    await Product.insertMany(mappedProducts);

    console.log('Data Imported Successfully with Variation Images!');
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

importData();
