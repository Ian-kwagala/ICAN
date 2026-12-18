import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Sparkles, Trophy } from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function ClubsPage() {
  const { catalog } = useSite();
  const clubs = catalog.clubs;

  usePageMeta(
    'Clubs, Adaptive Sports & Student Talents | ICAN Uganda',
    'Discover traditional Ugandan music and drumming, visual arts, unified adaptive sports, Uganda Sign Language clubs, and life-skills activities at ICAN.'
  );

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 06 • Student Talents &amp; Holistic Growth</span>
          <h1>Clubs &amp; Extracurricular Activities</h1>
          <p>
            Every child is gifted with unique abilities. Our afternoon clubs, adaptive sports, and
            practical life-skills studios celebrate creativity, teamwork, and confidence.
          </p>
        </div>
      </section>

      {/* Featured Visual Introduction */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'center', marginBottom: '48px' }}>
          <div>
            <span className="eyebrow">Inclusive Co-Curricular Life</span>
            <h2>Where Every Child Participates Without Barriers</h2>
            <p>
              Extracurricular programmes at our Ntinda and Wakiso schools—and weekend enrichment at
              our Mukono children&apos;s home—are intentionally adapted so learners using
              wheelchairs, crutches, Sign Language, or sensory aids participate as equal teammates
              and leaders.
            </p>
            <Link to="/gallery" className="btn btn-outline btn-sm" id="clubs-to-gallery-btn">
              <span>Watch Talents &amp; Music Story Reel</span>
            </Link>
          </div>
          <img
            src="/images/clubs-arts-sports.jpg"
            alt="ICAN pupils painting canvases and playing Ugandan drums together under campus veranda"
            style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }}
          />
        </div>

        <div className="container">
          <div className="grid-3">
            {clubs.map((club) => (
              <article key={club.name} className="surface-card">
                <div>
                  <span className="tag tag-green" style={{ marginBottom: '12px' }}>
                    {club.campus}
                  </span>
                  <h3>{club.name}</h3>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      fontSize: '0.83rem',
                      fontWeight: 700,
                      color: 'var(--green-800)',
                      marginBottom: '10px',
                    }}
                  >
                    <Calendar size={14} />
                    <span>{club.schedule}</span>
                  </div>
                  <p style={{ fontSize: '0.92rem' }}>{club.description}</p>
                </div>

                <div
                  style={{
                    marginTop: '14px',
                    padding: '12px 14px',
                    background: 'var(--gold-50)',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.84rem',
                    color: 'var(--ink-900)',
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'flex-start',
                  }}
                >
                  <Trophy size={16} color="var(--gold-600)" style={{ flexShrink: 0, marginTop: '2px' }} />
                  <span>{club.highlight}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="notice-callout" style={{ marginTop: '40px' }}>
            <Sparkles size={22} color="var(--green-700)" style={{ flexShrink: 0 }} />
            <div style={{ fontSize: '0.93rem' }}>
              <strong>Volunteer Mentors &amp; Music/Sports Equipment Partners Welcome:</strong>{' '}
              Visiting artists, coaches, and Ugandan professionals interested in mentoring a student
              club can reach out via our{' '}
              <Link
                to="/contact"
                id="clubs-volunteer-link"
                style={{ color: 'var(--green-700)', fontWeight: 700, textDecoration: 'underline' }}
              >
                Contact Us page
              </Link>
              .
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
