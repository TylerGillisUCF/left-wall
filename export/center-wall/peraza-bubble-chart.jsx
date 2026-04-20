// peraza-bubble-chart.jsx — Center bubble chart with category-sweep animation
// Bubbles inflate by category: Social Network → Messenger → Browser → Other
// Legend item for the active category highlights/scales up during its sweep.

// Categories in reveal order
const CATEGORIES = [
  { key: 'social',    label: 'Social Network', color: '#1f4eb8', startAt: 2.0 },
  { key: 'messenger', label: 'Messenger',      color: '#2ca53a', startAt: 5.0 },
  { key: 'browser',   label: 'Browser',        color: '#f2a03e', startAt: 9.0 },
  { key: 'other',     label: 'Other',          color: '#0a0b0c', startAt: 12.0 },
];

// Bubbles — cx/cy in an 820x500 viewBox. Non-overlapping (verified).
const BUBBLES = [
  // ---- Big three (bottom row) ----
  { cat: 'messenger', label: 'IMO',       cx: 150, cy: 340, r: 150, delay: 0.0, textSize: 30 },
  { cat: 'social',    label: 'FACEBOOK',  cx: 440, cy: 315, r: 115, delay: 0.0, textSize: 22 },
  { cat: 'messenger', label: 'WHATSAPP',  cx: 690, cy: 335, r: 120, delay: 0.4, textSize: 22 },

  // ---- Upper row: other / browsers ----
  { cat: 'other',     label: 'google',    cx: 220, cy: 100, r: 38,  delay: 0.0, textSize: 12, textColor: '#fff' },
  { cat: 'browser',   label: 'firefox',   cx: 335, cy: 115, r: 55,  delay: 0.0, textSize: 14 },
  { cat: 'browser',   label: 'chrome',    cx: 450, cy: 140, r: 46,  delay: 0.4, textSize: 13 },
  { cat: 'browser',   label: 'navegador', cx: 560, cy: 195, r: 36,  delay: 0.7, textSize: 11 },

  // ---- Small gap-fillers ----
  { cat: 'messenger', label: 'messenger', cx: 320, cy: 230, r: 28,  delay: 0.9, textSize: 10 },
  { cat: 'messenger', label: 'pidgin',    cx: 530, cy: 445, r: 28,  delay: 1.2, textSize: 11 },
];

function PerazaBubbleChart() {
  const t = useTime();
  const panelTop = 130;

  // Panel width/height tuned to fit in the center third of a 2715px column
  const panelW = 1000;
  const panelH = 900;

  const catByKey = Object.fromEntries(CATEGORIES.map(c => [c.key, c]));

  return (
    <div style={{
      position: 'absolute',
      left: 780, top: panelTop,
      width: panelW, height: panelH,
      background: '#fff',
      padding: 40,
      boxSizing: 'border-box',
      boxShadow: `0 0 40px rgba(0,0,0,0.4)`,
    }}>
      {/* Clock + HOTSPOT/01 tag (matching Streetnet column style) */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 16, marginBottom: 20 }}>
        <div style={{
          width: 80, height: 80, borderRadius: '50%',
          background: '#0a0b0c',
          position: 'relative',
          flexShrink: 0,
        }}>
          <div style={{
            position: 'absolute', left: '50%', top: 6, bottom: '50%',
            width: 1, background: '#d4a656',
            transform: 'translateX(-0.5px)',
          }} />
          <div style={{
            position: 'absolute', left: '50%', top: '50%',
            width: 6, height: 6, background: '#d4a656', borderRadius: '50%',
            transform: 'translate(-50%, -50%)',
          }} />
        </div>
        <div style={{
          background: '#0a0b0c',
          padding: '14px 20px',
          fontFamily: MONO, fontSize: 18, color: '#fff',
          lineHeight: 1.3, letterSpacing: '0.06em',
        }}>
          HOTSPOT/01<br/>RAMPA /<br/>HAVANA
        </div>
      </div>

      {/* Bubble SVG */}
      <div style={{ position: 'relative', width: '100%', height: 580, marginTop: 20 }}>
        <svg width="100%" height="100%" viewBox="0 0 820 500" preserveAspectRatio="xMidYMid meet">
          {BUBBLES.map((b, i) => {
            const cat = catByKey[b.cat];
            const localT = clamp((t - cat.startAt - b.delay) / 0.7, 0, 1);
            const scale = Easing.easeOutBack(localT);
            const op = localT;
            return (
              <g key={i} opacity={op} transform={`translate(${b.cx}, ${b.cy}) scale(${scale})`}>
                <circle cx={0} cy={0} r={b.r} fill={cat.color} />
                {b.label && (
                  <text
                    x={0} y={b.textSize * 0.35}
                    textAnchor="middle"
                    fill={b.textColor || '#fff'}
                    fontFamily={MONO}
                    fontSize={b.textSize}
                    letterSpacing="0.04em"
                  >
                    {b.label}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Legend — active category highlights */}
      <div style={{
        display: 'flex', justifyContent: 'center', gap: 36,
        marginTop: 30,
        fontFamily: MONO, fontSize: 16, color: '#222',
      }}>
        {CATEGORIES.map(cat => {
          // Active from startAt until startAt + 2.5s, then stay on at 1.0
          const activeP = clamp((t - cat.startAt) / 0.35, 0, 1);
          // Before activation: dim. After: full.
          const op = 0.35 + 0.65 * activeP;
          const scale = 1 + 0.06 * Math.max(0, Math.sin(activeP * Math.PI));
          return (
            <div key={cat.key} style={{
              display: 'flex', alignItems: 'center', gap: 10,
              opacity: op,
              transform: `scale(${scale})`,
              transformOrigin: 'left center',
              transition: 'opacity 100ms',
            }}>
              <div style={{ width: 18, height: 18, background: cat.color }} />
              <span>{cat.label}</span>
            </div>
          );
        })}
      </div>

      {/* Caption */}
      <div style={{
        textAlign: 'center', marginTop: 20,
        fontFamily: SERIF, fontStyle: 'italic', fontSize: 16, color: '#666',
      }}>
        Hotspot 01 <span style={{ margin: '0 10px', opacity: 0.5 }}>·</span> La Rampa, Havana
      </div>
    </div>
  );
}

Object.assign(window, { PerazaBubbleChart });
