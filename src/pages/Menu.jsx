
import React, { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  SlidersHorizontal,
  Heart,
  ShoppingBag,
  Star,
  Clock3,
  X,
  Plus,
  Minus,
  ArrowUpDown,
  Flame,
  Leaf,
  ChevronDown,
  Check,
  RotateCcw,
} from "lucide-react";
import { useStore } from "../App";

const pizzas = [
  {
    id: 101,
    name: "Margherita",
    subtitle: "The Italian original",
    description: "San Marzano tomato sauce, fresh mozzarella, basil leaves and extra virgin olive oil.",
    price: 79000,
    rating: 4.9,
    reviews: 284,
    category: "Classic",
    badge: "Bestseller",
    weight: "420 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 102,
    name: "Pepperoni",
    subtitle: "A timeless favorite",
    description: "Premium beef pepperoni, mozzarella, slow-cooked tomato sauce and oregano.",
    price: 99000,
    rating: 4.9,
    reviews: 412,
    category: "Meat",
    badge: "Popular",
    weight: "480 g",
    preparationTime: "17 min",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 103,
    name: "Four Cheese",
    subtitle: "A cheese lover's dream",
    description: "Mozzarella, gorgonzola, parmesan and creamy ricotta on a golden crust.",
    price: 109000,
    rating: 4.8,
    reviews: 196,
    category: "Cheese",
    badge: "Signature",
    weight: "460 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 104,
    name: "BBQ Chicken",
    subtitle: "Smoky and irresistible",
    description: "Grilled chicken, smoky barbecue sauce, red onion, mozzarella and fresh coriander.",
    price: 105000,
    rating: 4.8,
    reviews: 231,
    category: "Meat",
    badge: "Popular",
    weight: "490 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 105,
    name: "Diavola",
    subtitle: "A little fire",
    description: "Spicy beef salami, jalapeño, mozzarella, tomato sauce and chili oil.",
    price: 105000,
    rating: 4.7,
    reviews: 178,
    category: "Spicy",
    badge: "Hot",
    weight: "470 g",
    preparationTime: "17 min",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 106,
    name: "Garden Fresh",
    subtitle: "Fresh from the garden",
    description: "Bell peppers, cherry tomatoes, mushrooms, olives, spinach and mozzarella.",
    price: 85000,
    rating: 4.7,
    reviews: 143,
    category: "Vegetarian",
    badge: "Fresh",
    weight: "450 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 107,
    name: "Truffle Mushroom",
    subtitle: "Earthy luxury",
    description: "Wild mushrooms, truffle cream, mozzarella, parmesan and aromatic thyme.",
    price: 129000,
    rating: 5.0,
    reviews: 98,
    category: "Signature",
    badge: "Premium",
    weight: "460 g",
    preparationTime: "19 min",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 108,
    name: "Seafood Royale",
    subtitle: "Taste of the coast",
    description: "Shrimp, calamari, mozzarella, garlic cream, cherry tomatoes and fresh herbs.",
    price: 149000,
    rating: 4.9,
    reviews: 87,
    category: "Seafood",
    badge: "Premium",
    weight: "490 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 109,
    name: "Hawaiian",
    subtitle: "Sweet meets savory",
    description: "Tender chicken, juicy pineapple, mozzarella and a delicate tomato base.",
    price: 95000,
    rating: 4.6,
    reviews: 167,
    category: "Meat",
    badge: "",
    weight: "470 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 110,
    name: "Prosciutto",
    subtitle: "Italian elegance",
    description: "Premium beef prosciutto, arugula, parmesan flakes and fresh mozzarella.",
    price: 119000,
    rating: 4.8,
    reviews: 121,
    category: "Signature",
    badge: "Chef's choice",
    weight: "450 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 111,
    name: "Napoli",
    subtitle: "A taste of Naples",
    description: "Tomato, mozzarella, black olives, capers, basil and a touch of sea salt.",
    price: 89000,
    rating: 4.7,
    reviews: 105,
    category: "Classic",
    badge: "",
    weight: "430 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 112,
    name: "Mexican Fiesta",
    subtitle: "Bold Mexican flavors",
    description: "Spiced beef, sweet corn, jalapeño, red onion, mozzarella and salsa.",
    price: 109000,
    rating: 4.8,
    reviews: 154,
    category: "Spicy",
    badge: "Hot",
    weight: "490 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 113,
    name: "Creamy Chicken",
    subtitle: "Soft and creamy",
    description: "Chicken breast, creamy garlic sauce, mozzarella, parmesan and parsley.",
    price: 99000,
    rating: 4.8,
    reviews: 190,
    category: "Meat",
    badge: "",
    weight: "470 g",
    preparationTime: "17 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 114,
    name: "Spinach Ricotta",
    subtitle: "Light and delicious",
    description: "Fresh spinach, creamy ricotta, mozzarella, garlic and a little lemon zest.",
    price: 92000,
    rating: 4.7,
    reviews: 76,
    category: "Vegetarian",
    badge: "Fresh",
    weight: "440 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 115,
    name: "Tuna Mediterranea",
    subtitle: "Mediterranean mood",
    description: "Tuna, red onion, olives, mozzarella, capers and lemon-infused olive oil.",
    price: 115000,
    rating: 4.6,
    reviews: 68,
    category: "Seafood",
    badge: "",
    weight: "460 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 116,
    name: "Honey Pepperoni",
    subtitle: "Sweet heat",
    description: "Beef pepperoni, mozzarella, chili honey and a crisp golden crust.",
    price: 105000,
    rating: 4.9,
    reviews: 203,
    category: "Signature",
    badge: "New",
    weight: "470 g",
    preparationTime: "17 min",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 117,
    name: "Burrata Garden",
    subtitle: "Fresh Italian style",
    description: "Creamy burrata, cherry tomatoes, basil pesto and fresh arugula.",
    price: 139000,
    rating: 4.9,
    reviews: 91,
    category: "Signature",
    badge: "Premium",
    weight: "460 g",
    preparationTime: "19 min",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 118,
    name: "Smoky Beef",
    subtitle: "Deep smoky flavor",
    description: "Slow-cooked beef, smoked cheese, caramelized onion and barbecue glaze.",
    price: 119000,
    rating: 4.8,
    reviews: 134,
    category: "Meat",
    badge: "Signature",
    weight: "500 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 119,
    name: "Pesto Primavera",
    subtitle: "Green and vibrant",
    description: "Basil pesto, zucchini, cherry tomatoes, mozzarella and toasted pine nuts.",
    price: 99000,
    rating: 4.7,
    reviews: 83,
    category: "Vegetarian",
    badge: "",
    weight: "450 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 120,
    name: "Garlic Shrimp",
    subtitle: "Garlic butter perfection",
    description: "Juicy shrimp, garlic butter, mozzarella, parsley and creamy white sauce.",
    price: 139000,
    rating: 4.8,
    reviews: 112,
    category: "Seafood",
    badge: "Premium",
    weight: "480 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 121,
    name: "Buffalo Chicken",
    subtitle: "A spicy classic",
    description: "Crispy chicken, buffalo sauce, mozzarella and cool ranch drizzle.",
    price: 105000,
    rating: 4.8,
    reviews: 148,
    category: "Spicy",
    badge: "Hot",
    weight: "480 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 122,
    name: "Caprese",
    subtitle: "Simple Italian beauty",
    description: "Fresh mozzarella, ripe tomatoes, basil pesto and balsamic reduction.",
    price: 95000,
    rating: 4.7,
    reviews: 97,
    category: "Vegetarian",
    badge: "",
    weight: "430 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 123,
    name: "Carbonara Pizza",
    subtitle: "Pasta-inspired comfort",
    description: "Creamy white sauce, beef bacon, parmesan, mozzarella and cracked pepper.",
    price: 115000,
    rating: 4.8,
    reviews: 126,
    category: "Signature",
    badge: "Chef's choice",
    weight: "470 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 124,
    name: "Hot Honey Chicken",
    subtitle: "Sweet, spicy, perfect",
    description: "Roasted chicken, chili honey, mozzarella, red onion and garlic cream.",
    price: 109000,
    rating: 4.9,
    reviews: 162,
    category: "Spicy",
    badge: "New",
    weight: "480 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 125,
    name: "Blue Cheese Pear",
    subtitle: "Unexpected elegance",
    description: "Sweet pear, blue cheese, mozzarella, walnuts and a touch of honey.",
    price: 125000,
    rating: 4.8,
    reviews: 54,
    category: "Signature",
    badge: "Unique",
    weight: "440 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 126,
    name: "Mediterranean Veg",
    subtitle: "Sunshine on a plate",
    description: "Grilled zucchini, eggplant, olives, peppers, feta and fresh herbs.",
    price: 93000,
    rating: 4.6,
    reviews: 69,
    category: "Vegetarian",
    badge: "",
    weight: "450 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 127,
    name: "Salmon Cream",
    subtitle: "A delicate seafood choice",
    description: "Smoked salmon, cream cheese, mozzarella, dill and lemon zest.",
    price: 159000,
    rating: 4.9,
    reviews: 61,
    category: "Seafood",
    badge: "Premium",
    weight: "470 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 128,
    name: "Double Pepperoni",
    subtitle: "Twice the pleasure",
    description: "Extra beef pepperoni, double mozzarella, rich tomato sauce and oregano.",
    price: 115000,
    rating: 4.9,
    reviews: 276,
    category: "Meat",
    badge: "Bestseller",
    weight: "520 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 129,
    name: "Spicy Chorizo",
    subtitle: "Spanish-inspired heat",
    description: "Spicy beef chorizo, peppers, smoked paprika and mozzarella.",
    price: 109000,
    rating: 4.7,
    reviews: 93,
    category: "Spicy",
    badge: "Hot",
    weight: "470 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 130,
    name: "Rustica",
    subtitle: "Country-style comfort",
    description: "Roasted potatoes, beef sausage, rosemary, mozzarella and garlic cream.",
    price: 99000,
    rating: 4.6,
    reviews: 84,
    category: "Meat",
    badge: "",
    weight: "490 g",
    preparationTime: "19 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 131,
    name: "Pomodoro",
    subtitle: "Pure tomato goodness",
    description: "Slow-roasted tomatoes, mozzarella, basil, garlic and olive oil.",
    price: 79000,
    rating: 4.6,
    reviews: 72,
    category: "Classic",
    badge: "",
    weight: "410 g",
    preparationTime: "14 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 132,
    name: "White Truffle",
    subtitle: "The luxurious one",
    description: "White truffle cream, mushrooms, parmesan and fior di latte.",
    price: 149000,
    rating: 5.0,
    reviews: 45,
    category: "Signature",
    badge: "Premium",
    weight: "450 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 133,
    name: "Chicken Pesto",
    subtitle: "Fresh basil and chicken",
    description: "Grilled chicken, basil pesto, mozzarella, cherry tomatoes and parmesan.",
    price: 105000,
    rating: 4.8,
    reviews: 139,
    category: "Meat",
    badge: "",
    weight: "470 g",
    preparationTime: "17 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 134,
    name: "Feta Olive",
    subtitle: "Mediterranean simplicity",
    description: "Creamy feta, black olives, oregano, tomatoes and mozzarella.",
    price: 89000,
    rating: 4.6,
    reviews: 66,
    category: "Vegetarian",
    badge: "",
    weight: "430 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 135,
    name: "Ocean Mix",
    subtitle: "A seafood celebration",
    description: "Shrimp, tuna, calamari, mozzarella and a light garlic sauce.",
    price: 155000,
    rating: 4.8,
    reviews: 53,
    category: "Seafood",
    badge: "Premium",
    weight: "500 g",
    preparationTime: "21 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 136,
    name: "Volcano",
    subtitle: "For serious spice fans",
    description: "Spicy beef, jalapeño, chili flakes, pepper sauce and extra mozzarella.",
    price: 115000,
    rating: 4.8,
    reviews: 117,
    category: "Spicy",
    badge: "Extra hot",
    weight: "490 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 137,
    name: "Bacon Supreme",
    subtitle: "Rich and satisfying",
    description: "Beef bacon, mushrooms, mozzarella, caramelized onion and smoky sauce.",
    price: 109000,
    rating: 4.8,
    reviews: 149,
    category: "Meat",
    badge: "",
    weight: "490 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 138,
    name: "Ricotta Spinach",
    subtitle: "Creamy green goodness",
    description: "Ricotta, spinach, garlic, mozzarella and a touch of parmesan.",
    price: 95000,
    rating: 4.7,
    reviews: 71,
    category: "Cheese",
    badge: "",
    weight: "440 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 139,
    name: "Cheese Explosion",
    subtitle: "Extra cheesy",
    description: "Five cheeses, creamy white sauce, mozzarella and parmesan crust.",
    price: 119000,
    rating: 4.9,
    reviews: 181,
    category: "Cheese",
    badge: "Bestseller",
    weight: "490 g",
    preparationTime: "17 min",
    image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 140,
    name: "Smoked Salmon",
    subtitle: "A premium experience",
    description: "Smoked salmon, cream cheese, capers, dill and mozzarella.",
    price: 159000,
    rating: 4.9,
    reviews: 49,
    category: "Seafood",
    badge: "Premium",
    weight: "460 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 141,
    name: "Sunset Veggie",
    subtitle: "Colorful and fresh",
    description: "Roasted peppers, zucchini, sweet corn, tomatoes and basil.",
    price: 85000,
    rating: 4.6,
    reviews: 62,
    category: "Vegetarian",
    badge: "Fresh",
    weight: "440 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 142,
    name: "Beef Supreme",
    subtitle: "A hearty classic",
    description: "Seasoned beef, mushrooms, onions, mozzarella and tomato sauce.",
    price: 109000,
    rating: 4.8,
    reviews: 132,
    category: "Meat",
    badge: "",
    weight: "500 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 143,
    name: "Jalapeño Cheese",
    subtitle: "Cheesy with a kick",
    description: "Mozzarella, cheddar, jalapeño, cream cheese and chili oil.",
    price: 99000,
    rating: 4.7,
    reviews: 94,
    category: "Spicy",
    badge: "Hot",
    weight: "460 g",
    preparationTime: "16 min",
    image: "https://images.unsplash.com/photo-1593560708920-61dd98c46a4e?w=900",
    spicy: true,
    vegetarian: true,
  },
  {
    id: 144,
    name: "Four Seasons",
    subtitle: "Four flavors in one",
    description: "Four sections with mushrooms, olives, artichokes and premium cheese.",
    price: 115000,
    rating: 4.8,
    reviews: 118,
    category: "Classic",
    badge: "Popular",
    weight: "490 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 145,
    name: "Chicken Alfredo",
    subtitle: "Creamy comfort food",
    description: "Chicken, parmesan cream, mozzarella, mushrooms and cracked pepper.",
    price: 109000,
    rating: 4.8,
    reviews: 142,
    category: "Meat",
    badge: "",
    weight: "480 g",
    preparationTime: "18 min",
    image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900",
    spicy: false,
    vegetarian: false,
  },
  {
    id: 146,
    name: "Basil Mozzarella",
    subtitle: "Fresh and fragrant",
    description: "Fresh mozzarella, basil leaves, tomato confit and olive oil.",
    price: 89000,
    rating: 4.7,
    reviews: 83,
    category: "Classic",
    badge: "",
    weight: "430 g",
    preparationTime: "15 min",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=900",
    spicy: false,
    vegetarian: true,
  },
  {
    id: 147,
    name: "Chili Shrimp",
    subtitle: "Seafood with a spark",
    description: "Shrimp, chili oil, garlic cream, mozzarella and fresh parsley.",
    price: 145000,
    rating: 4.9,
    reviews: 56,
    category: "Seafood",
    badge: "Hot",
    weight: "480 g",
    preparationTime: "20 min",
    image: "https://images.unsplash.com/photo-1604382355076-af4b0eb60143?w=900",
    spicy: true,
    vegetarian: false,
  },
  {
    id: 148,
    name: "Sweet Nutella",
    subtitle: "A sweet ending",
    description: "Warm chocolate hazelnut spread, strawberries, banana and powdered sugar.",
    price: 89000,
    rating: 4.9,
    reviews: 207,
    category: "Sweet",
    badge: "Dessert",
    weight: "390 g",
    preparationTime: "12 min",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900",
    spicy: false,
    vegetarian: true,
  },
];

const categories = [
  "All",
  "Classic",
  "Signature",
  "Meat",
  "Cheese",
  "Vegetarian",
  "Spicy",
  "Seafood",
  "Sweet",
];

const categoryLabels = {
  All: "All pizzas",
  Classic: "Classics",
  Signature: "Signature",
  Meat: "Meat lovers",
  Cheese: "Cheese",
  Vegetarian: "Vegetarian",
  Spicy: "Spicy",
  Seafood: "Seafood",
  Sweet: "Sweet",
};

const sizes = [
  { name: "Small", diameter: "25 cm", multiplier: 0.85 },
  { name: "Medium", diameter: "30 cm", multiplier: 1 },
  { name: "Large", diameter: "35 cm", multiplier: 1.25 },
];

const formatPrice = (price) =>
  new Intl.NumberFormat("ru-RU").format(Math.round(price)) + " сум";

function MenuProductCard({ product, index, onQuickView }) {
  const { addToCart, toggleFavorite, isFavorite, showToast } = useStore();
  const favorite = isFavorite(product.id);

  return (
    <motion.article
      className="menu-product-card"
      layout
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.025, 0.2) }}
    >
      <div className="menu-product-image" onClick={() => onQuickView(product)}>
        <img src={product.image} alt={product.name} loading="lazy" />
        <div className="menu-product-image-overlay" />
        {product.badge && (
          <span className="menu-product-badge">{product.badge}</span>
        )}
        <button
          className={`menu-favorite-button ${favorite ? "is-active" : ""}`}
          onClick={(event) => {
            event.stopPropagation();
            toggleFavorite(product);
          }}
          aria-label="Add to favorites"
        >
          <Heart size={19} fill={favorite ? "currentColor" : "none"} />
        </button>
        <button
          className="menu-quick-view"
          onClick={(event) => {
            event.stopPropagation();
            onQuickView(product);
          }}
        >
          Quick view
        </button>
      </div>

      <div className="menu-product-content">
        <div className="menu-product-heading">
          <div>
            <span className="menu-product-subtitle">{product.subtitle}</span>
            <h3>{product.name}</h3>
          </div>
          <div className="menu-product-rating">
            <Star size={14} fill="currentColor" />
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>

        <p className="menu-product-description">{product.description}</p>

        <div className="menu-product-meta">
          <span>{product.weight}</span>
          <span className="menu-meta-dot" />
          <span>
            <Clock3 size={13} /> {product.preparationTime}
          </span>
        </div>

        <div className="menu-product-bottom">
          <div>
            <span className="menu-price-caption">Starting from</span>
            <strong>{formatPrice(product.price)}</strong>
          </div>
          <button
            className="menu-add-button"
            onClick={() => {
              addToCart(product, "Medium");
              showToast(`${product.name} added to your cart`);
            }}
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus size={19} />
          </button>
        </div>
      </div>
    </motion.article>
  );
}

function QuickView({ product, onClose }) {
  const { addToCart, toggleFavorite, isFavorite, showToast } = useStore();
  const [selectedSize, setSelectedSize] = useState("Medium");
  const [quantity, setQuantity] = useState(1);
  const favorite = isFavorite(product.id);

  const selectedSizeData = sizes.find((size) => size.name === selectedSize);
  const currentPrice = Math.round(product.price * selectedSizeData.multiplier);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i += 1) {
      addToCart(
        { ...product, price: currentPrice },
        selectedSize
      );
    }
    showToast(`${product.name} added to your cart`);
    onClose();
  };

  return (
    <motion.div
      className="menu-modal-backdrop"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        className="menu-quick-modal"
        initial={{ opacity: 0, y: 35, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.3 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button className="menu-modal-close" onClick={onClose}>
          <X size={20} />
        </button>

        <div className="menu-modal-image">
          <img src={product.image} alt={product.name} />
          {product.badge && (
            <span className="menu-product-badge">{product.badge}</span>
          )}
        </div>

        <div className="menu-modal-info">
          <span className="menu-product-subtitle">{product.subtitle}</span>
          <h2>{product.name}</h2>
          <div className="menu-modal-rating">
            <Star size={15} fill="currentColor" />
            <strong>{product.rating.toFixed(1)}</strong>
            <span>({product.reviews} reviews)</span>
          </div>

          <p className="menu-modal-description">{product.description}</p>

          <div className="menu-modal-details">
            <span>{product.weight}</span>
            <span>{product.preparationTime}</span>
            {product.spicy && <span><Flame size={13} /> Spicy</span>}
            {product.vegetarian && <span><Leaf size={13} /> Vegetarian</span>}
          </div>

          <div className="menu-size-heading">
            <strong>Choose your size</strong>
            <span>{selectedSizeData.diameter}</span>
          </div>

          <div className="menu-size-options">
            {sizes.map((size) => (
              <button
                key={size.name}
                className={`menu-size-option ${
                  selectedSize === size.name ? "selected" : ""
                }`}
                onClick={() => setSelectedSize(size.name)}
              >
                <span>{size.name}</span>
                <small>{size.diameter}</small>
                {selectedSize === size.name && <Check size={15} />}
              </button>
            ))}
          </div>

          <div className="menu-modal-footer">
            <div className="menu-modal-quantity">
              <button
                onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                aria-label="Decrease quantity"
              >
                <Minus size={15} />
              </button>
              <span>{quantity}</span>
              <button
                onClick={() => setQuantity((value) => value + 1)}
                aria-label="Increase quantity"
              >
                <Plus size={15} />
              </button>
            </div>

            <button
              className={`menu-modal-heart ${favorite ? "is-active" : ""}`}
              onClick={() => toggleFavorite(product)}
              aria-label="Toggle favorite"
            >
              <Heart size={19} fill={favorite ? "currentColor" : "none"} />
            </button>

            <button className="menu-modal-add" onClick={handleAdd}>
              <ShoppingBag size={17} />
              <span>Add</span>
              <strong>{formatPrice(currentPrice * quantity)}</strong>
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Menu() {
  const { t } = useStore();

  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("popular");
  const [maxPrice, setMaxPrice] = useState(200000);
  const [onlyVegetarian, setOnlyVegetarian] = useState(false);
  const [onlySpicy, setOnlySpicy] = useState(false);
  const [showFilters, setShowFilters] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);

  const filteredPizzas = useMemo(() => {
    let result = [...pizzas];

    if (activeCategory !== "All") {
      result = result.filter(
        (pizza) => pizza.category === activeCategory
      );
    }

    if (search.trim()) {
      const query = search.toLowerCase().trim();
      result = result.filter(
        (pizza) =>
          pizza.name.toLowerCase().includes(query) ||
          pizza.subtitle.toLowerCase().includes(query) ||
          pizza.description.toLowerCase().includes(query)
      );
    }

    result = result.filter((pizza) => pizza.price <= maxPrice);

    if (onlyVegetarian) {
      result = result.filter((pizza) => pizza.vegetarian);
    }

    if (onlySpicy) {
      result = result.filter((pizza) => pizza.spicy);
    }

    if (sort === "popular") {
      result.sort((a, b) => b.reviews - a.reviews);
    } else if (sort === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "name") {
      result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [
    activeCategory,
    search,
    sort,
    maxPrice,
    onlyVegetarian,
    onlySpicy,
  ]);

  const resetFilters = () => {
    setActiveCategory("All");
    setSearch("");
    setSort("popular");
    setMaxPrice(200000);
    setOnlyVegetarian(false);
    setOnlySpicy(false);
  };

  return (
    <main className="menu-page">
      <section className="menu-hero">
        <div className="menu-hero-decoration menu-hero-decoration-one" />
        <div className="menu-hero-decoration menu-hero-decoration-two" />

        <motion.div
          className="menu-hero-content container"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="eyebrow">
            <span className="eyebrow-line" />
            THE DOUGH & CO. COLLECTION
          </span>
          <h1>
            Find your
            <br />
            <span>perfect slice.</span>
          </h1>
          <p>
            From timeless Italian classics to bold new creations.
            Every pizza has a story, and yours starts here.
          </p>

          <div className="menu-hero-bottom">
            <span>48 handcrafted recipes</span>
            <span className="menu-hero-divider" />
            <span>Freshly made, every day</span>
          </div>
        </motion.div>

        <motion.div
          className="menu-hero-image"
          initial={{ opacity: 0, scale: 0.9, rotate: 7 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.15 }}
        >
          <img
            src="https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=1000"
            alt="Freshly baked Italian pizza"
          />
          <div className="menu-hero-image-label">
            <span>MADE WITH LOVE</span>
            <strong>100% fresh</strong>
          </div>
        </motion.div>
      </section>

      <section className="menu-catalog container">
        <div className="menu-catalog-heading">
          <div>
            <span className="eyebrow">EXPLORE THE MENU</span>
            <h2>Something delicious <em>awaits.</em></h2>
            <p>Choose your favorite and let us take care of the rest.</p>
          </div>
          <div className="menu-catalog-count">
            <strong>{filteredPizzas.length.toString().padStart(2, "0")}</strong>
            <span>pizzas found</span>
          </div>
        </div>

        <div className="menu-toolbar">
          <div className="menu-search">
            <Search size={19} />
            <input
              type="search"
              placeholder="Search your favorite pizza..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button onClick={() => setSearch("")} aria-label="Clear search">
                <X size={16} />
              </button>
            )}
          </div>

          <button
            className={`menu-filter-toggle ${showFilters ? "active" : ""}`}
            onClick={() => setShowFilters((value) => !value)}
          >
            <SlidersHorizontal size={17} />
            Filters
            <ChevronDown size={15} />
          </button>

          <label className="menu-sort">
            <ArrowUpDown size={16} />
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
            >
              <option value="popular">Most popular</option>
              <option value="rating">Top rated</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="name">Name: A–Z</option>
            </select>
          </label>
        </div>

        <AnimatePresence>
          {showFilters && (
            <motion.div
              className="menu-filter-panel"
              initial={{ opacity: 0, height: 0, y: -8 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -8 }}
            >
              <div className="menu-filter-price">
                <div>
                  <strong>Maximum price</strong>
                  <span>{formatPrice(maxPrice)}</span>
                </div>
                <input
                  type="range"
                  min="70000"
                  max="200000"
                  step="5000"
                  value={maxPrice}
                  onChange={(event) =>
                    setMaxPrice(Number(event.target.value))
                  }
                />
              </div>

              <label className="menu-filter-check">
                <input
                  type="checkbox"
                  checked={onlyVegetarian}
                  onChange={(event) =>
                    setOnlyVegetarian(event.target.checked)
                  }
                />
                <Leaf size={16} />
                Vegetarian only
              </label>

              <label className="menu-filter-check">
                <input
                  type="checkbox"
                  checked={onlySpicy}
                  onChange={(event) => setOnlySpicy(event.target.checked)}
                />
                <Flame size={16} />
                Spicy only
              </label>

              <button className="menu-reset-button" onClick={resetFilters}>
                <RotateCcw size={15} />
                Reset filters
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="menu-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                activeCategory === category ? "active" : ""
              }
              onClick={() => setActiveCategory(category)}
            >
              {categoryLabels[category]}
            </button>
          ))}
        </div>

        <div className="menu-active-filters">
          {activeCategory !== "All" && (
            <span>
              {categoryLabels[activeCategory]}
              <button onClick={() => setActiveCategory("All")}>
                <X size={12} />
              </button>
            </span>
          )}
          {onlyVegetarian && (
            <span>
              Vegetarian
              <button onClick={() => setOnlyVegetarian(false)}>
                <X size={12} />
              </button>
            </span>
          )}
          {onlySpicy && (
            <span>
              Spicy
              <button onClick={() => setOnlySpicy(false)}>
                <X size={12} />
              </button>
            </span>
          )}
          {maxPrice < 200000 && (
            <span>
              Under {formatPrice(maxPrice)}
              <button onClick={() => setMaxPrice(200000)}>
                <X size={12} />
              </button>
            </span>
          )}
        </div>

        {filteredPizzas.length > 0 ? (
          <motion.div className="menu-product-grid" layout>
            <AnimatePresence mode="popLayout">
              {filteredPizzas.map((product, index) => (
                <MenuProductCard
                  key={product.id}
                  product={product}
                  index={index}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            className="menu-no-results"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Search size={34} />
            <h3>No pizzas found</h3>
            <p>Try another search or reset your filters.</p>
            <button className="btn btn-primary" onClick={resetFilters}>
              Reset everything
            </button>
          </motion.div>
        )}

        <div className="menu-bottom-note">
          <span className="menu-bottom-note-line" />
          <p>GOOD FOOD. GOOD MOOD. GREAT PIZZA.</p>
          <span className="menu-bottom-note-line" />
        </div>
      </section>

      <AnimatePresence>
        {quickViewProduct && (
          <QuickView
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
