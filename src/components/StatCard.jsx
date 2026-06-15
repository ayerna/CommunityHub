import React, { useEffect, useState, useRef } from 'react';

function useCountUp(target, duration = 1500) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
          start += step;
          if (start >= target) {
            setValue(target);
            clearInterval(timer);
          } else {
            setValue(Math.floor(start));
          }
        }, 16);
        observer.disconnect();
      }
    }, { threshold: 0.3 });

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target, duration]);

  return { value, ref };
}

export default function StatCard({ icon, label, value, suffix = '', color = 'var(--clr-primary)' }) {
  const { value: count, ref } = useCountUp(value);

  return (
    <div
      ref={ref}
      className="card"
      style={{ textAlign: 'center', padding: 'var(--space-8) var(--space-6)', animation: 'countUp 0.5s ease both' }}
    >
      <div style={{
        width: 60, height: 60, borderRadius: 'var(--radius-xl)',
        background: `${color}18`,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: '1.75rem', margin: '0 auto var(--space-4)',
      }}>
        {icon}
      </div>
      <div style={{ fontSize: 'var(--font-size-4xl)', fontWeight: 900, color, lineHeight: 1 }}>
        {count}{suffix}
      </div>
      <div style={{ fontSize: 'var(--font-size-sm)', color: 'var(--clr-gray-500)', marginTop: 'var(--space-2)', fontWeight: 500 }}>
        {label}
      </div>
    </div>
  );
}
