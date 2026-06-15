import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Phone, MapPin, Clock, Navigation, CheckCircle, AlertTriangle, XCircle } from 'lucide-react';
import { getResourceById, getResources } from '../lib/db';
import { CATEGORY_META } from '../components/ResourceCard';
import MapView from '../components/MapView';
import ResourceCard from '../components/ResourceCard';

const STATUS_META = {
  available:   { label: 'Available',   icon: CheckCircle,   color: '#065F46', bg: '#D1FAE5' },
  limited:     { label: 'Limited',     icon: AlertTriangle, color: '#92400E', bg: '#FEF3C7' },
  unavailable: { label: 'Unavailable', icon: XCircle,       color: '#B91C1C', bg: '#FEE2E2' },
};

export default function ResourceDetails() {
  const { id } = useParams();
  const [resource, setResource]   = useState(null);
  const [related, setRelated]     = useState([]);
  const [loading, setLoading]     = useState(true);
  const [notFound, setNotFound]   = useState(false);

  useEffect(() => {
    setLoading(true);
    getResourceById(id).then(({ data, error }) => {
      if (!data || error) { setNotFound(true); setLoading(false); return; }
      setResource(data);
      setLoading(false);
      // Load related resources from same category
      getResources({ category: data.category }).then(({ data: rel }) => {
        setRelated((rel || []).filter(r => r.id !== id).slice(0, 3));
      });
    });
  }, [id]);

  if (loading) return (
    <div className="page-wrapper">
      <div className="loading-center"><div className="spinner" /><span>Loading resource...</span></div>
    </div>
  );

  if (notFound) return (
    <div className="page-wrapper">
      <div className="container">
        <div className="empty-state" style={{ paddingTop: 'var(--space-20)' }}>
          <div style={{ fontSize: '3rem', marginBottom: 'var(--space-3)' }}>😕</div>
          <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-2xl)', marginBottom: 'var(--space-2)' }}>Resource not found</h2>
          <p style={{ color: 'var(--clr-gray-500)', marginBottom: 'var(--space-6)' }}>This resource may have been removed or the URL is incorrect.</p>
          <Link to="/resources" className="btn btn-primary">← Back to Directory</Link>
        </div>
      </div>
    </div>
  );

  const cat    = CATEGORY_META[resource.category] || CATEGORY_META.hospitals;
  const status = STATUS_META[resource.availability_status] || STATUS_META.available;
  const StatusIcon = status.icon;
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(resource.address + ' ' + resource.city)}`;

  return (
    <div className="page-wrapper" style={{ background: 'var(--clr-gray-50)' }}>
      {/* Header Banner */}
      <div style={{
        background: `linear-gradient(135deg, ${cat.color}dd, ${cat.color})`,
        padding: 'var(--space-10) 0',
      }}>
        <div className="container">
          <Link to="/resources" style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', color: 'rgba(255,255,255,0.8)', marginBottom: 'var(--space-5)', fontSize: 'var(--font-size-sm)', fontWeight: 500, textDecoration: 'none' }}>
            <ArrowLeft size={16} /> Back to Directory
          </Link>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
            <div style={{
              width: 64, height: 64, borderRadius: 'var(--radius-xl)',
              background: 'rgba(255,255,255,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', flexShrink: 0,
            }}>
              {cat.icon}
            </div>
            <div>
              <h1 style={{ fontSize: 'clamp(1.4rem, 3vw, 2rem)', fontWeight: 900, color: 'white', marginBottom: 'var(--space-2)' }}>
                {resource.name}
              </h1>
              <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', alignItems: 'center' }}>
                <span style={{ background: 'rgba(255,255,255,0.2)', color: 'white', padding: '2px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                  {cat.label}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: 4, background: status.bg, color: status.color, padding: '2px 12px', borderRadius: 'var(--radius-full)', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>
                  <StatusIcon size={12} /> {status.label}
                </span>
                <span style={{ color: 'rgba(255,255,255,0.8)', fontSize: 'var(--font-size-sm)' }}>📍 {resource.city}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container section-sm">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr minmax(280px, 320px)', gap: 'var(--space-8)', alignItems: 'start' }}>

          {/* Left Column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>

            {/* Description Card */}
            {resource.description && (
              <div className="card">
                <div className="card-header">
                  <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-lg)', color: 'var(--clr-gray-800)' }}>About</h2>
                </div>
                <div className="card-body">
                  <p style={{ color: 'var(--clr-gray-600)', lineHeight: 1.7 }}>{resource.description}</p>
                </div>
              </div>
            )}

            {/* Map */}
            <div className="card">
              <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-lg)', color: 'var(--clr-gray-800)' }}>📍 Location</h2>
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-sm"
                >
                  <Navigation size={14} /> Get Directions
                </a>
              </div>
              <div style={{ padding: 'var(--space-4)' }}>
                <MapView
                  latitude={resource.latitude}
                  longitude={resource.longitude}
                  name={resource.name}
                  address={resource.address}
                />
              </div>
            </div>

            {/* Related Resources */}
            {related.length > 0 && (
              <div>
                <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-xl)', color: 'var(--clr-gray-800)', marginBottom: 'var(--space-4)' }}>
                  Related {cat.label}s
                </h2>
                <div className="grid-3">
                  {related.map(r => <ResourceCard key={r.id} resource={r} />)}
                </div>
              </div>
            )}
          </div>

          {/* Right Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>

            {/* Contact Card */}
            <div className="card">
              <div className="card-header">
                <h2 style={{ fontWeight: 700, fontSize: 'var(--font-size-base)', color: 'var(--clr-gray-800)' }}>Contact Information</h2>
              </div>
              <div className="card-body" style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Phone</span>
                  <a
                    href={`tel:${resource.phone}`}
                    style={{
                      display: 'flex', alignItems: 'center', gap: 'var(--space-3)',
                      padding: 'var(--space-3) var(--space-4)',
                      background: 'var(--clr-primary-50)',
                      borderRadius: 'var(--radius-lg)',
                      color: 'var(--clr-primary)', fontWeight: 700,
                      fontSize: 'var(--font-size-lg)', textDecoration: 'none',
                      transition: 'background var(--transition-fast)',
                      border: '1px solid var(--clr-primary-100)',
                    }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--clr-primary-100)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--clr-primary-50)'}
                  >
                    <Phone size={20} /> {resource.phone}
                  </a>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Address</span>
                  <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'flex-start', color: 'var(--clr-gray-700)', fontSize: 'var(--font-size-sm)', lineHeight: 1.5 }}>
                    <MapPin size={16} style={{ marginTop: 2, color: 'var(--clr-gray-400)', flexShrink: 0 }} />
                    {resource.address}
                  </div>
                </div>

                {resource.operating_hours && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                    <span style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Operating Hours</span>
                    <div style={{ display: 'flex', gap: 'var(--space-2)', alignItems: 'center', color: 'var(--clr-gray-700)', fontSize: 'var(--font-size-sm)' }}>
                      <Clock size={16} style={{ color: 'var(--clr-gray-400)', flexShrink: 0 }} />
                      <span style={{ fontWeight: 600 }}>{resource.operating_hours}</span>
                    </div>
                  </div>
                )}

                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ justifyContent: 'center', marginTop: 'var(--space-2)' }}
                >
                  <Navigation size={16} /> Get Directions
                </a>
                <a
                  href={`tel:${resource.phone}`}
                  className="btn btn-red"
                  style={{ justifyContent: 'center' }}
                >
                  <Phone size={16} /> Call Now
                </a>
              </div>
            </div>

            {/* Status Card */}
            <div className="card">
              <div className="card-body">
                <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', padding: 'var(--space-3)', borderRadius: 'var(--radius-lg)', background: status.bg }}>
                  <StatusIcon size={24} color={status.color} />
                  <div>
                    <div style={{ fontWeight: 700, color: status.color }}>Currently {status.label}</div>
                    <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)' }}>Availability status</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 900px) {
          .container > div[style*="grid-template-columns: 1fr"] {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
