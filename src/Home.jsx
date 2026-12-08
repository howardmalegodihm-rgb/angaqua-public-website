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
import "./home-aligned.css";

/*
  ANGAQUA PUBLIC PORTAL — HOME
  IMPORTANT:
  The Public Portal images are in:
  public/angaqua-home-dark.jpg
  public/angaqua-home-light.jpg

  Do not change these paths to staff-portal assets.
*/

export default function Home() {
  const [light, setLight] = useState(false);

  return (
    <div className={`angaqua-home ${light ? "home-light" : "home-dark"}`}>

      {/* =====================================================
          HERO
         ===================================================== */}
      <section className={`aligned-home ${light ? "aligned-light" : "aligned-dark"}`}>
        <div className="aligned-hero">

          {/* REAL PUBLIC PORTAL BACKGROUND IMAGE */}
          <div className="aligned-background" aria-hidden="true" />

          <div className="aligned-overlay" aria-hidden="true" />

          {/* Theme switch */}
          <div className="aligned-theme-switch">
            <button
              type="button"
              className={!light ? "chosen" : ""}
              onClick={() => setLight(false)}
              aria-label="Use dark theme"
            >
              <Moon size={13} />
              Dark
            </button>

            <button
              type="button"
              className={light ? "chosen" : ""}
              onClick={() => setLight(true)}
              aria-label="Use light theme"
            >
              <Sun size={13} />
              Light
            </button>
          </div>

          {/* Hero copy */}
          <div className="aligned-copy">
            <div className="aligned-eyebrow">
              PURE WATER FROM MSIKABA
            </div>

            <h1>
              Pure.
              <br />
              Reliable.
              <br />
              <span>Local.</span>
            </h1>

            <p>
              Water with a local purpose — bringing ANGAQUA to customers,
              communities and businesses across South Africa.
            </p>

            <div className="aligned-actions">
              <Link className="aligned-primary" to="/our-water">
                Discover Our Water
                <ArrowRight size={17} />
              </Link>

              <Link className="aligned-secondary" to="/contact">
                Get a Quote
                <ArrowRight size={17} />
              </Link>
            </div>

            <div className="aligned-proof">
              <div>
                <Droplets size={22} />
                <strong>Pure</strong>
                <small>Refreshing still water</small>
              </div>

              <div>
                <ShieldCheck size={22} />
                <strong>Reliable</strong>
                <small>A brand built on trust</small>
              </div>

              <div>
                <MapPin size={22} />
                <strong>Local</strong>
                <small>Rooted in Msikaba</small>
              </div>
            </div>
          </div>

          <div className="aligned-location">
            <span>01</span>
            <b>MSIKABA</b>
            <small>EASTERN CAPE · SOUTH AFRICA</small>
          </div>

          <div className="aligned-scroll">
            SCROLL TO EXPLORE
            <span />
          </div>

          {/* Invisible navigation hotspots are intentionally omitted.
              The real navigation remains in App.jsx. */}
        </div>
      </section>

      {/* =====================================================
          ORIGIN
         ===================================================== */}
      <section className="home-origin">
        <div className="home-origin-copy">
          <div className="home-eyebrow">OUR ORIGIN</div>

          <h2>
            From Msikaba.
            <br />
            For South Africa.
          </h2>

          <p>
            ANGAQUA is being built around a simple idea: quality water,
            presented honestly, with a strong local identity.
          </p>

          <p>
            Our story begins in Msikaba in the Eastern Cape and grows through
            the people, customers and communities connected to the brand.
          </p>

          <Link className="home-text-link" to="/about">
            Discover ANGAQUA
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="home-origin-word" aria-hidden="true">
          <span>MSIKABA</span>
          <small>EASTERN CAPE</small>
        </div>
      </section>

      {/* =====================================================
          PROMISE
         ===================================================== */}
      <section className={`home-promise ${light ? "promise-light" : ""}`}>
        <div className="home-promise-heading">
          <div className="home-eyebrow">THE ANGAQUA PROMISE</div>
          <h2>
            Water should feel
            <br />
            <span>simple.</span>
          </h2>
        </div>

        <div className="home-promise-copy">
          <p>
            We want ANGAQUA to be easy to understand, easy to trust and easy
            to choose — from the first bottle to long-term business supply.
          </p>

          <div className="home-promise-line">
            <span>PURE</span>
            <i />
            <span>RELIABLE</span>
            <i />
            <span>LOCAL</span>
          </div>
        </div>
      </section>

      {/* =====================================================
          RANGE
         ===================================================== */}
      <section className="home-range">
        <div className="home-range-copy">
          <div className="home-eyebrow">THE RANGE</div>
          <h2>
            Formats for
            <br />
            real life.
          </h2>

          <p>
            From everyday refreshment to hospitality, events and business
            supply, ANGAQUA is designed around practical customer needs.
          </p>

          <Link className="home-text-link" to="/products">
            Explore Products
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="home-range-list">
          {[
            ["330 ml", "Compact"],
            ["500 ml", "On-the-go"],
            ["750 ml", "Larger personal"],
            ["1.5 L", "Home & sharing"],
            ["5 L", "Bulk household"],
          ].map(([size, label]) => (
            <div className="home-range-row" key={size}>
              <strong>{size}</strong>
              <span>{label}</span>
              <ArrowRight size={15} />
            </div>
          ))}
        </div>
      </section>

      {/* =====================================================
          RESPONSIBILITY
         ===================================================== */}
      <section className="home-responsibility">
        <div className="home-responsibility-copy">
          <div className="home-eyebrow">OUR RESPONSIBILITY</div>

          <h2>
            Building
            <br />
            responsibly.
          </h2>

          <p>
            ANGAQUA's approach to sustainability is intended to be practical,
            measurable and grounded in what the business actually does.
          </p>

          <Link className="home-light-link" to="/sustainability">
            Explore Sustainability
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="home-responsibility-lines">
          <div>
            <Droplets size={21} />
            <span>
              <b>Water stewardship</b>
              <small>Responsible water use</small>
            </span>
          </div>

          <div>
            <Recycle size={21} />
            <span>
              <b>Packaging</b>
              <small>Responsible recycling</small>
            </span>
          </div>

          <div>
            <Users size={21} />
            <span>
              <b>Local opportunity</b>
              <small>People and suppliers</small>
            </span>
          </div>
        </div>
      </section>

      {/* =====================================================
          BUSINESS
         ===================================================== */}
      <section className="home-business">
        <div>
          <div className="home-eyebrow">FOR BUSINESS</div>
          <h2>
            A local water
            <br />
            partner.
          </h2>

          <p>
            Talk to ANGAQUA about supply for retail, hospitality, events,
            workplaces and other business requirements.
          </p>

          <Link className="home-text-link" to="/contact">
            Talk to ANGAQUA
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="home-business-mark">
          <Building2 size={46} />
          <span>ANGAQUA</span>
          <small>BUSINESS SUPPLY</small>
        </div>
      </section>

      {/* =====================================================
          FINAL CTA
         ===================================================== */}
      <section className="home-final">
        <div>
          <div className="home-eyebrow">FIND ANGAQUA</div>
          <h2>
            Ready to make
            <br />
            ANGAQUA yours?
          </h2>
        </div>

        <Link className="home-final-button" to="/where-to-buy">
          Where to Buy
          <ArrowRight size={18} />
        </Link>
      </section>

    </div>
  );
}
