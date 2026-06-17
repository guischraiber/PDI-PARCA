import { useState, useRef } from "react";

const C = {
  laranja: "#F97316", laranjaLight: "#FED7AA",
  verde: "#16A34A", verdeLight: "#BBF7D0",
  vermelho: "#DC2626", vermelhoLight: "#FEE2E2",
  amarelo: "#CA8A04", amareloLight: "#FEF08A",
  azul: "#2563EB", azulLight: "#DBEAFE",
  fundo: "#F8F7F4", card: "#FFFFFF",
  borda: "#E5E3DF", muted: "#6B7280", texto: "#1C1917",
};

const s = {
  page: { minHeight: "100vh", background: C.fundo, color: C.texto, fontFamily: "'Inter', sans-serif" },
  nav: {
    position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
    background: "rgba(248,247,244,0.96)", backdropFilter: "blur(8px)",
    borderBottom: `1px solid ${C.borda}`, padding: "12px 32px",
    display: "flex", alignItems: "center", gap: 16,
  },
  navLogo: { fontWeight: 900, fontSize: 14, color: C.laranja, letterSpacing: -0.5, flexShrink: 0 },
  navTab: (active) => ({
    padding: "8px 16px", borderRadius: 8, cursor: "pointer", border: "none",
    fontFamily: "'Inter', sans-serif", fontWeight: 700, fontSize: 13,
    background: active ? C.laranja : "transparent",
    color: active ? "#fff" : C.muted,
    transition: "all 0.2s", whiteSpace: "nowrap",
  }),
  main: { paddingTop: 64 },
  hero: (bg = C.texto) => ({ background: bg, color: "#fff", padding: "64px 32px", textAlign: "center" }),
  heroBadge: {
    display: "inline-flex", alignItems: "center", gap: 6,
    background: "rgba(249,115,22,0.2)", color: C.laranja,
    fontSize: 11, fontWeight: 700, letterSpacing: "1.5px",
    textTransform: "uppercase", padding: "6px 14px", borderRadius: 100, marginBottom: 16,
  },
  heroH1: { fontSize: "clamp(28px,5vw,48px)", fontWeight: 900, letterSpacing: -1.5, marginBottom: 10 },
  heroP: { fontSize: 15, color: "#9CA3AF", maxWidth: 500, margin: "0 auto" },
  content: { maxWidth: 720, margin: "0 auto", padding: "48px 24px 40px" },
  contentWide: { maxWidth: 900, margin: "0 auto", padding: "48px 24px 40px" },
  card: { background: C.card, border: `1px solid ${C.borda}`, borderRadius: 16, padding: 28, marginBottom: 20 },
  sectionLabel: {
    fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase",
    color: C.laranja, marginBottom: 20, display: "flex", alignItems: "center", gap: 10,
  },
  label: { display: "block", fontSize: 13, fontWeight: 600, marginBottom: 6, color: C.texto },
  hint: { fontSize: 12, color: C.muted, marginBottom: 8, fontStyle: "italic" },
  input: {
    width: "100%", padding: "12px 14px", border: `1.5px solid ${C.borda}`, borderRadius: 10,
    fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.texto, background: C.card,
    outline: "none", transition: "border-color 0.2s",
  },
  textarea: (minH = 100) => ({
    width: "100%", padding: "12px 14px", border: `1.5px solid ${C.borda}`, borderRadius: 10,
    fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.texto, background: C.card,
    outline: "none", resize: "vertical", minHeight: minH, transition: "border-color 0.2s",
  }),
  select: {
    width: "100%", padding: "12px 14px", border: `1.5px solid ${C.borda}`, borderRadius: 10,
    fontFamily: "'Inter', sans-serif", fontSize: 14, color: C.texto, background: C.card,
    outline: "none", cursor: "pointer",
  },
  btn: (variant = "primary", small = false) => ({
    display: "inline-flex", alignItems: "center", gap: 6,
    padding: small ? "9px 18px" : "13px 26px",
    borderRadius: 10, fontWeight: 700, fontSize: small ? 13 : 14,
    cursor: "pointer", border: "none", fontFamily: "'Inter', sans-serif",
    background: variant === "primary" ? C.laranja : variant === "success" ? C.verde : C.card,
    color: variant === "secondary" ? C.texto : "#fff",
    ...(variant === "secondary" ? { border: `1.5px solid ${C.borda}` } : {}),
    transition: "all 0.2s",
  }),
  stepFooter: {
    position: "fixed", bottom: 0, left: 0, right: 0,
    background: "rgba(248,247,244,0.97)", backdropFilter: "blur(8px)",
    borderTop: `1px solid ${C.borda}`, padding: "14px 32px",
    display: "flex", alignItems: "center", justifyContent: "space-between", zIndex: 100,
  },
  progressWrap: { position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, height: 4, background: C.borda },
};

function SectionLabel({ children }) {
  return (
    <div style={s.sectionLabel}>
      {children}
      <span style={{ flex: 1, height: 1, background: C.borda }} />
    </div>
  );
}

function Row({ children }) {
  return <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 20 }}>{children}</div>;
}

function PageFooter() {
  return (
    <div style={{ textAlign: "center", padding: "32px 24px", borderTop: `1px solid ${C.borda}`, marginTop: 16 }}>
      <div style={{ fontWeight: 800, fontSize: 15, color: C.texto, letterSpacing: -0.5 }}>Gestão Parça & RCA</div>
      <div style={{ fontSize: 12, color: C.muted, marginTop: 4 }}>MadeiraMadeira · Excelência Operacional</div>
    </div>
  );
}

function TagInput({ tags, onAdd, onRemove, placeholder, bg = C.laranjaLight }) {
  const [val, setVal] = useState("");
  const inputRef = useRef(null);
  function handleKey(e) {
    if (e.key === "Enter" || e.key === ",") {
      e.preventDefault();
      const v = val.trim().replace(/,+$/, "");
      if (v && !tags.includes(v)) { onAdd(v); setVal(""); }
    }
    if (e.key === "Backspace" && !val && tags.length > 0) onRemove(tags.length - 1);
  }
  return (
    <>
      <div onClick={() => inputRef.current?.focus()} style={{ border: `1.5px solid ${C.borda}`, borderRadius: 10, padding: "8px 10px", background: C.card, display: "flex", flexWrap: "wrap", gap: 6, cursor: "text", minHeight: 50, alignItems: "flex-start" }}>
        {tags.map((t, i) => (
          <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: bg, borderRadius: 6, padding: "4px 10px", fontSize: 13, fontWeight: 500 }}>
            {t}
            <button onClick={() => onRemove(i)} style={{ background: "none", border: "none", cursor: "pointer", color: C.muted, fontSize: 14, lineHeight: 1, padding: 0 }}>x</button>
          </span>
        ))}
        <input ref={inputRef} value={val} onChange={e => setVal(e.target.value)} onKeyDown={handleKey} placeholder={tags.length === 0 ? placeholder : ""}
          style={{ border: "none", outline: "none", fontFamily: "'Inter',sans-serif", fontSize: 13, color: C.texto, background: "transparent", flex: 1, minWidth: 140, padding: "4px" }} />
      </div>
      <div style={{ fontSize: 11, color: C.muted, marginTop: 4 }}>Enter para adicionar cada item</div>
    </>
  );
}

// ABA 1 - CONCEITOS
function Conceitos() {
  const swotCells = [
    { label: "Interno - Positivo", title: "Forcas", bg: "#DCFCE7", labelColor: "#15803D", items: ["Conhecimento tecnico consolidado", "Relacionamentos e credibilidade", "Habitos e disciplina de trabalho"] },
    { label: "Interno - Negativo", title: "Fraquezas", bg: "#FEE2E2", labelColor: "#B91C1C", items: ["Habilidades ainda em desenvolvimento", "Dificuldades de comunicacao ou visibilidade", "Pontos cegos de autoconhecimento"] },
    { label: "Externo - Positivo", title: "Oportunidades", bg: "#DBEAFE", labelColor: "#1D4ED8", items: ["Crescimento da area ou mercado", "Novas tecnologias e ferramentas", "Vagas e projetos estrategicos"] },
    { label: "Externo - Negativo", title: "Ameacas", bg: "#FEF08A", labelColor: "#92400E", items: ["Automacao de tarefas que voce executa", "Alta competitividade no mercado", "Mudancas organizacionais"] },
  ];
  const pestelCards = [
    { letter: "P", name: "Politico", color: "#7C3AED", bg: "#EDE9FE", desc: "Regulacoes, legislacao trabalhista, politicas publicas.", example: "Ex: mudancas na legislacao de e-commerce impactando logistica" },
    { letter: "E", name: "Economico", color: "#059669", bg: "#D1FAE5", desc: "Inflacao, juros, crescimento do PIB, ciclos economicos.", example: "Ex: alta dos juros reduzindo investimentos e headcount" },
    { letter: "S", name: "Social", color: "#D97706", bg: "#FEF3C7", desc: "Comportamento do consumidor, cultura organizacional.", example: "Ex: consumo online mudando perfil dos clientes atendidos" },
    { letter: "T", name: "Tecnologico", color: "#2563EB", bg: "#DBEAFE", desc: "Automacao, IA, novas plataformas e ferramentas.", example: "Ex: IA generativa automatizando analises manuais" },
    { letter: "E", name: "Ecologico", color: "#DC2626", bg: "#FEE2E2", desc: "Sustentabilidade, logistica reversa, ESG.", example: "Ex: logistica reversa sustentavel ampliando area de RCA" },
    { letter: "L", name: "Legal", color: "#0891B2", bg: "#CFFAFE", desc: "Normas trabalhistas, LGPD, compliance setorial.", example: "Ex: LGPD exigindo novas praticas no tratamento de dados" },
  ];
  return (
    <div>
      <div style={{ ...s.hero(), padding: "80px 32px" }}>
        <div style={s.heroBadge}>Framework de Desenvolvimento</div>
        <h1 style={{ ...s.heroH1, fontSize: "clamp(32px,6vw,56px)" }}>Entenda sua posicao.<br /><span style={{ color: C.laranja }}>Construa seu futuro.</span></h1>
        <p style={{ ...s.heroP, fontSize: 16 }}>Duas ferramentas complementares para mapear quem voce e hoje e planejar quem quer ser amanha.</p>
        <div style={{ display: "flex", gap: 12, justifyContent: "center", marginTop: 32, flexWrap: "wrap" }}>
          {[["1", "SWOT - quem sou eu"], ["2", "PESTEL - o mundo ao redor"], ["3", "PDI - o plano de acao"]].map(([n, t]) => (
            <div key={n} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", padding: "12px 20px", borderRadius: 12, fontSize: 14, fontWeight: 600, color: "#fff" }}>
              <span style={{ width: 24, height: 24, borderRadius: "50%", background: C.laranja, fontSize: 12, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{n}</span>
              {t}
            </div>
          ))}
        </div>
      </div>
      <div style={s.contentWide}>
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: C.laranja, marginBottom: 8 }}>Ferramenta 01</div>
          <h2 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 900, letterSpacing: -1, marginBottom: 12 }}>Analise SWOT</h2>
          <p style={{ fontSize: 15, color: C.muted, maxWidth: 560, marginBottom: 32 }}>Um espelho honesto de quatro dimensoes: dois fatores que voce controla (internos) e dois que vem do ambiente (externos).</p>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderRadius: 20, overflow: "hidden", boxShadow: "0 4px 40px rgba(0,0,0,0.08)" }}>
            {swotCells.map((c, i) => (
              <div key={i} style={{ background: c.bg, padding: 32 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: c.labelColor, marginBottom: 6 }}>{c.label}</div>
                <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 12 }}>{c.title}</div>
                <ul style={{ listStyle: "none" }}>
                  {c.items.map((item, j) => (
                    <li key={j} style={{ fontSize: 13, color: "#374151", padding: "4px 0 4px 16px", position: "relative" }}>
                      <span style={{ position: "absolute", left: 0, color: C.muted }}>-</span>{item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, marginTop: 12 }}>
            <div style={{ textAlign: "center", fontSize: 12, fontWeight: 600, color: C.muted, padding: "8px", background: C.card, border: `1px solid ${C.borda}`, borderRadius: 8 }}>Fatores Internos (voce controla)</div>
            <div style={{ textAlign: "center", fontSize: 12, fontWeight: 600, color: C.muted, padding: "8px", background: C.card, border: `1px solid ${C.borda}`, borderRadius: 8 }}>Fatores Externos (ambiente define)</div>
          </div>
        </div>
        <div style={{ marginBottom: 64 }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: C.laranja, marginBottom: 8 }}>Ferramenta 02</div>
          <h2 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 900, letterSpacing: -1, marginBottom: 12 }}>Analise PESTEL</h2>
          <p style={{ fontSize: 15, color: C.muted, maxWidth: 560, marginBottom: 32 }}>Aprofunda os fatores externos do SWOT. Seis lentes para enxergar o contexto que molda sua carreira.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16 }}>
            {pestelCards.map((c, i) => (
              <div key={i} style={{ background: C.card, border: `1px solid ${C.borda}`, borderRadius: 16, padding: 24 }}>
                <div style={{ fontSize: 32, fontWeight: 900, color: c.color, marginBottom: 4 }}>{c.letter}</div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, marginBottom: 10 }}>{c.name}</div>
                <p style={{ fontSize: 13, color: "#374151", lineHeight: 1.65, marginBottom: 12 }}>{c.desc}</p>
                <div style={{ background: c.bg, borderRadius: 8, padding: 10, fontSize: 12, fontStyle: "italic", color: "#374151" }}>{c.example}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: C.texto, color: "#fff", borderRadius: 20, padding: 48, marginBottom: 64 }}>
          <h3 style={{ fontSize: 22, fontWeight: 800, color: C.laranja, marginBottom: 24 }}>PESTEL e SWOT: a ponte</h3>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32 }}>
            {[
              ["Geram Oportunidades", [["T", "Novas ferramentas de IA para sua funcao"], ["S", "Valorizacao de soft skills no mercado"], ["E", "Expansao do setor de logistica reversa"], ["L", "Novos requisitos que valorizam seu know-how"]]],
              ["Geram Ameacas", [["T", "Automacao de tarefas da sua funcao"], ["E", "Crise economica reduzindo promocoes"], ["P", "Instabilidade regulatoria na area"], ["S", "Mudancas culturais na empresa"]]],
            ].map(([title, items]) => (
              <div key={title}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1px", textTransform: "uppercase", color: "#9CA3AF", marginBottom: 12 }}>{title}</div>
                <ul style={{ listStyle: "none" }}>
                  {items.map(([letter, text]) => (
                    <li key={text} style={{ fontSize: 14, padding: "8px 0", borderBottom: "1px solid #374151", color: "#E5E7EB" }}>
                      <span style={{ color: C.laranja, fontWeight: 700, marginRight: 8 }}>{letter}</span>{text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: C.laranja, marginBottom: 8 }}>Proximo Passo</div>
          <h2 style={{ fontSize: "clamp(24px,4vw,38px)", fontWeight: 900, letterSpacing: -1, marginBottom: 32 }}>Como construir seu PDI</h2>
          <div style={{ background: C.card, border: `1px solid ${C.borda}`, borderRadius: 20, overflow: "hidden", display: "flex" }}>
            {[["Mapear", "Preencha seu SWOT + PESTEL honestamente"], ["Priorizar", "Escolha 2-3 pontos de desenvolvimento"], ["Planejar", "Defina acoes: cursos, leituras, habitos"], ["Acompanhar", "Revise com seu gestor a cada ciclo"]].map(([title, desc], i) => (
              <div key={i} style={{ flex: 1, padding: "28px 16px", textAlign: "center", position: "relative" }}>
                {i > 0 && <div style={{ position: "absolute", left: -8, top: "50%", transform: "translateY(-50%)", fontSize: 18, color: C.laranja, fontWeight: 700 }}>-</div>}
                <div style={{ fontSize: 10, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: C.laranja, marginBottom: 4 }}>Passo {i + 1}</div>
                <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 4 }}>{title}</div>
                <div style={{ fontSize: 11, color: C.muted }}>{desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <PageFooter />
    </div>
  );
}

// ABA 2 - FORMULARIO
function FormularioPDI() {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({ nome: "", cargo: "", area: "", tempo_empresa: "", objetivo_carreira: "", pestel_politico: "", pestel_economico: "", pestel_social: "", pestel_tecnologico: "", pestel_ecologico: "", pestel_legal: "" });
  const [tags, setTags] = useState({ swot_forcas: [], swot_fraquezas: [], swot_oportunidades: [], swot_ameacas: [] });

  function setF(k, v) { setForm(f => ({ ...f, [k]: v })); }
  function addTag(k, v) { setTags(t => ({ ...t, [k]: [...t[k], v] })); }
  function removeTag(k, i) { setTags(t => ({ ...t, [k]: t[k].filter((_, idx) => idx !== i) })); }

  function validate() {
    if (step === 0 && (!form.nome.trim() || !form.cargo || !form.area || !form.objetivo_carreira.trim())) { alert("Preencha todos os campos obrigatorios (*)."); return false; }
    if (step === 1 && Object.values(tags).some(t => t.length === 0)) { alert("Adicione pelo menos 1 item em cada quadrante do SWOT."); return false; }
    return true;
  }

  function next() { if (validate()) { setStep(s => Math.min(s + 1, 3)); window.scrollTo({ top: 0 }); } }
  function prev() { setStep(s => Math.max(s - 1, 0)); window.scrollTo({ top: 0 }); }

  function exportCSV() {
    const data = { ...form, swot_forcas: tags.swot_forcas.join("; "), swot_fraquezas: tags.swot_fraquezas.join("; "), swot_oportunidades: tags.swot_oportunidades.join("; "), swot_ameacas: tags.swot_ameacas.join("; ") };
    const rows = Object.entries(data).map(([k, v]) => { const safe = String(v).includes(",") || String(v).includes('"') || String(v).includes("\n") ? `"${String(v).replace(/"/g, '""')}"` : v; return `${k},${safe}`; });
    const csv = "campo,valor\n" + rows.join("\n");
    const nome = form.nome.replace(/\s+/g, "_").toLowerCase() || "pdi";
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = `pdi_${nome}.csv`; a.click();
  }

  const stepTitles = ["Seu Perfil", "Analise SWOT", "Analise PESTEL", "Revisar e Exportar"];
  const stepIcons = ["Passo 1", "Passo 2", "Passo 3", "Passo 4"];
  const stepDescs = ["Informacoes basicas para personalizar seu PDI.", "Seja honesto. Quanto mais real, melhor seu PDI.", "Como o mundo ao redor afeta sua carreira?", "Confira tudo, baixe o CSV e envie ao seu gestor."];

  const swotFields = [
    { key: "swot_forcas", label: "Interno - Positivo", title: "Forcas", hint: "O que voce faz bem? Seus diferenciais reais.", bg: "#DCFCE7", tagBg: "#BBF7D0" },
    { key: "swot_fraquezas", label: "Interno - Negativo", title: "Fraquezas", hint: "O que ainda te limita? Seja honesto.", bg: "#FEE2E2", tagBg: "#FECACA" },
    { key: "swot_oportunidades", label: "Externo - Positivo", title: "Oportunidades", hint: "O que o ambiente oferece a seu favor?", bg: "#DBEAFE", tagBg: "#BFDBFE" },
    { key: "swot_ameacas", label: "Externo - Negativo", title: "Ameacas", hint: "O que pode dificultar seu caminho?", bg: "#FEF08A", tagBg: "#FDE68A" },
  ];

  const pestelFields = [
    { key: "pestel_politico", letter: "P", name: "Politico", desc: "Leis, regulacoes, politica", color: "#7C3AED", placeholder: "Ex: Regulacoes de logistica reversa se tornando mais rigidas..." },
    { key: "pestel_economico", letter: "E", name: "Economico", desc: "Juros, inflacao, mercado", color: "#059669", placeholder: "Ex: Cenario de juros altos freando contratacoes..." },
    { key: "pestel_social", letter: "S", name: "Social", desc: "Comportamento, cultura", color: "#D97706", placeholder: "Ex: Consumidor exige mais transparencia nas entregas..." },
    { key: "pestel_tecnologico", letter: "T", name: "Tecnologico", desc: "IA, automacao, ferramentas", color: "#2563EB", placeholder: "Ex: IA automatizando analises que faco manualmente..." },
    { key: "pestel_ecologico", letter: "E", name: "Ecologico", desc: "Sustentabilidade, ESG", color: "#DC2626", placeholder: "Ex: ESG em alta valoriza a area de logistica reversa..." },
    { key: "pestel_legal", letter: "L", name: "Legal", desc: "LGPD, compliance, normas", color: "#0891B2", placeholder: "Ex: LGPD exigindo novas praticas no tratamento de dados..." },
  ];

  return (
    <div>
      <div style={s.progressWrap}><div style={{ height: "100%", background: C.laranja, width: `${(step + 1) / 4 * 100}%`, transition: "width 0.4s ease" }} /></div>
      <div style={s.hero()}>
        <div style={s.heroBadge}>{stepIcons[step]} de 4</div>
        <h1 style={s.heroH1}><span style={{ color: C.laranja }}>{stepTitles[step]}</span></h1>
        <p style={s.heroP}>{stepDescs[step]}</p>
      </div>
      <div style={{ ...s.content, paddingBottom: 120 }}>
        {step === 0 && (
          <>
            <SectionLabel>Identificacao</SectionLabel>
            <Row>
              <div><label style={s.label}>Nome completo <span style={{ color: C.laranja }}>*</span></label><input style={s.input} value={form.nome} onChange={e => setF("nome", e.target.value)} placeholder="Ex: Ana Paula Silva" /></div>
              <div><label style={s.label}>Area <span style={{ color: C.laranja }}>*</span></label>
                <select style={s.select} value={form.area} onChange={e => setF("area", e.target.value)}>
                  <option value="">Selecione...</option><option>Gestao Parca</option><option>Gestao RCA</option>
                </select>
              </div>
            </Row>
            <Row>
              <div><label style={s.label}>Cargo <span style={{ color: C.laranja }}>*</span></label>
                <select style={s.select} value={form.cargo} onChange={e => setF("cargo", e.target.value)}>
                  <option value="">Selecione...</option><option>Analista Jr</option><option>Analista Pleno</option><option>Analista Sr</option>
                </select>
              </div>
              <div><label style={s.label}>Tempo na empresa</label>
                <select style={s.select} value={form.tempo_empresa} onChange={e => setF("tempo_empresa", e.target.value)}>
                  <option value="">Selecione...</option><option>Menos de 6 meses</option><option>6 meses - 1 ano</option><option>1-2 anos</option><option>2-4 anos</option><option>Mais de 4 anos</option>
                </select>
              </div>
            </Row>
            <div style={{ marginBottom: 20 }}>
              <label style={s.label}>Objetivo de carreira <span style={{ color: C.laranja }}>*</span></label>
              <p style={s.hint}>O que voce quer alcancar nos proximos 12 meses? Seja especifico.</p>
              <textarea style={s.textarea(120)} value={form.objetivo_carreira} onChange={e => setF("objetivo_carreira", e.target.value)} placeholder="Ex: Tornar-me referencia em gestao de parceiros logisticos e assumir posicao de Analista Sr nos proximos 12 meses." />
            </div>
          </>
        )}
        {step === 1 && (
          <>
            <SectionLabel>Fatores Internos e Externos</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {swotFields.map(f => (
                <div key={f.key} style={{ background: f.bg, borderRadius: 14, padding: 20 }}>
                  <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase", color: C.muted, marginBottom: 4 }}>{f.label}</div>
                  <div style={{ fontSize: 16, fontWeight: 800, marginBottom: 4 }}>{f.title}</div>
                  <p style={{ ...s.hint, marginBottom: 10 }}>{f.hint}</p>
                  <TagInput tags={tags[f.key]} onAdd={v => addTag(f.key, v)} onRemove={i => removeTag(f.key, i)} placeholder="Digite e pressione Enter..." bg={f.tagBg} />
                </div>
              ))}
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <SectionLabel>Fatores Externos do Ambiente</SectionLabel>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              {pestelFields.map(f => (
                <div key={f.key} style={{ background: C.card, border: `1.5px solid ${C.borda}`, borderRadius: 14, padding: 18 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 36, height: 36, borderRadius: 10, background: f.color, fontSize: 18, fontWeight: 900, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{f.letter}</div>
                    <div><div style={{ fontSize: 13, fontWeight: 700 }}>{f.name}</div><div style={{ fontSize: 11, color: C.muted }}>{f.desc}</div></div>
                  </div>
                  <textarea style={{ ...s.textarea(80), border: "none", padding: "8px 0", background: "transparent", fontSize: 13 }} value={form[f.key]} onChange={e => setF(f.key, e.target.value)} placeholder={f.placeholder} />
                </div>
              ))}
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <div style={s.card}>
              <SectionLabel>Perfil</SectionLabel>
              {[["Nome", form.nome], ["Area", form.area], ["Cargo", form.cargo], ["Tempo na empresa", form.tempo_empresa || "-"], ["Objetivo", form.objetivo_carreira]].map(([k, v]) => (
                <div key={k} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: `1px solid ${C.fundo}`, fontSize: 13 }}>
                  <span style={{ color: C.muted, minWidth: 140, flexShrink: 0 }}>{k}</span>
                  <span style={{ fontWeight: 500 }}>{v}</span>
                </div>
              ))}
            </div>
            <div style={s.card}>
              <SectionLabel>SWOT</SectionLabel>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                {[["Forcas", "swot_forcas", "#DCFCE7", "#15803D"], ["Fraquezas", "swot_fraquezas", "#FEE2E2", "#B91C1C"], ["Oportunidades", "swot_oportunidades", "#DBEAFE", "#1D4ED8"], ["Ameacas", "swot_ameacas", "#FEF08A", "#92400E"]].map(([label, key, bg, color]) => (
                  <div key={key} style={{ background: bg, borderRadius: 10, padding: 14 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: 1, color, marginBottom: 6 }}>{label}</div>
                    <div style={{ fontSize: 12, color: "#374151" }}>{tags[key].join(" / ") || "-"}</div>
                  </div>
                ))}
              </div>
            </div>
            <div style={s.card}>
              <SectionLabel>PESTEL</SectionLabel>
              {pestelFields.map(f => (
                <div key={f.key} style={{ display: "flex", gap: 12, padding: "8px 0", borderBottom: `1px solid ${C.fundo}`, fontSize: 13 }}>
                  <span style={{ color: C.muted, minWidth: 140, flexShrink: 0 }}>{f.letter} - {f.name}</span>
                  <span style={{ fontWeight: 500 }}>{form[f.key] || "-"}</span>
                </div>
              ))}
            </div>
            <div style={{ background: C.verdeLight, borderRadius: 14, padding: 24, textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>OK</div>
              <div style={{ fontWeight: 700, marginBottom: 4 }}>Tudo certo!</div>
              <div style={{ fontSize: 13, color: C.muted }}>Baixe o CSV e envie ao seu gestor para gerar o PDI pelo Claude.ai.</div>
            </div>
          </>
        )}
      </div>
      <PageFooter />
      <div style={s.stepFooter}>
        <div style={{ fontSize: 12, color: C.muted }}>Passo <strong style={{ color: C.texto }}>{step + 1}</strong> de 4</div>
        <div style={{ display: "flex", gap: 10 }}>
          {step > 0 && <button style={s.btn("secondary")} onClick={prev}>Voltar</button>}
          {step < 3 && <button style={s.btn("primary")} onClick={next}>Proximo</button>}
          {step === 3 && <button style={s.btn("success")} onClick={exportCSV}>Baixar CSV</button>}
        </div>
      </div>
    </div>
  );
}

// ABA 3 - COMO USAR
function ComoUsar() {
  const prompt = `Gere um PDI completo e personalizado com base no CSV em anexo.

O arquivo contem o perfil do colaborador, analise SWOT e analise PESTEL preenchidos por ele.

Estruture o PDI com:

1. Diagnostico do perfil - paragrafo interpretativo cruzando SWOT + PESTEL

2. 3 focos de desenvolvimento prioritarios, cada um com:
   - Titulo e justificativa (por que e prioritario)
   - Prazo sugerido
   - Acoes concretas variando entre:
     - Curso (nome + plataforma + carga horaria)
     - Livro (titulo + autor)
     - Video (canal ou video especifico)
     - Acao pratica no dia a dia de trabalho

3. Cronograma de acompanhamento - check-ins nos meses 1, 3, 6 e 12

4. Mensagem motivacional personalizada para o colaborador

Use recursos reais disponiveis em portugues sempre que possivel.
Seja especifico, pratico e considere o contexto de logistica e e-commerce da MadeiraMadeira.`;

  const [copied, setCopied] = useState(false);
  function copyPrompt() { navigator.clipboard.writeText(prompt).then(() => { setCopied(true); setTimeout(() => setCopied(false), 2000); }); }

  const steps = [
    { num: "01", icon: "Formulario", title: "Analista preenche o Formulario PDI", desc: "O colaborador acessa a aba Formulario PDI, preenche os 4 passos (Perfil, SWOT, PESTEL, Revisao) e baixa o arquivo CSV.", tag: "Analista", tagColor: C.azul, tagBg: C.azulLight },
    { num: "02", icon: "Envio", title: "CSV e enviado ao gestor", desc: "O analista envia o arquivo CSV por e-mail, Teams ou WhatsApp. O arquivo vem com o nome pdi_nome_colaborador.csv.", tag: "Analista", tagColor: C.azul, tagBg: C.azulLight },
    { num: "03", icon: "Claude", title: "Gestor gera o PDI no Claude.ai", desc: "Acesse claude.ai, inicie uma nova conversa, faca upload do CSV recebido e cole o prompt abaixo. O PDI e gerado em segundos.", tag: "Gestor", tagColor: C.laranja, tagBg: C.laranjaLight },
    { num: "04", icon: "Reuniao", title: "PDI discutido no 1:1", desc: "Use o documento como base para a conversa de desenvolvimento. Ajuste os focos se necessario e combine os check-ins na agenda.", tag: "Gestor", tagColor: C.laranja, tagBg: C.laranjaLight },
  ];

  return (
    <div>
      <div style={s.hero()}>
        <div style={s.heroBadge}>Guia de Uso</div>
        <h1 style={s.heroH1}>Como <span style={{ color: C.laranja }}>usar</span> o processo</h1>
        <p style={s.heroP}>Passo a passo para gerar o PDI de cada analista do time, do preenchimento ao documento final.</p>
      </div>
      <div style={s.content}>
        <div style={{ background: C.texto, color: "#fff", borderRadius: 20, padding: 32, marginBottom: 32, display: "flex", gap: 24, alignItems: "center", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: 200 }}>
            <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: "2px", textTransform: "uppercase", color: C.laranja, marginBottom: 8 }}>Visao Geral</div>
            <div style={{ fontSize: 20, fontWeight: 800, marginBottom: 8 }}>4 passos - 10 minutos por analista</div>
            <div style={{ fontSize: 13, color: "#9CA3AF", lineHeight: 1.7 }}>O analista preenche o formulario sozinho. Voce recebe o CSV e gera o PDI com IA em segundos.</div>
          </div>
          <div style={{ display: "flex", gap: 24, flexShrink: 0 }}>
            {[["11", "Colaboradores"], ["~5min", "Por formulario"], ["IA", "Gera o PDI"]].map(([val, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 900, color: C.laranja }}>{val}</div>
                <div style={{ fontSize: 11, color: "#9CA3AF" }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <SectionLabel>Passo a Passo</SectionLabel>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginBottom: 32 }}>
          {steps.map((step, i) => (
            <div key={i} style={{ background: C.card, border: `1px solid ${C.borda}`, borderRadius: 16, padding: 24, display: "flex", gap: 20, alignItems: "flex-start" }}>
              <div style={{ width: 40, height: 40, borderRadius: 12, background: C.fundo, border: `2px solid ${C.borda}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 800, flexShrink: 0, color: C.laranja }}>{step.num}</div>
              <div style={{ flex: 1 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6, flexWrap: "wrap" }}>
                  <span style={{ fontWeight: 800, fontSize: 15 }}>{step.title}</span>
                  <span style={{ fontSize: 11, fontWeight: 700, padding: "2px 10px", borderRadius: 100, background: step.tagBg, color: step.tagColor, marginLeft: "auto" }}>{step.tag}</span>
                </div>
                <p style={{ fontSize: 13, color: C.muted, lineHeight: 1.7 }}>{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <SectionLabel>Prompt para o Claude.ai</SectionLabel>
        <div style={{ background: C.card, border: `1px solid ${C.borda}`, borderRadius: 16, overflow: "hidden", marginBottom: 32 }}>
          <div style={{ background: C.fundo, padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${C.borda}` }}>
            <span style={{ fontSize: 12, fontWeight: 700, color: C.muted }}>Cole este prompt no Claude.ai junto com o CSV do analista</span>
            <button style={s.btn("primary", true)} onClick={copyPrompt}>{copied ? "Copiado!" : "Copiar prompt"}</button>
          </div>
          <div style={{ padding: 20 }}>
            <pre style={{ fontSize: 12, color: C.texto, lineHeight: 1.7, whiteSpace: "pre-wrap", fontFamily: "'Inter', sans-serif", margin: 0 }}>{prompt}</pre>
          </div>
        </div>

        <SectionLabel>Dicas para o 1:1</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 32 }}>
          {[
            ["Pergunte primeiro", "Antes de apresentar o PDI gerado, pergunte ao analista o que ele priorizaria. Compare com o que a IA gerou."],
            ["Ajuste o PDI", "O PDI e um ponto de partida. Adapte os focos e prazos conforme o contexto real do analista na area."],
            ["Combine os check-ins", "Defina ja no 1:1 as datas dos 4 check-ins (meses 1, 3, 6 e 12). Coloque na agenda imediatamente."],
            ["Menos e mais", "Foque em 2-3 acoes concretas por ciclo. PDI com 10 acoes vira gaveta; com 3 boas, vira habito."],
          ].map(([title, desc]) => (
            <div key={title} style={{ background: C.card, border: `1px solid ${C.borda}`, borderRadius: 14, padding: 20 }}>
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 6, color: C.laranja }}>{title}</div>
              <div style={{ fontSize: 13, color: C.muted, lineHeight: 1.65 }}>{desc}</div>
            </div>
          ))}
        </div>

        <div style={{ background: C.laranjaLight, borderRadius: 16, padding: 24, display: "flex", gap: 16, alignItems: "center" }}>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 800, fontSize: 15, marginBottom: 4 }}>Seu time: 11 colaboradores</div>
            <div style={{ fontSize: 13, color: C.muted }}>Gestao Parca: 4 Sr / 2 Pl / 1 Jr  -  Gestao RCA: 2 Sr / 2 Pl</div>
          </div>
        </div>
      </div>
      <PageFooter />
    </div>
  );
}

// ROOT
export default function App() {
  const [tab, setTab] = useState(0);
  const tabs = ["Conceitos SWOT + PESTEL", "Formulario PDI", "Como Usar"];

  return (
    <div style={s.page}>
      <nav style={s.nav}>
        <span style={s.navLogo}>MadeiraMadeira - PDI</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: 4 }}>
          {tabs.map((t, i) => (
            <button key={i} style={s.navTab(tab === i)} onClick={() => { setTab(i); window.scrollTo({ top: 0 }); }}>{t}</button>
          ))}
        </div>
      </nav>
      <div style={s.main}>
        {tab === 0 && <Conceitos />}
        {tab === 1 && <FormularioPDI />}
        {tab === 2 && <ComoUsar />}
      </div>
    </div>
  );
}
