import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Heart, ShieldCheck } from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function AboutPage() {
  const { catalog, openDonateModal } = useSite();
  const org = catalog.organization;

  usePageMeta(
    "About Us — Vision, Mission & Integrated Services | Imani Children's Abilities Network",
    org.whoWeAre
  );

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 04 • Who We Are, Mission &amp; Leadership</span>
          <h1>About Imani Children&apos;s Abilities Network</h1>
          <p>{org.whoWeAre}</p>
        </div>
      </section>

      {/* Who We Are & Core Beliefs */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <div>
            <span className="eyebrow">Who We Are</span>
            <h2>Nurturing, Protecting &amp; Empowering Children in Uganda</h2>
            <p>{org.introSummary}</p>
            <p>{org.philosophyQuote}</p>

            <h3 style={{ marginTop: '24px', marginBottom: '12px' }}>We Believe</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {org.beliefs.map((b) => (
                <div
                  key={b}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '12px 16px',
                    background: 'var(--green-50)',
                    borderRadius: 'var(--radius-sm)',
                    fontWeight: 700,
                    color: 'var(--green-900)',
                  }}
                >
                  <Heart size={17} color="var(--crimson-600)" />
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <img
              src="/images/campus-courtyard.jpg"
              alt="Accessible brick classrooms and wheelchair ramps at ICAN Uganda campus"
              style={{
                borderRadius: 'var(--radius-lg)',
                boxShadow: 'var(--shadow-lg)',
                marginBottom: '18px',
              }}
            />
            <div className="grid-2" style={{ gap: '16px' }}>
              <div className="surface-card surface-card-sand" style={{ padding: '20px' }}>
                <span className="tag tag-green" style={{ marginBottom: '8px' }}>
                  Our Vision
                </span>
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>{org.vision}</p>
              </div>
              <div className="surface-card surface-card-sand" style={{ padding: '20px' }}>
                <span className="tag tag-gold" style={{ marginBottom: '8px' }}>
                  Our Mission
                </span>
                <p style={{ margin: 0, fontSize: '0.9rem', fontWeight: 600 }}>{org.mission}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Integrated Child-Centered Services (What We Do from About Us Page 2) */}
      <section className="section section-sand">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">What We Do</span>
            <h2>Integrated Child-Centered Services</h2>
            <p>
              ICAN delivers six interconnected programmes combining education, rehabilitation,
              child protection, and family strengthening:
            </p>
          </div>

          <div className="grid-3">
            {org.integratedServices.map((svc) => (
              <div key={svc.title} className="surface-card">
                <div>
                  <CheckCircle2
                    size={22}
                    color="var(--green-700)"
                    style={{ marginBottom: '12px' }}
                  />
                  <h3>{svc.title}</h3>
                  <p style={{ marginBottom: 0, fontSize: '0.93rem' }}>{svc.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership & Governance */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Stewardship &amp; Governance</span>
            <h2>ICAN Executive &amp; Safeguarding Leadership</h2>
            <p>
              Guided by Ugandan educators, rehabilitation specialists, and financial stewards
              committed to transparency and child protection.
            </p>
          </div>

          <div className="grid-2">
            {org.leadership.map((leader) => {
              const cleanName =
                (leader as { displayName?: string }).displayName || leader.name;
              return (
                <div key={cleanName} className="surface-card">
                  <div>
                    <span className="tag tag-green" style={{ marginBottom: '10px' }}>
                      {leader.role}
                    </span>
                    <h3>{cleanName}</h3>
                    <p style={{ marginBottom: 0, fontSize: '0.93rem' }}>{leader.bio}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="notice-callout" style={{ marginTop: '36px' }}>
            <ShieldCheck size={26} color="var(--green-700)" style={{ flexShrink: 0 }} />
            <div>
              <h3 style={{ marginBottom: '6px', fontSize: '1.12rem' }}>
                Child Safeguarding &amp; Dignity Commitment
              </h3>
              <p style={{ marginBottom: '12px', fontSize: '0.92rem' }}>
                Every staff member, volunteer, therapist, and partner visiting ICAN institutions
                abides by our strict Child Safeguarding Code of Conduct, aligned with the Uganda
                Children Act and national data-privacy protections.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <Link to="/contact" className="btn btn-primary btn-sm" id="about-contact-btn">
                  Contact Safeguarding &amp; Administration
                </Link>
                <button
                  type="button"
                  onClick={openDonateModal}
                  className="btn btn-gold btn-sm"
                  id="about-support-btn"
                >
                  Partner or Sponsor via Mobile Money
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
