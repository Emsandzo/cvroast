"use client";
import { useState, useRef, useEffect } from "react";

const translations = {
  fr: {
    nav_about: "À propos",
    nav_pricing: "Tarifs",
    hero_badge: "🇫🇷 🇱🇺 🇨🇭 Le seul roast de CV qui parle votre langue",
    hero_title: "Ton CV mérite la vérité.",
    hero_subtitle: "Pas les mensonges polis de tes amis.",
    hero_desc: "Notre IA analyse ton CV avec humour et sans pitié — puis te donne de vrais conseils pour décrocher un entretien.",
    hero_cta: "Roaster mon CV gratuitement",
    hero_sub: "3 roasts gratuits • Aucune CB requise",
    upload_title: "Soumettre ton CV",
    upload_drag: "Glisse ton CV ici",
    upload_or: "ou",
    upload_btn: "Parcourir les fichiers",
    upload_formats: "PDF ou Word acceptés",
    paste_tab: "Coller le texte",
    upload_tab: "Upload fichier",
    paste_placeholder: "Colle le contenu de ton CV ici...",
    roast_btn: "🔥 Roaster mon CV",
    roast_loading: "L'IA lit ton CV... elle est choquée 😬",
    result_score: "Score CV",
    result_roast: "🔥 Le Roast",
    result_advice: "✅ Conseils sérieux",
    chat_title: "💬 Pose tes questions à l'IA",
    chat_placeholder: "Ex: Comment améliorer ma lettre de motivation ?",
    chat_send: "Envoyer",
    chat_thinking: "L'IA réfléchit...",
    pricing_title: "Tarifs simples et honnêtes",
    pricing_free: "Gratuit",
    pricing_free_price: "0€",
    pricing_free_features: ["3 roasts par mois", "Score de CV basique", "Résumé des points faibles"],
    pricing_pro: "Pro",
    pricing_pro_price: "4,99€/mois",
    pricing_pro_features: ["Roasts illimités", "Analyse détaillée par section", "Conseils personnalisés", "Chat IA illimité", "Réécriture de phrases clés"],
    pricing_cta_free: "Commencer gratuitement",
    pricing_cta_pro: "Passer Pro",
    footer_tagline: "Fait avec 🔥 pour la France, le Luxembourg et la Suisse",
    countries: "🇫🇷 France · 🇱🇺 Luxembourg · 🇨🇭 Suisse",
    error_no_cv: "Merci de soumettre un CV avant de le roaster 😅",
    chat_welcome: "Bonjour ! Je suis ton assistant carrière. Pose-moi toutes tes questions sur ton CV, ta recherche d'emploi ou le marché du travail en France, Luxembourg ou Suisse. Je suis là pour t'aider ! 🚀",
  },
  en: {
    nav_about: "About",
    nav_pricing: "Pricing",
    hero_badge: "🇫🇷 🇱🇺 🇨🇭 The only CV roast that speaks your language",
    hero_title: "Your CV deserves the truth.",
    hero_subtitle: "Not the polite lies from your friends.",
    hero_desc: "Our AI roasts your CV with humor and zero mercy — then gives you real advice to land interviews.",
    hero_cta: "Roast my CV for free",
    hero_sub: "3 free roasts • No credit card needed",
    upload_title: "Submit your CV",
    upload_drag: "Drag your CV here",
    upload_or: "or",
    upload_btn: "Browse files",
    upload_formats: "PDF or Word accepted",
    paste_tab: "Paste text",
    upload_tab: "Upload file",
    paste_placeholder: "Paste your CV content here...",
    roast_btn: "🔥 Roast my CV",
    roast_loading: "AI is reading your CV... it's shocked 😬",
    result_score: "CV Score",
    result_roast: "🔥 The Roast",
    result_advice: "✅ Serious Advice",
    chat_title: "💬 Ask the AI anything",
    chat_placeholder: "E.g: How do I improve my cover letter?",
    chat_send: "Send",
    chat_thinking: "AI is thinking...",
    pricing_title: "Simple, honest pricing",
    pricing_free: "Free",
    pricing_free_price: "€0",
    pricing_free_features: ["3 roasts per month", "Basic CV score", "Weakness summary"],
    pricing_pro: "Pro",
    pricing_pro_price: "€4.99/month",
    pricing_pro_features: ["Unlimited roasts", "Detailed section analysis", "Personalized advice", "Unlimited AI chat", "Key sentence rewriting"],
    pricing_cta_free: "Start for free",
    pricing_cta_pro: "Go Pro",
    footer_tagline: "Made with 🔥 for France, Luxembourg and Switzerland",
    countries: "🇫🇷 France · 🇱🇺 Luxembourg · 🇨🇭 Switzerland",
    error_no_cv: "Please submit a CV before roasting it 😅",
    chat_welcome: "Hello! I'm your career assistant. Ask me anything about your CV, job search, or the job market in France, Luxembourg or Switzerland. I'm here to help! 🚀",
  }
};

const SYSTEM_PROMPT_ROAST = (lang: string) => `Tu es un expert RH francophone travaillant en ${lang === "fr" ? "France, au Luxembourg et en Suisse" : "France, Luxembourg and Switzerland"}. 
Tu analyses des CVs avec un mélange d'humour bienveillant et de conseils professionnels sérieux.
Ton style : drôle mais jamais méchant, direct mais constructif, comme un ami RH senior qui te veut du bien.
Références culturelles adaptées au marché FR/LU/CH.

Réponds UNIQUEMENT en JSON valide, sans markdown ni backticks, avec cette structure exacte :
{
  "score": <nombre entre 0 et 100>,
  "roast": "<paragraphe humoristique de 3-4 phrases sur les points faibles du CV, avec humour bienveillant>",
  "positifs": ["<point positif 1>", "<point positif 2>", "<point positif 3>"],
  "conseils": ["<conseil concret 1>", "<conseil concret 2>", "<conseil concret 3>", "<conseil concret 4>"],
  "verdict": "<phrase courte de verdict final, style taquin>"
}`;

const SYSTEM_PROMPT_CHAT = `Tu es un assistant carrière expert du marché de l'emploi en France, au Luxembourg et en Suisse.
Tu réponds aux questions sur les CVs, lettres de motivation, entretiens, salaires et recherche d'emploi.
Ton style : professionnel mais accessible, avec une touche d'humour bienveillant.
Tu connais les spécificités de chaque pays (CDI/CDD en France, marché luxembourgeois multilingue, culture suisse alémanique/romande).
Réponds de façon concise et utile. Maximum 200 mots par réponse.`;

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
  const fileRef = useRef<HTMLInputElement>(null);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const t = translations[lang];

  useEffect(() => {
    setChatMessages([{ role: "assistant", content: t.chat_welcome }]);
  }, [lang]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [chatMessages]);

  const handleFile = async (file: File) => {
    if (!file) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = (e) => {
      const text = e.target?.result as string;
      setCvText(text);
      setCvContext(text);
    };
    reader.readAsText(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const handleRoast = async () => {
    const content = tab === "paste" ? cvText : cvContext;
    if (!content.trim()) { setError(t.error_no_cv); return; }
    setError("");
    setLoading(true);
    setResult(null);
    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT_ROAST(lang),
          messages: [{ role: "user", content: `Voici le CV à analyser:\n\n${content}` }]
        })
      });
      const data = await response.json();
      const text = data.content?.map((i: {text?:string}) => i.text || "").join("") || "";
      const clean = text.replace(/```json|```/g, "").trim();
      const parsed = JSON.parse(clean);
      setResult(parsed);
      setCvContext(content);
      setSection("result");
    } catch {
      setError("Erreur lors de l'analyse. Réessaie !");
    }
    setLoading(false);
  };

  const handleChat = async () => {
    if (!chatInput.trim()) return;
    const userMsg = chatInput.trim();
    setChatInput("");
    const newMessages = [...chatMessages, { role: "user", content: userMsg }];
    setChatMessages(newMessages);
    setChatLoading(true);
    try {
      const contextMsg = cvContext ? `[Contexte CV de l'utilisateur: ${cvContext.slice(0, 500)}...]\n\n` : "";
      const apiMessages = newMessages.map((m, idx) => ({
        role: m.role === "assistant" ? "assistant" : "user",
        content: m.role === "user" && idx === newMessages.length - 1
          ? contextMsg + m.content
          : m.content
      }));
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT_CHAT,
          messages: apiMessages
        })
      });
      const data = await response.json();
      const reply = data.content?.map((i: {text?:string}) => i.text || "").join("") || "Désolé, une erreur s'est produite.";
      setChatMessages([...newMessages, { role: "assistant", content: reply }]);
    } catch {
      setChatMessages([...newMessages, { role: "assistant", content: "Erreur de connexion. Réessaie !" }]);
    }
    setChatLoading(false);
  };

  const scoreColor = (s: number) => s >= 70 ? "#22c55e" : s >= 40 ? "#f59e0b" : "#ef4444";
  const scoreLabel = (s: number) => s >= 70 ? "👏 Solide" : s >= 40 ? "😬 Peut mieux faire" : "💀 Urgence totale";

  return (
    <div style={{ minHeight: "100vh", background: "#0a0a0a", color: "#f5f0e8", fontFamily: "'Georgia', 'Times New Roman', serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700;900&family=DM+Sans:wght@300;400;500&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #111; }
        ::-webkit-scrollbar-thumb { background: #ff4500; border-radius: 3px; }
        .btn-primary { background: #ff4500; color: white; border: none; padding: 14px 32px; border-radius: 4px; font-family: 'DM Sans', sans-serif; font-size: 15px; font-weight: 500; cursor: pointer; transition: all 0.2s; letter-spacing: 0.5px; }
        .btn-primary:hover { background: #e03d00; transform: translateY(-1px); }
        .btn-secondary { background: transparent; color: #f5f0e8; border: 1px solid #333; padding: 14px 32px; border-radius: 4px; font-family: 'DM Sans', sans-serif; font-size: 15px; cursor: pointer; transition: all 0.2s; }
        .btn-secondary:hover { border-color: #ff4500; color: #ff4500; }
        .tab-btn { background: transparent; border: none; padding: 10px 24px; font-family: 'DM Sans', sans-serif; font-size: 14px; cursor: pointer; transition: all 0.2s; border-bottom: 2px solid transparent; }
        .tab-btn.active { border-bottom-color: #ff4500; color: #ff4500; }
        .tab-btn:not(.active) { color: #888; }
        .upload-zone { border: 2px dashed #333; border-radius: 8px; padding: 40px; text-align: center; transition: all 0.2s; cursor: pointer; }
        .upload-zone:hover, .upload-zone.dragging { border-color: #ff4500; background: rgba(255,69,0,0.05); }
        .chat-bubble-user { background: #ff4500; color: white; padding: 10px 14px; border-radius: 16px 16px 4px 16px; max-width: 80%; margin-left: auto; font-family: 'DM Sans', sans-serif; font-size: 14px; line-height: 1.5; }
        .chat-bubble-ai { background: #1a1a1a; color: #f5f0e8; padding: 10px 14px; border-radius: 16px 16px 16px 4px; max-width: 80%; font-family: 'DM Sans', sans-serif; font-size: 14px; line-height: 1.5; border: 1px solid #2a2a2a; }
        .pricing-card { background: #111; border: 1px solid #222; border-radius: 12px; padding: 32px; transition: all 0.3s; }
        .pricing-card:hover { border-color: #ff4500; transform: translateY(-4px); }
        .pricing-card.featured { border-color: #ff4500; background: #150a00; }
        input, textarea { background: #111; border: 1px solid #2a2a2a; color: #f5f0e8; padding: 12px 16px; border-radius: 6px; font-family: 'DM Sans', sans-serif; font-size: 14px; width: 100%; outline: none; transition: border-color 0.2s; }
        input:focus, textarea:focus { border-color: #ff4500; }
        textarea { resize: vertical; min-height: 160px; }
        .nav-link { color: #888; text-decoration: none; font-family: 'DM Sans', sans-serif; font-size: 14px; transition: color 0.2s; cursor: pointer; }
        .nav-link:hover { color: #f5f0e8; }
        .lang-btn { background: transparent; border: 1px solid #333; color: #888; padding: 5px 12px; border-radius: 20px; font-size: 12px; font-family: 'DM Sans', sans-serif; cursor: pointer; transition: all 0.2s; }
        .lang-btn.active { border-color: #ff4500; color: #ff4500; background: rgba(255,69,0,0.1); }
        .tag { display: inline-block; background: rgba(255,69,0,0.15); color: #ff4500; padding: 4px 12px; border-radius: 20px; font-size: 12px; font-family: 'DM Sans', sans-serif; letter-spacing: 0.5px; }
        .section-divider { width: 40px; height: 3px; background: #ff4500; margin: 16px 0; }
        @keyframes fadeUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .animate-fade-up { animation: fadeUp 0.6s ease forwards; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:0.5} }
        .flame { display: inline-block; animation: pulse 1.5s infinite; }
      `}</style>

      {/* NAV */}
      <nav style={{ padding: "20px 40px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #1a1a1a", position: "sticky", top: 0, background: "rgba(10,10,10,0.95)", backdropFilter: "blur(10px)", zIndex: 100 }}>
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }} onClick={() => setSection("home")} className="nav-link">
          <span style={{ fontSize: "22px" }}>🔥</span>
          <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "20px", fontWeight: 700, color: "#f5f0e8" }}>CV<span style={{ color: "#ff4500" }}>Roast</span></span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <span className="nav-link" onClick={() => setSection("home")}>{t.nav_about}</span>
          <span className="nav-link" onClick={() => setSection("pricing")}>{t.nav_pricing}</span>
          <div style={{ display: "flex", gap: "6px" }}>
            <button className={`lang-btn ${lang === "fr" ? "active" : ""}`} onClick={() => setLang("fr")}>FR</button>
            <button className={`lang-btn ${lang === "en" ? "active" : ""}`} onClick={() => setLang("en")}>EN</button>
          </div>
        </div>
      </nav>

      {/* HOME */}
      {section === "home" && (
        <div>
          <section style={{ padding: "80px 40px 60px", maxWidth: "800px", margin: "0 auto", textAlign: "center" }}>
            <div className="animate-fade-up">
              <span className="tag">{t.hero_badge}</span>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(42px, 7vw, 72px)", fontWeight: 900, lineHeight: 1.05, marginTop: "24px", letterSpacing: "-2px" }}>
                {t.hero_title}<br /><span style={{ color: "#ff4500" }}>{t.hero_subtitle}</span>
              </h1>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "18px", color: "#888", marginTop: "20px", lineHeight: 1.7 }}>{t.hero_desc}</p>
              <div style={{ marginTop: "36px", display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
                <button className="btn-primary" onClick={() => setSection("upload")}>{t.hero_cta}</button>
                <button className="btn-secondary" onClick={() => setSection("pricing")}>{t.nav_pricing}</button>
              </div>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#555", marginTop: "14px" }}>{t.hero_sub}</p>
              <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#444", marginTop: "32px", letterSpacing: "1px" }}>{t.countries}</p>
            </div>
          </section>
          <section style={{ padding: "40px 40px 80px", maxWidth: "900px", margin: "0 auto" }}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "24px" }}>
              {[
                { icon: "😂", title: lang === "fr" ? "Humour bienveillant" : "Kind humor", desc: lang === "fr" ? "On se moque un peu, mais on t'aime quand même." : "We tease a bit, but we still love you." },
                { icon: "🎯", title: lang === "fr" ? "Conseils concrets" : "Concrete advice", desc: lang === "fr" ? "Pas du blabla. Des actions à faire aujourd'hui." : "No fluff. Actions you can take today." },
                { icon: "🌍", title: lang === "fr" ? "Adapté FR/LU/CH" : "FR/LU/CH adapted", desc: lang === "fr" ? "Le marché franco-suisse-luxembourgeois a ses codes." : "The French-Swiss-Lux market has its own rules." },
                { icon: "💬", title: lang === "fr" ? "Chat IA 24/7" : "AI Chat 24/7", desc: lang === "fr" ? "Pose tes questions à n'importe quelle heure." : "Ask questions any time of day." },
              ].map((f, i) => (
                <div key={i} style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "10px", padding: "24px", transition: "border-color 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.borderColor = "#ff4500")}
                  onMouseLeave={e => (e.currentTarget.style.borderColor = "#1e1e1e")}>
                  <div style={{ fontSize: "28px", marginBottom: "12px" }}>{f.icon}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700, marginBottom: "8px" }}>{f.title}</div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#666", lineHeight: 1.6 }}>{f.desc}</div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* UPLOAD */}
      {section === "upload" && (
        <section style={{ padding: "60px 40px", maxWidth: "680px", margin: "0 auto" }}>
          <div style={{ marginBottom: "32px" }}>
            <span className="tag">🔥 Roast</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "36px", fontWeight: 700, marginTop: "12px" }}>{t.upload_title}</h2>
            <div className="section-divider"></div>
          </div>
          <div style={{ display: "flex", borderBottom: "1px solid #222", marginBottom: "24px" }}>
            <button className={`tab-btn ${tab === "upload" ? "active" : ""}`} onClick={() => setTab("upload")}>{t.upload_tab}</button>
            <button className={`tab-btn ${tab === "paste" ? "active" : ""}`} onClick={() => setTab("paste")}>{t.paste_tab}</button>
          </div>
          {tab === "upload" ? (
            <div className={`upload-zone ${isDragging ? "dragging" : ""}`}
              onDragOver={e => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              onClick={() => fileRef.current?.click()}>
              <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt" style={{ display: "none" }} onChange={e => e.target.files && handleFile(e.target.files[0])} />
              <div style={{ fontSize: "40px", marginBottom: "12px" }}>📄</div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#888", marginBottom: "8px" }}>{t.upload_drag}</div>
              <button className="btn-secondary" style={{ padding: "8px 20px", fontSize: "13px" }}>{t.upload_btn}</button>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#444", marginTop: "10px" }}>{t.upload_formats}</div>
              {fileName && <div style={{ marginTop: "12px", color: "#ff4500", fontFamily: "'DM Sans', sans-serif", fontSize: "13px" }}>✓ {fileName}</div>}
            </div>
          ) : (
            <textarea placeholder={t.paste_placeholder} value={cvText} onChange={e => setCvText(e.target.value)} style={{ minHeight: "200px" }} />
          )}
          {error && <div style={{ color: "#ef4444", fontFamily: "'DM Sans', sans-serif", fontSize: "14px", marginTop: "12px" }}>{error}</div>}
          <button className="btn-primary" style={{ width: "100%", marginTop: "20px", padding: "16px", fontSize: "16px" }} onClick={handleRoast} disabled={loading}>
            {loading ? <span><span className="flame">🔥</span> {t.roast_loading}</span> : t.roast_btn}
          </button>
        </section>
      )}

      {/* RESULT */}
      {section === "result" && result && (
        <section style={{ padding: "60px 40px", maxWidth: "760px", margin: "0 auto" }}>
          <div style={{ marginBottom: "40px", display: "flex", alignItems: "center", gap: "24px", flexWrap: "wrap" }}>
            <div style={{ width: "120px", height: "120px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", border: `4px solid ${scoreColor(result.score)}` }}>
              <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "28px", fontWeight: 900, color: scoreColor(result.score) }}>{result.score}</span>
              <span style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "11px", color: "#666" }}>/100</span>
            </div>
            <div>
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#666", marginBottom: "4px" }}>{t.result_score}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "22px", fontWeight: 700, color: scoreColor(result.score) }}>{scoreLabel(result.score)}</div>
              {result.verdict && <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#888", marginTop: "6px", fontStyle: "italic" }}>&quot;{result.verdict}&quot;</div>}
            </div>
          </div>
          <div style={{ background: "#111", border: "1px solid #2a1500", borderLeft: "4px solid #ff4500", borderRadius: "8px", padding: "24px", marginBottom: "24px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, marginBottom: "12px" }}>{t.result_roast}</div>
            <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "15px", color: "#ccc", lineHeight: 1.8 }}>{result.roast}</p>
          </div>
          {result.positifs?.length > 0 && (
            <div style={{ background: "#111", border: "1px solid #1a2a1a", borderLeft: "4px solid #22c55e", borderRadius: "8px", padding: "24px", marginBottom: "24px" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, marginBottom: "12px" }}>👍 {lang === "fr" ? "Ce qui fonctionne" : "What works"}</div>
              <ul style={{ listStyle: "none" }}>
                {result.positifs.map((p, i) => (
                  <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#aaa", padding: "6px 0", borderBottom: i < result.positifs.length - 1 ? "1px solid #1e1e1e" : "none", display: "flex", gap: "8px" }}>
                    <span style={{ color: "#22c55e" }}>✓</span> {p}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div style={{ background: "#111", border: "1px solid #1e1e1e", borderRadius: "8px", padding: "24px", marginBottom: "32px" }}>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "18px", fontWeight: 700, marginBottom: "12px" }}>{t.result_advice}</div>
            <ul style={{ listStyle: "none" }}>
              {result.conseils?.map((c, i) => (
                <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#aaa", padding: "8px 0", borderBottom: i < result.conseils.length - 1 ? "1px solid #1e1e1e" : "none", display: "flex", gap: "10px", alignItems: "flex-start" }}>
                  <span style={{ color: "#ff4500", fontWeight: 700, minWidth: "20px" }}>{i + 1}.</span> {c}
                </li>
              ))}
            </ul>
          </div>

          {/* CHAT */}
          <div style={{ background: "#0d0d0d", border: "1px solid #1e1e1e", borderRadius: "12px", overflow: "hidden" }}>
            <div style={{ padding: "16px 20px", borderBottom: "1px solid #1e1e1e", background: "#111" }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "17px", fontWeight: 700 }}>{t.chat_title}</div>
            </div>
            <div style={{ height: "280px", overflowY: "auto", padding: "16px", display: "flex", flexDirection: "column", gap: "12px" }}>
              {chatMessages.map((m, i) => (
                <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start" }}>
                  <div className={m.role === "user" ? "chat-bubble-user" : "chat-bubble-ai"}>{m.content}</div>
                </div>
              ))}
              {chatLoading && (
                <div style={{ display: "flex" }}>
                  <div className="chat-bubble-ai" style={{ color: "#555", fontStyle: "italic" }}>{t.chat_thinking}</div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>
            <div style={{ padding: "12px 16px", borderTop: "1px solid #1e1e1e", display: "flex", gap: "10px" }}>
              <input placeholder={t.chat_placeholder} value={chatInput} onChange={e => setChatInput(e.target.value)} onKeyDown={e => e.key === "Enter" && !e.shiftKey && handleChat()} style={{ flex: 1 }} />
              <button className="btn-primary" style={{ padding: "10px 20px", whiteSpace: "nowrap" }} onClick={handleChat} disabled={chatLoading}>{t.chat_send}</button>
            </div>
          </div>
          <div style={{ display: "flex", gap: "12px", marginTop: "24px", flexWrap: "wrap" }}>
            <button className="btn-secondary" onClick={() => setSection("upload")}>← {lang === "fr" ? "Nouveau roast" : "New roast"}</button>
            <button className="btn-primary" onClick={() => setSection("pricing")}>🚀 {lang === "fr" ? "Passer Pro" : "Go Pro"}</button>
          </div>
        </section>
      )}

      {/* PRICING */}
      {section === "pricing" && (
        <section style={{ padding: "60px 40px", maxWidth: "800px", margin: "0 auto" }}>
          <div style={{ marginBottom: "40px", textAlign: "center" }}>
            <span className="tag">💰 {t.nav_pricing}</span>
            <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "40px", fontWeight: 900, marginTop: "16px" }}>{t.pricing_title}</h2>
            <div style={{ width: "40px", height: "3px", background: "#ff4500", margin: "16px auto" }}></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "24px" }}>
            <div className="pricing-card">
              <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#666", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>{t.pricing_free}</div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: 900, marginBottom: "24px" }}>{t.pricing_free_price}</div>
              <ul style={{ listStyle: "none", marginBottom: "32px" }}>
                {t.pricing_free_features.map((f, i) => (
                  <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#888", padding: "8px 0", borderBottom: "1px solid #1e1e1e", display: "flex", gap: "8px" }}>
                    <span style={{ color: "#22c55e" }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="btn-secondary" style={{ width: "100%" }} onClick={() => setSection("upload")}>{t.pricing_cta_free}</button>
            </div>
            <div className="pricing-card featured">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#ff4500", letterSpacing: "1px", textTransform: "uppercase" }}>{t.pricing_pro}</div>
                <span style={{ background: "#ff4500", color: "white", padding: "2px 10px", borderRadius: "20px", fontSize: "11px", fontFamily: "'DM Sans', sans-serif" }}>Popular</span>
              </div>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "42px", fontWeight: 900, marginBottom: "24px" }}>{t.pricing_pro_price}</div>
              <ul style={{ listStyle: "none", marginBottom: "32px" }}>
                {t.pricing_pro_features.map((f, i) => (
                  <li key={i} style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "14px", color: "#ccc", padding: "8px 0", borderBottom: "1px solid #2a2a2a", display: "flex", gap: "8px" }}>
                    <span style={{ color: "#ff4500" }}>✓</span> {f}
                  </li>
                ))}
              </ul>
              <button className="btn-primary" style={{ width: "100%" }}>{t.pricing_cta_pro}</button>
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer style={{ padding: "40px", borderTop: "1px solid #1a1a1a", textAlign: "center", marginTop: "40px" }}>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "13px", color: "#444" }}>{t.footer_tagline}</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "12px", color: "#333", marginTop: "8px" }}>© 2025 CVRoast</div>
      </footer>
    </div>
  );
}
