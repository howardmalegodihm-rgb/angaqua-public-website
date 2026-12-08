
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Droplets,
  FlaskConical,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

export default function OurWater() {
  return (
    <div className="editorial-page">
      {/* Our Water hero */}
      <section className="inner-hero inner-hero-water">
        <div className="inner-hero-copy">
          <div className="eyebrow">OUR WATER</div>

          <h1>
            From the landscape
            <br />
            <span>of the Eastern Cape.</span>
          </h1>

          <p>
            From Msikaba in the Eastern Cape. ANGAQUA's stated
            treatment process includes ultraviolet (UV) and
            ozone (O₃) treatment.
          </p>
        </div>
      </section>

      {/* Our water philosophy */}
      <section className="water-introduction">
        <div>
          <div className="eyebrow blue">
            THE ANGAQUA APPROACH
          </div>

          <h2>
            Water deserves
            <br />
            care at every stage.
          </h2>
        </div>

        <div>
          <p>
            ANGAQUA is being developed around a simple principle:
            customers should be able to understand where the
            water comes from, how it is handled and how its
            quality is managed.
          </p>

          <p>
            The stated treatment process includes UV
            (ultraviolet) and O₃ (ozone) treatment. Production,
            testing and regulatory details should be presented
            once formally confirmed, keeping the public
            information accurate and transparent.
          </p>
        </div>
      </section>

      {/* From source to customer */}
      <section className="water-process">
        <div className="water-process-image" />

        <div className="water-process-content">
          <div className="eyebrow">
            FROM SOURCE TO CUSTOMER
          </div>

          <div className="process-line">
            <span>01</span>
            <Droplets />

            <div>
              <h3>Source</h3>
              <p>
                Water sourced from Msikaba in the Eastern Cape.
              </p>
            </div>
          </div>

          <div className="process-line">
            <span>02</span>
            <FlaskConical />

            <div>
              <h3>Treatment &amp; testing</h3>
              <p>
                UV (ultraviolet) and O₃ (ozone) treatment,
                alongside appropriate quality checks and
                verification.
              </p>
            </div>
          </div>

          <div className="process-line">
            <span>03</span>
            <ShieldCheck />

            <div>
              <h3>Bottling</h3>
              <p>
                Controlled packaging, sealing, labelling and
                preparation in accordance with confirmed
                production procedures.
              </p>
            </div>
          </div>

          <div className="process-line">
            <span>04</span>
            <Sparkles />

            <div>
              <h3>Ready for you</h3>
              <p>
                A clear, dependable water experience for
                everyday use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact call to action */}
      <section className="dark-cta">
        <div>
          <div className="eyebrow">QUALITY &amp; SAFETY</div>

          <h2>
            Quality is at the heart
            <br />
            of every bottle.
          </h2>
        </div>

        <Link className="light-link-button" to="/contact">
          Ask ANGAQUA <ArrowRight size={16} />
        </Link>
      </section>
    </div>
  );
}
