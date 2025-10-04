// pages/index.tsx

import PropertyCard from "@/components/PropertyCard"; // Import the new component
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { PropertyProps } from "@/interfaces";
import React from "react";
import HERO_BACKGROUND_IMAGE from "@/public/images/Hero section imge.svg";

// Pill Component for filters (no changes needed here)
const Pill: React.FC<{ label: string; onClick?: () => void }> = ({ label, onClick }) => (
  <button
    onClick={onClick}
    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-full hover:bg-gray-200 focus:outline-none transition"
  >
    {label}
  </button>
);

const HomePage = () => {
  const filters = ["Top Villa", "Self Checkin", "Free Parking", "Pet Friendly", "Pool", "Mountain View"];

  return (
    <div>
      {/* Hero Section */}
      <section
        className="relative h-96 bg-cover bg-center flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${HERO_BACKGROUND_IMAGE})` }}
      >
        <div className="absolute inset-0 bg-black opacity-50"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-2">Find your favorite place here!</h1>
          <p className="text-lg md:text-xl">The best prices for over 2 million properties worldwide.</p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12">
        {/* Filter Section */}
        <section className="mb-12">
          <div className="flex flex-wrap items-center gap-3">
            <h2 className="text-lg font-semibold mr-4">Filters:</h2>
            {filters.map((filter) => (
              <Pill key={filter} label={filter} />
            ))}
          </div>
        </section>

        {/* Listing Section */}
        <section>
          <h2 className="text-3xl font-bold mb-8">Our Top Rated Properties</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {PROPERTYLISTINGSAMPLE.map((property: PropertyProps) => (
              // Use the new PropertyCard component
              <PropertyCard key={property.name} property={property} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;