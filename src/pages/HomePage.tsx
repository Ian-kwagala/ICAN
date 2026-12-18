import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  HeartHandshake,
  Home,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function HomePage() {
  const { catalog, openDonateModal } = useSite();
  const org = catalog.organization;

  usePageMeta(
    "Imani Children's Abilities Network (ICAN) | Promoting Every Child's Potential",
    org.introSummary
  );

  return (
    <div>
      {/* Homepage Hero */}
      <section className="home-hero">
        <div className="container home-hero-grid">
          <div>
            <span className="eyebrow">{org.registrationNote}</span>
            <h1>{org.tagline}</h1>
            <p className="home-hero-lead">{org.welcomeStatement}</p>

            <div className="hero-cta-row">
              <Link to="/admissions" className="btn btn-primary" id="hero-apply-btn">
                <span>Apply for School Admission</span>
                <ArrowRight size={17} />
              </Link>
              <Link to="/about" className="btn btn-outline" id="hero-about-btn">
                <span>Explore Our Institutions</span>
              </Link>
              <button
                type="button"
                onClick={openDonateModal}
                className="btn btn-gold"
                id="hero-donate-btn"
              >
                <HeartHandshake size={17} />
                <span>Support a Child</span>
              </button>
            </div>

            <div className="hero-beliefs-strip">
              {org.beliefs.map((belief) => (
                <span key={belief} className="hero-belief-item">
                  <CheckCircle2 size={16} color="var(--green-700)" />
                  <span>{belief}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="hero-visual-frame">
            <img
              src="/images/inclusive-classroom.jpg"
              alt="Ugandan teacher supporting learners in an inclusive ICAN primary classroom"
            />
            <div className="hero-visual-caption">
              <span>Two Inclusive Schools &amp; One Fully Supported Children&apos;s Home</span>
              <Link
                to="/gallery"
                id="hero-gallery-link"
                style={{ color: 'var(--gold-400)', fontWeight: 700, whiteSpace: 'nowrap' }}
              >
                View Gallery &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="section" style={{ paddingBottom: '36px' }}>
        <div className="container">
          <div className="stats-grid">
            {org.impactStats.map((item) => (
              <div key={item.label} className="stat-card">
                <div className="stat-value">{item.value}</div>
                <div className="stat-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Welcome, Vision & Mission */}
      <section className="section">
        <div className="container">
          <div className="grid-2" style={{ alignItems: 'stretch' }}>
            <div className="surface-card">
              <div>
                <span className="eyebrow">Welcome to ICAN</span>
                <h2>Restoring Hope, Dignity &amp; Opportunity</h2>
                <p>{org.introSummary}</p>
                <p style={{ fontWeight: 600, color: 'var(--green-800)' }}>{org.philosophyQuote}</p>
              </div>
              <div style={{ marginTop: '14px' }}>
                <Link to="/about" className="btn btn-outline btn-sm" id="home-read-story-btn">
                  <span>Read Full About Us Profile</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div className="surface-card surface-card-sand">
                <div>
                  <span className="tag tag-green" style={{ marginBottom: '10px' }}>
                    Our Vision
                  </span>
                  <h3>Dignity &amp; Freedom for Every Child</h3>
                  <p style={{ marginBottom: 0 }}>{org.vision}</p>
                </div>
              </div>

              <div className="surface-card surface-card-sand">
                <div>
                  <span className="tag tag-gold" style={{ marginBottom: '10px' }}>
                    Our Mission
                  </span>
                  <h3>Holistic Education, Care &amp; Protection</h3>
                  <p style={{ marginBottom: 0 }}>{org.mission}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Three Institutions */}
      <section className="section section-sand">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Our Institutions in Central Uganda</span>
            <h2>Two Inclusive Schools &amp; A Supported Children&apos;s Home</h2>
            <p>
              Every ICAN campus is designed so children of all abilities learn, play, and grow in a
              barrier-free, safeguarding-first environment.
            </p>
          </div>

          <div className="grid-3">
            {org.institutions.map((inst) => (
              <article key={inst.id} className="surface-card">
                <div>
                  <span
                    className={`tag ${inst.acceptsOnlineAdmission ? 'tag-green' : 'tag-crimson'}`}
                    style={{ marginBottom: '14px' }}
                  >
                    {inst.acceptsOnlineAdmission ? (
                      <>
                        <BookOpen size={13} />
                        <span>Admissions Open</span>
                      </>
                    ) : (
                      <>
                        <Home size={13} />
                        <span>Referral Residential Care</span>
                      </>
                    )}
                  </span>
                  <h3>{inst.name}</h3>
                  <p style={{ fontSize: '0.86rem', fontWeight: 600, color: 'var(--green-800)' }}>
                    {inst.levels}
                  </p>
                  <p style={{ fontSize: '0.93rem' }}>{inst.summary}</p>
                </div>

                <div style={{ paddingTop: '14px', borderTop: '1px solid var(--border-subtle)' }}>
                  <div style={{ fontSize: '0.84rem', color: 'var(--ink-500)', marginBottom: '12px' }}>
                    Location: {inst.formattedAddress}
                  </div>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    <Link
                      to={inst.acceptsOnlineAdmission ? '/admissions' : '/contact'}
                      className="btn btn-outline btn-sm"
                      id={`home-inst-cta-${inst.id}`}
                    >
                      <span>
                        {inst.acceptsOnlineAdmission
                          ? 'Apply to This School'
                          : 'Referral & Safeguarding Contact'}
                      </span>
                    </Link>
                    <Link
                      to={`/contact?campus=${encodeURIComponent(inst.id)}#campus-map`}
                      className="btn btn-outline btn-sm"
                      id={`home-inst-map-${inst.id}`}
                    >
                      <span>View on Map</span>
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do (Homepage Summary) & Why ICAN */}
      <section className="section">
        <div className="container">
          <div className="grid-2">
            <div>
              <span className="eyebrow">What We Do</span>
              <h2>Integrated Support for Vulnerable Children &amp; Families</h2>
              <p>
                ICAN bridges inclusive classroom schooling with home visits, rehabilitation
                referrals, and household resilience across Uganda:
              </p>
              <ul
                style={{
                  listStyle: 'none',
                  padding: 0,
                  margin: '20px 0 0',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '12px',
                }}
              >
                {org.homepagePillars.map((pillar) => (
                  <li
                    key={pillar}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      padding: '13px 16px',
                      background: 'var(--surface-white)',
                      borderRadius: 'var(--radius-sm)',
                      border: '1px solid var(--border-subtle)',
                      fontWeight: 600,
                    }}
                  >
                    <CheckCircle2 size={18} color="var(--green-700)" style={{ flexShrink: 0 }} />
                    <span>{pillar}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="eyebrow">Why ICAN?</span>
              <h2>Built on Dignity, Inclusion &amp; Child Protection</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '18px' }}>
                {org.whyIcan.map((reason) => (
                  <div key={reason.title} className="surface-card surface-card-sand">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                      <ShieldCheck size={20} color="var(--green-700)" />
                      <h3 style={{ margin: 0 }}>{reason.title}</h3>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.94rem' }}>{reason.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Navigation Across Key School Modules & Latest News */}
      <section className="section section-dark">
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '20px',
              flexWrap: 'wrap',
              marginBottom: '36px',
            }}
          >
            <div>
              <span className="eyebrow eyebrow-light">Explore ICAN</span>
              <h2 style={{ marginBottom: '6px' }}>Latest Announcements &amp; Quick Portal Links</h2>
              <p style={{ marginBottom: 0 }}>
                Direct access to academic results, admissions, clubs, and school community updates.
              </p>
            </div>
            <Link to="/news" className="btn btn-outline-light btn-sm" id="home-all-news-btn">
              <span>View All News &amp; Events</span>
              <ArrowRight size={15} />
            </Link>
          </div>

          <div className="grid-3">
            <div className="surface-card" style={{ color: 'var(--ink-900)' }}>
              <div>
                <Award size={26} color="var(--green-700)" style={{ marginBottom: '12px' }} />
                <h3>Academic Performance</h3>
                <p style={{ fontSize: '0.92rem' }}>
                  Review UNEB PLE results, subject distinctions, and Individualized Education Plan
                  (IEP) milestones across Ntinda and Wakiso.
                </p>
              </div>
              <Link to="/academics" className="btn btn-outline btn-sm" id="quick-academics-link">
                <span>View Results &amp; IEP Progress</span>
              </Link>
            </div>

            <div className="surface-card" style={{ color: 'var(--ink-900)' }}>
              <div>
                <Users size={26} color="var(--green-700)" style={{ marginBottom: '12px' }} />
                <h3>Clubs, Talents &amp; Community</h3>
                <p style={{ fontSize: '0.92rem' }}>
                  Explore Ugandan drumming, painting, unified adaptive sports, Uganda Sign Language
                  clubs, and family-strengthening circles.
                </p>
              </div>
              <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <Link to="/clubs" className="btn btn-outline btn-sm" id="quick-clubs-link">
                  <span>Clubs</span>
                </Link>
                <Link to="/community" className="btn btn-outline btn-sm" id="quick-community-link">
                  <span>Community</span>
                </Link>
              </div>
            </div>

            <div className="surface-card" style={{ color: 'var(--ink-900)' }}>
              <div>
                <span className="tag tag-crimson" style={{ marginBottom: '10px' }}>
                  {catalog.news[0]?.category}
                </span>
                <h3>{catalog.news[0]?.title}</h3>
                <p style={{ fontSize: '0.92rem' }}>{catalog.news[0]?.summary}</p>
              </div>
              <Link to="/admissions" className="btn btn-primary btn-sm" id="quick-apply-now-link">
                <span>Start Online Application</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
