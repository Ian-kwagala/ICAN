import React, { useEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
import { CampusMap } from '../components/CampusMap';
import { usePageMeta, useSite } from '../context/SiteContext';
import {
  OperationType,
  db,
  ensureGoogleSignedIn,
  getStandaloneBrowserUrl,
  handleFirestoreError,
} from '../firebase';

export function ContactPage() {
  const { catalog, myInquiries } = useSite();
  const org = catalog.organization;
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const [focusedCampusId, setFocusedCampusId] = useState<string | null>(() =>
    searchParams.get('campus')
  );

  useEffect(() => {
    const paramCampus = searchParams.get('campus');
    if (paramCampus) {
      setFocusedCampusId(paramCampus);
    }
    if (paramCampus || location.hash === '#campus-map') {
      setTimeout(() => {
        document.getElementById('campus-map-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  }, [searchParams, location.hash]);

  usePageMeta(
    'Contact Us, Campus Locations & WhatsApp | ICAN Uganda',
    'Get in touch with Imani Children’s Abilities Network (ICAN) via telephone, email, WhatsApp, interactive Google Maps across Kampala, Wakiso, and Mukono, or our contact form.'
  );

  const [senderName, setSenderName] = useState('');
  const [senderPhone, setSenderPhone] = useState('');
  const [topic, setTopic] = useState('General School & Admissions Inquiry');
  const [campusTarget, setCampusTarget] = useState('All ICAN Institutions / Head Office');
  const [message, setMessage] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showOpenInBrowser, setShowOpenInBrowser] = useState(false);
  const [sentSuccess, setSentSuccess] = useState(false);

  const validate = (): string | null => {
    if (!senderName.trim() || senderName.trim().length > 120) {
      return 'Please enter your full name (1–120 characters).';
    }
    if (!/^[+0-9 ()-]{7,32}$/.test(senderPhone.trim())) {
      return 'Please enter a valid telephone number (7–32 digits/characters, e.g. +256 701 000 000).';
    }
    if (!message.trim() || message.trim().length > 2000) {
      return 'Please enter your message (1–2,000 characters).';
    }
    return null;
  };

  const buildEmailSummary = () => {
    return [
      `ICAN Inquiry — ${topic}`,
      `Target Office/Campus: ${campusTarget}`,
      `From: ${senderName.trim()} (${senderPhone.trim()})`,
      '',
      message.trim(),
    ].join('\n');
  };

  const handleOnlineInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setShowOpenInBrowser(false);
    setSentSuccess(false);

    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }

    setSubmitting(true);
    try {
      const signInOutcome = await ensureGoogleSignedIn();
      if (!signInOutcome.user) {
        setShowOpenInBrowser(signInOutcome.needsStandaloneWindow);
        setErrorMsg(
          signInOutcome.message ||
            'Please verify with Google Sign-In to log an online inquiry, or use the Email / WhatsApp buttons below.'
        );
        setSubmitting(false);
        return;
      }

      try {
        await addDoc(collection(db, 'contact_inquiries'), {
          ownerId: signInOutcome.user.uid,
          senderEmail: (signInOutcome.user.email || '').slice(0, 160),
          senderName: senderName.trim(),
          senderPhone: senderPhone.trim(),
          topic,
          campusTarget,
          message: message.trim(),
          status: 'received',
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'contact_inquiries');
      }

      setSentSuccess(true);
      setMessage('');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to send inquiry right now. Please try again.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleDirectEmail = () => {
    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    setErrorMsg(null);
    window.location.href = `mailto:${org.contacts.generalEmail}?subject=${encodeURIComponent(
      `${topic} — ${senderName.trim()}`
    )}&body=${encodeURIComponent(buildEmailSummary())}`;
  };

  const handleDirectWhatsApp = () => {
    const validationError = validate();
    if (validationError) {
      setErrorMsg(validationError);
      return;
    }
    setErrorMsg(null);
    window.open(
      `https://wa.me/${org.contacts.whatsappNumber}?text=${encodeURIComponent(buildEmailSummary())}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  return (
    <div>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow eyebrow-light">Module 09 • Direct Communication &amp; Campus Map</span>
          <h1>Contact Us</h1>
          <p>
            Reach our school headteachers, child-safeguarding focal desk, or family-outreach social
            workers across Ntinda (Kampala), Wakiso, and Mukono.
          </p>
        </div>
      </section>

      {/* Contact Channels & Inquiry Form */}
      <section className="section">
        <div className="container grid-2" style={{ alignItems: 'start' }}>
          <div>
            <span className="eyebrow">Direct Administration Lines</span>
            <h2>Get in Touch With ICAN</h2>
            <p>
              Parents, sponsors, rehabilitation partners, and District Probation &amp; Social
              Welfare Officers can reach us directly through any channel below:
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginTop: '20px' }}>
              <div className="surface-card surface-card-sand" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Phone size={20} color="var(--green-700)" style={{ marginTop: '3px' }} />
                  <div>
                    <strong>Telephone &amp; WhatsApp Desk</strong>
                    <div style={{ fontSize: '0.92rem', color: 'var(--ink-700)' }}>
                      Primary / WhatsApp: {org.contacts.primaryPhone}
                      <br />
                      Wakiso Desk: {org.contacts.secondaryPhone}
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface-card surface-card-sand" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Mail size={20} color="var(--green-700)" style={{ marginTop: '3px' }} />
                  <div>
                    <strong>Official Email Addresses</strong>
                    <div style={{ fontSize: '0.92rem', color: 'var(--ink-700)' }}>
                      General: {org.contacts.generalEmail}
                      <br />
                      Admissions: {org.contacts.admissionsEmail}
                      <br />
                      Child Safeguarding &amp; Referrals: {org.contacts.safeguardingEmail}
                    </div>
                  </div>
                </div>
              </div>

              <div className="surface-card surface-card-sand" style={{ padding: '20px' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                  <Clock size={20} color="var(--green-700)" style={{ marginTop: '3px' }} />
                  <div>
                    <strong>Administration Hours</strong>
                    <div style={{ fontSize: '0.92rem', color: 'var(--ink-700)' }}>
                      {org.contacts.officeHours}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <h3 style={{ marginTop: '28px', marginBottom: '12px' }}>Social Media &amp; Instant Chat</h3>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <a
                href={`https://wa.me/${org.contacts.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
                id="contact-whatsapp-direct-btn"
              >
                <MessageCircle size={15} />
                <span>WhatsApp Direct</span>
              </a>
              <a
                href={org.contacts.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                id="social-facebook-link"
              >
                Facebook
              </a>
              <a
                href={org.contacts.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                id="social-instagram-link"
              >
                Instagram
              </a>
              <a
                href={org.contacts.socials.x}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                id="social-x-link"
              >
                X (Twitter)
              </a>
              <a
                href={org.contacts.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline btn-sm"
                id="social-youtube-link"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            {sentSuccess && (
              <div className="success-banner" role="status" id="contact-success-banner">
                <strong>Message Logged Successfully!</strong> Thank you for contacting ICAN. Our
                administration desk has received your inquiry.
              </div>
            )}

            {errorMsg && (
              <div role="alert" className="alert-banner" id="contact-error-alert">
                <div>{errorMsg}</div>
                {showOpenInBrowser && (
                  <div style={{ marginTop: '10px' }}>
                    <a
                      href={getStandaloneBrowserUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-outline btn-sm"
                      id="contact-open-in-browser-link"
                    >
                      <span>Open in Browser to Sign In</span>
                      <ExternalLink size={14} />
                    </a>
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleOnlineInquiry} className="form-panel" id="contact-inquiry-form">
              <h3 style={{ marginBottom: '6px' }}>Send a Message to Administration</h3>
              <p style={{ fontSize: '0.9rem', marginBottom: '20px' }}>
                Submit an online inquiry or send directly via your email app or WhatsApp.
              </p>

              <div className="form-grid">
                <div className="form-field">
                  <label className="form-label" htmlFor="contact-name">
                    Your Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    className="form-input"
                    maxLength={120}
                    required
                    placeholder="e.g. Ronald Kato"
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                  />
                </div>

                <div className="form-field">
                  <label className="form-label" htmlFor="contact-phone">
                    Telephone / WhatsApp Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    className="form-input"
                    maxLength={32}
                    required
                    placeholder="+256 701 000 000"
                    value={senderPhone}
                    onChange={(e) => setSenderPhone(e.target.value)}
                  />
                </div>

                <div className="form-field form-field-full">
                  <label className="form-label" htmlFor="contact-topic">
                    Subject / Inquiry Type *
                  </label>
                  <select
                    id="contact-topic"
                    className="form-select"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                  >
                    <option>General School &amp; Admissions Inquiry</option>
                    <option>Special-Needs Assessment &amp; Therapy Referral</option>
                    <option>Child Safeguarding / PSWO Residential Referral (Mukono Home)</option>
                    <option>Child Sponsorship, Donation &amp; Partnership</option>
                    <option>Volunteering &amp; Club Mentorship</option>
                  </select>
                </div>

                <div className="form-field form-field-full">
                  <label className="form-label" htmlFor="contact-campus">
                    Target Institution *
                  </label>
                  <select
                    id="contact-campus"
                    className="form-select"
                    value={campusTarget}
                    onChange={(e) => setCampusTarget(e.target.value)}
                  >
                    <option>All ICAN Institutions / Head Office</option>
                    {org.institutions.map((inst) => (
                      <option key={inst.id} value={inst.name}>
                        {inst.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-field form-field-full">
                  <label className="form-label" htmlFor="contact-message">
                    Your Message *
                  </label>
                  <textarea
                    id="contact-message"
                    className="form-textarea"
                    maxLength={2000}
                    required
                    placeholder="How can our team assist you?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-actions-bar">
                <button
                  type="submit"
                  disabled={submitting}
                  className="btn btn-primary"
                  id="submit-online-contact-btn"
                >
                  <Send size={15} />
                  <span>{submitting ? 'Sending...' : 'Send Online Inquiry'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleDirectEmail}
                  className="btn btn-outline"
                  id="contact-send-email-btn"
                >
                  <Mail size={15} />
                  <span>Email App</span>
                </button>
                <button
                  type="button"
                  onClick={handleDirectWhatsApp}
                  className="btn btn-outline"
                  id="contact-send-whatsapp-btn"
                >
                  <MessageCircle size={15} />
                  <span>WhatsApp</span>
                </button>
              </div>
            </form>

            {myInquiries.length > 0 && (
              <div style={{ marginTop: '24px' }}>
                <h3 style={{ fontSize: '1.05rem' }}>Your Recent Online Inquiries</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  {myInquiries.map((inq) => (
                    <div key={inq.id} className="surface-card" style={{ padding: '14px 18px' }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          gap: '8px',
                          marginBottom: '4px',
                        }}
                      >
                        <strong style={{ fontSize: '0.9rem' }}>{inq.topic}</strong>
                        <span className="tag tag-green">{inq.status}</span>
                      </div>
                      <div style={{ fontSize: '0.84rem', color: 'var(--ink-500)' }}>
                        {inq.campusTarget} — {inq.message}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Google Maps Location Integration */}
      <section className="section section-sand" id="campus-map-section">
        <div className="container">
          <div className="section-header">
            <span className="eyebrow">Google Maps Location Integration</span>
            <h2>Locate Our Institutions Across Greater Kampala</h2>
            <p>
              Explore all three ICAN campuses across Ntinda (Kampala), Wakiso, and Mukono on our
              interactive map, find the nearest campus to your location, switch to Google Place
              embed view, or launch turn-by-turn directions.
            </p>
          </div>

          <CampusMap institutions={org.institutions} initialCampusId={focusedCampusId} />

          <div className="grid-3" style={{ marginTop: '24px' }}>
            {org.institutions.map((inst) => (
              <div key={inst.id} className="surface-card" style={{ padding: '20px' }}>
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '6px',
                      color: 'var(--green-800)',
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      marginBottom: '6px',
                    }}
                  >
                    <MapPin size={15} />
                    <span>{inst.formattedAddress}</span>
                  </div>
                  <h3 style={{ fontSize: '1.05rem', marginBottom: '6px' }}>{inst.name}</h3>
                  <div style={{ fontSize: '0.86rem', color: 'var(--ink-700)', marginBottom: '12px' }}>
                    Tel: {inst.phone} | {inst.email}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    id={`focus-campus-card-${inst.id}`}
                    onClick={() => {
                      setFocusedCampusId(inst.id);
                      document
                        .getElementById('campus-map-shell')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    }}
                  >
                    <MapPin size={14} />
                    <span>Focus on Map</span>
                  </button>
                  <a
                    href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                      inst.formattedAddress
                    )}&destination_place_id=${encodeURIComponent(inst.placeId)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline btn-sm"
                    id={`directions-campus-card-${inst.id}`}
                  >
                    <span>Directions</span>
                    <ExternalLink size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
