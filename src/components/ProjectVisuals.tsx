interface ProjectVisualProps {
  type: 'cis' | 'uvm' | 'dtv' | 'energy';
  large?: boolean;
}

/**
 * Bespoke dark-mode technical diagrams for each CV engineering case study,
 * rendered in obsidian, graphite, and the signature #4BE8A1 mint accent.
 */
export function ProjectVisual({ type, large = false }: ProjectVisualProps) {
  const heightClass = large ? 'aspect-[16/10]' : 'aspect-[4/3]';

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-2xl bg-[#131313] border border-[#222222] flex items-center justify-center select-none`}
    >
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.16]"
        style={{
          backgroundImage:
            'linear-gradient(to right, #3f3f46 1px, transparent 1px), linear-gradient(to bottom, #3f3f46 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(75,232,161,0.08),transparent_68%)]" />

      {type === 'cis' && (
        <svg viewBox="0 0 480 300" className="relative z-10 w-[86%] h-[86%]" aria-hidden="true">
          {/* Outer SoC frame */}
          <rect x="44" y="42" width="392" height="216" rx="14" fill="#171717" stroke="#2D2D2D" strokeWidth="1.5" />
          <text x="64" y="70" fill="#71717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            MOBILE / AUTO CIS SoC
          </text>
          <text x="366" y="70" fill="#4BE8A1" fontSize="11" fontFamily="JetBrains Mono, monospace">
            HDL · UVM
          </text>

          {/* Pixel Array */}
          <rect x="64" y="90" width="108" height="106" rx="8" fill="#111111" stroke="#333333" strokeWidth="1.2" />
          {Array.from({ length: 16 }).map((_, idx) => {
            const r = Math.floor(idx / 4);
            const c = idx % 4;
            const active = (r + c) % 3 === 0;
            return (
              <rect
                key={idx}
                x={76 + c * 22}
                y={104 + r * 20}
                width="16"
                height="14"
                rx="2"
                fill={active ? 'rgba(75,232,161,0.22)' : '#1C1C1C'}
                stroke={active ? '#4BE8A1' : '#323232'}
                strokeWidth="1"
              />
            );
          })}
          <text x="118" y="216" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
            PIXEL ARRAY
          </text>

          {/* Signal connections */}
          <path d="M172 143 H204" stroke="#4BE8A1" strokeWidth="1.5" strokeDasharray="4 3" />
          <path d="M300 143 H330" stroke="#4BE8A1" strokeWidth="1.5" strokeDasharray="4 3" />

          {/* ISP Pipeline */}
          <rect x="204" y="98" width="96" height="90" rx="8" fill="#181818" stroke="#4BE8A1" strokeOpacity="0.6" strokeWidth="1.2" />
          <text x="252" y="132" textAnchor="middle" fill="#F4F4F5" fontSize="12" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">
            ISP &amp; IP
          </text>
          <text x="252" y="152" textAnchor="middle" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
            RTL / AXI
          </text>
          <rect x="220" y="164" width="64" height="6" rx="3" fill="#0B2E20" />
          <rect x="220" y="164" width="46" height="6" rx="3" fill="#4BE8A1" />

          {/* Output waveform monitor */}
          <rect x="330" y="98" width="86" height="90" rx="8" fill="#111111" stroke="#333333" strokeWidth="1.2" />
          <path
            d="M342 152 L352 152 L356 124 L366 124 L370 158 L380 158 L384 134 L394 134 L398 152 L406 152"
            fill="none"
            stroke="#4BE8A1"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M342 170 H406"
            stroke="#323232"
            strokeWidth="1"
          />
          <text x="373" y="216" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
            MIPI CSI-2
          </text>

          {/* Bottom timing trace */}
          <path
            d="M64 238 H98 V228 H134 V238 H170 V228 H206 V238 H242 V228 H278 V238 H314 V228 H350 V238 H386 V228 H416"
            fill="none"
            stroke="#4B5563"
            strokeWidth="1.2"
          />
        </svg>
      )}

      {type === 'uvm' && (
        <svg viewBox="0 0 480 300" className="relative z-10 w-[86%] h-[86%]" aria-hidden="true">
          <rect x="44" y="34" width="392" height="232" rx="14" fill="#171717" stroke="#2D2D2D" strokeWidth="1.5" />
          <text x="64" y="60" fill="#71717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            UVM TESTBENCH ARCHITECTURE
          </text>

          {/* Top Scoreboard */}
          <rect x="190" y="76" width="224" height="44" rx="8" fill="#0B2319" stroke="#4BE8A1" strokeOpacity="0.6" strokeWidth="1.2" />
          <text x="302" y="102" textAnchor="middle" fill="#4BE8A1" fontSize="11.5" fontWeight="600" fontFamily="JetBrains Mono, monospace">
            SCOREBOARD &amp; COVERAGE
          </text>

          {/* Agent box */}
          <rect x="64" y="76" width="102" height="168" rx="8" fill="#121212" stroke="#333333" strokeWidth="1.2" />
          <text x="115" y="98" textAnchor="middle" fill="#A1A1AA" fontSize="10" fontFamily="JetBrains Mono, monospace">
            UVM AGENT
          </text>
          <rect x="78" y="112" width="74" height="32" rx="5" fill="#1B1B1B" stroke="#383838" />
          <text x="115" y="132" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Sequencer
          </text>
          <rect x="78" y="156" width="74" height="32" rx="5" fill="#1B1B1B" stroke="#4BE8A1" strokeOpacity="0.5" />
          <text x="115" y="176" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Driver
          </text>
          <rect x="78" y="200" width="74" height="32" rx="5" fill="#1B1B1B" stroke="#383838" />
          <text x="115" y="220" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            Monitor
          </text>

          {/* DUT */}
          <rect x="206" y="152" width="192" height="92" rx="10" fill="#1B1B1B" stroke="#3F3F46" strokeWidth="1.5" />
          <text x="302" y="192" textAnchor="middle" fill="#F4F4F5" fontSize="16" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            DUT (RTL)
          </text>
          <text x="302" y="214" textAnchor="middle" fill="#71717A" fontSize="10" fontFamily="JetBrains Mono, monospace">
            SystemVerilog / Verilog
          </text>

          {/* Arrows */}
          <path d="M152 172 H206" stroke="#4BE8A1" strokeWidth="1.6" />
          <path d="M152 216 H206" stroke="#71717A" strokeWidth="1.4" strokeDasharray="4 3" />
          <path d="M115 200 V194 L178 194 V98 H190" fill="none" stroke="#4BE8A1" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
          <path d="M302 152 V120" stroke="#4BE8A1" strokeWidth="1.4" strokeDasharray="3 3" />
        </svg>
      )}

      {type === 'dtv' && (
        <svg viewBox="0 0 480 300" className="relative z-10 w-[86%] h-[86%]" aria-hidden="true">
          <rect x="44" y="42" width="392" height="216" rx="14" fill="#171717" stroke="#2D2D2D" strokeWidth="1.5" />
          <text x="64" y="70" fill="#71717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            DIGITAL TV SoC IP DATAPATH
          </text>
          <text x="358" y="70" fill="#4BE8A1" fontSize="11" fontFamily="JetBrains Mono, monospace">
            VERILOG · C
          </text>

          {/* Pipeline Stages */}
          {[
            { x: 64, label: 'DEMUX', sub: 'Stream In' },
            { x: 184, label: 'IP CORE', sub: 'RTL Block', active: true },
            { x: 304, label: 'DISPLAY', sub: 'Sync Out' },
          ].map((stage, i) => (
            <g key={stage.label}>
              <rect
                x={stage.x}
                y="98"
                width="102"
                height="84"
                rx="8"
                fill={stage.active ? '#0B2319' : '#121212'}
                stroke={stage.active ? '#4BE8A1' : '#333333'}
                strokeWidth="1.4"
              />
              <text
                x={stage.x + 51}
                y="136"
                textAnchor="middle"
                fill={stage.active ? '#4BE8A1' : '#F4F4F5'}
                fontSize="12"
                fontWeight="600"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage.label}
              </text>
              <text
                x={stage.x + 51}
                y="156"
                textAnchor="middle"
                fill="#71717A"
                fontSize="10"
                fontFamily="JetBrains Mono, monospace"
              >
                {stage.sub}
              </text>
              {i < 2 && (
                <path
                  d={`M${stage.x + 102} 140 H${stage.x + 120}`}
                  stroke="#4BE8A1"
                  strokeWidth="1.6"
                />
              )}
            </g>
          ))}

          {/* Register wave rows */}
          <path
            d="M64 214 H100 V200 H148 V214 H196 V200 H244 V214 H292 V200 H340 V214 H406"
            fill="none"
            stroke="#4BE8A1"
            strokeWidth="1.5"
            opacity="0.75"
          />
          <path
            d="M64 236 H120 V226 H190 V236 H270 V226 H356 V236 H406"
            fill="none"
            stroke="#52525B"
            strokeWidth="1.2"
          />
        </svg>
      )}

      {type === 'energy' && (
        <svg viewBox="0 0 480 300" className="relative z-10 w-[86%] h-[86%]" aria-hidden="true">
          <rect x="44" y="42" width="392" height="216" rx="14" fill="#171717" stroke="#2D2D2D" strokeWidth="1.5" />
          <text x="64" y="70" fill="#71717A" fontSize="11" fontFamily="JetBrains Mono, monospace">
            POWER ELECTRONICS &amp; GRID CONTROL
          </text>
          <text x="358" y="70" fill="#4BE8A1" fontSize="11" fontFamily="JetBrains Mono, monospace">
            MSc · ENSEEIHT
          </text>

          {/* 3-phase sine wave */}
          <path
            d="M66 142 Q98 84 130 142 T194 142 T258 142 T322 142 T386 142 L412 142"
            fill="none"
            stroke="#4BE8A1"
            strokeWidth="2.2"
          />
          <path
            d="M66 142 Q98 198 130 142 T194 142 T258 142 T322 142 T386 142 L412 142"
            fill="none"
            stroke="#71717A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path
            d="M66 116 Q110 190 154 128 T242 142 T330 142 T412 126"
            fill="none"
            stroke="#3F3F46"
            strokeWidth="1.4"
          />

          {/* Centerline */}
          <line x1="64" y1="142" x2="416" y2="142" stroke="#2E2E2E" strokeWidth="1" />

          {/* Bottom Converter / Control Blocks */}
          <rect x="66" y="196" width="98" height="40" rx="7" fill="#121212" stroke="#333333" />
          <text x="115" y="220" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            DC / AC INV
          </text>

          <path d="M164 216 H190" stroke="#4BE8A1" strokeWidth="1.5" />

          <rect x="190" y="196" width="102" height="40" rx="7" fill="#0B2319" stroke="#4BE8A1" strokeOpacity="0.65" />
          <text x="241" y="220" textAnchor="middle" fill="#4BE8A1" fontSize="10" fontFamily="JetBrains Mono, monospace">
            CTRL LOOP
          </text>

          <path d="M292 216 H318" stroke="#4BE8A1" strokeWidth="1.5" />

          <rect x="318" y="196" width="96" height="40" rx="7" fill="#121212" stroke="#333333" />
          <text x="366" y="220" textAnchor="middle" fill="#E4E4E7" fontSize="10" fontFamily="JetBrains Mono, monospace">
            POWER GRID
          </text>
        </svg>
      )}
    </div>
  );
}
