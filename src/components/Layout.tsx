import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import {
  Check,
  Copy,
  FileDown,
  HeartHandshake,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Phone,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home', id: 'nav-home' },
  { to: '/academics', label: 'Academic Performance', id: 'nav-academics' },
  { to: '/admissions', label: 'Admissions', id: 'nav-admissions' },
  { to: '/about', label: 'About Us', id: 'nav-about' },
  { to: '/gallery', label: 'Gallery', id: 'nav-gallery' },
  { to: '/clubs', label: 'Clubs & Activities', id: 'nav-clubs' },
  { to: '/community', label: 'School Community', id: 'nav-community' },
  { to: '/news', label: 'News', id: 'nav-news' },
  { to: '/contact', label: 'Contact Us', id: 'nav-contact' },
];

export function Layout({ children }: { children: React.ReactNode }) {
  const { catalog, user, donateModalOpen, openDonateModal, closeDonateModal, signOutUser } =
    useSite();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const org = catalog.organization;
  const whatsappHref = `https://wa.me/${org.contacts.whatsappNumber}?text=${encodeURIComponent(
    "Hello ICAN Administration, I would like to inquire about Imani Children's Abilities Network."
  )}`;

  const copyValue = (val: string, key: string) => {
    navigator.clipboard?.writeText(val);
    setCopiedCode(key);
    setTimeout(() => setCopiedCode(null), 2200);
  };

  return (
    <div>
      <a href="#main-content" className="skip-link" id="skip-to-main">
        Skip to main content
      </a>

      {/* Utility Contact & Safeguarding Strip */}
      <div className="utility-bar">
        <div className="container utility-bar-inner">
          <div className="utility-links">
            <a
              href={`tel:${org.contacts.primaryPhone.replace(/\s+/g, '')}`}
              className="utility-item"
              id="utility-phone-link"
            >
              <Phone size={14} />
              <span>{org.contacts.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${org.contacts.generalEmail}`}
              className="utility-item"
              id="utility-email-link"
            >
              <Mail size={14} />
              <span>{org.contacts.generalEmail}</span>
            </a>
            <span className="utility-item">
              <ShieldCheck size={14} />
              <span>Child Safeguarding & Inclusive Education • Uganda</span>
            </span>
          </div>

          <div className="utility-links">
            {user && (
              <button
                type="button"
                onClick={signOutUser}
                className="utility-item"
                id="utility-signout-btn"
                style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
              >
                <LogOut size={14} />
                <span>Signed in ({user.email}) • Sign out</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Sticky 9-Page Header */}
      <header className="site-header">
        <div className="container header-inner">
          <Link to="/" className="brand-link" id="header-brand-link">
            <img
              src="/images/ican-logo.jpg"
              alt="Imani Children's Abilities Network Emblem"
              className="brand-logo"
            />
            <div className="brand-text">
              <span className="brand-acronym">{org.shortName}</span>
              <span className="brand-fullname">{org.name}</span>
            </div>
          </Link>

          <nav className="desktop-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                id={item.id}
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              onClick={openDonateModal}
              className="btn btn-gold btn-sm"
              id="header-support-btn"
            >
              <HeartHandshake size={16} />
              <span>Support / Donate</span>
            </button>

            <button
              type="button"
              className="mobile-menu-btn"
              id="mobile-menu-toggle"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <nav className="mobile-drawer" aria-label="Mobile Navigation">
            <div className="mobile-nav-grid">
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  id={`mobile-${item.id}`}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                >
                  {item.label}
                </NavLink>
              ))}
            </div>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <Link
                to="/admissions"
                onClick={() => setMobileOpen(false)}
                className="btn btn-primary btn-sm"
                id="mobile-apply-cta"
              >
                Apply for Admission
              </Link>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openDonateModal();
                }}
                className="btn btn-gold btn-sm"
                id="mobile-donate-cta"
              >
                MTN & Airtel Support
              </button>
            </div>
          </nav>
        )}
      </header>

      {/* Main Page View */}
      <main id="main-content">{children}</main>

      {/* Direct WhatsApp Communication Integration */}
      <a
        href={whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-fab"
        id="floating-whatsapp-link"
        aria-label="Chat with ICAN Administration on WhatsApp"
      >
        <MessageCircle size={20} />
        <span>WhatsApp ICAN</span>
      </a>

      {/* MTN Mobile Money & Airtel Money Support Modal */}
      {donateModalOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="donate-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeDonateModal();
          }}
        >
          <div className="modal-dialog">
            <div className="modal-header">
              <div>
                <span className="eyebrow">Sponsor a Child & Restore Hope</span>
                <h2 id="donate-modal-title" style={{ marginBottom: '6px' }}>
                  Support ICAN via MTN & Airtel Mobile Money
                </h2>
                <p style={{ marginBottom: 0, fontSize: '0.93rem' }}>
                  Contributions directly fund inclusive primary bursaries, Braille and assistive
                  materials, hot school meals, and residential care at Imani Children&apos;s Home.
                </p>
              </div>
              <button
                type="button"
                className="modal-close-btn"
                id="close-donate-modal-btn"
                aria-label="Close support dialog"
                onClick={closeDonateModal}
              >
                <X size={18} />
              </button>
            </div>

            <div className="notice-callout" style={{ marginBottom: '22px' }}>
              <ShieldCheck size={22} color="var(--green-700)" style={{ flexShrink: 0 }} />
              <div style={{ fontSize: '0.88rem', color: 'var(--ink-700)' }}>
                <strong>Official Account Name:</strong> {catalog.payments.accountHolder}.{' '}
                {catalog.payments.notice}
              </div>
            </div>

            <div className="grid-2" style={{ marginBottom: '24px' }}>
              {catalog.payments.channels.map((ch) => (
                <div key={ch.id} className="payment-card">
                  <span
                    className={`tag ${ch.badgeColor === 'gold' ? 'tag-gold' : 'tag-crimson'}`}
                    style={{ marginBottom: '10px' }}
                  >
                    {ch.provider}
                  </span>
                  <div style={{ fontSize: '0.82rem', color: 'var(--ink-500)' }}>
                    Merchant Code
                  </div>
                  <div className="code-pill-row">
                    <span className="merchant-number">{ch.merchantCode}</span>
                    <button
                      type="button"
                      className="btn btn-outline btn-sm"
                      id={`copy-merchant-${ch.id}`}
                      onClick={() => copyValue(ch.merchantCode, ch.id)}
                    >
                      {copiedCode === ch.id ? <Check size={14} /> : <Copy size={14} />}
                      <span>{copiedCode === ch.id ? 'Copied' : 'Copy'}</span>
                    </button>
                  </div>
                  <div style={{ fontSize: '0.85rem', marginBottom: '10px' }}>
                    <strong>Direct Line:</strong> {ch.phoneNumber}
                    <br />
                    <strong>Registered Name:</strong> {ch.accountName}
                  </div>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: '18px',
                      fontSize: '0.84rem',
                      color: 'var(--ink-700)',
                    }}
                  >
                    {ch.ussdSteps.map((s) => (
                      <li key={s} style={{ marginBottom: '4px' }}>
                        {s}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>

            <h3 style={{ fontSize: '1.08rem', marginBottom: '12px' }}>
              How Your Contribution Helps a Child
            </h3>
            <div className="grid-3">
              {catalog.payments.impactExamples.map((ex) => (
                <div
                  key={ex.amountUgx}
                  style={{
                    padding: '14px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--green-50)',
                    border: '1px solid var(--border-subtle)',
                  }}
                >
                  <div style={{ fontWeight: 700, color: 'var(--green-800)', marginBottom: '4px' }}>
                    {ex.amountUgx}
                  </div>
                  <div style={{ fontSize: '0.83rem', color: 'var(--ink-700)' }}>{ex.impact}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '14px' }}>
                <img
                  src="/images/ican-logo.jpg"
                  alt="ICAN Emblem"
                  style={{ width: '50px', height: '50px', borderRadius: '50%' }}
                />
                <div>
                  <div
                    style={{
                      fontFamily: 'var(--font-display)',
                      fontSize: '1.15rem',
                      fontWeight: 700,
                      color: 'var(--surface-white)',
                    }}
                  >
                    {org.name}
                  </div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--gold-400)', fontWeight: 600 }}>
                    {org.tagline}
                  </div>
                </div>
              </div>
              <p style={{ color: 'hsla(0,0%,100%,0.8)', fontSize: '0.9rem', marginBottom: '16px' }}>
                Restoring hope, dignity, and opportunity to vulnerable and special-needs children in
                Uganda through two inclusive schools and a supported children&apos;s home.
              </p>
              <button
                type="button"
                onClick={openDonateModal}
                className="btn btn-gold btn-sm"
                id="footer-donate-btn"
              >
                <HeartHandshake size={16} />
                <span>MTN & Airtel Mobile Money</span>
              </button>
            </div>

            <div>
              <div className="footer-heading">Website Modules</div>
              <ul className="footer-list">
                {NAV_ITEMS.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} id={`footer-${item.id}`}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-heading">Our Institutions</div>
              <ul className="footer-list">
                {org.institutions.map((inst) => (
                  <li key={inst.id} style={{ fontSize: '0.88rem', marginBottom: '6px' }}>
                    <strong style={{ color: 'var(--surface-white)', display: 'block' }}>
                      {inst.name}
                    </strong>
                    <span style={{ color: 'hsla(0,0%,100%,0.72)' }}>{inst.formattedAddress}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <div className="footer-heading">Downloads & Contact</div>
              <ul className="footer-list" style={{ marginBottom: '16px' }}>
                {catalog.admissions.documents.map((doc) => (
                  <li key={doc.href}>
                    <a
                      href={doc.href}
                      download
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                    >
                      <FileDown size={14} />
                      <span>{doc.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <div style={{ fontSize: '0.86rem', color: 'hsla(0,0%,100%,0.82)' }}>
                <div>Tel: {org.contacts.primaryPhone}</div>
                <div>Alt: {org.contacts.secondaryPhone}</div>
                <div>Email: {org.contacts.generalEmail}</div>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div>
              &copy; {new Date().getFullYear()} {org.name} ({org.shortName}). All rights reserved.
            </div>
            <div>
              Map features are subject to the{' '}
              <a
                href="https://maps.google.com/help/terms_maps/?utm_campaign=gmp_git_agentskills_v1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Maps End User Additional Terms
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/privacy?utm_campaign=gmp_git_agentskills_v1"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google Privacy Policy
              </a>
              .
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
