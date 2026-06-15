import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, ExternalLink } from 'lucide-react';

const emergencyNumbers = [
  { label: 'National Emergency', number: '112', color: 'var(--clr-red)' },
  { label: 'Ambulance', number: '108', color: '#E91E63' },
  { label: 'Police', number: '100', color: 'var(--clr-primary)' },
  { label: 'Fire Service', number: '101', color: '#FF5722' },
  { label: 'Women Helpline', number: '1091', color: '#9C27B0' },
  { label: 'Child Helpline', number: '1098', color: '#4CAF50' },
];

export default function Footer() {
  return (
    <footer style={{
      background: 'var(--clr-primary-dark)',
      color: 'rgba(255,255,255,0.85)',
      paddingTop: 'var(--space-12)',
    }}>
      <div className="container">
        {/* Emergency Numbers Strip */}
        <div style={{
          background: 'rgba(192,57,43,0.15)',
          border: '1px solid rgba(192,57,43,0.3)',
          borderRadius: 'var(--radius-xl)',
          padding: 'var(--space-6)',
          marginBottom: 'var(--space-10)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', marginBottom: 'var(--space-4)' }}>
            <Phone size={18} color="var(--clr-red-light)" />
            <span style={{ fontWeight: 700, color: 'white', fontSize: 'var(--font-size-sm)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>
              Emergency Contacts
            </span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 'var(--space-3)' }}>
            {emergencyNumbers.map(({ label, number, color }) => (
              <a
                key={number}
                href={`tel:${number}`}
                style={{
                  display: 'flex', flexDirection: 'column',
                  padding: 'var(--space-3)',
                  background: 'rgba(255,255,255,0.05)',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  textDecoration: 'none',
                  transition: 'background var(--transition-fast)',
                  cursor: 'pointer',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.1)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.05)'}
              >
                <span style={{ fontSize: 'var(--font-size-xs)', color: 'rgba(255,255,255,0.6)', marginBottom: '2px' }}>{label}</span>
                <span style={{ fontWeight: 800, fontSize: 'var(--font-size-xl)', color }}>{number}</span>
              </a>
            ))}
          </div>
        </div>

        {/* Main Footer Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: 'var(--space-8)',
          paddingBottom: 'var(--space-10)',
        }}>
          {/* Brand */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-3)', marginBottom: 'var(--space-4)' }}>
              <div style={{
                width: 40, height: 40, borderRadius: 'var(--radius-md)',
                background: 'var(--clr-red)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <Heart size={20} color="white" fill="white" />
              </div>
              <div>
                <div style={{ fontWeight: 800, color: 'white', lineHeight: 1.1 }}>Community</div>
                <div style={{ fontWeight: 800, color: 'white', lineHeight: 1.1 }}>Resource Hub India</div>
              </div>
            </div>
            <p style={{ fontSize: 'var(--font-size-sm)', lineHeight: 1.7, color: 'rgba(255,255,255,0.6)', marginBottom: 'var(--space-4)' }}>
              Helping Indian citizens find hospitals, blood banks, pharmacies, NGOs, and emergency helplines quickly.
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: 'rgba(255,255,255,0.5)' }}>
              <span>🇮🇳</span>
              <span>Made with ❤️ for India</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-4)' }}>
              Quick Links
            </h3>
            {[
              { to: '/', label: 'Home' },
              { to: '/resources', label: 'Resource Directory' },
              { to: '/emergency', label: 'Emergency Helplines' },
              { to: '/notice-board', label: 'Notice Board' },
              { to: '/admin', label: 'Admin Dashboard' },
            ].map(({ to, label }) => (
              <Link
                key={to}
                to={to}
                style={{
                  display: 'block',
                  fontSize: 'var(--font-size-sm)',
                  color: 'rgba(255,255,255,0.6)',
                  marginBottom: 'var(--space-2)',
                  textDecoration: 'none',
                  transition: 'color var(--transition-fast)',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
              >
                → {label}
              </Link>
            ))}
          </div>

          {/* Resource Categories */}
          <div>
            <h3 style={{ fontSize: 'var(--font-size-sm)', fontWeight: 700, color: 'white', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 'var(--space-4)' }}>
              Categories
            </h3>
            {[
              { label: '🏥 Hospitals', cat: 'hospitals' },
              { label: '🩸 Blood Banks', cat: 'blood_banks' },
              { label: '🚑 Ambulance', cat: 'ambulance' },
              { label: '💊 Pharmacies', cat: 'pharmacies' },
              { label: '🤝 NGOs', cat: 'ngos' },
              { label: '📞 Helplines', cat: 'helplines' },
            ].map(({ label, cat }) => (
              <Link
                key={cat}
                to={`/resources?category=${cat}`}
                style={{
                  display: 'block',
                  fontSize: 'var(--font-size-sm)',
                  color: 'rgba(255,255,255,0.6)',
                  marginBottom: 'var(--space-2)',
                  textDecoration: 'none',
                  transition: 'color var(--transition-fast)',
                }}
                onMouseEnter={e => e.currentTarget.style.color = 'white'}
                onMouseLeave={e => e.currentTarget.style.color = 'rgba(255,255,255,0.6)'}
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', padding: 'var(--space-4) 0' }}>
        <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', justifyContent: 'space-between', alignItems: 'center' }}>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'rgba(255,255,255,0.4)' }}>
            © 2026 Community Resource Hub India. All rights reserved.
          </p>
          <p style={{ fontSize: 'var(--font-size-xs)', color: 'rgba(255,255,255,0.4)' }}>
            For emergencies, always dial <strong style={{ color: 'var(--clr-red-light)' }}>112</strong>
          </p>
        </div>
      </div>
    </footer>
  );
}
