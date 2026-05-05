import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

export default function RestaurantCard({
  name,
  url,
  description,
  tags = [],
  cuisine,
  priceRange,
  rating,
}) {
  const handleClick = () => {
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
    }
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      onClick={handleClick}
      className="border border-gray-100 rounded-xl p-5 bg-white cursor-pointer hover:shadow-md transition-all duration-300 group"
    >
      {/* Header */}
      <div className="flex justify-between items-start mb-2">
        <h3
          className="text-lg text-gray-800 flex items-center gap-1"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          {name}

          {url && (
            <ExternalLink className="w-3.5 h-3.5 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
          )}
        </h3>

        {priceRange && (
          <span className="text-sm text-gray-400">{priceRange}</span>
        )}
      </div>

      {/* Cuisine */}
      {cuisine && (
        <p className="text-sm text-gray-500 mb-1">{cuisine}</p>
      )}

      {/* Description */}
      {description && (
        <p className="text-sm text-gray-500 mb-3">
          {description}
        </p>
      )}

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-3">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="text-xs px-2 py-1 rounded-full bg-gray-100 text-gray-600 group-hover:bg-gray-200 transition-colors duration-200"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Footer */}
      {rating && (
        <div className="flex justify-between items-center text-sm text-gray-500">
          <span>⭐ {rating}</span>
        </div>
      )}
    </motion.div>
  );
}