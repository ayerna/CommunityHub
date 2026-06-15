import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, ArrowRight, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';

export const CATEGORY_META = {
  hospitals:   { label: 'Hospital',    icon: '🏥', badgeClass: 'badge-hospital',  color: '#1E40AF', bg: '#DBEAFE' },
  blood_banks: { label: 'Blood Bank',  icon: '🩸', badgeClass: 'badge-blood',     color: '#B91C1C', bg: '#FEE2E2' },
  ambulance:   { label: 'Ambulance',   icon: '🚑', badgeClass: 'badge-ambulance', color: '#9D174D', bg: '#FCE7F3' },
  pharmacies:  { label: 'Pharmacy',    icon: '💊', badgeClass: 'badge-pharmacy',  color: '#065F46', bg: '#D1FAE5' },
  ngos:        { label: 'NGO',         icon: '🤝', badgeClass: 'badge-ngo',       color: '#5B21B6', bg: '#EDE9FE' },
  helplines:   { label: 'Helpline',    icon: '📞', badgeClass: 'badge-helpline',  color: '#92400E', bg: '#FEF3C7' },
};

const STATUS_META = {
  available:   { label: 'Available',   icon: CheckCircle,    dotClass: 'status-dot-available',   badgeClass: 'badge-available'   },
  limited:     { label: 'Limited',     icon: AlertTriangle,  dotClass: 'status-dot-limited',     badgeClass: 'badge-limited'     },
  unavailable: { label: 'Unavailable', icon: XCircle,        dotClass: 'status-dot-unavailable', badgeClass: 'badge-unavailable' },
};

export default function ResourceCard({ resource }) {
  const cat    = CATEGORY_META[resource.category] || CATEGORY_META.hospitals;
  const status = STATUS_META[resource.availability_status] || STATUS_META.available;
  const StatusIcon = status.icon;

  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* Card Top Strip */}
      <div style={{
        height: 5,
        background: `linear-gradient(90deg, ${cat.color}, ${cat.color}99)`,
        borderRadius: 'var(--radius-xl) var(--radius-xl) 0 0',
      }} />

      <div className="card-body" style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 'var(--space-4)' }}>
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 'var(--space-3)' }}>
          <div style={{ display: 'flex', gap: 'var(--space-3)', alignItems: 'flex-start' }}>
            <div style={{
              width: 44, height: 44, borderRadius: 'var(--radius-lg)',
              background: cat.bg, display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '1.4rem', flexShrink: 0,
            }}>
              {cat.icon}
            </div>
            <div>
              <h3 style={{ fontWeight: 700, fontSize: 'var(--font-size-base)', color: 'var(--clr-gray-800)', lineHeight: 1.3 }}>
                {resource.name}
              </h3>
              <span className={`badge ${cat.badgeClass}`} style={{ marginTop: 'var(--space-1)' }}>
                {cat.label}
              </span>
            </div>
          </div>

          {/* Status Badge */}
          <div className={`badge ${status.badgeClass}`} style={{ flexShrink: 0, display: 'flex', alignItems: 'center', gap: 4 }}>
            <span className={`status-dot ${status.dotClass}`} />
            {status.label}
          </div>
        </div>

        {/* Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)', flex: 1 }}>
          <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-start', color: 'var(--clr-gray-600)', fontSize: 'var(--font-size-sm)' }}>
            <MapPin size={14} style={{ marginTop: 2, flexShrink: 0, color: 'var(--clr-gray-400)' }} />
            <span>{resource.address}</span>
          </div>

          {resource.operating_hours && (
            <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', color: 'var(--clr-gray-600)', fontSize: 'var(--font-size-sm)' }}>
              <Clock size={14} style={{ flexShrink: 0, color: 'var(--clr-gray-400)' }} />
              <span>{resource.operating_hours}</span>
            </div>
          )}

          {resource.city && (
            <span style={{
              display: 'inline-block', fontSize: 'var(--font-size-xs)',
              background: 'var(--clr-gray-100)', color: 'var(--clr-gray-600)',
              padding: '2px 10px', borderRadius: 'var(--radius-full)', fontWeight: 500,
              alignSelf: 'flex-start',
            }}>
              📍 {resource.city}
            </span>
          )}
        </div>

        {/* Actions */}
        <div style={{ display: 'flex', gap: 'var(--space-3)', marginTop: 'auto', paddingTop: 'var(--space-4)', borderTop: '1px solid var(--clr-gray-100)' }}>
          <a
            href={`tel:${resource.phone}`}
            className="btn btn-outline btn-sm"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            <Phone size={14} />
            {resource.phone}
          </a>
          <Link
            to={`/resources/${resource.id}`}
            className="btn btn-primary btn-sm"
            style={{ flex: 1, justifyContent: 'center' }}
          >
            Details
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </div>
  );
}
