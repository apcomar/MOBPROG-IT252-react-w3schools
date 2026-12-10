import React from "react";

// Higher-Order Component (HOC) adding consistent Hextech panel framing & badge header
const withHextechCard = (WrappedComponent, sectionTitle) => {
  return function HextechCardWrapper(props) {
    return (
      <section className="hextech-panel">
        {sectionTitle && <h2 className="hextech-section-title">{sectionTitle}</h2>}
        <WrappedComponent {...props} />
      </section>
    );
  };
};

export default withHextechCard;