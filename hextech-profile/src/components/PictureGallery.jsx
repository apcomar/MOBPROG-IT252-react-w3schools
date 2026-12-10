import { useState } from "react";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Hextech Core Interface",
    category: "UI / WebProg",
    caption: "Custom dark-slate and gold layout inspired by Hextech mechanics."
  },
  {
    id: 2,
    title: "Responsive Grid View",
    category: "Mobile Layout",
    caption: "Adaptive card layout tested across desktop and mobile viewports."
  },
  {
    id: 3,
    title: "Summoner Loadout & Skills",
    category: "Profile",
    caption: "Frontend, database, and scripting stack organized like champion abilities."
  },
  {
    id: 4,
    title: "Deployment Pipeline",
    category: "UI / WebProg",
    caption: "GitHub branch workflow and live static hosting setup."
  }
];

const CATEGORIES = ["All", "UI / WebProg", "Mobile Layout", "Profile"];

export default function PictureGallery() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section className="hex-panel">
      <h2 className="section-heading">Hextech Archive Gallery</h2>
      <p>Select a category or click a card to inspect details.</p>

      <div className="filter-row">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`nav-btn ${selectedCategory === cat ? "active" : ""}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="gallery-item"
            onClick={() => setActiveItem(item)}
          >
            <div className="gallery-thumb">HEX #{item.id}</div>
            <div className="gallery-meta">
              <div className="gallery-tag">{item.category}</div>
              <h3>{item.title}</h3>
              <p>{item.caption}</p>
            </div>
          </div>
        ))}
      </div>

      {activeItem && (
        <div
          className="lightbox-backdrop"
          onClick={() => setActiveItem(null)}
        >
          <div
            className="lightbox-box"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="gallery-tag">{activeItem.category}</div>
            <h3 className="section-heading">{activeItem.title}</h3>
            <p>{activeItem.caption}</p>
            <br />
            <button
              type="button"
              className="nav-btn active"
              onClick={() => setActiveItem(null)}
            >
              Close Preview
            </button>
          </div>
        </div>
      )}
    </section>
  );
}