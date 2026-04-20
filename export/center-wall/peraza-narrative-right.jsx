// peraza-narrative-right.jsx — "The Work / Hotspot 01" narrative (right third)

function HotspotWorkNarrative() {
  const panelW = 760;
  const panelLeft = 1870;

  return (
    <div style={{
      position: 'absolute',
      left: panelLeft, top: 0,
      width: panelW, height: 1200,
      padding: '260px 80px',
      boxSizing: 'border-box',
    }}>
      {/* Eyebrow */}
      <div style={{
        fontFamily: SANS, fontSize: 20, fontWeight: 600,
        letterSpacing: '0.4em', color: GOLD,
        textTransform: 'uppercase', textAlign: 'center',
        marginBottom: 26,
      }}>The Work</div>

      {/* Title */}
      <div style={{
        fontFamily: SERIF, fontSize: 72, fontWeight: 700,
        color: CREAM, textAlign: 'center',
        lineHeight: 1.05, letterSpacing: '-0.01em',
      }}>Hotspot 01</div>

      {/* Ornament */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 12, marginTop: 22, marginBottom: 48,
      }}>
        <div style={{ height: 1, width: 110, background: GOLD }} />
        <div style={{ width: 7, height: 7, background: GOLD, transform: 'rotate(45deg)' }} />
        <div style={{ height: 1, width: 110, background: GOLD }} />
      </div>

      {/* Body */}
      <div style={{
        fontFamily: SANS, fontSize: 32, lineHeight: 1.6,
        color: CREAM, textAlign: 'center', fontWeight: 300,
      }}>
        Peraza's <span style={{ color: GOLD, fontWeight: 500 }}>Pilgram</span> series mapped public WiFi access across Havana. The visualizations reveal what Cubans do with their limited internet: messaging apps dominate, reflecting the urgent need to connect with family on and off the island.
      </div>
    </div>
  );
}

Object.assign(window, { HotspotWorkNarrative });
