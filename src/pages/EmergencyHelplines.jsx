import React from 'react';

const HELPLINES = [
  {
    number: '112',
    label: 'National Emergency',
    description: 'Single emergency number for Police, Ambulance & Fire across all of India.',
    icon: '🆘',
    color: '#C0392B',
    bg: 'linear-gradient(135deg, #C0392B, #E74C3C)',
    pulse: true,
  },
  {
    number: '100',
    label: 'Police',
    description: 'Contact nearest police station for law & order emergencies, crime reporting.',
    icon: '👮',
    color: '#1A3C6E',
    bg: 'linear-gradient(135deg, #1A3C6E, #2752A0)',
    pulse: false,
  },
  {
    number: '101',
    label: 'Fire Service',
    description: 'Fire brigade emergency contact. For fire, explosion, and rescue situations.',
    icon: '🔥',
    color: '#E65100',
    bg: 'linear-gradient(135deg, #E65100, #FF6D00)',
    pulse: false,
  },
  {
    number: '108',
    label: 'Ambulance',
    description: 'Emergency ambulance service. Available 24/7 across most Indian states.',
    icon: '🚑',
    color: '#880E4F',
    bg: 'linear-gradient(135deg, #880E4F, #C2185B)',
    pulse: false,
  },
  {
    number: '1091',
    label: 'Women Helpline',
    description: 'Dedicated helpline for women in distress. Ministry of Women & Child Development.',
    icon: '👩',
    color: '#6A1B9A',
    bg: 'linear-gradient(135deg, #6A1B9A, #8E24AA)',
    pulse: false,
  },
  {
    number: '1098',
    label: 'Child Helpline',
    description: 'Emergency service for children in need of care and protection. CHILDLINE India.',
    icon: '🧒',
    color: '#1B5E20',
    bg: 'linear-gradient(135deg, #1B5E20, #388E3C)',
    pulse: false,
  },
  {
    number: '1070',
    label: 'Disaster Management',
    description: 'National Disaster Management Authority helpline for flood, earthquake, cyclone etc.',
    icon: '🌊',
    color: '#01579B',
    bg: 'linear-gradient(135deg, #01579B, #0277BD)',
    pulse: false,
  },
  {
    number: '1800-180-5533',
    label: 'Mental Health Helpline',
    description: 'NIMHANS Vandrevala Foundation 24/7 mental health crisis support helpline.',
    icon: '🧠',
    color: '#4527A0',
    bg: 'linear-gradient(135deg, #4527A0, #5E35B1)',
    pulse: false,
  },
  {
    number: '1800-11-0031',
    label: 'Senior Citizen Helpline',
    description: 'Helpline for senior citizens in distress, operated by Ministry of Social Justice.',
    icon: '👴',
    color: '#4E342E',
    bg: 'linear-gradient(135deg, #4E342E, #6D4C41)',
    pulse: false,
  },
  {
    number: '1800-11-0001',
    label: 'COVID-19 Helpline',
    description: 'Ministry of Health & Family Welfare COVID-19 information and assistance.',
    icon: '🦠',
    color: '#37474F',
    bg: 'linear-gradient(135deg, #37474F, #546E7A)',
    pulse: false,
  },
  {
    number: '1800-425-6262',
    label: 'Anti-Poison Helpline',
    description: '24-hour poison information centre. For accidental poisoning emergencies.',
    icon: '☠️',
    color: '#1A237E',
    bg: 'linear-gradient(135deg, #1A237E, #283593)',
    pulse: false,
  },
  {
    number: '1800-11-8555',
    label: 'Cyber Crime Helpline',
    description: 'National Cyber Crime Reporting Portal helpline for cybercrime complaints.',
    icon: '💻',
    color: '#BF360C',
    bg: 'linear-gradient(135deg, #BF360C, #D84315)',
    pulse: false,
  },
];

export default function EmergencyHelplines() {
  return (
    <div className="page-wrapper" style={{ background: 'var(--clr-gray-50)' }}>
      {/* Hero */}
      <div style={{
        background: 'linear-gradient(135deg, #7B0000, var(--clr-red))',
        padding: 'var(--space-12) 0',
        textAlign: 'center',
      }}>
        <div className="container">
          <div style={{ fontSize: '3rem', marginBottom: 'var(--space-4)' }}>🚨</div>
          <h1 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', fontWeight: 900, color: 'white', marginBottom: 'var(--space-3)' }}>
            Emergency Helplines
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.85)', fontSize: 'var(--font-size-lg)', maxWidth: 600, margin: '0 auto' }}>
            Important contact numbers for emergencies across India. All numbers are toll-free unless noted.
          </p>
        </div>
      </div>

      <div className="container section-sm">
        {/* Top alert */}
        <div style={{
          background: 'white',
          border: '2px solid var(--clr-red-100)',
          borderLeft: '6px solid var(--clr-red)',
          borderRadius: 'var(--radius-lg)',
          padding: 'var(--space-4) var(--space-5)',
          marginBottom: 'var(--space-8)',
          display: 'flex', gap: 'var(--space-4)', alignItems: 'center',
        }}>
          <span style={{ fontSize: '1.5rem', flexShrink: 0 }}>⚠️</span>
          <div>
            <div style={{ fontWeight: 700, color: 'var(--clr-red)', marginBottom: 4 }}>For immediate life-threatening emergencies</div>
            <div style={{ color: 'var(--clr-gray-600)', fontSize: 'var(--font-size-sm)' }}>
              Call <strong>112</strong> immediately — it connects you to Police, Ambulance, and Fire services simultaneously. Tap any number below to call directly.
            </div>
          </div>
        </div>

        {/* Helpline Grid */}
        <div className="grid-3" style={{ gap: 'var(--space-5)' }}>
          {HELPLINES.map(h => (
            <a
              key={h.number}
              href={`tel:${h.number}`}
              style={{ textDecoration: 'none' }}
            >
              <div style={{
                background: 'white',
                borderRadius: 'var(--radius-xl)',
                overflow: 'hidden',
                boxShadow: 'var(--shadow-card)',
                border: '1px solid var(--clr-gray-100)',
                transition: 'all var(--transition-base)',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                cursor: 'pointer',
                position: 'relative',
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px)'; e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)'; }}
              onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = 'var(--shadow-card)'; }}
              >
                {/* Top Banner */}
                <div style={{ background: h.bg, padding: 'var(--space-5)', textAlign: 'center', position: 'relative' }}>
                  <div style={{
                    fontSize: '2.2rem', marginBottom: 'var(--space-2)',
                    ...(h.pulse ? { animation: 'pulse 1.5s ease-in-out infinite' } : {}),
                  }}>
                    {h.icon}
                  </div>
                  <div style={{ fontSize: 'clamp(1.5rem, 3vw, 2rem)', fontWeight: 900, color: 'white', letterSpacing: '-0.01em' }}>
                    {h.number}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: 'var(--space-4)', flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
                  <h3 style={{ fontWeight: 700, color: 'var(--clr-gray-800)', fontSize: 'var(--font-size-base)' }}>
                    {h.label}
                  </h3>
                  <p style={{ fontSize: 'var(--font-size-xs)', color: 'var(--clr-gray-500)', lineHeight: 1.6, flex: 1 }}>
                    {h.description}
                  </p>
                  <div style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    gap: 'var(--space-2)', padding: 'var(--space-2)',
                    background: `${h.color}12`, borderRadius: 'var(--radius-md)',
                    color: h.color, fontWeight: 700, fontSize: 'var(--font-size-sm)',
                    marginTop: 'auto',
                  }}>
                    📞 Tap to Call
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Disclaimer */}
        <div style={{
          background: 'var(--clr-gray-100)', borderRadius: 'var(--radius-lg)',
          padding: 'var(--space-4)', marginTop: 'var(--space-8)',
          color: 'var(--clr-gray-500)', fontSize: 'var(--font-size-xs)', lineHeight: 1.7,
          textAlign: 'center',
        }}>
          <strong>Disclaimer:</strong> These helpline numbers are provided for informational purposes. Numbers may vary by state. Always verify with official government sources for the most up-to-date information.
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.1); }
        }
      `}</style>
    </div>
  );
}
