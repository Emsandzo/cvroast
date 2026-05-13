"use client";
import { useState, useRef, useEffect } from "react";

const BEFORE_CV = `Kevin Martin, 26 ans, Metz
kevin.martin@gmal.com | 06 12 34 56 78

EXPÉRIANCE PROFESIONELLE
Vendeur — Intersport (2021-2024)
- Gestions des client et conseil produits
- Je faisais la caisse et les inventaires
- Travailler en equipe

Stagiaire Marketing — Agence Pixel (3 mois 2020)
- J'ai aidé a faire des post instagram
- Maitrise d'Excel

FORMATION
BTS Commerce 2019-2021
Bac ES mention passable 2019

COMPÉTANCES
- Maitrise de Word et Excel
- Permis B
- Notion d'anglais
- Sérieux et ponctuel

LOISIRS
Football, Netflix, sortir avec les amis`;

const AFTER_CV = `Kevin Martin
Conseiller de vente & Chargé de marketing digital
Metz, France | kevin.martin@gmail.com | 06 12 34 56 78

EXPÉRIENCE PROFESSIONNELLE

Conseiller de vente senior — Intersport, Metz (2021–2024)
• Conseil de 50+ clients/jour sur 2 000+ références
• Contribution à +12% de CA sur le rayon running en 2023
• Gestion des inventaires et procédures d'ouverture
• Encadrement de 2 stagiaires en 2023

Assistant Marketing Digital — Agence Pixel (2020)
• Création de contenus Instagram (+800 abonnés en 3 mois)
• Rédaction de 15 articles SEO
• Analyse via Google Analytics

FORMATION
BTS Management Commercial — Metz (2019-2021)
Baccalauréat Économique et Social — Metz (2019)

COMPÉTENCES
Langues : Français (natif) | Anglais (B1)
Outils : Excel avancé | Canva | Meta Business Suite
Permis B — véhicule personnel`;

const TESTIMONIALS = [
  { name: "Sophie L.", role: "Chargée de communication, Luxembourg", country: "🇱🇺", text: "J'ai soumis mon CV en pensant qu'il était parfait. L'IA m'a montré 6 problèmes concrets. Résultat : 3 entretiens en 2 semaines.", score: 94 },
  { name: "Thomas R.", role: "Développeur web, Genève", country: "🇨🇭", text: "Le mode Suisse est bluffant. Mon CV a été totalement transformé et j'ai décroché un poste chez une fintech genevoise.", score: 88 },
  { name: "Camille D.", role: "Assistante RH, Paris", country: "🇫🇷", text: "En tant que RH moi-même, je suis impressionnée par la précision. Les conseils sont vraiment adaptés au marché français.", score: 91 },
  { name: "Marc V.", role: "Comptable, Esch-sur-Alzette", country: "🇱🇺", text: "Très utile pour le marché luxembourgeois trilingue. Les conseils sur les compétences linguistiques sont parfaits.", score: 79 },
];

const COUNTRY_MODES = {
  fr: { flag: "🇫🇷", label: "France", tips: ["Photo optionnelle mais recommandée", "Indiquer CDI/CDD/Stage", "Mentionner le niveau BAC+X", "1 à 2 pages maximum", "Loisirs si pertinents"], prompt: "Adapte l'analyse aux codes français : diplôme BAC+X, format chronologique inversé, CDI/CDD, lettre de motivation." },
  lu: { flag: "🇱🇺", label: "Luxembourg", tips: ["Mentionner toutes les langues (FR/EN/DE/LU)", "Indiquer nationalité ou permis de travail", "Valoriser l'expérience internationale", "Format concis 1 page", "Salaire attendu parfois demandé"], prompt: "Adapte l'analyse aux codes luxembourgeois : multilinguisme obligatoire, expérience internationale, secteurs finance et UE, permis de travail." },
  ch: { flag: "🇨🇭", label: "Suisse", tips: ["Photo professionnelle obligatoire", "Préciser le canton ciblé", "Niveau de langue précis (A1-C2)", "Permis de travail à mentionner", "Format très soigné"], prompt: "Adapte l'analyse aux codes suisses : photo obligatoire, niveaux de langue A1-C2, permis de travail, distinction romande/alémanique, secteurs banque/pharma." },
};

const T = {
  fr: {
    nav_pricing: "Tarifs", nav_reviews: "Avis",
    hero_badge: "🇫🇷 🇱🇺 🇨🇭 Le seul outil CV adapté à votre marché",
    hero_title: "Ton CV mérite la vérité.", hero_subtitle: "Pas les mensonges polis de tes amis.",
    hero_desc: "Notre IA analyse ton CV avec précision — puis te donne de vrais conseils pour décrocher un entretien.",
    hero_cta: "Analyser mon CV gratuitement", hero_sub: "3 analyses gratuites • Aucune CB requise",
    upload_title: "Soumettre ton CV", upload_drag: "Glisse ton CV ici", upload_btn: "Parcourir",
    upload_formats: "PDF ou Word acceptés", paste_tab: "Coller le texte", upload_tab: "Upload fichier",
    paste_ph: "Colle le contenu de ton CV ici...",
    country_label: "Marché cible", country_tips: "Bonnes pratiques :",
    roast_btn: "🔥 Analyser mon CV", roast_loading: "Analyse en cours...",
    result_score: "Score CV", result_analysis: "📋 Analyse", result_advice: "✅ Conseils prioritaires",
    chat_title: "💬 Questions à l'IA", chat_ph: "Ex: Comment améliorer ma lettre de motivation ?",
    chat_send: "Envoyer", chat_thinking: "L'IA réfléchit...",
    ba_title: "Avant / Après", before_label: "❌ Avant CVRoast", after_label: "✅ Après CVRoast",
    reviews_title: "Ce qu'en disent nos utilisateurs",
    pricing_title: "Tarifs simples et honnêtes",
    w_badge: "🎉 Offre de lancement", w_label: "Bienvenue", w_price: "2,99€", w_period: "premier mois", w_then: "puis 4,99€/mois",
    w_features: ["Analyses illimitées", "Analyse FR/LU/CH", "Conseils personnalisés", "Chat IA illimité", "Réécriture de phrases"],
    free_label: "Gratuit", free_price: "0€", free_features: ["3 analyses/mois", "Score basique", "Points faibles"],
    pro_label: "Pro", pro_price: "4,99€/mois", pro_features: ["Analyses illimitées", "Analyse détaillée", "Conseils personnalisés", "Chat IA illimité", "Réécriture de phrases"],
    cta_free: "Commencer gratuitement", cta_w: "Profiter de l'offre", cta_pro: "Passer Pro",
    footer: "Fait avec 🔥 pour la France, le Luxembourg et la Suisse",
    countries: "🇫🇷 France · 🇱🇺 Luxembourg · 🇨🇭 Suisse",
    err: "Merci de soumettre un CV 😅",
    welcome: "Bonjour ! Je suis ton assistant carrière FR/LU/CH. Pose-moi tes questions ! 🚀",
    new_analysis: "← Nouvelle analyse", go_pro: "Passer Pro",
    strengths: "👍 Points forts", see_all: "Voir tous les avis →",
    same_candidate: "Un même candidat — deux CVs très différents.",
  },
  en: {
    nav_pricing: "Pricing", nav_reviews: "Reviews",
    hero_badge: "🇫🇷 🇱🇺 🇨🇭 The only CV tool adapted to your market",
    hero_title: "Your CV deserves the truth.", hero_subtitle: "Not the polite lies from your friends.",
    hero_desc: "Our AI analyses your CV with precision — then gives you real advice to land interviews.",
    hero_cta: "Analyse my CV for free", hero_sub: "3 free analyses • No credit card needed",
    upload_title: "Submit your CV", upload_drag: "Drag your CV here", upload_btn: "Browse",
    upload_formats: "PDF or Word accepted", paste_tab: "Paste text", upload_tab: "Upload file",
    paste_ph: "Paste your CV content here...",
    country_label: "Target market", country_tips: "Best practices:",
    roast_btn: "🔥 Analyse my CV", roast_loading: "Analysis in progress...",
    result_score: "CV Score", result_analysis: "📋 Analysis", result_advice: "✅ Priority advice",
    chat_title: "💬 Ask the AI", chat_ph: "E.g: How do I improve my cover letter?",
    chat_send: "Send", chat_thinking: "AI is thinking...",
    ba_title: "Before / After", before_label: "❌ Before CVRoast", after_label: "✅ After CVRoast",
    reviews_title: "What our users say",
    pricing_title: "Simple, honest pricing",
    w_badge: "🎉 Launch offer", w_label: "Welcome", w_price: "€2.99", w_period: "first month", w_then: "then €4.99/month",
    w_features: ["Unlimited analyses", "FR/LU/CH analysis", "Personalized advice", "Unlimited AI chat", "Sentence rewriting"],
    free_label: "Free", free_price: "€0", free_features: ["3 analyses/month", "Basic score", "Weak points"],
    pro_label: "Pro", pro_price: "€4.99/month", pro_features: ["Unlimited analyses", "Detailed analysis", "Personalized advice", "Unlimited AI chat", "Sentence rewriting"],
    cta_free: "Start for free", cta_w: "Get the offer", cta_pro: "Go Pro",
    footer: "Made with 🔥 for France, Luxembourg and Switzerland",
    countries: "🇫🇷 France · 🇱🇺 Luxembourg · 🇨🇭 Switzerland",
    err: "Please submit a CV 😅",
    welcome: "Hello! I'm your FR/LU/CH career assistant. Ask me anything! 🚀",
    new_analysis: "← New analysis", go_pro: "Go Pro",
    strengths: "👍 Strengths", see_all: "See all reviews →",
    same_candidate: "Same candidate — two very different CVs.",
  }
};

type Msg = { role: string; content: string };
type Result = { score: number; roast: string; positifs: string[]; conseils: string[]; verdict: string };

const callAI = async (messages: {role:string;content:string}[], system: string) => {
  const key = process.env.NEXT_PUBLIC_OPENROUTER_API_KEY;
  const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: { "Content-Type": "application/json", "Authorization": `Bearer ${key}` },
    body: JSON.stringify({
      model: "mistralai/mistral-7b-instruct:free",
      messages: [{ role: "system", content: system }, ...messages]
    })
  });
  const data = await response.json();
  return data.choices?.[0]?.message?.content || "";
};

export default function CVRoast() {
  const [lang, setLang] = useState<"fr"|"en">("fr");
  const [tab, setTab] = useState("upload");
  const [cvText, setCvText] = useState("");
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result|null>(null);
  const [error, setError] = useState("");
  const [chatMessages, setChatMessages] = useState<Msg[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [cvContext, setCvContext] = useState("");
  const [section, setSection] = useState("home");
  const [country, setCountry] = useState<"fr"|"lu"|"ch">("fr");
  const fileRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const t = T[lang];
  const cm = COUNTRY_MODES[country];

  useEffect(() => { setChatMessages([{ role: "assistant", content: t.welcome }]); }, [lang]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages]);

  const handleFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => { const text = e.target?.result as string; setCvText(text); setCvContext(text); };
    reader.readAsText(file);
  };

  const handleRoast = async () => {
    const content = tab === "paste" ? cvText : cvContext;
    if (!content.trim()) { setError(t.err); return; }
    setError(""); setLoading(true); setResult(null);
    try {
      const system = `Tu es un expert RH senior. ${cm.prompt} Réponds UNIQUEMENT en JSON valide sans markdown: {"score":<0-100>,"roast":"<analyse 3-4 phrases>","positifs":["<f1>","<f2>","<f3>"],"conseils":["<c1>","<c2>","<c3>","<c4>"],"verdict":"<verdict>"}`;
      const text = await callAI([{ role: "user", content: `CV:\n\n${content}` }], system);
      const parsed = JSON.parse(text.replace(/```json|```/g, "").trim());
      setResult(parsed); setCvContext(content); setSection("result");
    } catch { setError("Erreur lors de l'analyse. Réessaie !"); }
    setLoading(false);
  };

  const handleChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim(); setChatInput("");
    const newMessages = [...chatMessages, { role: "user", content: userMsg }];
    setChatMessages(newMessages); setChatLoading(true);
    try {
      const ctx = cvContext ? `[CV: ${cvContext.slice(0, 300)}...]\n\n` : "";
      const apiMessages = newMessages.map((m, idx) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.role === "user" && idx === newMessages.length - 1 ? ctx + m.content : m.content }));
      const reply = await callAI(apiMessages, "Tu es un consultant carrière expert FR/LU/CH. Style pro et bienveillant. Max 150 mots.");
      setChatMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch { setChatMessages([...newMessages, { role: "assistant", content: "Erreur. Réessaie !" }]); }
    setChatLoading(false);
  };

  const sc = (s: number) => s >= 70 ? "#22c55e" : s >= 40 ? "#f59e0b" : "#ef4444";
  const sl = (s: number) => s >= 70 ? "✅ Solide" : s >= 40 ? "⚠️ À améliorer" : "🔴 Urgent";

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#f5f0e8", fontFamily: "Georgia, serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:5px}::-webkit-scrollbar-thumb{background:#ff4500;border-radius:3px}
        .bp{background:#ff4500;color:#fff;border:none;padding:13px 28px;border-radius:4px;font-family:'DM Sans',sans-serif;font-size:14px;font-weight:500;cursor:pointer;transition:all .2s}.bp:hover{background:#e03d00;transform:translateY(-1px)}
        .bs{background:transparent;color:#f5f0e8;border:1px solid #333;padding:13px 28px;border-radius:4px;font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer;transition:all .2s}.bs:hover{border-color:#ff4500;color:#ff4500}
        .tb{background:transparent;border:none;padding:9px 20px;font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;border-bottom:2px solid transparent;transition:all .2s}.tb.a{border-bottom-color:#ff4500;color:#ff4500}.tb:not(.a){color:#888}
        .uz{border:2px dashed #333;border-radius:8px;padding:36px;text-align:center;cursor:pointer;transition:all .2s}.uz:hover,.uz.dg{border-color:#ff4500;background:rgba(255,69,0,.05)}
        .bu{background:#ff4500;color:#fff;padding:9px 13px;border-radius:14px 14px 3px 14px;max-width:78%;margin-left:auto;font-family:'DM Sans',sans-serif;font-size:13px;line-height:1.5}
        .ba{background:#1a1a1a;color:#f5f0e8;padding:9px 13px;border-radius:14px 14px 14px 3px;max-width:78%;font-family:'DM Sans',sans-serif;font-size:13px;line-height:1.5;border:1px solid #2a2a2a}
        .card{background:#111;border:1px solid #222;border-radius:12px;padding:28px;transition:all .3s}.card:hover{border-color:#ff4500;transform:translateY(-3px)}
        .card.ft{border-color:#ff4500;background:#150a00}.card.wl{border-color:#f59e0b;background:#150a00}
        input,textarea{background:#111;border:1px solid #2a2a2a;color:#f5f0e8;padding:11px 14px;border-radius:6px;font-family:'DM Sans',sans-serif;font-size:13px;width:100%;outline:none;transition:border-color .2s}
        input:focus,textarea:focus{border-color:#ff4500}textarea{resize:vertical;min-height:150px}
        .nl{color:#888;font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;transition:color .2s}.nl:hover{color:#f5f0e8}
        .lb{background:transparent;border:1px solid #333;color:#888;padding:4px 10px;border-radius:16px;font-size:11px;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .2s}.lb.a{border-color:#ff4500;color:#ff4500;background:rgba(255,69,0,.1)}
        .cb{background:transparent;border:1px solid #333;color:#888;padding:7px 14px;border-radius:6px;font-family:'DM Sans',sans-serif;font-size:13px;cursor:pointer;transition:all .2s}.cb.a{border-color:#ff4500;color:#f5f0e8;background:rgba(255,69,0,.1)}
        .tag{display:inline-block;background:rgba(255,69,0,.15);color:#ff4500;padding:3px 10px;border-radius:16px;font-size:11px;font-family:'DM Sans',sans-serif}
        .rc{background:#111;border:1px solid #1e1e1e;border-radius:10px;padding:20px;transition:border-color .2s}.rc:hover{border-color:#ff4500}
        .fc{background:#111;border:1px solid #1e1e1e;border-radius:10px;padding:20px;transition:border-color .2s}.fc:hover{border-color:#ff4500}
        @keyframes fu{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}.afu{animation:fu .5s ease forwards}
        .bg{display:grid;grid-template-columns:1fr 1fr;gap:18px}@media(max-width:580px){.bg{grid-template-columns:1fr}}
        pre{white-space:pre-wrap;font-family:'DM Sans',sans-serif;font-size:12px;line-height:1.7}
        .pf{font-family:'Playfair Display',serif}.dm{font-family:'DM Sans',sans-serif}
      `}</style>

      <nav style={{ padding: "16px 32px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #1a1a1a", position: "sticky", top: 0, background: "rgba(10,10,10,.95)", backdropFilter: "blur(10px)", zIndex: 100, flexWrap: "wrap", gap: "8px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "7px", cursor: "pointer" }} onClick={() => setSection("home")}>
          <span style={{ fontSize: "19px" }}>🔥</span>
          <span className="pf" style={{ fontSize: "18px", fontWeight: 700, color: "#f5f0e8" }}>CV<span style={{ color: "#ff4500" }}>Roast</span></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
          <span className="nl" onClick={() => setSection("beforeafter")}>{t.ba_title}</span>
          <span className="nl" onClick={() => setSection("reviews")}>{t.nav_reviews}</span>
          <span className="nl" onClick={() => setSection("pricing")}>{t.nav_pricing}</span>
          <div style={{ display: "flex", gap: "5px" }}>
            <button className={`lb ${lang === "fr" ? "a" : ""}`} onClick={() => setLang("fr")}>FR</button>
            <button className={`lb ${lang === "en" ? "a" : ""}`} onClick={() => setLang("en")}>EN</button>
          </div>
        </div>
      </nav>

      {section === "home" && (
        <div>
          <section style={{ padding: "70px 32px 50px", maxWidth: "780px", margin: "0 auto", textAlign: "center" }}>
            <div className="afu">
              <span className="tag">{t.hero_badge}</span>
              <h1 className="pf" style={{ fontSize: "clamp(34px, 6vw, 62px)", fontWeight: 900, lineHeight: 1.05, marginTop: "20px", letterSpacing: "-1.5px" }}>
                {t.hero_title}<br /><span style={{ color: "#ff4500" }}>{t.hero_subtitle}</span>
              </h1>
              <p className="dm" style={{ fontSize: "16px", color: "#888", marginTop: "16px", lineHeight: 1.7 }}>{t.hero_desc}</p>
              <div style={{ marginTop: "28px", display: "flex", gap: "10px", justifyContent: "center", flexWrap: "wrap" }}>
                <button className="bp" onClick={() => setSection("upload")}>{t.hero_cta}</button>
                <button className="bs" onClick={() => setSection("pricing")}>{t.nav_pricing}</button>
              </div>
              <p className="dm" style={{ fontSize: "12px", color: "#555", marginTop: "10px" }}>{t.hero_sub}</p>
              <p className="dm" style={{ fontSize: "13px", color: "#444", marginTop: "18px" }}>{t.countries}</p>
            </div>
          </section>

          <section style={{ padding: "10px 32px 45px", maxWidth: "860px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "16px" }}>
              {[{i:"🎯",t:lang==="fr"?"Analyse précise":"Precise analysis",d:lang==="fr"?"Conseils concrets pour votre marché.":"Concrete advice for your market."},{i:"🌍",t:lang==="fr"?"3 marchés":"3 markets",d:lang==="fr"?"FR, LU, CH — codes spécifiques.":"FR, LU, CH — specific codes."},{i:"💬",t:"Chat IA 24/7",d:lang==="fr"?"Questions à tout moment.":"Ask questions any time."},{i:"⚡",t:lang==="fr"?"Résultat en 10s":"Results in 10s",d:lang==="fr"?"Analyse complète rapide.":"Fast full analysis."}].map((f,i) => (
                <div key={i} className="fc">
                  <div style={{ fontSize: "24px", marginBottom: "8px" }}>{f.i}</div>
                  <div className="pf" style={{ fontSize: "14px", fontWeight: 700, marginBottom: "5px" }}>{f.t}</div>
                  <div className="dm" style={{ fontSize: "12px", color: "#666", lineHeight: 1.6 }}>{f.d}</div>
                </div>
              ))}
            </div>
          </section>

          <section style={{ padding: "10px 32px 45px", maxWidth: "860px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <span className="tag">⭐ {t.nav_reviews}</span>
              <h2 className="pf" style={{ fontSize: "28px", fontWeight: 700, marginTop: "10px" }}>{t.reviews_title}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "16px" }}>
              {TESTIMONIALS.slice(0,2).map((r,i) => (
                <div key={i} className="rc">
                  <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "10px" }}>
                    <div style={{ width: "36px", height: "36px", borderRadius: "50%", background: "#ff4500", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontFamily: "Playfair Display, serif" }}>{r.name[0]}</div>
                    <div><div className="dm" style={{ fontSize: "13px", fontWeight: 500 }}>{r.name} {r.country}</div><div className="dm" style={{ fontSize: "11px", color: "#666" }}>{r.role}</div></div>
                    <div style={{ marginLeft: "auto" }} className="pf"><span style={{ fontSize: "16px", fontWeight: 700, color: "#22c55e" }}>{r.score}</span><span className="dm" style={{ fontSize: "10px", color: "#555" }}>/100</span></div>
                  </div>
                  <p className="dm" style={{ fontSize: "12px", color: "#aaa", lineHeight: 1.7, fontStyle: "italic" }}>&quot;{r.text}&quot;</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "18px" }}>
              <button className="bs" style={{ padding: "9px 22px", fontSize: "13px" }} onClick={() => setSection("reviews")}>{t.see_all}</button>
            </div>
          </section>

          <section style={{ padding: "10px 32px 60px", maxWidth: "860px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "24px" }}>
              <span className="tag">✨ Transformation</span>
              <h2 className="pf" style={{ fontSize: "28px", fontWeight: 700, marginTop: "10px" }}>{t.ba_title}</h2>
              <p className="dm" style={{ color: "#555", fontSize: "13px", marginTop: "6px" }}>{t.same_candidate}</p>
            </div>
            <div className="bg">
              <div style={{ background: "#111", border: "1px solid #2a0000", borderLeft: "4px solid #ef4444", borderRadius: "8px", padding: "18px" }}>
                <div className="dm" style={{ fontSize: "12px", color: "#ef4444", fontWeight: 600, marginBottom: "10px" }}>{t.before_label}</div>
                <pre style={{ color: "#555" }}>{BEFORE_CV}</pre>
              </div>
              <div style={{ background: "#111", border: "1px solid #002a00", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "18px" }}>
                <div className="dm" style={{ fontSize: "12px", color: "#22c55e", fontWeight: 600, marginBottom: "10px" }}>{t.after_label}</div>
                <pre style={{ color: "#ccc" }}>{AFTER_CV}</pre>
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: "22px" }}>
              <button className="bp" onClick={() => setSection("upload")}>{t.hero_cta}</button>
            </div>
          </section>
        </div>
      )}

      {section === "upload" && (
        <section style={{ padding: "50px 32px", maxWidth: "660px", margin: "0 auto" }}>
          <div style={{ marginBottom: "24px" }}>
            <span className="tag">🔥 Analyse</span>
            <h2 className="pf" style={{ fontSize: "32px", fontWeight: 700, marginTop: "10px" }}>{t.upload_title}</h2>
            <div style={{ width: "36px", height: "3px", background: "#ff4500", marginTop: "14px" }}></div>
          </div>
          <div style={{ marginBottom: "20px" }}>
            <div className="dm" style={{ fontSize: "12px", color: "#666", marginBottom: "8px" }}>{t.country_label}</div>
            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
              {(["fr","lu","ch"] as const).map(c => <button key={c} className={`cb ${country===c?"a":""}`} onClick={() => setCountry(c)}>{COUNTRY_MODES[c].flag} {COUNTRY_MODES[c].label}</button>)}
            </div>
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "8px", padding: "12px", marginTop: "10px" }}>
              <div className="dm" style={{ fontSize: "11px", color: "#555", marginBottom: "6px" }}>{t.country_tips}</div>
              {cm.tips.map((tip,i) => <div key={i} className="dm" style={{ fontSize: "12px", color: "#777", padding: "2px 0", display: "flex", gap: "5px" }}><span style={{ color: "#ff4500" }}>•</span>{tip}</div>)}
            </div>
          </div>
          <div style={{ display: "flex", borderBottom: "1px solid #222", marginBottom: "20px" }}>
            <button className={`tb ${tab==="upload"?"a":""}`} onClick={() => setTab("upload")}>{t.upload_tab}</button>
            <button className={`tb ${tab==="paste"?"a":""}`} onClick={() => setTab("paste")}>{t.paste_tab}</button>
          </div>
          {tab === "upload" ? (
            <div className={`uz${isDragging?" dg":""}`} onDragOver={e=>{e.preventDefault();setIsDragging(true)}} onDragLeave={()=>setIsDragging(false)} onDrop={e=>{e.preventDefault();setIsDragging(false);const f=e.dataTransfer.files[0];if(f)handleFile(f)}} onClick={()=>fileRef.current?.click()}>
              <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" style={{display:"none"}} onChange={e=>e.target.files&&handleFile(e.target.files[0])}/>
              <div style={{fontSize:"34px",marginBottom:"9px"}}>📄</div>
              <div className="dm" style={{color:"#888",marginBottom:"7px"}}>{t.upload_drag}</div>
              <button className="bs" style={{padding:"7px 18px",fontSize:"12px"}}>{t.upload_btn}</button>
              <div className="dm" style={{fontSize:"11px",color:"#444",marginTop:"7px"}}>{t.upload_formats}</div>
              {fileName&&<div className="dm" style={{marginTop:"9px",color:"#ff4500",fontSize:"12px"}}>✓ {fileName}</div>}
            </div>
          ) : (
            <textarea placeholder={t.paste_ph} value={cvText} onChange={e=>setCvText(e.target.value)}/>
          )}
          {error&&<div className="dm" style={{color:"#ef4444",fontSize:"13px",marginTop:"9px"}}>{error}</div>}
          <button className="bp" style={{width:"100%",marginTop:"16px",padding:"15px",fontSize:"15px"}} onClick={handleRoast} disabled={loading}>
            {loading?`⏳ ${t.roast_loading}`:t.roast_btn}
          </button>
        </section>
      )}

      {section === "result" && result && (
        <section style={{ padding: "50px 32px", maxWidth: "740px", margin: "0 auto" }}>
          <div style={{ marginBottom: "32px", display: "flex", alignItems: "center", gap: "20px", flexWrap: "wrap" }}>
            <div style={{ width: "100px", height: "100px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", border: `4px solid ${sc(result.score)}` }}>
              <span className="pf" style={{ fontSize: "24px", fontWeight: 900, color: sc(result.score) }}>{result.score}</span>
              <span className="dm" style={{ fontSize: "10px", color: "#666" }}>/100</span>
            </div>
            <div>
              <div className="dm" style={{ fontSize: "11px", color: "#555", marginBottom: "3px" }}>{t.result_score} — {cm.flag} {cm.label}</div>
              <div className="pf" style={{ fontSize: "19px", fontWeight: 700, color: sc(result.score) }}>{sl(result.score)}</div>
              {result.verdict&&<div className="dm" style={{ fontSize: "13px", color: "#777", marginTop: "4px", fontStyle: "italic" }}>&quot;{result.verdict}&quot;</div>}
            </div>
          </div>
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderLeft: "4px solid #ff4500", borderRadius: "8px", padding: "20px", marginBottom: "18px" }}>
            <div className="pf" style={{ fontSize: "16px", fontWeight: 700, marginBottom: "9px" }}>{t.result_analysis}</div>
            <p className="dm" style={{ fontSize: "14px", color: "#ccc", lineHeight: 1.8 }}>{result.roast}</p>
          </div>
          {result.positifs?.length > 0 && (
            <div style={{ background: "#111", border: "1px solid #1a2a1a", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "20px", marginBottom: "18px" }}>
              <div className="pf" style={{ fontSize: "16px", fontWeight: 700, marginBottom: "9px" }}>{t.strengths}</div>
              {result.positifs.map((p,i) => <div key={i} className="dm" style={{ fontSize: "13px", color: "#aaa", padding: "5px 0", borderBottom: i<result.positifs.length-1?"1px solid #1e1e1e":"none", display: "flex", gap: "7px" }}><span style={{color:"#22c55e"}}>✓</span>{p}</div>)}
            </div>
          )}
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "8px", padding: "20px", marginBottom: "26px" }}>
            <div className="pf" style={{ fontSize: "16px", fontWeight: 700, marginBottom: "9px" }}>{t.result_advice}</div>
            {result.conseils?.map((c,i) => <div key={i} className="dm" style={{ fontSize: "13px", color: "#aaa", padding: "6px 0", borderBottom: i<result.conseils.length-1?"1px solid #1e1e1e":"none", display: "flex", gap: "9px" }}><span style={{color:"#ff4500",fontWeight:700,minWidth:"16px"}}>{i+1}.</span>{c}</div>)}
          </div>
          <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ padding: "12px 16px", borderBottom: "1px solid #1e1e1e", background: "#111" }}><span className="pf" style={{ fontSize: "15px", fontWeight: 700 }}>{t.chat_title}</span></div>
            <div style={{ height: "230px", overflowY: "auto", padding: "13px", display: "flex", flexDirection: "column", gap: "9px" }}>
              {chatMessages.map((m,i) => <div key={i} style={{display:"flex",justifyContent:m.role==="user"?"flex-end":"flex-start"}}><div className={m.role==="user"?"bu":"ba"}>{m.content}</div></div>)}
              {chatLoading&&<div style={{display:"flex"}}><div className="ba" style={{color:"#555",fontStyle:"italic"}}>{t.chat_thinking}</div></div>}
              <div ref={chatEndRef}/>
            </div>
            <div style={{ padding: "9px 13px", borderTop: "1px solid #1e1e1e", display: "flex", gap: "8px" }}>
              <input placeholder={t.chat_ph} value={chatInput} onChange={e=>setChatInput(e.target.value)} onKeyDown={e=>e.key==="Enter"&&!e.shiftKey&&handleChat()} style={{flex:1}}/>
              <button className="bp" style={{padding:"9px 16px",whiteSpace:"nowrap"}} onClick={handleChat} disabled={chatLoading}>{t.chat_send}</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "10px", marginTop: "18px", flexWrap: "wrap" }}>
            <button className="bs" onClick={() => setSection("upload")}>{t.new_analysis}</button>
            <button className="bp" onClick={() => setSection("pricing")}>🚀 {t.go_pro}</button>
          </div>
        </section>
      )}

      {section === "beforeafter" && (
        <section style={{ padding: "50px 32px", maxWidth: "860px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span className="tag">✨ Transformation</span>
            <h2 className="pf" style={{ fontSize: "36px", fontWeight: 900, marginTop: "12px" }}>{t.ba_title}</h2>
            <div style={{ width: "36px", height: "3px", background: "#ff4500", margin: "12px auto" }}></div>
            <p className="dm" style={{ color: "#555", fontSize: "14px" }}>{t.same_candidate}</p>
          </div>
          <div className="bg">
            <div style={{ background: "#111", border: "1px solid #2a0000", borderLeft: "4px solid #ef4444", borderRadius: "8px", padding: "20px" }}>
              <div className="dm" style={{ fontSize: "12px", color: "#ef4444", fontWeight: 600, marginBottom: "12px" }}>{t.before_label}</div>
              <pre style={{ color: "#555" }}>{BEFORE_CV}</pre>
            </div>
            <div style={{ background: "#111", border: "1px solid #002a00", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "20px" }}>
              <div className="dm" style={{ fontSize: "12px", color: "#22c55e", fontWeight: 600, marginBottom: "12px" }}>{t.after_label}</div>
              <pre style={{ color: "#ccc" }}>{AFTER_CV}</pre>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "28px" }}>
            <button className="bp" style={{ padding: "14px 36px" }} onClick={() => setSection("upload")}>{t.hero_cta}</button>
          </div>
        </section>
      )}

      {section === "reviews" && (
        <section style={{ padding: "50px 32px", maxWidth: "860px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span className="tag">⭐ Avis</span>
            <h2 className="pf" style={{ fontSize: "36px", fontWeight: 900, marginTop: "12px" }}>{t.reviews_title}</h2>
            <div style={{ width: "36px", height: "3px", background: "#ff4500", margin: "12px auto" }}></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "18px" }}>
            {TESTIMONIALS.map((r,i) => (
              <div key={i} className="rc">
                <div style={{ display: "flex", alignItems: "center", gap: "9px", marginBottom: "12px" }}>
                  <div style={{ width: "40px", height: "40px", borderRadius: "50%", background: "#ff4500", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontFamily: "Playfair Display,serif", fontSize: "16px" }}>{r.name[0]}</div>
                  <div><div className="dm" style={{ fontSize: "13px", fontWeight: 500 }}>{r.name} {r.country}</div><div className="dm" style={{ fontSize: "11px", color: "#666" }}>{r.role}</div></div>
                  <div style={{ marginLeft: "auto" }} className="pf"><span style={{ fontSize: "17px", fontWeight: 700, color: "#22c55e" }}>{r.score}</span><span className="dm" style={{ fontSize: "10px", color: "#555" }}>/100</span></div>
                </div>
                <p className="dm" style={{ fontSize: "13px", color: "#aaa", lineHeight: 1.8, fontStyle: "italic" }}>&quot;{r.text}&quot;</p>
                <div style={{ marginTop: "9px" }}>{[1,2,3,4,5].map(s=><span key={s} style={{color:"#f59e0b"}}>★</span>)}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <button className="bp" onClick={() => setSection("upload")}>{t.hero_cta}</button>
          </div>
        </section>
      )}

      {section === "pricing" && (
        <section style={{ padding: "50px 32px", maxWidth: "960px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "32px" }}>
            <span className="tag">💰 {t.nav_pricing}</span>
            <h2 className="pf" style={{ fontSize: "36px", fontWeight: 900, marginTop: "12px" }}>{t.pricing_title}</h2>
            <div style={{ width: "36px", height: "3px", background: "#ff4500", margin: "12px auto" }}></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "20px" }}>
            <div className="card">
              <div className="dm" style={{ fontSize: "11px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "7px" }}>{t.free_label}</div>
              <div className="pf" style={{ fontSize: "38px", fontWeight: 900, marginBottom: "20px" }}>{t.free_price}</div>
              <ul style={{ listStyle: "none", marginBottom: "26px" }}>
                {t.free_features.map((f,i) => <li key={i} className="dm" style={{ fontSize: "13px", color: "#888", padding: "6px 0", borderBottom: "1px solid #1e1e1e", display: "flex", gap: "7px" }}><span style={{color:"#22c55e"}}>✓</span>{f}</li>)}
              </ul>
              <button className="bs" style={{ width: "100%" }} onClick={() => setSection("upload")}>{t.cta_free}</button>
            </div>
            <div className="card wl" style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: "-11px", left: "50%", transform: "translateX(-50%)", background: "#f59e0b", color: "#000", padding: "3px 14px", borderRadius: "16px", fontSize: "11px", fontFamily: "'DM Sans',sans-serif", fontWeight: 600, whiteSpace: "nowrap" }}>{t.w_badge}</div>
              <div className="dm" style={{ fontSize: "11px", color: "#f59e0b", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "7px" }}>{t.w_label}</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "5px", marginBottom: "3px" }}>
                <div className="pf" style={{ fontSize: "38px", fontWeight: 900 }}>{t.w_price}</div>
                <div className="dm" style={{ fontSize: "12px", color: "#888", paddingBottom: "7px" }}>/ {t.w_period}</div>
              </div>
              <div className="dm" style={{ fontSize: "12px", color: "#666", marginBottom: "20px" }}>{t.w_then}</div>
              <ul style={{ listStyle: "none", marginBottom: "26px" }}>
                {t.w_features.map((f,i) => <li key={i} className="dm" style={{ fontSize: "13px", color: "#ccc", padding: "6px 0", borderBottom: "1px solid #2a2a2a", display: "flex", gap: "7px" }}><span style={{color:"#f59e0b"}}>✓</span>{f}</li>)}
              </ul>
              <button style={{ background: "#f59e0b", color: "#000", border: "none", padding: "13px", width: "100%", borderRadius: "4px", fontFamily: "'DM Sans',sans-serif", fontSize: "14px", fontWeight: 600, cursor: "pointer" }} onClick={() => window.open("https://buy.stripe.com/test_7sY9AVgmb7ee9Ct4vE1kA00", "_blank")}>{t.cta_w}</button>
            </div>
            <div className="card ft">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "7px" }}>
                <div className="dm" style={{ fontSize: "11px", color: "#ff4500", letterSpacing: "1px", textTransform: "uppercase" }}>{t.pro_label}</div>
                <span className="dm" style={{ background: "#ff4500", color: "white", padding: "2px 9px", borderRadius: "16px", fontSize: "10px" }}>Popular</span>
              </div>
              <div className="pf" style={{ fontSize: "38px", fontWeight: 900, marginBottom: "20px" }}>{t.pro_price}</div>
              <ul style={{ listStyle: "none", marginBottom: "26px" }}>
                {t.pro_features.map((f,i) => <li key={i} className="dm" style={{ fontSize: "13px", color: "#ccc", padding: "6px 0", borderBottom: "1px solid #2a2a2a", display: "flex", gap: "7px" }}><span style={{color:"#ff4500"}}>✓</span>{f}</li>)}
              </ul>
              <button className="bp" style={{ width: "100%" }} onClick={() => window.open("https://buy.stripe.com/test_aFa8wRee3dCCdSJaU21kA01", "_blank")}>{t.cta_pro}</button>
            </div>
          </div>
        </section>
      )}

      <footer style={{ padding: "32px", borderTop: "1px solid #1a1a1a", textAlign: "center", marginTop: "36px" }}>
        <div className="dm" style={{ fontSize: "12px", color: "#444" }}>{t.footer}</div>
        <div className="dm" style={{ fontSize: "11px", color: "#333", marginTop: "5px" }}>© 2025 CVRoast — Karriera</div>
      </footer>
    </div>
  );
}
