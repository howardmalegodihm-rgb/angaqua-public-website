import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, AlertCircle, FileText, MessageCircle } from "lucide-react";
import { api } from "../api";

const contactInitial = {
  name: "", company: "", email: "", phone: "", subject: "", message: ""
};

const quoteInitial = {
  name: "", company: "", email: "", phone: "", product: "500 ml",
  quantity: "", delivery_location: "", message: ""
};

export default function Contact() {
  const [mode, setMode] = useState("contact");
  const [contactForm, setContactForm] = useState(contactInitial);
  const [quoteForm, setQuoteForm] = useState(quoteInitial);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const update = (setter) => (event) => {
    const { name, value } = event.target;
    setter((current) => ({ ...current, [name]: value }));
    setSuccess("");
    setError("");
  };

  async function submitContact(event) {
    event.preventDefault();
    setSuccess(""); setError("");

    if (!contactForm.name.trim()) return setError("Please enter your name.");
    if (!contactForm.email.trim()) return setError("Please enter your email address.");
    if (!contactForm.message.trim()) return setError("Please enter your enquiry.");

    setLoading(true);
    try {
      const response = await api.publicContact({
        name: contactForm.name.trim(),
        company: contactForm.company.trim() || null,
        email: contactForm.email.trim(),
        phone: contactForm.phone.trim() || null,
        subject: contactForm.subject.trim() || "Website Enquiry",
        message: contactForm.message.trim(),
      });
      setSuccess(response?.message || "Thank you. Your enquiry has been received. Our team will contact you shortly.");
      setContactForm(contactInitial);
    } catch (err) {
      setError(err?.message || "We could not send your enquiry. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  async function submitQuote(event) {
    event.preventDefault();
    setSuccess(""); setError("");

    if (!quoteForm.name.trim()) return setError("Please enter your name.");
    if (!quoteForm.email.trim()) return setError("Please enter your email address.");
    if (!quoteForm.product.trim()) return setError("Please enter the product you require.");
    if (!quoteForm.quantity.trim()) return setError("Please enter the quantity you require.");

    setLoading(true);
    try {
      const response = await api.publicOrder({
        name: quoteForm.name.trim(),
        company: quoteForm.company.trim() || null,
        email: quoteForm.email.trim(),
        phone: quoteForm.phone.trim() || null,
        product: quoteForm.product.trim(),
        quantity: quoteForm.quantity.trim(),
        delivery_location: quoteForm.delivery_location.trim() || null,
        message: quoteForm.message.trim() || null,
      });
      setSuccess(response?.message || "Your quote request has been received.");
      setQuoteForm(quoteInitial);
    } catch (err) {
      setError(err?.message || "We could not submit your quote request. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  const form = mode === "contact" ? contactForm : quoteForm;
  const setForm = mode === "contact" ? setContactForm : setQuoteForm;

  return (
    <div className="contact-page">
      <section className="inner-hero inner-hero-contact">
        <div className="inner-hero-copy">
          <div className="eyebrow">{mode === "contact" ? "GET IN TOUCH" : "REQUEST A QUOTE"}</div>
          <h1>{mode === "contact" ? "Contact ANGAQUA." : "Get a Quote."}</h1>
          <p>{mode === "contact"
            ? "Whether you need information about our water, want to discuss supply or have a general enquiry, we would love to hear from you."
            : "Tell us what you need and the ANGAQUA team will follow up on your request."}</p>
        </div>
      </section>

      <section className="contact-layout-new">
        <div className="contact-copy-new">
          <div className="eyebrow blue">ANGAQUA</div>
          <h2>Pure.<br />Reliable.<br />Local.</h2>
          <p>Connect with ANGAQUA for bottled water enquiries, business requirements, quotations and general information.</p>

          <div className="contact-detail-list">
            <a href="tel:+27625011892"><Phone /><span><small>PHONE</small>+27 62 501 1892</span></a>
            <a href="mailto:angaqua8@gmail.com"><Mail /><span><small>EMAIL</small>angaqua8@gmail.com</span></a>
            <a className="angaqua-whatsapp-contact" href="https://wa.me/27625011892?text=Hello%20ANGAQUA%2C%20I%20would%20like%20to%20make%20an%20enquiry." target="_blank" rel="noopener noreferrer">
              <MessageCircle size={20} />
              <span>Chat with ANGAQUA on WhatsApp</span>
            </a>
            <div><MapPin /><span><small>LOCATION</small>Msikaba, Eastern Cape</span></div>
          </div>

          <div className="contact-image" />
        </div>

        <div className="form-panel">
          <div className="contact-mode-switcher">
            <button className={mode === "contact" ? "active" : ""} onClick={() => { setMode("contact"); setSuccess(""); setError(""); }}>
              <Mail size={16} /> Contact Us
            </button>
            <button className={mode === "quote" ? "active" : ""} onClick={() => { setMode("quote"); setSuccess(""); setError(""); }}>
              <FileText size={16} /> Get a Quote
            </button>
          </div>

          {success && <div className="form-message success"><CheckCircle size={17} /> {success}</div>}
          {error && <div className="form-message error"><AlertCircle size={17} /> {error}</div>}

          <form onSubmit={mode === "contact" ? submitContact : submitQuote}>
            <div className="form-grid">
              <label>Name<input name="name" value={form.name} onChange={update(setForm)} placeholder="Your name" /></label>
              <label>Company<input name="company" value={form.company} onChange={update(setForm)} placeholder="Company (optional)" /></label>
              <label>Email<input type="email" name="email" value={form.email} onChange={update(setForm)} placeholder="you@example.com" /></label>
              <label>Phone<input name="phone" value={form.phone} onChange={update(setForm)} placeholder="+27 ..." /></label>

              {mode === "contact" ? (
                <label className="full">Subject<input name="subject" value={form.subject} onChange={update(setForm)} placeholder="What can we help with?" /></label>
              ) : (
                <>
                  <label>Product<input name="product" value={form.product} onChange={update(setForm)} placeholder="e.g. 500 ml" /></label>
                  <label>Quantity<input name="quantity" value={form.quantity} onChange={update(setForm)} placeholder="e.g. 20 cases" /></label>
                  <label className="full">Delivery location<input name="delivery_location" value={form.delivery_location} onChange={update(setForm)} placeholder="City / province" /></label>
                </>
              )}

              <label className="full">Message<textarea name="message" value={form.message} onChange={update(setForm)} rows="6" placeholder={mode === "contact" ? "Tell us how we can help." : "Add any requirements or delivery notes."} /></label>
            </div>

            <button className="form-submit" type="submit" disabled={loading}>
              {loading ? "Sending..." : mode === "contact" ? "Send Enquiry" : "Submit Quote Request"}
              <Send size={16} />
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
