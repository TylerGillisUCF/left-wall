// etecsa-stats.jsx — ETECSA & NAUTA economics panel (left half of column)
// Hairlines draw in, numbers count up in sequence, ratio bar fills under 6-12%.

function CountUp({ target, start = 0, end = 2.5, decimals = 0 }) {
  const t = useTime();
  const p = clamp((t - start) / (end - start), 0, 1);
  const eased = Easing.easeOutCubic(p);
  const val = target * eased;
  return decimals === 0 ? Math.round(val) : val.toFixed(decimals);
}

function RangeCountUp({ lo, hi, start = 0, end = 2.5 }) {
  const t = useTime();
  const p = clamp((t - start) / (end - start), 0, 1);
  const eased = Easing.easeOutCubic(p);
  return `${Math.round(lo * eased)}-${Math.round(hi * eased)}`;
}

// Animated horizontal hairline that draws in L→R from a center origin
function Hairline({ start, end = null, height = 1, color = null }) {
  const t = useTime();
  const dur = 0.8;
  const p = clamp((t - start) / dur, 0, 1);
  const eased = Easing.easeOutCubic(p);
  return (
    <div style={{
      height, width: '100%',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute',
        left: `${50 - eased * 50}%`,
        width: `${eased * 100}%`,
        height: '100%',
        background: color || GOLD,
        opacity: 0.9,
      }} />
    </div>
  );
}

function EtecsaStats() {
  const t = useTime();
  const panelOp = 1;

  const leftPad = 120;

  // Reveal timing:
  // 0.5: panel + header fade in
  // 1.2: first hairline draws
  // 1.5–3.5: $1-2 count-up
  // 2.0: mid hairline
  // 2.0–4.0: ~$16, ~$30 count-up
  // 2.5: bottom hairline
  // 2.8–4.8: 6-12% count-up
  // 4.8–6.8: ratio bar fills

  // Ratio bar fill: shows $1.50 / $16 ≈ 9.4%
  const barStart = 14.0, barEnd = 16.0;
  const barP = clamp((t - barStart) / (barEnd - barStart), 0, 1);
  const barEased = Easing.easeOutCubic(barP);
  const barTargetPct = 9.4;

  return (
    <div style={{
      position: 'absolute',
      left: 0, top: 0,
      width: 1357, height: 1200,
      padding: `110px ${leftPad}px`,
      boxSizing: 'border-box',
      opacity: panelOp,
    }}>
      {/* Header */}
      <div style={{ textAlign: 'center', marginBottom: 46 }}>
        <div style={{
          fontFamily: SANS, fontSize: 20, fontWeight: 600,
          letterSpacing: '0.4em', color: GOLD,
          textTransform: 'uppercase', marginBottom: 22,
        }}>The Economics</div>
        <div style={{
          fontFamily: SERIF, fontSize: 72, fontWeight: 700,
          color: CREAM, lineHeight: 1.05, letterSpacing: '-0.01em',
        }}>ETECSA and NAUTA</div>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          gap: 12, marginTop: 18,
        }}>
          <div style={{ height: 1, width: 80, background: GOLD }} />
          <div style={{ width: 7, height: 7, background: GOLD, transform: 'rotate(45deg)' }} />
          <div style={{ height: 1, width: 80, background: GOLD }} />
        </div>
      </div>

      {/* Top hairline */}
      <Hairline start={1.2} />

      {/* Big stat: $1-2 One Hour of WiFi */}
      <div style={{ textAlign: 'center', padding: '44px 0 40px' }}>
        <div style={{
          fontFamily: SERIF, fontSize: 120, fontWeight: 700,
          color: GOLD, lineHeight: 1, letterSpacing: '-0.02em',
          fontVariantNumeric: 'tabular-nums',
        }}>
          $<RangeCountUp lo={1} hi={2} start={2.0} end={5.0} />
        </div>
        <div style={{
          fontFamily: SANS, fontSize: 26, fontWeight: 600,
          color: CREAM, marginTop: 14, letterSpacing: '0.04em',
        }}>One Hour of WiFi</div>
      </div>

      {/* Mid hairline */}
      <Hairline start={2.0} />

      {/* Two-up: Cuba / Havana salaries */}
      <div style={{ display: 'flex', padding: '36px 0 14px' }}>
        <div style={{ flex: 1, textAlign: 'center', borderRight: `1px solid ${GOLD_FAINT}`, position: 'relative' }}>
          <div style={{
            fontFamily: SERIF, fontSize: 86, fontWeight: 700,
            color: GOLD, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
          }}>
            <span style={{ opacity: 0.55 }}>~$</span><CountUp target={16} start={5.0} end={7.5} />
          </div>
          <div style={{
            fontFamily: SANS, fontSize: 18, color: MUTED,
            marginTop: 10, letterSpacing: '0.12em',
            /* shift right so label sits under the "16" digits, not the "~$" prefix */
            transform: 'translateX(22px)',
          }}>Cuba</div>
        </div>
        <div style={{ flex: 1, textAlign: 'center', position: 'relative' }}>
          <div style={{
            fontFamily: SERIF, fontSize: 86, fontWeight: 700,
            color: GOLD, lineHeight: 1, fontVariantNumeric: 'tabular-nums',
          }}>
            <span style={{ opacity: 0.55 }}>~$</span><CountUp target={30} start={8.0} end={10.5} />
          </div>
          <div style={{
            fontFamily: SANS, fontSize: 18, color: MUTED,
            marginTop: 10, letterSpacing: '0.12em',
            transform: 'translateX(22px)',
          }}>Havana</div>
        </div>
      </div>
      <div style={{
        fontFamily: SANS, fontSize: 22, fontWeight: 600,
        color: CREAM, textAlign: 'center',
        padding: '16px 0 20px',
        letterSpacing: '0.08em',
      }}>Average Monthly Salary</div>

      {/* Bottom hairline */}
      <Hairline start={2.5} />

      {/* Big stat: 6-12% of income per hour */}
      <div style={{ textAlign: 'center', padding: '40px 0 24px' }}>
        <div style={{
          fontFamily: SERIF, fontSize: 120, fontWeight: 700,
          color: GOLD, lineHeight: 1, letterSpacing: '-0.02em',
          fontVariantNumeric: 'tabular-nums',
        }}>
          <RangeCountUp lo={6} hi={12} start={11.0} end={14.0} />%
        </div>
        <div style={{
          fontFamily: SANS, fontSize: 26, fontWeight: 600,
          color: CREAM, marginTop: 14, letterSpacing: '0.04em',
        }}>Of Income Per Hour</div>
      </div>

      {/* Ratio bar — one hour of WiFi as % of monthly salary */}
      <div style={{
        margin: '12px auto 0',
        width: '78%',
        opacity: clamp((t - 13.5) / 0.6, 0, 1),
      }}>
        <div style={{
          display: 'flex', justifyContent: 'space-between',
          fontFamily: SANS, fontSize: 14, color: MUTED,
          letterSpacing: '0.18em', textTransform: 'uppercase',
          marginBottom: 8,
        }}>
          <span>1 hr WiFi</span>
          <span>Monthly Salary</span>
        </div>
        <div style={{
          position: 'relative',
          height: 10,
          background: 'rgba(212,166,86,0.08)',
          border: `1px solid ${GOLD_FAINT}`,
        }}>
          <div style={{
            position: 'absolute',
            left: 0, top: 0, bottom: 0,
            width: `${barEased * barTargetPct}%`,
            background: GOLD,
            boxShadow: `0 0 12px ${GOLD}`,
          }} />
          {/* Tick marks for scale */}
          {[25, 50, 75].map(pct => (
            <div key={pct} style={{
              position: 'absolute', left: `${pct}%`, top: -3, bottom: -3,
              width: 1, background: GOLD_FAINT,
            }} />
          ))}
        </div>
        <div style={{
          fontFamily: SERIF, fontStyle: 'italic', fontSize: 17,
          color: MUTED, textAlign: 'center', marginTop: 14,
          lineHeight: 1.5,
        }}>
          A single hour online costs roughly {Math.round(barEased * barTargetPct * 10) / 10}% of a Cuban's monthly pay.
        </div>
      </div>

      {/* Footnote */}
      <div style={{
        position: 'absolute',
        left: leftPad, right: leftPad, bottom: 60,
        fontFamily: SERIF, fontStyle: 'italic', fontSize: 16,
        color: MUTED, textAlign: 'center',
        lineHeight: 1.5, opacity: 0.7,
      }}>
        Estimates reflect pre-2025 data. Costs have since risen sharply due to Cuba's ongoing economic crisis.
      </div>
    </div>
  );
}

Object.assign(window, { EtecsaStats });
