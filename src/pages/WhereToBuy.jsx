import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Building2, CalendarDays, MapPin, Store } from "lucide-react";

export default function WhereToBuy() {
  return (
    <div className="editorial-page">
      <section className="inner-hero inner-hero-where">
        <div className="inner-hero-copy">
          <div className="eyebrow">WHERE TO BUY</div>
          <h1>ANGAQUA<br /><span>near you.</span></h1>
          <p>Connect with ANGAQUA through retailers, businesses, hospitality, events and community channels as the network grows.</p>
        </div>
      </section>

      <section className="where-intro">
        <div>
          <div className="eyebrow blue">DISTRIBUTION</div>
          <h2>Find ANGAQUA<br />where you need it.</h2>
        </div>
        <div>
          <p>The ANGAQUA distribution network is being developed across South Africa. This page is structured to accommodate approved retailers, distributors and outlets by location.</p>
          <Link className="editorial-link" to="/contact">Ask where to find ANGAQUA <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="channel-list">
        <div><Store /><span>01</span><div><h3>Retail</h3><p>Independent retailers, spaza shops, farm stalls and future retail partners.</p></div></div>
        <div><Building2 /><span>02</span><div><h3>Corporate & offices</h3><p>Recurring supply for workplaces, boardrooms and business functions.</p></div></div>
        <div><CalendarDays /><span>03</span><div><h3>Events & hospitality</h3><p>Conferences, weddings, hotels, restaurants, sporting events and caterers.</p></div></div>
        <div><MapPin /><span>04</span><div><h3>Community</h3><p>Bulk supply for schools, churches, sports clubs and community gatherings.</p></div></div>
      </section>

      <section className="where-cta">
        <div className="where-map-art"><MapPin size={42} /><span>MSIKABA · EASTERN CAPE</span></div>
        <div><div className="eyebrow blue">LOOKING FOR ANGAQUA?</div><h2>Tell us where you are<br />and what you need.</h2><Link className="primary-btn" to="/contact">Contact ANGAQUA <ArrowRight size={16} /></Link></div>
      </section>
    </div>
  );
}
