// peraza-profile.jsx — Rodolfo Peraza profile (left third of column)
// Static — same rhythm as Luis/Bisquet but slightly narrower (three-panel layout).

function PerazaProfile() {
  const leftPad = 20;
  const panelW = 760;

  return (
    <div style={{
      position: 'absolute',
      left: 0, top: 0,
      width: panelW, height: 1200,
      padding: `240px ${leftPad}px`,
      boxSizing: 'border-box',
    }}>
      {/* Eyebrow */}
      <div style={{
        fontFamily: SANS, fontSize: 20, fontWeight: 600,
        letterSpacing: '0.4em', color: GOLD,
        textTransform: 'uppercase', textAlign: 'center',
        marginBottom: 36,
      }}>Featured Artist</div>

      {/* Portrait */}
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 34 }}>
        <div style={{
          width: 340, height: 340,
          borderRadius: '50%',
          border: `3px solid ${GOLD}`,
          overflow: 'hidden',
          position: 'relative',
          boxShadow: `0 0 40px rgba(212,166,86,0.15)`,
        }}>
          <img src="refs/peraza.jpg" alt="Rodolfo Peraza"
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover',
              transformOrigin: 'center 30%',
            }}
          />
        </div>
      </div>

      {/* Name */}
      <div style={{
        fontFamily: SERIF, fontSize: 58, fontWeight: 700,
        color: CREAM, textAlign: 'center',
        lineHeight: 1.1, letterSpacing: '-0.01em',
      }}>Rodolfo Peraza</div>

      {/* Tags */}
      <div style={{
        fontFamily: SERIF, fontSize: 24, fontStyle: 'italic',
        color: GOLD, textAlign: 'center', marginTop: 14,
        letterSpacing: '0.08em',
      }}>
        Digital Artist <span style={{ margin: '0 12px', opacity: 0.5 }}>·</span> Researcher
      </div>

      {/* Ornament */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        gap: 10, marginTop: 18, marginBottom: 28,
      }}>
        <div style={{ height: 1, width: 50, background: GOLD_DIM }} />
        <div style={{ width: 6, height: 6, background: GOLD, transform: 'rotate(45deg)' }} />
        <div style={{ height: 1, width: 50, background: GOLD_DIM }} />
      </div>

      {/* Bio */}
      <div style={{
        fontFamily: SANS, fontSize: 22, lineHeight: 1.55,
        color: CREAM, textAlign: 'center', fontWeight: 300,
        maxWidth: 620, margin: '0 auto',
      }}>
        Graduate of the Superior Institute of Art in Havana. Peraza has spoken on Cuban art at Princeton and the National Gallery of Art.
      </div>
    </div>
  );
}

Object.assign(window, { PerazaProfile });
