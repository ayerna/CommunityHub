import React, { useEffect, useState } from 'react';
import { Filter } from 'lucide-react';
import AnnouncementCard from '../components/AnnouncementCard';
import { getAnnouncements } from '../lib/db';

const TABS = [
  { value: '',               label: 'All',            icon: '📋' },
  { value: 'health_camp',    label: 'Health Camps',   icon: '🏥' },
  { value: 'blood_donation', label: 'Blood Donation', icon: '🩸' },
  { value: 'volunteer',      label: 'Volunteer',      icon: '🤝' },
  { value: 'awareness',      label: 'Awareness',      icon: '📢' },
];

export default function NoticeBoard() {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('');

  useEffect(() => {
    setLoading(true);
    getAnnouncements({ category: activeTab }).then(({ data }) => {
      setAnnouncements(data || []);
      setLoading(false);
    });
  }, [activeTab]);

  const upcoming = announcements.filter(a => new Date(a.event_date) >= new Date());
  const past     = announcements.filter(a => new Date(a.event_date) < new Date());

  return (
    <div className="page-wrapper" style={{ background: 'var(--clr-gray-50)' }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, var(--clr-primary-dark), var(--clr-primary))',
        padding: 'var(--space-12) 0',
      }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-3)' }}>
            <span style={{ fontSize: '1.8rem' }}>📋</span>
            <h1 style={{ fontSize: 'clamp(1.6rem, 3.5vw, 2.5rem)', fontWeight: 900, color: 'white' }}>
              Community Notice Board
            </h1>
          </div>
          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: 'var(--font-size-base)', marginBottom: 'var(--space-8)', maxWidth: 520 }}>
            Stay updated with community events, health camps, blood donation drives, and volunteer opportunities near you.
          </p>

          {/* Tab Filter */}
          <div style={{ display: 'flex', gap: 'var(--space-2)', flexWrap: 'wrap' }}>
            {TABS.map(tab => (
              <button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                style={{
                  padding: 'var(--space-2) var(--space-5)',
                  borderRadius: 'var(--radius-full)',
                  border: activeTab === tab.value ? '2px solid white' : '2px solid rgba(255,255,255,0.3)',
                  background: activeTab === tab.value ? 'white' : 'transparent',
                  color: activeTab === tab.value ? 'var(--clr-primary)' : 'rgba(255,255,255,0.85)',
                  fontWeight: activeTab === tab.value ? 700 : 500,
                  fontSize: 'var(--font-size-sm)',
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                  display: 'flex', alignItems: 'center', gap: 'var(--space-2)',
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="container section-sm">
        {loading && (
          <div className="loading-center"><div className="spinner" /><span>Loading announcements...</span></div>
        )}

        {!loading && announcements.length === 0 && (
          <div className="empty-state">
            <div style={{ fontSize: '3rem', marginBottom: 'var(--space-3)' }}>📭</div>
            <h3 style={{ fontWeight: 700, fontSize: 'var(--font-size-xl)', marginBottom: 'var(--space-2)', color: 'var(--clr-gray-700)' }}>
              No announcements found
            </h3>
            <p style={{ color: 'var(--clr-gray-500)' }}>Check back soon for community updates</p>
          </div>
        )}

        {!loading && announcements.length > 0 && (
          <>
            {/* Upcoming */}
            {upcoming.length > 0 && (
              <div style={{ marginBottom: 'var(--space-10)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
                  <div style={{ width: 4, height: 28, background: 'var(--clr-success)', borderRadius: 4 }} />
                  <h2 style={{ fontWeight: 800, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-800)' }}>
                    Upcoming Events
                  </h2>
                  <span style={{ background: '#D1FAE5', color: '#065F46', padding: '2px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-xs)', fontWeight: 700 }}>
                    {upcoming.length}
                  </span>
                </div>
                <div className="grid-3">
                  {upcoming.map(a => <AnnouncementCard key={a.id} announcement={a} />)}
                </div>
              </div>
            )}

            {/* Past */}
            {past.length > 0 && (
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-6)' }}>
                  <div style={{ width: 4, height: 28, background: 'var(--clr-gray-300)', borderRadius: 4 }} />
                  <h2 style={{ fontWeight: 800, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-500)' }}>
                    Past Events
                  </h2>
                  <span style={{ background: 'var(--clr-gray-100)', color: 'var(--clr-gray-500)', padding: '2px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-xs)', fontWeight: 700 }}>
                    {past.length}
                  </span>
                </div>
                <div className="grid-3" style={{ opacity: 0.7 }}>
                  {past.map(a => <AnnouncementCard key={a.id} announcement={a} />)}
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
