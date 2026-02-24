import { useState } from "react";
import Header from "./components/header/header";
import CategoryBar from "./components/category_bar/categorybar";
import PropertyGrid from "./components/property_grid/propertygrid";
import PropertyModal from "./components/Modal/propertymodal";
import { PROPERTIES, CATEGORIES } from "./data/properties";
import "./App.css";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProperty, setSelectedProperty] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");

  // Filter by category first, then by search query (location / title match)
  const filtered = PROPERTIES.filter((p) => {
    const matchCategory = activeCategory === "all" || p.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchSearch = q === "" ||
      p.location.toLowerCase().includes(q) ||
      p.title.toLowerCase().includes(q) ||
      (p.region && p.region.toLowerCase().includes(q));
    return matchCategory && matchSearch;
  });

  return (
    <>
      <Header
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
      />
      <CategoryBar
        categories={CATEGORIES}
        active={activeCategory}
        onChange={setActiveCategory}
      />
      <PropertyGrid
        properties={filtered}
        onCardClick={setSelectedProperty}
      />
      {selectedProperty && (
        <PropertyModal
          property={selectedProperty}
          onClose={() => setSelectedProperty(null)}
        />
      )}
    </>
  );
}