import React from "react";
import { motion } from "framer-motion";
import RestaurantCard from "../components/wedding/RestaurantCard";

const restaurants = [
  {
    name: "Mar y Fuego",
    description:
      "Hidden gem behind the main strip with amazing wood fire pizza and more refined fish and meat dishes.",
    url: "https://www.google.com/maps/search/?api=1&query=Mar+y+Fuego+Samara+Costa+Rica",
    priceRange: "$$$",
    tags: ["Great Pizza", "Great Fish and Steak", "One of our Favorites"],
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Gusto",
    description:
      "On the beach spot with great breakfast and a huge variety of dishes for lunch and dinner.",
    url: "https://www.google.com/maps/search/?api=1&query=Gusto+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Great Breakfast", "On the Beach", "Lots of Variety"],
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "El Lagarto Steak House & Seafood",
    description:
      "Best steak in town. Great dishes all around from steak to seafood.",
    url: "https://www.google.com/maps/search/?api=1&query=El+Lagarto+Samara+Costa+Rica",
    priceRange: "$$$",
    tags: ["Best Steaks", "Lots of Variety", "On the Beach"],
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Roots Bakery & Cafe",
    description:
      "Great breakfast place with everything from pastries, coffee, smoothie, bowls. Also has more savory options like breakfast burritos.",
    url: "https://www.google.com/maps/search/?api=1&query=Roots+Bakery+Cafe+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Great Breakfast", "Pastries and Sweets", "Coffee"],
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Mr. Pelicano",
    description:
      "Best Asian-Costa Rican fusion in town. Great sushi with catch of the day, asian bowls, and fish tacos. Inside the Nature Center.",
    url: "https://www.google.com/maps/search/?api=1&query=Mr+Pelicano+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Best Fish Tacos", "Fresh Fish", "Asian Fusion"],
    rating: "⭐⭐⭐⭐⭐"
  },
  {
    name: "Kiwi Fast Casual Salad Bar",
    description:
      "Great healthy options from salads to smoothies. Perfect for a clean start to the day.",
    url: "https://www.google.com/maps/search/?api=1&query=Kiwi+Saladbar+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Best Health Food", "Smoothies", "Salads", "Healthy Bowls"],
    rating: "⭐⭐⭐⭐"
  },
  {
    name: "Sheriff Rustic",
    description:
      "Best ceviche in town, right at the end of the main strip through town.",
    url: "https://www.google.com/maps/search/?api=1&query=Sheriff+Rustic+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Great Ceviche", "On the Beach"],
    rating: "⭐⭐⭐"
  },
  {
    name: "Limey's",
    description:
      "Good pub style spot, 2 for 1 drinks during happy hour (3-6 pm).",
    url: "https://www.google.com/maps/search/?api=1&query=Limeys+Samara+Costa+Rica",
    priceRange: "$",
    tags: ["Good Drinks", "Happy Hour"],
    rating: "⭐⭐⭐"
  },
  {
    name: "Restaurante Bahía",
    description:
      "Only tried once but a very cool spot for dinner on the beach and fish was amazing.",
    url: "https://www.google.com/maps/search/?api=1&query=Restaurante+Bahia+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Great Fish", "On the Bgit each"],
    rating: "⭐⭐⭐"
  },
  {
    name: "Dos Gringos",
    description:
      "Microbrewery beers. Hit or miss on how many they have in stock.",
    url: "https://www.google.com/maps/search/?api=1&query=Dos+Gringos+Samara+Costa+Rica",
    priceRange: "$",
    tags: ["Craft Beers"],
    rating: "⭐⭐"
  },
  {
    name: "Locanda",
    description:
      "On the beach spot with good drinks and ceviche. Cool interior but sub par service.",
    url: "https://www.google.com/maps/search/?api=1&query=Locanda+Restuarant+Samara+Costa+Rica",
    priceRange: "$$",
    tags: ["Good Ceviche", "Good Cocktails", "Slow Service", "On the beach"],
    rating: "⭐⭐⭐"
  },
];

export default function Restaurants() {
  return (
    <div className="max-w-5xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="mb-10"
      >
        <p className="text-[11px] tracking-[0.3em] uppercase text-[#C9A96E] mb-3 font-light">
          Where to Eat
        </p>
        <h1
          className="text-3xl md:text-4xl text-gray-800 font-light"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Restaurants
        </h1>
        <p className="text-gray-400 text-sm font-light mt-3 max-w-lg">
          We've curated a selection of our favorite places to eat in Sámara —
          from casual bites to memorable dining experiences.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {restaurants.map((restaurant, index) => (
          <RestaurantCard
            key={restaurant.name}
            {...restaurant}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}