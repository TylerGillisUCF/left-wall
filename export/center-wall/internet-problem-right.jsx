// internet-problem-right.jsx — "Cuba's Internet Problem" narrative (right half)
// Static editorial panel, matches Hunger Strikes rhythm.

function InternetProblemNarrative() {
  const panelLeft = 1357;
  const panelW = 1358;
  const lineW = 320;

  return (
    <div style={{
      position: 'absolute',
      left: panelLeft, top: 0,
      width: panelW, height: 1200,
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      padding: '130px 140px', boxSizing: 'border-box',
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center' }}>
        <div style={{
          fontFamily: SANS, fontSize: 22, fontWeight: 600,
          letterSpacing: '0.4em', color: GOLD,
          textTransform: 'uppercase', marginBottom: 26,
        }}>Digital Divide</div>
        <div style={{
          fontFamily: SERIF, fontSize: 96, fontWeight: 700,
          color: CREAM, lineHeight: 1.05, letterSpacing: '-0.01em',
        }}>Cuba's Internet<br/>Problem</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 12, marginTop: 26, marginBottom: 56,
        }}>
          <div style={{ height: 1, width: lineW / 2, background: GOLD }} />
          <div style={{ width: 8, height: 8, background: GOLD, transform: 'rotate(45deg)' }} />
          <div style={{ height: 1, width: lineW / 2, background: GOLD }} />
        </div>
      </div>

      {/* Body */}
      <div style={{
        fontFamily: SANS, fontSize: 32, lineHeight: 1.6,
        color: CREAM, fontWeight: 300,
        textAlign: 'center', maxWidth: 900,
      }}>
        Cuba's state-controlled internet is among the most restricted in the Western Hemisphere. <span style={{ color: GOLD, fontWeight: 500 }}>ETECSA</span>, the government-backed monopoly, sells expensive prepaid hours through <span style={{ color: GOLD, fontWeight: 500 }}>NAUTA</span> cards.
        <div style={{ height: 18 }} />
        Most Cubans have no home internet at all, gathering in public plazas to catch signals from state buildings — browsing visible to the state.
      </div>
    </div>
  );
}

Object.assign(window, { InternetProblemNarrative });
