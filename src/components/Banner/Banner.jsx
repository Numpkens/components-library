import React from "react";
import './Banner.css';

export default function Banner({ type, text, children }) {
  const bannerClassName = `banner banner-${type}`;

  const getIcon = () => {
    switch (type) {
      case "success":
        return "✓"; 
      case "attention":
        return "A";
      case "error":
        return "X"; 
      case "info":
        return "i";
      default:
        return null;
    }
  };

  return (
    <div className={bannerClassName}>
      <div style={{ marginRight: '10px' }}>{getIcon()}</div>
      <div>
        <p style={{ margin: 0 }}>{text}</p>
        {children} {/* This will render any content passed inside the <Banner> tag */}
      </div>
    </div>
  );
}
