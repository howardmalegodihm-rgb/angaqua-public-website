
import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sun,
  Moon,
  Droplets,
  ShieldCheck,
  Leaf,
  MapPin,
  Recycle,
  Users,
  Building2
} from "lucide-react";

import "../home-aligned.css";

export default function Home() {
  const [light, setLight] = useState(false);

  return (
    <div className={`angaqua-home ${light ? "home-light" : "home-dark"}`}>
      <main className="aligned-home">

        {/* HERO SECTION */}
        <section className="aligned-hero">
          <div className="aligned-background" aria-hidden="true" />
          <div className="aligned-overlay" aria-hidden="true" />

          <div className="aligned-theme-switch">
            <button
              type="button"
              className={!light ? "chosen" : ""}
              onClick={() => setLight(false)}
              aria-pressed={!light}
            >
              <Moon size={13} /> Dark
            </button>

            <button
              type="button"
              className={light ? "chosen" : ""}
              onClick={() => setLight(true)}
              aria-pressed={light}
            >
              <Sun size={13} /> Light
            </button>
          </div>

          <div className="aligned-copy">
            <div className="aligned-eyebrow">
              PURE WATER FROM MSikaba
            </div>

            <h1>
              Pure.
              <br />
              Reliable.
              <br />
              <span>Local.</span>
            </h1>

            <p>
              Water with a local purpose — bringing ANGAQUA
              to customers, communities and businesses across
              South Africa.
            </p>

            <div className="aligned-actions">
              <Link className="aligned-primary" to="/our-water">
                Discover Our Water <ArrowRight size={17} />
              </Link>

              <Link className="aligned-secondary" to="/contact">
                Get a Quote <ArrowRight size={17} />
              </Link>
            </div>

            <div className="aligned-proof">
              <div>
                <Droplets size={21} />
                <strong>Pure</strong>
                <small>Refreshing still water</small>
              </div>

              <div>
                <ShieldCheck size={21} />
                <strong>Reliable</strong>
                <small>A brand built on trust</small>
              </div>

              <div>
                <Leaf size={21} />
                <strong>Responsible</strong>
                <small>Care for our environment</small>
              </div>
            </div>
          </div>

          <div className="aligned-location">
            <span>OUR ORIGIN</span>
            <b>MSIKABA</b>
            <small>EASTERN CAPE · SOUTH AFRICA</small>
          </div>

          <div className="aligned-scroll">
            <span />
            SCROLL TO DISCOVER
          </div>
        </section>

        {/* OUR WATER */}
        <section className="home-origin">
          <div className="home-origin-copy">
            <div className="home-eyebrow">OUR WATER · OUR ORIGIN</div>

            <h2>
              From the landscape
              <br />
              of the Eastern Cape.
            </h2>

            <p>
              Discover ANGAQUA, a South African water brand
              inspired by its Eastern Cape roots and a commitment
              to reliable hydration.
            </p>

            <Link className="home-text-link" to="/our-water">
              Discover Our Water <ArrowRight size={16} />
            </Link>
          </div>

          <div
            className="home-origin-image"
            role="img"
            aria-label="Eastern Cape landscape"
          >
            <div className="home-image-caption">
              <span>INSPIRED BY OUR ROOTS</span>
              <b>Eastern Cape</b>
              <small>SOUTH AFRICA</small>
            </div>
          </div>
        </section>

        {/* OUR PROMISE */}
        <section className="home-promise">
          <div className="home-promise-image" aria-hidden="true" />

          <div className="home-promise-content">
            <div className="home-eyebrow">THE ANGAQUA PROMISE</div>

            <h2>
              Every drop.
              <br />
              <span>Matters.</span>
            </h2>

            <p>
              We aim to make dependable hydration part of
              everyday life, while building a brand rooted in
              care, trust and community.
            </p>

            <div className="home-promise-line">
              <Droplets size={19} />
              PURE WATER. PURPOSEFUL LIVING.
            </div>
          </div>
        </section>

        {/* PRODUCT RANGE */}
        <section className="home-range">
          <div className="home-range-image" aria-hidden="true" />

          <div className="home-range-copy">
            <div className="home-eyebrow">THE ANGAQUA COLLECTION</div>

            <h2>
              Hydration
              <br />
              for every
              <br />
              occasion.
            </h2>

            <p>
              Explore our water range for everyday enjoyment,
              hospitality and business needs.
            </p>

            <Link className="home-text-link" to="/products">
              Explore Products <ArrowRight size={16} />
            </Link>
          </div>

          <div className="home-range-list">
            <div className="home-range-row">
              <strong>Still</strong>
              <span>Everyday hydration</span>
              <ArrowRight size={17} />
            </div>

            <div className="home-range-row">
              <strong>Personal</strong>
              <span>On-the-go refreshment</span>
              <ArrowRight size={17} />
            </div>

            <div className="home-range-row">
              <strong>Family</strong>
              <span>For sharing at home</span>
              <ArrowRight size={17} />
            </div>

            <div className="home-range-row">
              <strong>Business</strong>
              <span>Hospitality and supply</span>
              <ArrowRight size={17} />
            </div>
          </div>
        </section>

        {/* SUSTAINABILITY */}
        <section className="home-responsibility">
          <div
            className="home-responsibility-image"
            aria-hidden="true"
          />

          <div className="home-responsibility-content">
            <div className="home-eyebrow">OUR RESPONSIBILITY</div>

            <h2>
              Care for water.
              <br />
              Care for tomorrow.
            </h2>

            <p>
              We recognise the importance of responsible water
              stewardship and protecting the environments on
              which communities depend.
            </p>

            <Link
              className="home-light-link"
              to="/sustainability"
            >
              Our Sustainability Approach <ArrowRight size={16} />
            </Link>
          </div>

          <div className="home-responsibility-lines">
            <div>
              <Droplets size={23} />
              <span>
                <b>Water stewardship</b>
                <small>Respecting a vital resource</small>
              </span>
            </div>

            <div>
              <Recycle size={23} />
              <span>
                <b>Responsible practices</b>
                <small>Considering our environmental impact</small>
              </span>
            </div>

            <div>
              <Users size={23} />
              <span>
                <b>Community</b>
                <small>People at the heart of our purpose</small>
              </span>
            </div>
          </div>
        </section>

        {/* BUSINESS */}
        <section className="home-business">
          <div className="home-business-image" aria-hidden="true" />

          <div className="home-business-content">
            <div className="home-eyebrow">FOR BUSINESS</div>

            <h2>
              A refreshing
              <br />
              partner for
              <br />
              your business.
            </h2>

            <p>
              Connect with ANGAQUA about water supply for
              hospitality, events and business requirements.
            </p>

            <Link className="home-text-link" to="/contact">
              Discuss Your Requirements <ArrowRight size={16} />
            </Link>
          </div>

          <div className="home-business-mark">
            <Building2 size={58} strokeWidth={1.2} />
            <span>ANGAQUA</span>
            <small>PURE · RELIABLE · LOCAL</small>
          </div>
        </section>

        {/* FINAL CALL TO ACTION */}
        <section className="home-final">
          <div>
            <div className="home-eyebrow">YOUR NEXT REFRESHMENT</div>

            <h2>
              Discover the ANGAQUA difference.
            </h2>

            <p>
              Connect with us to learn more about our water
              and business enquiries.
            </p>
          </div>

          <Link className="home-final-button" to="/contact">
            Get in Touch <ArrowRight size={17} />
          </Link>
        </section>

      </main>
    </div>
  );
}
