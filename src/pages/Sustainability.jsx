import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Droplets, Leaf, Recycle, Users } from "lucide-react";

export default function Sustainability() {
  return (
    <div className="editorial-page">
      <section className="inner-hero inner-hero-sustainability">
        <div className="inner-hero-copy">
          <div className="eyebrow">SUSTAINABILITY</div>
          <h1>Good water.<br /><span>Brighter futures.</span></h1>
          <p>Responsible water use, recyclable packaging and local opportunity are part of the direction ANGAQUA is building toward.</p>
        </div>
      </section>

      <section className="sustain-intro">
        <div className="sustain-intro-copy">
          <div className="eyebrow blue">OUR COMMITMENT</div>
          <h2>Build responsibly<br />from the beginning.</h2>
          <p>Sustainability should describe what ANGAQUA actually does — not just what sounds good. The public commitments on this page are therefore framed as areas of focus and can be updated with verified operational measures.</p>
        </div>
        <div className="sustain-image" />
      </section>

      <section className="commitment-list">
        <div><Recycle /><span>01</span><div><h3>Packaging & recycling</h3><p>Promote responsible packaging choices and clear recycling guidance.</p></div></div>
        <div><Droplets /><span>02</span><div><h3>Water stewardship</h3><p>Improve water efficiency, protect resources and reduce avoidable losses.</p></div></div>
        <div><Leaf /><span>03</span><div><h3>Responsible operations</h3><p>Reduce waste, improve efficiency and maintain good environmental practices.</p></div></div>
        <div><Users /><span>04</span><div><h3>Local opportunity</h3><p>Support local employment, suppliers, distribution and community initiatives where applicable.</p></div></div>
      </section>

      <section className="dark-cta">
        <div><div className="eyebrow">THE DIRECTION</div><h2>Local value should<br />travel with every bottle.</h2></div>
        <Link className="light-link-button" to="/contact">Talk to ANGAQUA <ArrowRight size={16} /></Link>
      </section>
    </div>
  );
}
