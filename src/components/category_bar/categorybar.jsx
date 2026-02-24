import "./categorybar.css";

export default function CategoryBar({ categories, active, onChange }) {
  return (
    <div className="category-bar">
      <div className="category-inner">
        {categories.map((cat) => (
          <button
            key={cat.id}
            className={`category-item ${active === cat.id ? "active" : ""}`}
            onClick={() => onChange(cat.id)}
          >
            <span className="category-emoji">{cat.emoji}</span>
            <span className="category-label">{cat.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}