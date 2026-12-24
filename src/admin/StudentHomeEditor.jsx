import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowUp, Eye, GripVertical, Plus, Save, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import api from "../services/api";
import "./StudentHomeEditor.css";

const defaults = {
  heroTitle: "Keep pushing boundaries. Code. Design. Conquer.", heroEyebrow: "Pro Learner Mode",
  heroQuote: "Discipline today creates opportunities tomorrow.", heroImage: "/assets/student/hero-student.png",
  bannerTitle: "Small daily wins build massive results.", bannerText: "Keep grinding, your future self will thank you.",
  bannerImage: "/assets/student/bottom-banner.png", footerText: "© 2026 Prime Easy Learn Training Institute. All rights reserved.",
  footerLinks: [{ label: "Privacy", url: "/privacy" }, { label: "Terms", url: "/terms" }, { label: "Help", url: "/student/support" }],
  sections: ["hero", "stats", "courses", "progress", "achievement", "quickLinks", "banner", "streak"],
};
const labels = { hero: "Welcome banner", stats: "Learning statistics", courses: "My courses", progress: "My analytics", achievement: "Achievement", quickLinks: "Quick actions", banner: "Bottom banner", streak: "Learning streak" };
const safeHref = (value) => typeof value === "string" && (value.startsWith("/") && !value.startsWith("//") || /^https:\/\//i.test(value)) ? value : "#";

export default function StudentHomeEditor() {
  const [content, setContent] = useState(defaults);
  const [status, setStatus] = useState("PUBLISHED");
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [dragged, setDragged] = useState(null);

  useEffect(() => {
    let active = true;
    api.get("/api/student-home/manage").then((result) => {
      if (!active) return;
      setContent({ ...defaults, ...(result?.draftContent || result?.content || {}) });
      setStatus(result?.status || "PUBLISHED");
    }).catch((err) => active && setError(err.message || "Could not load the student home."))
      .finally(() => active && setLoading(false));
    return () => { active = false; };
  }, []);

  const set = (key, value) => setContent((old) => ({ ...old, [key]: value }));
  const move = (from, to) => setContent((old) => {
    if (to < 0 || to >= old.sections.length) return old;
    const sections = [...old.sections];
    const [item] = sections.splice(from, 1);
    sections.splice(to, 0, item);
    return { ...old, sections };
  });
  const save = async (action) => {
    setBusy(true); setError(""); setNotice("");
    try {
      const result = await api.put("/api/student-home", { content, action });
      setStatus(result?.status || (action === "publish" ? "PUBLISHED" : "DRAFT"));
      setNotice(action === "publish" ? "Student home published." : "Draft saved. Students still see the published version.");
    } catch (err) { setError(err.message || "Could not save the student home."); }
    finally { setBusy(false); }
  };

  if (loading) return <main className="home-editor-loading">Loading student home editor…</main>;
  return <main className="home-editor">
    <header className="home-editor-head">
      <div><Link to="/student" className="home-editor-back"><ArrowLeft size={15} /> Student portal</Link><p>SUPER ADMIN · STUDENT EXPERIENCE</p><h1>Student home editor</h1><span>Edit the dashboard content and preview changes as you make them.</span></div>
      <div className="home-editor-actions"><span className={`home-editor-status ${status.toLowerCase()}`}>{status === "DRAFT" ? "Draft changes" : "Published"}</span><button disabled={busy} onClick={() => save("save-draft")}><Save size={16} /> Save draft</button><button className="publish" disabled={busy} onClick={() => save("publish")}><Save size={16} /> {busy ? "Saving…" : "Publish"}</button></div>
    </header>
    {(notice || error) && <div role="status" className={error ? "home-editor-message error" : "home-editor-message"}>{error || notice}</div>}
    <div className="home-editor-layout">
      <section className="home-editor-controls">
        <article className="home-editor-card"><h2>Welcome banner</h2><label>Small heading<input value={content.heroEyebrow || ""} onChange={(e) => set("heroEyebrow", e.target.value)} /></label><label>Main heading<input value={content.heroTitle || ""} onChange={(e) => set("heroTitle", e.target.value)} /></label><label>Quote or supporting text<textarea rows="2" value={content.heroQuote || ""} onChange={(e) => set("heroQuote", e.target.value)} /></label><label>Image URL<input value={content.heroImage || ""} onChange={(e) => set("heroImage", e.target.value)} placeholder="/assets/... or https://…" /></label></article>
        <article className="home-editor-card"><h2>Bottom banner</h2><label>Heading<input value={content.bannerTitle || ""} onChange={(e) => set("bannerTitle", e.target.value)} /></label><label>Text<input value={content.bannerText || ""} onChange={(e) => set("bannerText", e.target.value)} /></label><label>Image URL<input value={content.bannerImage || ""} onChange={(e) => set("bannerImage", e.target.value)} /></label></article>
        <article className="home-editor-card"><div className="home-editor-card-head"><div><h2>Page sections</h2><p>Drag sections to change their order. Use the arrows for precise placement.</p></div></div><div className="home-section-list">{content.sections.map((section, index) => <div key={`${section}-${index}`} draggable onDragStart={() => setDragged(index)} onDragOver={(e) => e.preventDefault()} onDrop={() => { if (dragged !== null) move(dragged, index); setDragged(null); }} className={dragged === index ? "dragging" : ""}><GripVertical size={17} /><b>{labels[section] || section}</b><button aria-label="Move up" disabled={!index} onClick={() => move(index, index - 1)}><ArrowUp size={15} /></button><button aria-label="Move down" disabled={index === content.sections.length - 1} onClick={() => move(index, index + 1)}><ArrowDown size={15} /></button><button aria-label="Remove section" onClick={() => set("sections", content.sections.filter((_, i) => i !== index))}><Trash2 size={15} /></button></div>)}
          <label className="home-add-section">Add section<select value="" onChange={(e) => e.target.value && set("sections", [...content.sections, e.target.value])}><option value="">Choose…</option>{Object.entries(labels).filter(([key]) => !content.sections.includes(key)).map(([key, label]) => <option value={key} key={key}>{label}</option>)}</select></label>
        </div></article>
        <article className="home-editor-card"><div className="home-editor-card-head"><div><h2>Footer links</h2><p>Each label opens the URL entered here.</p></div><button onClick={() => set("footerLinks", [...content.footerLinks, { label: "New link", url: "/" }])}><Plus size={15} /> Add link</button></div>{content.footerLinks.map((item, index) => <div className="home-link-row" key={index}><label>Button text<input value={item.label || ""} onChange={(e) => set("footerLinks", content.footerLinks.map((link, i) => i === index ? { ...link, label: e.target.value } : link))} /></label><label>URL<input value={item.url || ""} onChange={(e) => set("footerLinks", content.footerLinks.map((link, i) => i === index ? { ...link, url: e.target.value } : link))} /></label><button aria-label="Delete link" onClick={() => set("footerLinks", content.footerLinks.filter((_, i) => i !== index))}><Trash2 size={15} /></button></div>)}<label>Footer text<input value={content.footerText || ""} onChange={(e) => set("footerText", e.target.value)} /></label></article>
      </section>
      <aside className="home-live-preview"><div className="home-preview-label"><span><Eye size={16} /> Live preview</span><small>Sample learner view</small></div><div className="home-preview-page">{content.sections.map((section, index) => <section key={`${section}-${index}`} className={`home-preview-block ${section}`}>
        {section === "hero" && <><div><small>{content.heroEyebrow}</small><h2>Good day, Alex 👋</h2><h3>{content.heroTitle}</h3><p>{content.heroQuote}</p></div>{content.heroImage && <img src={content.heroImage} alt="Welcome banner" />}</>}
        {section === "stats" && <div className="home-preview-stats">{[["04", "Enrolled courses"], ["12", "Lessons done"], ["08", "Hours learned"], ["01", "Certificates"]].map(([value, label]) => <div key={label}><b>{value}</b><small>{label}</small></div>)}</div>}
        {section === "courses" && <><h3>My Courses</h3><div className="home-preview-course"><span>Course image</span><b>Full Stack Development</b><small>Continue learning →</small></div></>}
        {section === "progress" && <><h3>My Analytics</h3><p>Lessons completed · Assessments · Average score · Time spent</p></>}
        {section === "achievement" && <><h3>Latest Achievement</h3><p>Complete an enrolled course to earn your first certificate.</p></>}
        {section === "quickLinks" && <><h3>Quick Actions</h3><div className="home-preview-buttons">{[["Assessments", "/student/assessments"], ["My Courses", "/student/courses"], ["Certificates", "/student/certificates"], ["Attendance", "/student/attendance"], ["Support", "/student/support"]].map(([label, url]) => <a href={safeHref(url)} key={label}>{label} ↗</a>)}</div></>}
        {section === "banner" && <><img src={content.bannerImage} alt="" /><div><h3>{content.bannerTitle}</h3><p>{content.bannerText}</p></div></>}
        {section === "streak" && <><h3>Learning Streak</h3><p>3 day streak · Consistency builds mastery.</p></>}
      </section>)}<footer><span>{content.footerText}</span><div>{content.footerLinks.map((link, index) => <a href={safeHref(link.url)} key={`${link.label}-${index}`}>{link.label}</a>)}</div></footer></div></aside>
    </div>
  </main>;
}
