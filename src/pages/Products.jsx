import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Droplets } from "lucide-react";

const products = [
  ["330 ml", "Everyday", "Compact format for everyday use, hospitality and events."],
  ["500 ml", "On-the-go", "A practical personal bottle for work, travel and retail."],
  ["750 ml", "Active lifestyles", "A larger personal serving for active days."],
  ["1.5 L", "Family & sharing", "A convenient format for homes and shared occasions."],
  ["5 L", "Bigger occasions", "A larger format for household and business requirements."],
];

export default function Products() {
  return (
    <div className="editorial-page">
      <section className="inner-hero inner-hero-products">
        <div className="inner-hero-copy">
          <div className="eyebrow">OUR PRODUCTS</div>
          <h1>Still water<br /><span>for every occasion.</span></h1>
          <p>A growing ANGAQUA range designed around everyday hydration, hospitality, business and larger shared occasions.</p>
        </div>
      </section>

      <section className="product-intro">
        <div>
          <div className="eyebrow blue">THE RANGE</div>
          <h2>Simple formats.<br />Clear purpose.</h2>
        </div>
        <p>Our current range is presented by size and intended use. Product availability and final specifications can be updated as the commercial range is confirmed.</p>
      </section>

      <section className="product-range-editorial">
        <div className="product-range-image" />
        <div className="product-list">
          {products.map(([size, name, text], index) => (
            <div className="product-row" key={size}>
              <span className="product-number">0{index + 1}</span>
              <Droplets className="product-icon" size={24} />
              <div><h3>{size}</h3><strong>{name}</strong><p>{text}</p></div>
              <Link to="/contact" aria-label={`Request information about ${size}`}><ArrowRight size={18} /></Link>
            </div>
          ))}
        </div>
      </section>

      <section className="range-cta">
        <div><div className="eyebrow blue">BUSINESS SUPPLY</div><h2>Need ANGAQUA<br />for your business?</h2></div>
        <Link className="primary-btn" to="/contact">Request a Quote <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}
