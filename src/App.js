import { useState } from "react";

const zones = [
  {
    id: "villacrespo",
    name: "Villa Crespo",
    subtitle: "Gurruchaga / Av. Corrientes",
    trafico: 9, logistica: 6, marca: 9, costo: 7,
    alquilerUSD: "USD 18–22/m²", vacancia: "Muy baja",
    distMoron: "~35 min", distAvellaneda: "~25 min",
    traficoNota: "55.000 visitantes/mes (Mercat), incorporado al Bus Turístico. Noche muy activa: bares, restaurantes, teatro.",
    logisticaNota: "Acceso a Juan B. Justo y Av. Córdoba. Razonable a Avellaneda, más complicado a Morón en hora pico.",
    marcaNota: "El barrio gastronómico de mayor proyección en 2025. Trend en medios internacionales.",
    costoNota: "Mercado competitivo pero manejable. Interiores entre USD 12–18; arterias USD 18–22.",
    highlights: ["Polo gastronómico líder 2025", "Turismo activo", "Noche muy fuerte", "Disponibilidad moderada"],
    risk: "Alta presión de alquiler en puntos premium. Logística a Morón más lenta.",
    color: "#B8860B"
  },
  {
    id: "caballitopg",
    name: "Caballito Sur",
    subtitle: "Pedro Goyena / Patio Lecheros",
    trafico: 8, logistica: 8, marca: 7, costo: 7,
    alquilerUSD: "USD 18–22/m²", vacancia: "Baja",
    distMoron: "~25 min", distAvellaneda: "~20 min",
    traficoNota: "Polo gastronómico activo día y noche. Cervecerías, comida de autor. Fuertes fines de semana. Alto tráfico peatonal familiar y universitario.",
    logisticaNota: "Excelente posición: equidistante Morón y Avellaneda. Acceso directo a Rivadavia, Juan B. Alberdi y Directorio.",
    marcaNota: "Barrio de muy alta densidad y poder adquisitivo medio-alto. 176.000 habitantes.",
    costoNota: "Precios razonables en calles internas. Avenidas premium tienen listas de espera.",
    highlights: ["Mejor equilibrio logístico", "Gastronómico día+noche", "Densidad poblacional alta", "Costo contenido"],
    risk: "Menor proyección turística vs. Villa Crespo. La noche es más barrial que trendy.",
    color: "#B03A2E"
  },
  {
    id: "chacarita",
    name: "Chacarita",
    subtitle: "Lacroze / Corrientes / Av. Dorrego",
    trafico: 8.5, logistica: 5, marca: 8, costo: 8,
    alquilerUSD: "USD 12–18/m²", vacancia: "Baja y en caída",
    distMoron: "~40 min", distAvellaneda: "~30 min",
    traficoNota: "Barrio #34 más cool del mundo (Time Out). Noche muy activa. Movistar Arena. Fuerte tráfico joven.",
    logisticaNota: "El punto débil. Acceso a GBA Oeste complejo. Requiere más tiempo en hora pico.",
    marcaNota: "Identidad clara y diferenciada. Alineada con una marca gastronómica moderna.",
    costoNota: "Mejor ecuación precio/visibilidad de la lista. Precios en ascenso pero todavía razonables.",
    highlights: ["Mejor ecuación precio/perfil", "Tendencia en alza", "Identidad gastronómica fuerte", "Noche muy activa"],
    risk: "Logística a GBA Oeste es el problema principal. En hora pico puede ser crítico para distribución.",
    color: "#5B2C8D"
  },
  {
    id: "caballitoav",
    name: "Caballito Avenida",
    subtitle: "Rivadavia / Acoyte",
    trafico: 7, logistica: 8, marca: 8, costo: 3,
    alquilerUSD: "USD 35/m²", vacancia: "0.7% (la más baja de CABA)",
    distMoron: "~25 min", distAvellaneda: "~20 min",
    traficoNota: "El corredor comercial más caro de CABA. Máximo tráfico peatonal. La noche es más comercial que gastronómica.",
    logisticaNota: "Misma ventaja logística que Caballito Sur. Rivadavia es eje central.",
    marcaNota: "Alta visibilidad, pero entorno dominado por indumentaria (32.9%). Gastronomía solo 18.4%.",
    costoNota: "USD 35/m² promedio. Para 150 m² → ~USD 5.250/mes solo de alquiler.",
    highlights: ["Mayor tráfico peatonal de CABA", "Logística excelente", "Visibilidad garantizada"],
    risk: "Costo prohibitivo para un hub. Perfil del corredor más comercial que gastronómico.",
    color: "#C05A00"
  },
  {
    id: "devoto",
    name: "Villa del Parque / Devoto",
    subtitle: "Av. San Martín / Beiró",
    trafico: 6, logistica: 6, marca: 5, costo: 9,
    alquilerUSD: "USD 10–15/m²", vacancia: "Media",
    distMoron: "~25 min", distAvellaneda: "~35 min",
    traficoNota: "Zona residencial densa con crecimiento gastronómico (boom Betular). Noche activa pero más familiar que trendy.",
    logisticaNota: "Buena conectividad a GBA Oeste. Más lejos de Avellaneda.",
    marcaNota: "Identidad gastronómica emergente. Sin proyección de marca fuerte en CABA aún.",
    costoNota: "Mejor costo absoluto. Permite local más grande o menor carga fija mensual.",
    highlights: ["Menor costo", "GBA Oeste accesible", "Crecimiento en curso", "Amplia superficie disponible"],
    risk: "Menor exposición a público foodie y turismo. La marca no se construye tan rápido aquí.",
    color: "#1E7D3E"
  },
  {
    id: "flores",
    name: "Flores",
    subtitle: "Rivadavia / Av. Carabobo / Nazca",
    trafico: 6, logistica: 7, marca: 5, costo: 6,
    alquilerUSD: "USD 15–25/m²", vacancia: "Baja en avenidas",
    distMoron: "~20 min", distAvellaneda: "~30 min",
    traficoNota: "Alto tráfico peatonal diurno. El corredor Rivadavia/Carabobo tiene ocupación casi plena. La propuesta nocturna gastronómica es débil.",
    logisticaNota: "Buena posición a GBA Oeste. Rivadavia como eje de acceso.",
    marcaNota: "Barrio comercial histórico. Menor identidad gastronómica y de marca.",
    costoNota: "Variable: avenidas ~USD 25/m², interiores ~USD 15. Rivadavia logra mucho tráfico.",
    highlights: ["Logística a GBA Oeste", "Alto tráfico diurno", "Costo moderado"],
    risk: "La noche es el talón de Aquiles. Sin vida nocturna gastronómica activa.",
    color: "#1565A0"
  },
  {
    id: "liniers",
    name: "Liniers",
    subtitle: "Av. Rivadavia / límite CABA-GBA",
    trafico: 4, logistica: 8, marca: 3, costo: 9,
    alquilerUSD: "USD 12–18/m²", vacancia: "Media-alta",
    distMoron: "~15 min", distAvellaneda: "~35 min",
    traficoNota: "Comercio diurno intenso pero de bajo ticket. Sin vida nocturna gastronómica real.",
    logisticaNota: "El mejor acceso a GBA Oeste. Morón a 15 minutos es ventaja real.",
    marcaNota: "Asociación geográfica no constructiva para una marca gastronómica. Riesgo de posicionamiento.",
    costoNota: "Bajo costo y buena disponibilidad. Lógica si la función es producción >> venta.",
    highlights: ["Mejor logística GBA Oeste", "Bajo costo", "Local disponible a visitar"],
    risk: "Sin vida nocturna. La marca no se construye en Liniers. Solo viable como hub puro.",
    color: "#707070"
  }
];

const Bar = ({ value, max = 10, color }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
    <div style={{ flex: 1, background: "#e4e8ed", borderRadius: 4, height: 8, overflow: "hidden" }}>
      <div style={{ width: `${(value / max) * 100}%`, background: color, height: "100%", borderRadius: 4 }} />
    </div>
    <span style={{ fontSize: 13, color: "#333", minWidth: 22, textAlign: "right", fontWeight: "600" }}>{value}</span>
  </div>
);

function calcScore(z, w) {
  return (
    z.trafico * (w.trafico / 100) +
    z.logistica * (w.logistica / 100) +
    z.marca * (w.marca / 100) +
    z.costo * (w.costo / 100)
  ).toFixed(2);
}

export default function App() {
  const [w, setW] = useState({ trafico: 35, logistica: 30, marca: 20, costo: 15 });
  const [selectedId, setSelectedId] = useState("caballitopg");

  const ranked = [...zones].sort((a, b) => calcScore(b, w) - calcScore(a, w));
  const selectedZone = zones.find(z => z.id === selectedId) || ranked[0];
  const total = Object.values(w).reduce((a, b) => a + b, 0);

  const dims = [
    { key: "trafico",   label: "Tráfico dual (mañana+noche)",    emoji: "🚶", color: "#B8860B" },
    { key: "logistica", label: "Logística hub GBA",               emoji: "🚚", color: "#B03A2E" },
    { key: "marca",     label: "Visibilidad de marca en CABA",    emoji: "📍", color: "#5B2C8D" },
    { key: "costo",     label: "Costo relativo (menor = mejor)",  emoji: "💰", color: "#1E7D3E" },
  ];

  const card = {
    background: "#ffffff",
    border: "1px solid #dde2e8",
    borderRadius: 12,
    padding: 20,
    boxShadow: "0 2px 8px rgba(0,0,0,0.05)"
  };

  return (
    <div style={{ fontFamily: "'Helvetica Neue', Arial, sans-serif", background: "#eef1f5", minHeight: "100vh", color: "#111", padding: "28px 16px", boxSizing: "border-box" }}>

      <div style={{ textAlign: "center", marginBottom: 30 }}>
        <div style={{ fontSize: 10, letterSpacing: 4, color: "#bbb", textTransform: "uppercase", marginBottom: 8 }}>Riccollini — 2026</div>
        <h1 style={{ fontSize: 26, fontWeight: "700", margin: 0, color: "#111" }}>Modelo de Evaluación de Zonas</h1>
        <p style={{ fontSize: 13, color: "#999", margin: "8px auto 0", maxWidth: 440 }}>Hub productivo + local comercial — CABA / GBA Oeste</p>
      </div>

      <div style={{ maxWidth: 980, margin: "0 auto", display: "flex", gap: 20, flexWrap: "wrap" }}>

        {/* Sidebar */}
        <div style={{ width: 250, flexShrink: 0 }}>
          <div style={{ ...card, marginBottom: 16 }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: "#bbb", textTransform: "uppercase", marginBottom: 18 }}>Pesos del modelo</div>
            <div style={{ fontSize: 12, color: total === 100 ? "#1E7D3E" : "#B03A2E", marginBottom: 16, fontWeight: "700" }}>
              Total: {total}% {total !== 100 && "⚠ ajustar a 100"}
            </div>
            {dims.map(d => (
              <div key={d.key} style={{ marginBottom: 18 }}>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                  <span style={{ fontSize: 11, color: "#555" }}>{d.emoji} {d.label}</span>
                  <span style={{ fontSize: 13, color: d.color, fontFamily: "monospace", fontWeight: "700" }}>{w[d.key]}%</span>
                </div>
                <input type="range" min={0} max={60} value={w[d.key]}
                  onChange={e => setW(prev => ({ ...prev, [d.key]: Number(e.target.value) }))}
                  style={{ width: "100%", accentColor: d.color, cursor: "pointer" }} />
              </div>
            ))}
          </div>

          <div style={{ ...card }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: "#bbb", textTransform: "uppercase", marginBottom: 12 }}>Fuentes</div>
            {[
              "LJ Ramos — Corredores CABA 2024",
              "Colliers — Mercado locales 2024",
              "Infobae — Ocupación corredores 2025",
              "La Nacion — Corredor Rivadavia/Acoyte",
              "Time Out — 50 barrios más cool",
              "3copas.ar — Villa Crespo (Mercat)",
              "InfoGastronómica — Franquicias 2026",
              "Zonaprop — Precios zona CABA"
            ].map((s, i) => (
              <div key={i} style={{ fontSize: 10, color: "#aaa", marginBottom: 5, paddingLeft: 8, borderLeft: "2px solid #eee" }}>{s}</div>
            ))}
          </div>
        </div>

        {/* Main content */}
        <div style={{ flex: 1, minWidth: 0 }}>

          {/* Ranking */}
          <div style={{ ...card, marginBottom: 18 }}>
            <div style={{ fontSize: 10, letterSpacing: 3, color: "#bbb", textTransform: "uppercase", marginBottom: 16 }}>Ranking — Score ponderado /10</div>
            {ranked.map((z, i) => {
              const s = parseFloat(calcScore(z, w));
              const isSelected = selectedId === z.id;
              return (
                <div key={z.id} onClick={() => setSelectedId(z.id)}
                  style={{
                    display: "flex", alignItems: "center", gap: 12, padding: "11px 14px",
                    borderRadius: 9, marginBottom: 7, cursor: "pointer",
                    background: isSelected ? `${z.color}0f` : "#fafafa",
                    border: `1.5px solid ${isSelected ? z.color + "60" : "#ebebeb"}`,
                    transition: "all 0.15s"
                  }}>
                  <div style={{
                    width: 30, height: 30, borderRadius: "50%", display: "flex", alignItems: "center",
                    justifyContent: "center", fontSize: 13, fontWeight: "700", flexShrink: 0,
                    background: i < 3 ? z.color : "#e8e8e8",
                    color: i < 3 ? "#fff" : "#bbb"
                  }}>
                    {i + 1}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
                      <span style={{ fontSize: 14, color: "#111", fontWeight: isSelected ? "700" : "500" }}>{z.name}</span>
                      <span style={{ fontSize: 20, color: z.color, fontFamily: "monospace", fontWeight: "700" }}>{s}</span>
                    </div>
                    <div style={{ fontSize: 11, color: "#bbb", marginTop: 2 }}>{z.subtitle}</div>
                    <div style={{ display: "flex", gap: 4, marginTop: 8 }}>
                      {dims.map(d => (
                        <div key={d.key} style={{ flex: 1 }}>
                          <div style={{ background: "#e4e8ed", borderRadius: 2, height: 4, overflow: "hidden" }}>
                            <div style={{ width: `${(z[d.key] / 10) * 100}%`, background: d.color, height: "100%", borderRadius: 2 }} />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
            <div style={{ display: "flex", gap: 4, padding: "4px 56px 0", marginTop: 2 }}>
              {dims.map(d => (
                <div key={d.key} style={{ flex: 1, textAlign: "center", fontSize: 10, color: "#ccc" }}>{d.emoji}</div>
              ))}
            </div>
          </div>

          {/* Detail panel */}
          {selectedZone && (
            <div style={{ ...card, borderTop: `4px solid ${selectedZone.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                <div>
                  <div style={{ fontSize: 10, letterSpacing: 3, color: "#bbb", textTransform: "uppercase", marginBottom: 5 }}>Zona seleccionada</div>
                  <h2 style={{ margin: 0, fontSize: 22, color: selectedZone.color, fontWeight: "700" }}>{selectedZone.name}</h2>
                  <div style={{ fontSize: 12, color: "#aaa", marginTop: 4 }}>{selectedZone.subtitle}</div>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 34, color: selectedZone.color, fontFamily: "monospace", fontWeight: "700" }}>{calcScore(selectedZone, w)}</div>
                  <div style={{ fontSize: 10, color: "#bbb" }}>score /10</div>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 14 }}>
                {dims.map(d => (
                  <div key={d.key} style={{ background: "#f7f8fa", borderRadius: 9, padding: 14, border: "1px solid #eee" }}>
                    <div style={{ fontSize: 11, color: "#666", marginBottom: 9, fontWeight: "600" }}>{d.emoji} {d.label}</div>
                    <Bar value={selectedZone[d.key]} color={d.color} />
                    <div style={{ fontSize: 11, color: "#888", marginTop: 9, lineHeight: 1.65 }}>{selectedZone[`${d.key}Nota`]}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 10, marginBottom: 14 }}>
                {[
                  { label: "Alquiler estimado", val: selectedZone.alquilerUSD },
                  { label: "Vacancia", val: selectedZone.vacancia },
                  { label: "Morón / Avellaneda", val: `${selectedZone.distMoron} / ${selectedZone.distAvellaneda}` },
                ].map((item, i) => (
                  <div key={i} style={{ background: "#f7f8fa", borderRadius: 9, padding: 12, textAlign: "center", border: "1px solid #eee" }}>
                    <div style={{ fontSize: 10, color: "#bbb", marginBottom: 6, textTransform: "uppercase", letterSpacing: 1 }}>{item.label}</div>
                    <div style={{ fontSize: 13, color: "#222", fontWeight: "600" }}>{item.val}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                <div style={{ background: "#f0faf4", borderRadius: 9, padding: 14, border: "1px solid #c5e8ce" }}>
                  <div style={{ fontSize: 10, letterSpacing: 2, color: "#1E7D3E", textTransform: "uppercase", marginBottom: 10, fontWeight: "700" }}>Fortalezas</div>
                  {selectedZone.highlights.map((h, i) => (
                    <div key={i} style={{ fontSize: 11, color: "#333", marginBottom: 6, paddingLeft: 10, borderLeft: "3px solid #1E7D3E" }}>{h}</div>
                  ))}
                </div>
                <div style={{ background: "#fff5f5", borderRadius: 9, padding: 14, border: "1px solid #f0c0c0" }}>
                  <div style={{ fontSize: 10, letterSpacing: 2, color: "#B03A2E", textTransform: "uppercase", marginBottom: 10, fontWeight: "700" }}>Riesgo principal</div>
                  <div style={{ fontSize: 11, color: "#333", lineHeight: 1.7, paddingLeft: 10, borderLeft: "3px solid #B03A2E" }}>{selectedZone.risk}</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
