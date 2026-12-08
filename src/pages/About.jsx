
import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, MapPin, Users, Target } from "lucide-react";

export default function About() {
  return (
    <div className="editorial-page">
      <section className="inner-hero inner-hero-about">
        <div className="inner-hero-copy">
          <div className="eyebrow">OUR STORY</div>
          <h1>
            More than water.
            <br />
            <span>A story of people, place and purpose.</span>
          </h1>
          <p>
            ANGAQUA was born from a deeply personal experience and a desire
            to care for family and community. Its story begins in the Eastern
            Cape and continues through a commitment to reliable hydration.
          </p>
        </div>
      </section>

      <section className="split-story">
        <div className="story-copy">
          <div className="eyebrow blue">FROM MSikaba</div>
          <h2>Where the story begins.</h2>
          <p>
            Msikaba is located in the Pondoland region of the Eastern Cape's
            Wild Coast, an area known for its dramatic river gorges, forests
            and coastline.
          </p>
          <p>
            For ANGAQUA, Msikaba is more than a location on a label. It is
            connected to the brand's Eastern Cape roots and the purpose that
            inspired its creation.
          </p>
          <Link className="editorial-link" to="/our-water">
            Discover Our Water <ArrowRight size={16} />
          </Link>
        </div>
        <div className="story-image story-image-about">
          <span>01 / PLACE</span>
        </div>
      </section>

      <section className="founding-story">
        <div className="founding-story-heading">
          <div className="eyebrow blue">OUR STORY</div>
          <h2>
            A story born from loss,
            <br />
            love and purpose.
          </h2>
          <p>The personal journey that inspired the birth of ANGAQUA.</p>
        </div>

        <div className="founding-story-content">
          <p>
            ANGAQUA was born out of a deeply personal journey. Following the
            passing of her beloved mother, Nontobeko Rose Yaphi, the founder,
            Anga Yaphi, faced an unexpected trial during the funeral in her
            home province of the Eastern Cape.
          </p>
          <p>
            Due to regional water scarcity, there was no clean water available
            to serve the family and the guests who had gathered to pay their
            respects.
          </p>
          <p>
            Determined to care for her community, Anga arranged to bring fresh,
            clean water all the way from Gauteng. That pivotal moment
            highlighted a critical need across the region and inspired the
            birth of ANGAQUA — a brand dedicated to honouring her mother's
            legacy by delivering pure, reliable hydration to every home and
            gathering.
          </p>
          <p className="founding-story-signature">
            ANGAQUA — inspired by a mother's legacy.
          </p>
        </div>
      </section>

      <section className="manifesto">
        <div className="manifesto-intro">
          <div className="eyebrow blue">OUR DIRECTION</div>
          <h2>
            A local brand
            <br />
            with a national ambition.
          </h2>
        </div>

        <div className="manifesto-list">
          <div>
            <span>01</span>
            <Target />
            <div>
              <h3>Our Vision</h3>
              <p>
                To build a South African bottled water brand recognised for
                its identity, provenance and community connection.
              </p>
            </div>
          </div>
          <div>
            <span>02</span>
            <Heart />
            <div>
              <h3>Our Mission</h3>
              <p>
                To develop ANGAQUA as a dependable bottled water brand rooted
                in Msikaba and serving customers across South Africa.
              </p>
            </div>
          </div>
          <div>
            <span>03</span>
            <Users />
            <div>
              <h3>Our People</h3>
              <p>
                To create opportunities for skills, jobs and community
                participation as the business grows.
              </p>
            </div>
          </div>
          <div>
            <span>04</span>
            <MapPin />
            <div>
              <h3>Our Place</h3>
              <p>
                Rooted in Msikaba in the Eastern Cape and connected to South
                Africa through every bottle.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="founder-strip">
        <div>
          <div className="eyebrow">THE FOUNDER</div>
          <h2>Nommiselo Anga Yaphi</h2>
          <p>Founder, ANGAQUA (Pty) Ltd</p>
        </div>
        <Link className="light-link-button" to="/contact">
          Connect with ANGAQUA <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
