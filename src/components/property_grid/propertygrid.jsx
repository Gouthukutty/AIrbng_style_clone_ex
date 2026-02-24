import PropertyCard from "../Propertycard/propertcard";
import "./propertygrid.css";

export default function PropertyGrid({ properties, onCardClick }) {
  if (properties.length === 0) {
    return (
      <div className="empty-state">
        <p className="empty-icon">🔍</p>
        <h2>No properties found</h2>
        <p>Try selecting a different category</p>
      </div>
    );
  }

  return (
    <main className="main">
      <div className="property-grid">
        {properties.map((property) => (
          <PropertyCard
            key={property.id}
            property={property}
            onClick={onCardClick}
          />
        ))}
      </div>
    </main>
  );
}