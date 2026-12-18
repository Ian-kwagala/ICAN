import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, HeartHandshake, Users } from 'lucide-react';
import { usePageMeta, useSite } from '../context/SiteContext';

export function CommunityPage() {
  const { catalog, openDonateModal } = useSite();
  const comm = catalog.community;

  usePageMeta(
    'School Community, Staff & Family Strengthening | ICAN Uganda',
    'Meet ICAN headteachers, special-needs coordinators, social workers, residential caregivers, and explore community home-visit programmes and upcoming events.'
  );

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 07 • Staff, Families &amp; Events</span>
          <h1>Our School &amp; Caregiving Community</h1>
          <p>
            Children flourish when teachers, therapists, residential house-mothers, and parents walk
            together as one supportive community.
          </p>
        </div>
      </section>

      {/* Staff & Specialist Team */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Dedicated Team</span>
            <h2>School Administration, Caregivers &amp; Specialists</h2>
            <p>
              Sample profiles of the multidisciplinary Ugandan educators, social workers, and
              rehabilitation specialists serving across our three institutions.
            </p>
          </div>

          <div className="grid-3">
            {comm.staffProfiles.map((staff) => (
              <article key={staff.name} className="surface-card">
                <div>
                  <span className="tag tag-green" style={{ marginBottom: '10px' }}>
                    {staff.department}
                  </span>
                  <h3 style={{ marginBottom: '4px' }}>{staff.name}</h3>
                  <div
                    style={{
                      fontSize: '0.86rem',
                      fontWeight: 700,
                      color: 'var(--green-800)',
                      marginBottom: '12px',
                    }}
                  >
                    {staff.role}
                  </div>
                  <p style={{ margin: 0, fontSize: '0.92rem' }}>{staff.focus}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Family Strengthening & Home Visits */}
      <section className="section section-sand">
        <div className="container grid-2" style={{ alignItems: 'center' }}>
          <img
            src="/images/community-outreach.jpg"
            alt="ICAN parents, teachers, and social workers conversing during family outreach day"
            style={{ borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-md)' }}
          />
          <div>
            <span className="eyebrow">Community Outreach</span>
            <h2>Strengthening Families &amp; Vulnerable Households</h2>
            <p>
              Education cannot succeed in isolation. ICAN&apos;s social-work outreach team walks
              alongside caregivers across Kampala, Wakiso, and Mukono:
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '18px' }}>
              {comm.familyPrograms.map((fp) => (
                <div key={fp.title} className="surface-card">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
                    <Users size={18} color="var(--green-700)" />
                    <h3 style={{ margin: 0, fontSize: '1.05rem' }}>{fp.title}</h3>
                  </div>
                  <p style={{ margin: 0, fontSize: '0.9rem' }}>{fp.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Upcoming School & Community Events */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Term Calendar</span>
            <h2>Upcoming School &amp; Community Events</h2>
          </div>

          <div className="grid-2">
            {comm.upcomingEvents.map((ev) => (
              <div
                key={ev.title}
                className="surface-card surface-card-sand"
                style={{ flexDirection: 'row', gap: '18px', alignItems: 'center', justifyContent: 'flex-start' }}
              >
                <div
                  style={{
                    padding: '12px 14px',
                    borderRadius: 'var(--radius-sm)',
                    background: 'var(--green-800)',
                    color: 'var(--surface-white)',
                    textAlign: 'center',
                    minWidth: '92px',
                    fontWeight: 700,
                    fontSize: '0.84rem',
                  }}
                >
                  <CalendarDays size={16} style={{ margin: '0 auto 4px', display: 'block' }} />
                  {ev.date}
                </div>
                <div>
                  <h3 style={{ marginBottom: '4px', fontSize: '1.08rem' }}>{ev.title}</h3>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-500)' }}>{ev.location}</div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: '32px', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={openDonateModal}
              className="btn btn-gold"
              id="community-support-btn"
            >
              <HeartHandshake size={17} />
              <span>Support Family Outreach via Mobile Money</span>
            </button>
            <Link to="/news" className="btn btn-outline" id="community-news-btn">
              Read Community News &amp; Notices
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
