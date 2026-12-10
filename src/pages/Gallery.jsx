import React, { useState } from "react";
import withHextechCard from "../components/withHextechCard";
import PortalModal from "../components/PortalModal";

const GALLERY_ITEMS = [
  {
    id: 1,
    title: "Summoner Avatar",
    category: "Profile",
    image: `${import.meta.env.BASE_URL}profile.jpg`,
    description: "Main Summoner profile portrait styled with a Hextech rank frame.",
  },
  {
    id: 2,
    title: "Hextech UI Theme Preview",
    category: "UI Design",
    image: `${import.meta.env.BASE_URL}profile.jpg`,
    description: "Deep navy background (#091428), gold borders (#c8aa6e), and cyan accents (#0ac8b9).",
  },
  {
    id: 3,
    title: "IT252 Frontend Lab",
    category: "Coursework",
    image: `${import.meta.env.BASE_URL}profile.jpg`,
    description: "Responsive React + Vite single-page architecture deployed via GitHub Actions.",
  },
];

const GalleryContent = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [activeItem, setActiveItem] = useState(null);

  const categories = ["All", "Profile", "UI Design", "Coursework"];
  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <>
      <div className="filter-bar">
        {categories.map((cat) => (
          <button
            key={cat}
            type="button"
            className={selectedCategory === cat ? "hextech-btn active" : "hextech-btn"}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="gallery-grid">
        {filteredItems.map((item) => (
          <article
            key={item.id}
            className="gallery-card"
            onClick={() => setActiveItem(item)}
          >
            <img src={item.image} alt={item.title} className="gallery-thumb" />
            <div className="gallery-info">
              <span className="hextech-tag">{item.category}</span>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          </article>
        ))}
      </div>

      <PortalModal
        isOpen={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title || ""}
      >
        {activeItem && (
          <div className="modal-gallery-view">
            <img src={activeItem.image} alt={activeItem.title} className="modal-full-img" />
            <p>{activeItem.description}</p>
          </div>
        )}
      </PortalModal>
    </>
  );
};

const Gallery = withHextechCard(GalleryContent, "Hextech Archive & Picture Gallery");
export default Gallery;