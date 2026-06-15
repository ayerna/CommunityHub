import React from 'react';
import { Calendar, MapPin, User, ChevronRight } from 'lucide-react';

const ANNOUNCEMENT_META = {
  health_camp:    { label: 'Health Camp',    icon: '🏥', badgeClass: 'badge-health',    color: '#1E40AF' },
  blood_donation: { label: 'Blood Donation', icon: '🩸', badgeClass: 'badge-donation',  color: '#B91C1C' },
  volunteer:      { label: 'Volunteer',      icon: '🤝', badgeClass: 'badge-volunteer', color: '#065F46' },
  awareness:      { label: 'Awareness',      icon: '📢', badgeClass: 'badge-awareness', color: '#5B21B6' },
};

function formatDate(dateStr) {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}

function isUpcoming(dateStr) {
  return new Date(dateStr) >= new Date();
}

export default function AnnouncementCard({ announcement }) {
  const meta = ANNOUNCEMENT_META[announcement.category] || ANNOUNCEMENT_META.awareness;
  const upcoming = isUpcoming(announcement.event_date);

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%', position: 'relative' }}>
      {/* Color strip */}
      <div style={{
        height: 4,
        background: meta.color,
        borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
      }} />

      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-3)', flex: 1 }}>
        {/* Category + Status */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className={`badge ${meta.badgeClass}`}>
            {meta.icon} {meta.label}
          </span>
          {upcoming ? (
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-success)', fontWeight: 600 }}>
              ● Upcoming
            </span>
          ) : (
            <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-400)', fontWeight: 500 }}>
              Past event
            </span>
          )}
        </div>

        {/* Title */}
        <h3 style={{ fontWeight: 700, fontSize: 'var(--font-size-base)', color: 'var(--clr-gray-800)', lineHeight: 1.3 }}>
          {announcement.title}
        </h3>

        {/* Description */}
        <p style={{
          fontSize: 'var(--font-size-sm)', color: 'var(--clr-gray-600)',
          lineHeight: 1.6, flex: 1,
          display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden',
        }}>
          {announcement.description}
        </p>

        {/* Meta info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', paddingTop: 'var(--space-3)', borderTop: '1px solid var(--clr-gray-100)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)' }}>
            <Calendar size={12} />
            <span style={{ fontWeight: 600 }}>{formatDate(announcement.event_date)}</span>
          </div>
          {announcement.location && (
            <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)' }}>
              <MapPin size={12} />
              <span>{announcement.location}</span>
            </div>
          )}
          {announcement.organizer && (
            <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)' }}>
              <User size={12} />
              <span>{announcement.organizer}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
