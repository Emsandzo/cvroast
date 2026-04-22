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
BTS Commerce — Lycée Saint-Exupéry 2019-2021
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
linkedin.com/in/kevinmartin

EXPÉRIENCE PROFESSIONNELLE

Conseiller de vente senior — Intersport, Metz (Jan. 2021 – Déc. 2024)
• Accueil et conseil de 50+ clients/jour sur 2 000+ références
• Contribution à +12% de CA sur le rayon running en 2023
• Gestion autonome des inventaires et procédures d'ouverture
• Encadrement de 2 stagiaires en 2023

Assistant Marketing Digital — Agence Pixel (Avr. – Juin 2020)
• Création de contenus Instagram (+800 abonnés en 3 mois)
• Rédaction de 15 articles SEO
• Analyse via Google Analytics

FORMATION
BTS Management Commercial Opérationnel — Metz (2019-2021)
Baccalauréat Économique et Social — Metz (2019)

COMPÉTENCES
Langues : Français (natif) | Anglais (B1)
Outils : Excel avancé | Canva | Meta Business Suite | Google Analytics
Permis B — véhicule personnel

CERTIFICATIONS
Google Analytics — 2023`;

const TESTIMONIALS = [
  { name: "Sophie L.", role: "Chargée de communication, Luxembourg", country: "🇱🇺", text: "J'ai soumis mon CV en pensant qu'il était parfait. L'IA m'a montré 6 problèmes concrets que je n'avais jamais remarqués. Résultat : 3 entretiens en 2 semaines.", score: 94 },
  { name: "Thomas R.", role: "Développeur web, Genève", country: "🇨🇭", text: "Le mode Suisse est bluffant — il connaît vraiment les spécificités du marché romand. Mon CV a été totalement transformé et j'ai décroché un poste chez une fintech.", score: 88 },
  { name: "Camille D.", role: "Assistante RH, Paris", country: "🇫🇷", text: "En tant que RH moi-même, je suis impressionnée par la précision de l'analyse. Les conseils sont vraiment adaptés au marché français, pas des généralités vagues.", score: 91 },
  { name: "Marc V.", role: "Comptable, Esch-sur-Alzette", country: "🇱🇺", text: "Très utile pour comprendre comment adapter son CV au marché luxembourgeois trilingue. Les conseils sur la mise en page et les compétences linguistiques sont parfaits.", score: 79 },
];

const COUNTRY_MODES = {
  fr: {
    flag: "🇫🇷", label: "France",
    tips: ["Photo de profil optionnelle mais recommandée", "Indiquer CDI/CDD/Stage clairement", "Mentionner le niveau BAC+X", "1 à 2 pages maximum", "Inclure les loisirs si pertinents"],
    prompt: "Adapte ton analyse aux codes du marché français : importance du diplôme (BAC+X), format chronologique inversé, photo optionnelle, mention des CDI/CDD, culture de la lettre de motivation."
  },
  lu: {
    flag: "🇱🇺", label: "Luxembourg",
    tips: ["Mentionner toutes les langues (FR/EN/DE/LU)", "Indiquer la nationalité ou permis de travail", "Valoriser l'expérience internationale", "Format concis 1 page privilégié", "Salaire attendu parfois demandé"],
    prompt: "Adapte ton analyse aux codes du marché luxembourgeois : multilinguisme obligatoire (français, anglais, allemand), valorisation de l'expérience internationale, secteurs finance et UE, permis de travail, format court et efficace."
  },
  ch: {
    flag: "🇨🇭", label: "Suisse",
    tips: ["Photo professionnelle obligatoire", "Préciser le canton ciblé", "Indiquer le niveau de langue (A1-C2)", "Permis de travail à mentionner", "Format très soigné et structuré"],
    prompt: "Adapte ton analyse aux codes du marché suisse : photo professionnelle obligatoire, niveaux de langue précis (A1-C2), importance du permis de travail, distinction romande/alémanique, secteurs banque/pharma/horlogerie, format très soigné."
  }
};

const translations = {
  fr: {
    nav_about: "À propos", nav_pricing: "Tarifs", nav_reviews: "Avis",
    hero_badge: "🇫🇷 🇱🇺 🇨🇭 Le seul outil CV adapté à votre marché",
    hero_title: "Ton CV mérite la vérité.", hero_subtitle: "Pas les mensonges polis de tes amis.",
    hero_desc: "Notre IA analyse ton CV avec précision et sans concession — puis te donne de vrais conseils pour décrocher un entretien.",
    hero_cta: "Analyser mon CV gratuitement", hero_sub: "3 analyses gratuites • Aucune CB requise",
    upload_title: "Soumettre ton CV", upload_drag: "Glisse ton CV ici", upload_btn: "Parcourir les fichiers",
    upload_formats: "PDF ou Word acceptés", paste_tab: "Coller le texte", upload_tab: "Upload fichier",
    paste_placeholder: "Colle le contenu de ton CV ici...",
    country_label: "Marché cible", country_tips: "Bonnes pratiques pour ce marché :",
    roast_btn: "🔥 Analyser mon CV", roast_loading: "L'IA analyse ton CV en profondeur...",
    result_score: "Score CV", result_roast: "📋 Analyse détaillée", result_advice: "✅ Conseils prioritaires",
    chat_title: "💬 Pose tes questions à l'IA", chat_placeholder: "Ex: Comment améliorer ma lettre de motivation ?",
    chat_send: "Envoyer", chat_thinking: "L'IA réfléchit...",
    before_after_title: "Avant / Après", before_label: "❌ Avant CVRoast", after_label: "✅ Après CVRoast",
    reviews_title: "Ce qu'en disent nos utilisateurs",
    pricing_title: "Tarifs simples et honnêtes",
    pricing_welcome: "Bienvenue", pricing_welcome_price: "2,99€", pricing_welcome_period: "premier mois",
    pricing_welcome_then: "puis 4,99€/mois", pricing_welcome_badge: "🎉 Offre de lancement",
    pricing_welcome_features: ["Analyses illimitées", "Analyse détaillée FR/LU/CH", "Conseils personnalisés", "Chat IA illimité", "Réécriture de phrases clés"],
    pricing_free: "Gratuit", pricing_free_price: "0€",
    pricing_free_features: ["3 analyses par mois", "Score de CV basique", "Résumé des points faibles"],
    pricing_pro: "Pro", pricing_pro_price: "4,99€/mois",
    pricing_pro_features: ["Analyses illimitées", "Analyse détaillée par section", "Conseils personnalisés", "Chat IA illimité", "Réécriture de phrases clés"],
    pricing_cta_free: "Commencer gratuitement", pricing_cta_welcome: "Profiter de l'offre", pricing_cta_pro: "Passer Pro",
    footer_tagline: "Fait avec 🔥 pour la France, le Luxembourg et la Suisse",
    countries: "🇫🇷 France · 🇱🇺 Luxembourg · 🇨🇭 Suisse",
    error_no_cv: "Merci de soumettre un CV avant de l'analyser 😅",
    chat_welcome: "Bonjour ! Je suis ton assistant carrière. Pose-moi toutes tes questions sur ton CV, ta recherche d'emploi ou le marché du travail en France, Luxembourg ou Suisse. 🚀",
  },
  en: {
    nav_about: "About", nav_pricing: "Pricing", nav_reviews: "Reviews",
    hero_badge: "🇫🇷 🇱🇺 🇨🇭 The only CV tool adapted to your market",
    hero_title: "Your CV deserves the truth.", hero_subtitle: "Not the polite lies from your friends.",
    hero_desc: "Our AI analyses your CV with precision — then gives you real advice to land interviews.",
    hero_cta: "Analyse my CV for free", hero_sub: "3 free analyses • No credit card needed",
    upload_title: "Submit your CV", upload_drag: "Drag your CV here", upload_btn: "Browse files",
    upload_formats: "PDF or Word accepted", paste_tab: "Paste text", upload_tab: "Upload file",
    paste_placeholder: "Paste your CV content here...",
    country_label: "Target market", country_tips: "Best practices for this market:",
    roast_btn: "🔥 Analyse my CV", roast_loading: "AI is analysing your CV in depth...",
    result_score: "CV Score", result_roast: "📋 Detailed analysis", result_advice: "✅ Priority advice",
    chat_title: "💬 Ask the AI anything", chat_placeholder: "E.g: How do I improve my cover letter?",
    chat_send: "Send", chat_thinking: "AI is thinking...",
    before_after_title: "Before / After", before_label: "❌ Before CVRoast", after_label: "✅ After CVRoast",
    reviews_title: "What our users say",
    pricing_title: "Simple, honest pricing",
    pricing_welcome: "Welcome", pricing_welcome_price: "€2.99", pricing_welcome_period: "first month",
    pricing_welcome_then: "then €4.99/month", pricing_welcome_badge: "🎉 Launch offer",
    pricing_welcome_features: ["Unlimited analyses", "Detailed FR/LU/CH analysis", "Personalized advice", "Unlimited AI chat", "Key sentence rewriting"],
    pricing_free: "Free", pricing_free_price: "€0",
    pricing_free_features: ["3 analyses per month", "Basic CV score", "Weakness summary"],
    pricing_pro: "Pro", pricing_pro_price: "€4.99/month",
    pricing_pro_features: ["Unlimited analyses", "Detailed section analysis", "Personalized advice", "Unlimited AI chat", "Key sentence rewriting"],
    pricing_cta_free: "Start for free", pricing_cta_welcome: "Get the offer", pricing_cta_pro: "Go Pro",
    footer_tagline: "Made with 🔥 for France, Luxembourg and Switzerland",
    countries: "🇫🇷 France · 🇱🇺 Luxembourg · 🇨🇭 Switzerland",
    error_no_cv: "Please submit a CV before analysing it 😅",
    chat_welcome: "Hello! I'm your career assistant. Ask me anything about your CV, job search, or the job market in France, Luxembourg or Switzerland. 🚀",
  }
};

const SYSTEM_PROMPT_ROAST = (countryPrompt: string) => `Tu es un expert RH senior avec 15 ans d'expérience dans le recrutement.
${countryPrompt}
Ton style : direct, professionnel, bienveillant. Conseils concrets et actionnables.
Réponds UNIQUEMENT en JSON valide, sans markdown ni backticks :
{"score":<0-100>,"roast":"<analyse pro 3-4 phrases>","positifs":["<force1>","<force2>","<force3>"],"conseils":["<conseil1>","<conseil2>","<conseil3>","<conseil4>"],"verdict":"<verdict pro une phrase>"}`;

const SYSTEM_PROMPT_CHAT = `Tu es un consultant carrière expert FR/LU/CH. Style professionnel et bienveillant. Max 200 mots.`;

type Message = { role: string; content: string };
type Result = { score: number; roast: string; positifs: string[]; conseils: string[]; verdict: string };

export default function CVRoast() {
  const [lang, setLang] = useState<"fr"|"en">("fr");
  const [tab, setTab] = useState("upload");
  const [cvText, setCvText] = useState("");
  const [fileName, setFileName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Result|null>(null);
  const [error, setError] = useState("");
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [chatInput, setChatInput] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  const [cvContext, setCvContext] = useState("");
  const [section, setSection] = useState("home");
  const [country, setCountry] = useState<"fr"|"lu"|"ch">("fr");
  const fileRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];
  const cm = COUNTRY_MODES[country];

  useEffect(() => { setChatMessages([{ role: "assistant", content: t.chat_welcome }]); }, [lang]);
  useEffect(() => { chatEndRef.current?.scrollIntoView({ behavior: "smooth" }); }, [chatMessages]);

  const handleFile = (file: File) => {
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => { const text = e.target?.result as string; setCvText(text); setCvContext(text); };
    reader.readAsText(file);
  };

  const handleRoast = async () => {
    const content = tab === "paste" ? cvText : cvContext;
    if (!content.trim()) { setError(t.error_no_cv); return; }
    setError(""); setLoading(true); setResult(null);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: SYSTEM_PROMPT_ROAST(cm.prompt), messages: [{ role: "user", content: `CV:\n\n${content}` }] })
      });
      const data = await response.json();
      const text = data.content?.map((i: {text?:string}) => i.text || "").join("") || "";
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
      const ctx = cvContext ? `[CV: ${cvContext.slice(0, 400)}...]\n\n` : "";
      const apiMessages = newMessages.map((m, idx) => ({ role: m.role === "assistant" ? "assistant" : "user", content: m.role === "user" && idx === newMessages.length - 1 ? ctx + m.content : m.content }));
      const response = await fetch("https://api.anthropic.com/v1/messages", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ model: "claude-sonnet-4-20250514", max_tokens: 1000, system: SYSTEM_PROMPT_CHAT, messages: apiMessages }) });
      const data = await response.json();
      setChatMessages([...newMessages, { role: "assistant", content: data.content?.map((i: {text?:string}) => i.text || "").join("") || "Erreur." }]);
    } catch { setChatMessages([...newMessages, { role: "assistant", content: "Erreur. Réessaie !" }]); }
    setChatLoading(false);
  };

  const scoreColor = (s: number) => s >= 70 ? "#22c55e" : s >= 40 ? "#f59e0b" : "#ef4444";
  const scoreLabel = (s: number) => s >= 70 ? "✅ Solide" : s >= 40 ? "⚠️ À améliorer" : "🔴 Urgent";

  const S: Record<string, React.CSSProperties> = {
    page: { minHeight: "100vh", background: "#0a0a0a", color: "#f5f0e8", fontFamily: "'Georgia', serif" },
    section: { padding: "60px 40px", maxWidth: "800px", margin: "0 auto" },
  };

  return (
    <div style={S.page}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:6px}::-webkit-scrollbar-track{background:#111}::-webkit-scrollbar-thumb{background:#ff4500;border-radius:3px}
        .btn-p{background:#ff4500;color:white;border:none;padding:14px 32px;border-radius:4px;font-family:'DM Sans',sans-serif;font-size:15px;font-weight:500;cursor:pointer;transition:all .2s}
        .btn-p:hover{background:#e03d00;transform:translateY(-1px)}
        .btn-s{background:transparent;color:#f5f0e8;border:1px solid #333;padding:14px 32px;border-radius:4px;font-family:'DM Sans',sans-serif;font-size:15px;cursor:pointer;transition:all .2s}
        .btn-s:hover{border-color:#ff4500;color:#ff4500}
        .tab-btn{background:transparent;border:none;padding:10px 24px;font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer;transition:all .2s;border-bottom:2px solid transparent}
        .tab-btn.active{border-bottom-color:#ff4500;color:#ff4500}.tab-btn:not(.active){color:#888}
        .upload-zone{border:2px dashed #333;border-radius:8px;padding:40px;text-align:center;transition:all .2s;cursor:pointer}
        .upload-zone:hover,.upload-zone.drag{border-color:#ff4500;background:rgba(255,69,0,.05)}
        .bubble-u{background:#ff4500;color:white;padding:10px 14px;border-radius:16px 16px 4px 16px;max-width:80%;margin-left:auto;font-family:'DM Sans',sans-serif;font-size:14px;line-height:1.5}
        .bubble-a{background:#1a1a1a;color:#f5f0e8;padding:10px 14px;border-radius:16px 16px 16px 4px;max-width:80%;font-family:'DM Sans',sans-serif;font-size:14px;line-height:1.5;border:1px solid #2a2a2a}
        .card{background:#111;border:1px solid #222;border-radius:12px;padding:32px;transition:all .3s}
        .card:hover{border-color:#ff4500;transform:translateY(-4px)}
        .card.feat{border-color:#ff4500;background:#150a00}
        .card.welc{border-color:#f59e0b;background:#150a00}
        input,textarea{background:#111;border:1px solid #2a2a2a;color:#f5f0e8;padding:12px 16px;border-radius:6px;font-family:'DM Sans',sans-serif;font-size:14px;width:100%;outline:none;transition:border-color .2s}
        input:focus,textarea:focus{border-color:#ff4500}textarea{resize:vertical;min-height:160px}
        .nav-l{color:#888;font-family:'DM Sans',sans-serif;font-size:14px;transition:color .2s;cursor:pointer}
        .nav-l:hover{color:#f5f0e8}
        .lb{background:transparent;border:1px solid #333;color:#888;padding:5px 12px;border-radius:20px;font-size:12px;font-family:'DM Sans',sans-serif;cursor:pointer;transition:all .2s}
        .lb.active{border-color:#ff4500;color:#ff4500;background:rgba(255,69,0,.1)}
        .cb{background:transparent;border:1px solid #333;color:#888;padding:8px 16px;border-radius:6px;font-family:'DM Sans',sans-serif;font-size:14px;cursor:pointer;transition:all .2s}
        .cb.active{border-color:#ff4500;color:#f5f0e8;background:rgba(255,69,0,.1)}
        .tag{display:inline-block;background:rgba(255,69,0,.15);color:#ff4500;padding:4px 12px;border-radius:20px;font-size:12px;font-family:'DM Sans',sans-serif}
        .rev-card{background:#111;border:1px solid #1e1e1e;border-radius:10px;padding:24px;transition:border-color .2s}
        .rev-card:hover{border-color:#ff4500}
        .feat-card{background:#111;border:1px solid #1e1e1e;border-radius:10px;padding:24px;transition:border-color .2s}
        .feat-card:hover{border-color:#ff4500}
        @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}
        .afu{animation:fadeUp .6s ease forwards}
        .ba-grid{display:grid;grid-template-columns:1fr 1fr;gap:20px}
        @media(max-width:600px){.ba-grid{grid-template-columns:1fr}}
        pre{white-space:pre-wrap;font-family:'DM Sans',sans-serif;font-size:12px;line-height:1.7}
      `}</style>

      {/* NAV */}
      <nav style={{ padding: "18px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #1a1a1a", position: "sticky", top: 0, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(10px)", zIndex: 100, flexWrap: "wrap", gap: "10px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }} onClick={() => setSection("home")}>
          <span style={{ fontSize: "20px" }}>🔥</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "19px", fontWeight: 700, color: "#f5f0e8" }}>CV<span style={{ color: "#ff4500" }}>Roast</span></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "18px", flexWrap: "wrap" }}>
          <span className="nav-l" onClick={() => setSection("beforeafter")}>{t.before_after_title}</span>
          <span className="nav-l" onClick={() => setSection("reviews")}>{t.nav_reviews}</span>
          <span className="nav-l" onClick={() => setSection("pricing")}>{t.nav_pricing}</span>
          <div style={{ display: "flex", gap: "6px" }}>
            <button className={`lb ${lang === "fr" ? "active" : ""}`} onClick={() => setLang("fr")}>FR</button>
            <button className={`lb ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
          </div>
        </div>
      </nav>

      {/* HOME */}
      {section === "home" && (
        <div>
          <section style={{ padding: "80px 40px 50px", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <div className="afu">
              <span className="tag">{t.hero_badge}</span>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(36px, 6vw, 66px)", fontWeight: 900, lineHeight: 1.05, marginTop: "22px", letterSpacing: "-2px" }}>
                {t.hero_title}<br /><span style={{ color: "#ff4500" }}>{t.hero_subtitle}</span>
              </h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "17px", color: "#888", marginTop: "18px", lineHeight: 1.7 }}>{t.hero_desc}</p>
              <div style={{ marginTop: "32px", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button className="btn-p" onClick={() => setSection("upload")}>{t.hero_cta}</button>
                <button className="btn-s" onClick={() => setSection("pricing")}>{t.nav_pricing}</button>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#555", marginTop: "12px" }}>{t.hero_sub}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#444", marginTop: "20px" }}>{t.countries}</p>
            </div>
          </section>

          {/* FEATURES */}
          <section style={{ padding: "10px 40px 50px", maxWidth: "880px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(190px, 1fr))", gap: "18px" }}>
              {[
                { icon: "🎯", title: lang === "fr" ? "Analyse précise" : "Precise analysis", desc: lang === "fr" ? "Conseils concrets adaptés à votre marché." : "Concrete advice for your market." },
                { icon: "🌍", title: lang === "fr" ? "3 marchés" : "3 markets", desc: lang === "fr" ? "FR, LU, CH — chaque marché a ses codes." : "FR, LU, CH — each market has its rules." },
                { icon: "💬", title: lang === "fr" ? "Chat IA 24/7" : "AI Chat 24/7", desc: lang === "fr" ? "Pose tes questions à tout moment." : "Ask questions any time." },
                { icon: "⚡", title: lang === "fr" ? "Résultat en 10s" : "Results in 10s", desc: lang === "fr" ? "Analyse complète en quelques secondes." : "Full analysis in seconds." },
              ].map((f, i) => (
                <div key={i} className="feat-card">
                  <div style={{ fontSize: "26px", marginBottom: "10px" }}>{f.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "15px", fontWeight: 700, marginBottom: "6px" }}>{f.title}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#666", lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </section>

          {/* REVIEWS PREVIEW */}
          <section style={{ padding: "10px 40px 50px", maxWidth: "880px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <span className="tag">⭐ {t.nav_reviews}</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", fontWeight: 700, marginTop: "12px" }}>{t.reviews_title}</h2>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "18px" }}>
              {TESTIMONIALS.slice(0, 2).map((r, i) => (
                <div key={i} className="rev-card">
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "12px" }}>
                    <div style={{ width: "38px", height: "38px", borderRadius: "50%", background: "#ff4500", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontFamily: "'Playfair Display', serif" }}>{r.name[0]}</div>
                    <div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500 }}>{r.name} {r.country}</div>
                      <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#666" }}>{r.role}</div>
                    </div>
                    <div style={{ marginLeft: "auto", fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, color: "#22c55e" }}>{r.score}/100</div>
                  </div>
                  <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#aaa", lineHeight: 1.7, fontStyle: "italic" }}>&quot;{r.text}&quot;</p>
                </div>
              ))}
            </div>
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button className="btn-s" style={{ padding: "10px 24px", fontSize: "14px" }} onClick={() => setSection("reviews")}>{lang === "fr" ? "Voir tous les avis →" : "See all reviews →"}</button>
            </div>
          </section>

          {/* BEFORE/AFTER PREVIEW */}
          <section style={{ padding: "10px 40px 70px", maxWidth: "880px", margin: "0 auto" }}>
            <div style={{ textAlign: "center", marginBottom: "28px" }}>
              <span className="tag">✨ Transformation</span>
              <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "30px", fontWeight: 700, marginTop: "12px" }}>{t.before_after_title}</h2>
            </div>
            <div className="ba-grid">
              <div style={{ background: "#111", border: "1px solid #2a0000", borderLeft: "4px solid #ef4444", borderRadius: "8px", padding: "20px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#ef4444", fontWeight: 600, marginBottom: "12px" }}>{t.before_label}</div>
                <pre style={{ color: "#555" }}>{BEFORE_CV}</pre>
              </div>
              <div style={{ background: "#111", border: "1px solid #002a00", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "20px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#22c55e", fontWeight: 600, marginBottom: "12px" }}>{t.after_label}</div>
                <pre style={{ color: "#ccc" }}>{AFTER_CV}</pre>
              </div>
            </div>
            <div style={{ textAlign: "center", marginTop: "24px" }}>
              <button className="btn-p" onClick={() => setSection("upload")}>{t.hero_cta}</button>
            </div>
          </section>
        </div>
      )}

      {/* UPLOAD */}
      {section === "upload" && (
        <section style={S.section}>
          <div style={{ marginBottom: "28px" }}>
            <span className="tag">🔥 Analyse</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "34px", fontWeight: 700, marginTop: "12px" }}>{t.upload_title}</h2>
            <div style={{ width: "40px", height: "3px", background: "#ff4500", marginTop: "16px" }}></div>
          </div>
          <div style={{ marginBottom: "22px" }}>
            <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#666", marginBottom: "10px" }}>{t.country_label}</div>
            <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
              {(["fr","lu","ch"] as const).map(c => (
                <button key={c} className={`cb ${country === c ? "active" : ""}`} onClick={() => setCountry(c)}>{COUNTRY_MODES[c].flag} {COUNTRY_MODES[c].label}</button>
              ))}
            </div>
            <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "8px", padding: "14px", marginTop: "12px" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#555", marginBottom: "8px" }}>{t.country_tips}</div>
              {cm.tips.map((tip, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#777", padding: "3px 0", display: "flex", gap: "6px" }}>
                  <span style={{ color: "#ff4500" }}>•</span> {tip}
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", borderBottom: "1px solid #222", marginBottom: "22px" }}>
            <button className={`tab-btn ${tab === "upload" ? "active" : ""}`} onClick={() => setTab("upload")}>{t.upload_tab}</button>
            <button className={`tab-btn ${tab === "paste" ? "active" : ""}`} onClick={() => setTab("paste")}>{t.paste_tab}</button>
          </div>
          {tab === "upload" ? (
            <div className={`upload-zone${isDragging ? " drag" : ""}`} onDragOver={e => { e.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)} onDrop={e => { e.preventDefault(); setIsDragging(false); const f = e.dataTransfer.files[0]; if(f) handleFile(f); }} onClick={() => fileRef.current?.click()}>
              <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" style={{ display: "none" }} onChange={e => e.target.files && handleFile(e.target.files[0])} />
              <div style={{ fontSize: "36px", marginBottom: "10px" }}>📄</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#888", marginBottom: "8px" }}>{t.upload_drag}</div>
              <button className="btn-s" style={{ padding: "8px 20px", fontSize: "13px" }}>{t.upload_btn}</button>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#444", marginTop: "8px" }}>{t.upload_formats}</div>
              {fileName && <div style={{ marginTop: "10px", color: "#ff4500", fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}>✓ {fileName}</div>}
            </div>
          ) : (
            <textarea placeholder={t.paste_placeholder} value={cvText} onChange={e => setCvText(e.target.value)} />
          )}
          {error && <div style={{ color: "#ef4444", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", marginTop: "10px" }}>{error}</div>}
          <button className="btn-p" style={{ width: "100%", marginTop: "18px", padding: "16px", fontSize: "16px" }} onClick={handleRoast} disabled={loading}>
            {loading ? `⏳ ${t.roast_loading}` : t.roast_btn}
          </button>
        </section>
      )}

      {/* RESULT */}
      {section === "result" && result && (
        <section style={{ ...S.section, maxWidth: "760px" }}>
          <div style={{ marginBottom: "36px", display: "flex", alignItems: "center", gap: "22px", flexWrap: "wrap" }}>
            <div style={{ width: "110px", height: "110px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", border: `4px solid ${scoreColor(result.score)}` }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "26px", fontWeight: 900, color: scoreColor(result.score) }}>{result.score}</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#666" }}>/100</span>
            </div>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#555", marginBottom: "4px" }}>{t.result_score} — {cm.flag} {cm.label}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: scoreColor(result.score) }}>{scoreLabel(result.score)}</div>
              {result.verdict && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#777", marginTop: "5px", fontStyle: "italic" }}>&quot;{result.verdict}&quot;</div>}
            </div>
          </div>
          {[
            { label: t.result_roast, content: result.roast, color: "#ff4500", bg: "#150500" },
          ].map((b, i) => (
            <div key={i} style={{ background: "#111", border: `1px solid ${b.bg}`, borderLeft: `4px solid ${b.color}`, borderRadius: "8px", padding: "22px", marginBottom: "20px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>{b.label}</div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#ccc", lineHeight: 1.8 }}>{b.content}</p>
            </div>
          ))}
          {result.positifs?.length > 0 && (
            <div style={{ background: "#111", border: "1px solid #1a2a1a", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "22px", marginBottom: "20px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>👍 {lang === "fr" ? "Points forts" : "Strengths"}</div>
              {result.positifs.map((p, i) => (
                <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#aaa", padding: "5px 0", borderBottom: i < result.positifs.length-1 ? "1px solid #1e1e1e" : "none", display: "flex", gap: "8px" }}>
                  <span style={{ color: "#22c55e" }}>✓</span> {p}
                </div>
              ))}
            </div>
          )}
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "8px", padding: "22px", marginBottom: "28px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, marginBottom: "10px" }}>{t.result_advice}</div>
            {result.conseils?.map((c, i) => (
              <div key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#aaa", padding: "7px 0", borderBottom: i < result.conseils.length-1 ? "1px solid #1e1e1e" : "none", display: "flex", gap: "10px" }}>
                <span style={{ color: "#ff4500", fontWeight: 700, minWidth: "18px" }}>{i+1}.</span> {c}
              </div>
            ))}
          </div>
          <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ padding: "14px 18px", borderBottom: "1px solid #1e1e1e", background: "#111", fontFamily: "'Playfair Display', serif", fontSize: "16px", fontWeight: 700 }}>{t.chat_title}</div>
            <div style={{ height: "240px", overflowY: "auto", padding: "14px", display: "flex", flexDirection: "column", gap: "10px" }}>
              {chatMessages.map((m, i) => <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}><div className={m.role === "user" ? "bubble-u" : "bubble-a"}>{m.content}</div></div>)}
              {chatLoading && <div style={{ display: "flex" }}><div className="bubble-a" style={{ color: "#555", fontStyle: "italic" }}>{t.chat_thinking}</div></div>}
              <div ref={chatEndRef} />
            </div>
            <div style={{ padding: "10px 14px", borderTop: "1px solid #1e1e1e", display: "flex", gap: "10px" }}>
              <input placeholder={t.chat_placeholder} value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleChat()} style={{ flex: 1 }} />
              <button className="btn-p" style={{ padding: "10px 18px", whiteSpace: "nowrap" }} onClick={handleChat} disabled={chatLoading}>{t.chat_send}</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "20px", flexWrap: "wrap" }}>
            <button className="btn-s" onClick={() => setSection("upload")}>← {lang === "fr" ? "Nouvelle analyse" : "New analysis"}</button>
            <button className="btn-p" onClick={() => setSection("pricing")}>🚀 {lang === "fr" ? "Passer Pro" : "Go Pro"}</button>
          </div>
        </section>
      )}

      {/* BEFORE/AFTER */}
      {section === "beforeafter" && (
        <section style={{ padding: "60px 40px", maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <span className="tag">✨ Transformation</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "38px", fontWeight: 900, marginTop: "14px" }}>{t.before_after_title}</h2>
            <div style={{ width: "40px", height: "3px", background: "#ff4500", margin: "14px auto" }}></div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#666", fontSize: "15px" }}>{lang === "fr" ? "Un même candidat — deux CVs très différents." : "Same candidate — two very different CVs."}</p>
          </div>
          <div className="ba-grid">
            <div style={{ background: "#111", border: "1px solid #2a0000", borderLeft: "4px solid #ef4444", borderRadius: "8px", padding: "22px" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#ef4444", fontWeight: 600, marginBottom: "14px" }}>{t.before_label}</div>
              <pre style={{ color: "#555" }}>{BEFORE_CV}</pre>
            </div>
            <div style={{ background: "#111", border: "1px solid #002a00", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "22px" }}>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#22c55e", fontWeight: 600, marginBottom: "14px" }}>{t.after_label}</div>
              <pre style={{ color: "#ccc" }}>{AFTER_CV}</pre>
            </div>
          </div>
          <div style={{ textAlign: "center", marginTop: "32px" }}>
            <button className="btn-p" style={{ padding: "16px 40px", fontSize: "16px" }} onClick={() => setSection("upload")}>{t.hero_cta}</button>
          </div>
        </section>
      )}

      {/* REVIEWS */}
      {section === "reviews" && (
        <section style={{ padding: "60px 40px", maxWidth: "900px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <span className="tag">⭐ Avis</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "38px", fontWeight: 900, marginTop: "14px" }}>{t.reviews_title}</h2>
            <div style={{ width: "40px", height: "3px", background: "#ff4500", margin: "14px auto" }}></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "22px" }}>
            {TESTIMONIALS.map((r, i) => (
              <div key={i} className="rev-card">
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "14px" }}>
                  <div style={{ width: "42px", height: "42px", borderRadius: "50%", background: "#ff4500", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontFamily: "'Playfair Display', serif", fontSize: "17px" }}>{r.name[0]}</div>
                  <div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", fontWeight: 500 }}>{r.name} {r.country}</div>
                    <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#666" }}>{r.role}</div>
                  </div>
                  <div style={{ marginLeft: "auto", fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, color: "#22c55e" }}>{r.score}<span style={{ fontSize: "11px", color: "#555" }}>/100</span></div>
                </div>
                <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#aaa", lineHeight: 1.8, fontStyle: "italic" }}>&quot;{r.text}&quot;</p>
                <div style={{ marginTop: "10px" }}>{[1,2,3,4,5].map(s => <span key={s} style={{ color: "#f59e0b" }}>★</span>)}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: "36px" }}>
            <button className="btn-p" onClick={() => setSection("upload")}>{t.hero_cta}</button>
          </div>
        </section>
      )}

      {/* PRICING */}
      {section === "pricing" && (
        <section style={{ padding: "60px 40px", maxWidth: "1000px", margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: "36px" }}>
            <span className="tag">💰 {t.nav_pricing}</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "38px", fontWeight: 900, marginTop: "14px" }}>{t.pricing_title}</h2>
            <div style={{ width: "40px", height: "3px", background: "#ff4500", margin: "14px auto" }}></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "22px" }}>
            <div className="card">
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>{t.pricing_free}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 900, marginBottom: "22px" }}>{t.pricing_free_price}</div>
              <ul style={{ listStyle: "none", marginBottom: "28px" }}>
                {t.pricing_free_features.map((f, i) => <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#888", padding: "7px 0", borderBottom: "1px solid #1e1e1e", display: "flex", gap: "8px" }}><span style={{ color: "#22c55e" }}>✓</span>{f}</li>)}
              </ul>
              <button className="btn-s" style={{ width: "100%" }} onClick={() => setSection("upload")}>{t.pricing_cta_free}</button>
            </div>
            <div className="card welc" style={{ position: "relative" }}>
              <div style={{ position: "absolute", top: "-12px", left: "50%", transform: "translateX(-50%)", background: "#f59e0b", color: "#000", padding: "4px 16px", borderRadius: "20px", fontSize: "12px", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, whiteSpace: "nowrap" }}>{t.pricing_welcome_badge}</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#f59e0b", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>{t.pricing_welcome}</div>
              <div style={{ display: "flex", alignItems: "flex-end", gap: "6px", marginBottom: "4px" }}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 900 }}>{t.pricing_welcome_price}</div>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#888", paddingBottom: "8px" }}>/ {t.pricing_welcome_period}</div>
              </div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#666", marginBottom: "22px" }}>{t.pricing_welcome_then}</div>
              <ul style={{ listStyle: "none", marginBottom: "28px" }}>
                {t.pricing_welcome_features.map((f, i) => <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#ccc", padding: "7px 0", borderBottom: "1px solid #2a2a2a", display: "flex", gap: "8px" }}><span style={{ color: "#f59e0b" }}>✓</span>{f}</li>)}
              </ul>
              <button style={{ background: "#f59e0b", color: "#000", border: "none", padding: "14px", width: "100%", borderRadius: "4px", fontFamily: "'DM Sans', sans-serif", fontSize: "15px", fontWeight: 600, cursor: "pointer" }}>{t.pricing_cta_welcome}</button>
            </div>
            <div className="card feat">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#ff4500", letterSpacing: "1px", textTransform: "uppercase" }}>{t.pricing_pro}</div>
                <span style={{ background: "#ff4500", color: "white", padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontFamily: "'DM Sans', sans-serif" }}>Popular</span>
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 900, marginBottom: "22px" }}>{t.pricing_pro_price}</div>
              <ul style={{ listStyle: "none", marginBottom: "28px" }}>
                {t.pricing_pro_features.map((f, i) => <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#ccc", padding: "7px 0", borderBottom: "1px solid #2a2a2a", display: "flex", gap: "8px" }}><span style={{ color: "#ff4500" }}>✓</span>{f}</li>)}
              </ul>
              <button className="btn-p" style={{ width: "100%" }}>{t.pricing_cta_pro}</button>
            </div>
          </div>
        </section>
      )}

      <footer style={{ padding: "36px 40px", borderTop: "1px solid #1a1a1a", textAlign: "center", marginTop: "40px" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#444" }}>{t.footer_tagline}</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#333", marginTop: "6px" }}>© 2025 CVRoast</div>
      </footer>
    </div>
  );
}
