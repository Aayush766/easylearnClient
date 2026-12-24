import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  CheckCircle2,
  Clock3,
  GraduationCap,
  Laptop,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Play,
  Rocket,
  Search,
  Star,
  Users,
  Youtube,
  Instagram,
  Facebook,
  Award,
  FolderKanban,
} from "lucide-react";

import { Link, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import useBranding from "../../context/BrandingContext";
import api from "../../services/api";
import "./LandingPage.css";

/* =========================================================
   LANDING PAGE IMAGES
   All images are inside:
   src/public/assets/landing/
   ========================================================= */

import heroVisual from "../../public/assets/landing/hero-visual.png";
import trainerVisual from "../../public/assets/landing/trainer-visual.png";
import logoReference from "../../public/assets/landing/logo-reference.png";

import courseWeb from "../../public/assets/landing/course-web.png";
import courseMarketing from "../../public/assets/landing/course-marketing.png";
import courseDesign from "../../public/assets/landing/course-design.png";
import courseData from "../../public/assets/landing/course-data.png";

import videoWeb from "../../public/assets/landing/video-web.png";
import videoMarketing from "../../public/assets/landing/video-marketing.png";
import videoDesign from "../../public/assets/landing/video-design.png";
import videoData from "../../public/assets/landing/video-data.png";

import avatarPriya from "../../public/assets/landing/avatar-priya.png";
import avatarRahul from "../../public/assets/landing/avatar-rahul.png";
import avatarSneha from "../../public/assets/landing/avatar-sneha.png";

/* =========================================================
   COURSES
   ========================================================= */

const defaultSectionOrder = ["hero", "stats", "courses", "trainer", "videos", "testimonials", "why", "finalCta"];

const courses = [
  {
    category: "Development",
    title: "Full Stack Web Development",
    description:
      "Learn modern web technologies like React, Node.js, MongoDB and build real-world projects.",
    meta: "6 Months",
    rating: "4.8 (320)",
    price: "₹9,999",
    image: courseWeb,
  },
  {
    category: "Marketing",
    title: "Advanced Digital Marketing",
    description:
      "Master SEO, Google Ads, Social Media, Content Marketing and more with live campaigns.",
    meta: "3 Months",
    rating: "4.7 (280)",
    price: "₹7,999",
    image: courseMarketing,
  },
  {
    category: "Design",
    title: "UI/UX Design Masterclass",
    description:
      "Learn UI/UX design with real projects, Figma, user research and portfolio building.",
    meta: "4 Months",
    rating: "4.8 (190)",
    price: "₹8,999",
    image: courseDesign,
  },
  {
    category: "Data Science",
    title: "Data Analytics with Python",
    description:
      "Learn data analysis, visualization, SQL and Python with hands-on projects and case studies.",
    meta: "4 Months",
    rating: "4.6 (240)",
    price: "₹8,999",
    image: courseData,
  },
];

/* =========================================================
   VIDEOS
   ========================================================= */

const videos = [
  [
    "Getting Started with Web Development",
    "12:34",
    videoWeb,
  ],
  [
    "What is Digital Marketing?",
    "08:20",
    videoMarketing,
  ],
  [
    "UI/UX Design Process",
    "10:12",
    videoDesign,
  ],
  [
    "Data Analysis with Python",
    "09:15",
    videoData,
  ],
];

/* =========================================================
   TESTIMONIALS
   ========================================================= */

const testimonials = [
  {
    name: "Priya Sharma",
    course: "Full Stack Web Development",
    avatar: avatarPriya,
    text:
      "The trainers are amazing and the course is very practical. I got placed within 3 months!",
  },
  {
    name: "Rahul Verma",
    course: "Digital Marketing",
    avatar: avatarRahul,
    text:
      "Best learning experience! The live projects helped me gain real-world skills.",
  },
  {
    name: "Sneha Patel",
    course: "UI/UX Design",
    avatar: avatarSneha,
    text:
      "Very well structured course and great support from the team. Highly recommended!",
  },
];

/* =========================================================
   STAT COMPONENT
   ========================================================= */

function Stat({ icon: Icon, value, label, sub, cmsPath }) {
  return (
    <div className="pel-stat" data-cms-path={cmsPath ? JSON.stringify(cmsPath) : undefined} data-cms-kind={cmsPath ? "section" : undefined} data-cms-label={`${label || "Stat"} card`}>
      <span className="pel-stat__icon">
        <Icon size={25} strokeWidth={2.3} />
      </span>

      <div>
        <strong data-cms-path={cmsPath ? JSON.stringify([...cmsPath, "value"]) : undefined} data-cms-kind="text" data-cms-label="Statistic value">{value}</strong>
        <b data-cms-path={cmsPath ? JSON.stringify([...cmsPath, "label"]) : undefined} data-cms-kind="text" data-cms-label="Statistic label">{label}</b>
        <small data-cms-path={cmsPath ? JSON.stringify([...cmsPath, "sub"]) : undefined} data-cms-kind="text" data-cms-label="Statistic supporting text">{sub}</small>
      </div>
    </div>
  );
}

/* =========================================================
   LANDING PAGE
   ========================================================= */

function LandingPage() {
  const location = useLocation();
  const { content: publishedCms } = useBranding();
  const [previewCms, setPreviewCms] = useState(null);
  const [visualEditMode, setVisualEditMode] = useState(false);
  const [selectedVisualPath, setSelectedVisualPath] = useState(null);

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("pelPreview") !== "1" || window.parent === window) return undefined;
    const parentOrigin = params.get("parentOrigin");
    const previewKey = params.get("previewKey");
    if (!parentOrigin || !previewKey) return undefined;

    let targetOrigin;
    try {
      const parentUrl = new URL(parentOrigin);
      if (!["http:", "https:"].includes(parentUrl.protocol)) return undefined;
      targetOrigin = parentUrl.origin;
    } catch {
      return undefined;
    }

    const receivePreview = (event) => {
      if (event.source !== window.parent || event.origin !== targetOrigin || event.data?.key !== previewKey) return;
      if (event.data.type === "PEL_LANDING_PREVIEW_DRAFT" && event.data.content && typeof event.data.content === "object") setPreviewCms(event.data.content);
      if (event.data.type === "PEL_LANDING_PREVIEW_DEFAULT") setPreviewCms({});
      if (event.data.type === "PEL_LANDING_EDITOR_MODE") setVisualEditMode(Boolean(event.data.enabled));
      if (event.data.type === "PEL_LANDING_SELECTED_PATH") setSelectedVisualPath(JSON.stringify(event.data.path || []));
      if (event.data.type === "PEL_LANDING_ELEMENT_UPDATE" && Array.isArray(event.data.path)) setPreviewCms((current) => {
        const next = structuredClone(current || publishedCms || {});
        let target = next;
        for (const key of event.data.path.slice(0, -1)) { if (target[key] == null) target[key] = typeof event.data.path[0] === "number" ? [] : {}; target = target[key]; }
        if (event.data.path.length) target[event.data.path.at(-1)] = event.data.value;
        return next;
      });
      if (event.data.type === "PEL_LANDING_PREVIEW_PUBLISHED") {
        api.get("/api/landing").then((result) => setPreviewCms(result?.content || {})).catch(() => setPreviewCms(null));
      }
    };
    window.addEventListener("message", receivePreview);
    window.parent.postMessage({ type: "PEL_LANDING_PREVIEW_READY", key: previewKey }, targetOrigin);
    return () => window.removeEventListener("message", receivePreview);
  }, [location.search, publishedCms]);

  const cms = previewCms ?? publishedCms;
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("pelPreview") !== "1" || params.get("pelEditor") !== "1" || window.parent === window) return undefined;
    const parentOrigin = params.get("parentOrigin");
    const previewKey = params.get("previewKey");
    if (!parentOrigin || !previewKey) return undefined;
    let targetOrigin;
    try { targetOrigin = new URL(parentOrigin).origin; } catch { return undefined; }
    const selectElement = (event) => {
      if (!visualEditMode) return;
      const element = event.target.closest("[data-cms-path]");
      if (!element) return;
      event.preventDefault(); event.stopPropagation();
      let path;
      try { path = JSON.parse(element.dataset.cmsPath); } catch { return; }
      const value = path.reduce((current, key) => current?.[key], cms);
      setSelectedVisualPath(JSON.stringify(path));
      window.parent.postMessage({ type: "PEL_LANDING_ELEMENT_SELECTED", key: previewKey, path, label: element.dataset.cmsLabel || "Page element", kind: element.dataset.cmsKind || "text", value }, targetOrigin);
    };
    document.addEventListener("click", selectElement, true);
    return () => document.removeEventListener("click", selectElement, true);
  }, [location.search, visualEditMode, cms]);
  useEffect(() => {
    document.body.classList.toggle("pel-visual-edit-mode", visualEditMode);
    document.querySelectorAll("[data-cms-path]").forEach((element) => { element.dataset.cmsSelected = element.dataset.cmsPath === selectedVisualPath ? "true" : "false"; });
    return () => document.body.classList.remove("pel-visual-edit-mode");
  }, [visualEditMode, selectedVisualPath, cms]);
  useEffect(() => {
    if (cms.pageTitle) document.title = cms.pageTitle;
    if (cms.metaDescription) {
      let description = document.querySelector('meta[name="description"]');
      if (!description) { description = document.createElement("meta"); description.name = "description"; document.head.appendChild(description); }
      description.content = cms.metaDescription;
    }
  }, [cms.pageTitle, cms.metaDescription]);
  const visibleCourses = cms.courses?.length ? cms.courses.map((item) => ({ ...item, image: item.image?.url || item.image })) : courses;
  const visibleVideos = cms.videos?.length ? cms.videos.map((item) => ({ ...item, image: item.thumbnail?.url || item.thumbnail || item.image?.url || item.image || videoWeb })) : videos.map(([title, duration, image]) => ({ title, duration, image }));
  const visibleTestimonials = cms.testimonials?.length ? cms.testimonials.map((item) => ({ ...item, avatar: item.avatar?.url || item.avatar || item.image?.url || item.image, text: item.text || item.quote, course: item.course || item.role })) : testimonials;
  const visibleStats = cms.stats?.length ? cms.stats : [{ value: "5,000+", label: "Students Trained", sub: "Growing every day" }, { value: "40+", label: "Courses", sub: "Across in-demand domains" }, { value: "25+", label: "Expert Trainers", sub: "Industry professionals" }, { value: "95%", label: "Completion Rate", sub: "Our learners succeed" }];
  const visibleHeaderNav = cms.headerNav?.length ? cms.headerNav : [{ label: "Home", url: "#top" }, { label: "Courses", url: "#courses" }, { label: "About Us", url: "#about" }, { label: "Success Stories", url: "#stories" }, { label: "Resources", url: "#resources" }, { label: "Contact", url: "#contact" }];
  const visibleHeaderButtons = cms.headerButtons?.length ? cms.headerButtons : [{ label: "Login as Student", url: "/login/student", style: "student" }, { label: "Login as Trainer", url: "/login/trainer", style: "trainer" }, { label: "Enroll Now", url: "/login/student", style: "enroll" }];
  const visibleBenefits = cms.heroBenefits?.length ? cms.heroBenefits : [{ label: "Job Ready Skills" }, { label: "Learn from Experts" }, { label: "Flexible Learning" }, { label: "Lifetime Support" }];
  const visibleWhyItems = cms.whyItems?.length ? cms.whyItems : [];
  const visibleFooterNav = cms.footerNav?.length ? cms.footerNav : [{ label: "Home", url: "#top" }, { label: "About Us", url: "#about" }, { label: "Success Stories", url: "#stories" }, { label: "Resources", url: "#resources" }, { label: "Contact", url: "#contact" }];
  const visibleFooterCourses = cms.footerCourses?.length ? cms.footerCourses : [];
  const visibleSocialLinks = cms.socialLinks?.length ? cms.socialLinks : [];
  const sectionOrder = Array.isArray(cms.sectionOrder) ? cms.sectionOrder : defaultSectionOrder;
  const sectionPosition = key => sectionOrder.indexOf(key) < 0 ? defaultSectionOrder.indexOf(key) : sectionOrder.indexOf(key);
  if (cms.layoutMode === "blocks" && Array.isArray(cms.sections)) return <EditableLanding cms={cms} />;
  return (
    <div className="pel-page" style={{ "--pel-blue": cms.primaryColor || "#0068b7", "--pel-blue-dark": cms.primaryColor || "#00539a", "--pel-orange": cms.accentColor || "#ff7a00", "--pel-orange-2": cms.accentColor || "#ff8a00", "--pel-text": cms.textColor || "#0c1420", "--pel-soft": cms.backgroundColor || "#f5faff" }}>

      {/* =====================================================
          HEADER
          ===================================================== */}

      <header className="pel-header">
        <div className="pel-container pel-header__inner">

          <Link className="pel-brand" to="/">
            {cms.logo?.url ? <img data-cms-path={JSON.stringify(["logo", "url"])} data-cms-kind="image" data-cms-label="Header logo" className="pel-brand__custom-logo" src={cms.logo.url} alt={cms.organization || "Brand"} /> : <span className="pel-brand__mark" data-cms-path={JSON.stringify(["logo", "url"])} data-cms-kind="image" data-cms-label="Header logo">
              <span className="pel-brand__dot" />
              <span className="pel-brand__arc" />
            </span>}

            <span className="pel-brand__copy">
              <strong data-cms-path={JSON.stringify(["brandFirst"])} data-cms-kind="text" data-cms-label="Brand name">{cms.brandFirst || "Prime"}</strong>
              <b data-cms-path={JSON.stringify(["brandSecond"])} data-cms-kind="text" data-cms-label="Brand name second line">{cms.brandSecond || "Easy Learn"}</b>
              <small data-cms-path={JSON.stringify(["organization"])} data-cms-kind="text" data-cms-label="Organization name">{cms.organization || "Training Institute"}</small>
            </span>
          </Link>

          <nav className="pel-nav">
            {visibleHeaderNav.map((item, index) => <a className={index === 0 ? "active" : ""} data-cms-path={JSON.stringify(["headerNav", index, "url"])} data-cms-kind="url" data-cms-label={`Navigation ${index + 1} URL`} href={item.url || "#"} key={`${item.label}-${index}`}><span data-cms-path={JSON.stringify(["headerNav", index, "label"])} data-cms-kind="text" data-cms-label={`Navigation ${index + 1} label`}>{item.label}</span></a>)}
          </nav>

          <div className="pel-header-actions">

            <button
              className="pel-search"
              aria-label="Search"
            >
              <Search size={18} />
            </button>

            {visibleHeaderButtons.map((button, index) => <a key={`${button.style}-${index}`} data-cms-path={JSON.stringify(["headerButtons", index, "url"])} data-cms-kind="url" data-cms-label={`${button.label} URL`} className={button.style === "enroll" ? "pel-enroll" : `pel-login pel-login--${button.style || "student"}`} href={button.url || "/login/student"}><span data-cms-path={JSON.stringify(["headerButtons", index, "label"])} data-cms-kind="text" data-cms-label={`${button.label} text`}>{button.label}</span></a>)}

          </div>

          <button
            className="pel-mobile-menu"
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>

        </div>
      </header>

      <main style={{ display: "flex", flexDirection: "column" }}>

        {/* =====================================================
            HERO
            ===================================================== */}

       <section className="pel-hero" data-section-key="hero" style={{ order: sectionPosition("hero") }} data-cms-path={JSON.stringify(["heroDescription"])} data-cms-kind="textarea" data-cms-label="Hero section description">
  <div className="pel-hero-bg-shape pel-hero-bg-shape--left" />
  <div className="pel-hero-bg-shape pel-hero-bg-shape--main" />
  <div className="pel-hero-bg-shape pel-hero-bg-shape--right" />

  <div className="pel-hero-decoration pel-hero-decoration--top">
    Learn
    <br />
    Practice
    <br />
    Grow
    
  </div>

  <div className="pel-hero-decoration pel-hero-decoration--bottom">
    <span>Keep Learning</span>
    <br />
    <span>Keep Growing!</span>
    <i />
  </div>

  <div className="pel-hero-decoration pel-hero-star">✦</div>

  <div className="pel-container pel-hero__grid">

    {/* =========================
        LEFT CONTENT
       ========================= */}
    <div className="pel-hero__copy">

      <span className="pel-pill" data-cms-path={JSON.stringify(["heroEyebrow"])} data-cms-kind="text" data-cms-label="Hero eyebrow">
        {cms.heroEyebrow || "SKILLS TODAY ? BETTER TOMORROW"}
      </span>

      <h1 data-cms-path={JSON.stringify(["heroTitle"])} data-cms-kind="text" data-cms-label="Hero title">
        {cms.heroTitle || "Learn Skills."}
        <br />
        <span data-cms-path={JSON.stringify(["heroAccent"])} data-cms-kind="text" data-cms-label="Hero accent">
          {cms.heroAccent || "Build Your Future."}
        </span>
      </h1>

      <p data-cms-path={JSON.stringify(["heroDescription"])} data-cms-kind="textarea" data-cms-label="Hero description">{cms.heroDescription || "Practical training, industry-focused learning and real opportunities ? all in one place."}</p>

      <div className="pel-benefits">{visibleBenefits.map((benefit, index) => <span key={`${benefit.label}-${index}`} data-cms-path={JSON.stringify(["heroBenefits", index, "label"])} data-cms-kind="text" data-cms-label={`Hero benefit ${index + 1}`}><CheckCircle2 />{benefit.label}</span>)}</div>

      <div className="pel-hero-actions">

        <a className="pel-btn pel-btn--orange" data-cms-path={JSON.stringify(["heroButtonUrl"])} data-cms-kind="url" data-cms-label="Hero button URL" href={cms.heroButtonUrl || "/login/student"}><span data-cms-path={JSON.stringify(["heroButtonLabel"])} data-cms-kind="text" data-cms-label="Hero button text">{cms.heroButtonLabel || "Explore Courses"}</span><ArrowRight size={17} /></a>

        <a
          className="pel-btn pel-btn--outline"
          data-cms-path={JSON.stringify(["heroSecondaryButtonUrl"])} data-cms-kind="url" data-cms-label="Second hero button URL"
          href={cms.heroSecondaryButtonUrl || "#resources"}
        >
          <span className="pel-play">
            <Play
              size={12}
              fill="currentColor"
            />
          </span>

          <span data-cms-path={JSON.stringify(["heroSecondaryButtonLabel"])} data-cms-kind="text" data-cms-label="Second hero button text">{cms.heroSecondaryButtonLabel || "Watch Introduction"}</span>
        </a>

      </div>

    </div>


    {/* =========================
        RIGHT HERO VISUAL
       ========================= */}
    <div className="pel-hero__visual">

      {/* Main orange shape */}
      <div className="pel-hero-orange-card" />

      {/* Main information card */}
      <div className="pel-hero-main-card" data-cms-path={JSON.stringify(["heroFeatureTitle"])} data-cms-kind="text" data-cms-label="Hero visual card">

        <h3>
          <span data-cms-path={JSON.stringify(["heroFeatureTitle"])} data-cms-kind="text" data-cms-label="Hero visual heading">{cms.heroFeatureTitle || "Real Skills. Real Opportunities."}</span>
        </h3>

        <p>
          <span data-cms-path={JSON.stringify(["heroFeatureDescription"])} data-cms-kind="textarea" data-cms-label="Hero visual description">{cms.heroFeatureDescription || "Learn from industry experts and build a career you love."}</span>
        </p>

      </div>


      {/* Main person */}
      <img
        data-cms-path={JSON.stringify(["heroImage"])} data-cms-kind="image" data-cms-label="Hero image"
        className="pel-hero-person"
        src={cms.heroImage?.url || cms.heroImage || heroVisual}
        alt="Prime Easy Learn training"
      />


      {/* Main play button */}
      <button
        className="pel-hero-play"
        aria-label="Watch introduction"
      >
        <Play
          size={27}
          fill="currentColor"
        />
      </button>


      {/* Trusted learners card */}
      <div className="pel-trusted-card">

        <span className="pel-trusted-star">✦</span>

        <strong>
          Trusted by
          <br />
          <b data-cms-path={JSON.stringify(["trustedLearnerCount"])} data-cms-kind="text" data-cms-label="Trusted learner count">{cms.trustedLearnerCount || "5,000+"}</b>
          <br />
          Learners
        </strong>

        <div className="pel-trusted-avatars">

          <img src={avatarPriya} alt="" />
          <img src={avatarRahul} alt="" />
          <img src={avatarSneha} alt="" />
          <img src={avatarPriya} alt="" />

        </div>

      </div>


      {/* Benefits floating card */}
      <div className="pel-hero-feature-card">

        <div className="pel-hero-feature" data-cms-path={JSON.stringify(["heroVisualFeatures", 0, "label"])} data-cms-kind="text" data-cms-label="Hero feature one">
          <span>
            <Users size={15} />
          </span>
          <b>{cms.heroVisualFeatures?.[0]?.label || "Practical Training"}</b>
        </div>

        <div className="pel-hero-feature" data-cms-path={JSON.stringify(["heroVisualFeatures", 1, "label"])} data-cms-kind="text" data-cms-label="Hero feature two">
          <span>
            <Laptop size={15} />
          </span>
          <b>{cms.heroVisualFeatures?.[1]?.label || "Live Projects"}</b>
        </div>

        <div className="pel-hero-feature" data-cms-path={JSON.stringify(["heroVisualFeatures", 2, "label"])} data-cms-kind="text" data-cms-label="Hero feature three">
          <span>
            <BriefcaseBusiness size={15} />
          </span>
          <b>{cms.heroVisualFeatures?.[2]?.label || "Career Support"}</b>
        </div>

      </div>

    </div>

  </div>
</section>

        {/* =====================================================
            STATS
            ===================================================== */}

        <section className="pel-stats-wrap" data-section-key="stats" style={{ order: sectionPosition("stats") }} data-cms-path={JSON.stringify(["stats"])} data-cms-kind="section" data-cms-label="Statistics section">
          <div className="pel-container pel-stats">
            {visibleStats.map((stat, index) => <Stat key={`${stat.label}-${index}`} cmsPath={["stats", index]} icon={[GraduationCap, BookOpen, Users, BarChart3][index % 4]} value={stat.value} label={stat.label} sub={stat.sub} />)}
          </div>
        </section>

        {/* =====================================================
            COURSES
            ===================================================== */}

        <section
          className="pel-section pel-courses" data-section-key="courses" style={{ order: sectionPosition("courses") }}
          id="courses"
          data-cms-path={JSON.stringify(["courses"])} data-cms-kind="section" data-cms-label="Course section"
        >
          <div className="pel-container">

            <div className="pel-section-head">

              <h2>
                <span data-cms-path={JSON.stringify(["coursesEyebrow"])} data-cms-kind="text" data-cms-label="Course eyebrow">{cms.coursesEyebrow || "Newly Launched"}</span> <span data-cms-path={JSON.stringify(["coursesTitle"])} data-cms-kind="text" data-cms-label="Courses heading">{cms.coursesTitle || "Courses"}</span>
              </h2>

              <a data-cms-path={JSON.stringify(["coursesActionUrl"])} data-cms-kind="url" data-cms-label="View all courses URL" href={cms.coursesActionUrl || "#courses"}>
                <span data-cms-path={JSON.stringify(["coursesActionLabel"])} data-cms-kind="text" data-cms-label="View all courses text">{cms.coursesActionLabel || "View All Courses"}</span>
                <ArrowRight size={15} />
              </a>

            </div>

            <div className="pel-course-grid">

              {visibleCourses.map((course) => (
                <article
                  className="pel-course-card"
                  key={course.title}
                  data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course)])} data-cms-kind="section" data-cms-label={`${course.title || "Course"} card`}
                >

                  <div className="pel-course-image">

                    <img
                      data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "image"])} data-cms-kind="image" data-cms-label="Course image"
                      src={course.image || course.thumbnail?.url || courseWeb}
                      alt={course.title}
                    />

                    <span data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "category"])} data-cms-kind="text" data-cms-label="Course category">
                      {course.category}
                    </span>

                  </div>

                  <div className="pel-course-body">

                    <h3 data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "title"])} data-cms-kind="text" data-cms-label="Course title">
                      {course.title}
                    </h3>

                    <p data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "description"])} data-cms-kind="textarea" data-cms-label="Course description">
                      {course.description}
                    </p>

                    <div className="pel-course-meta">

                      <span data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "meta"])} data-cms-kind="text" data-cms-label="Course duration">
                        <Clock3 size={14} />
                        {course.meta}
                      </span>

                      <span className="rating" data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "rating"])} data-cms-kind="text" data-cms-label="Course rating">
                        <Star
                          size={14}
                          fill="currentColor"
                        />
                        {course.rating}
                      </span>

                      <strong data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "price"])} data-cms-kind="text" data-cms-label="Course price">
                        {course.price}
                      </strong>

                    </div>

                    <a
                      className="pel-course-btn"
                      href={course.url || course.ctaHref || "/login/student"}
                      data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "url"])} data-cms-kind="url" data-cms-label="Course button URL"
                    >
                      <span data-cms-path={JSON.stringify(["courses", visibleCourses.indexOf(course), "ctaText"])} data-cms-kind="text" data-cms-label="Course button text">{course.ctaText || "View Course"}</span>
                      <ArrowRight size={14} />
                    </a>

                  </div>

                </article>
              ))}

            </div>
          </div>
        </section>

        {/* =====================================================
            TRAINER
            ===================================================== */}

        <section
          className="pel-trainer" data-section-key="trainer" style={{ order: sectionPosition("trainer") }}
          id="about"
          data-cms-path={JSON.stringify(["trainerDescription"])} data-cms-kind="textarea" data-cms-label="Trainer section description"
        >
          <div className="pel-container pel-trainer__grid">

            <div className="pel-trainer__image">

              <img
                data-cms-path={JSON.stringify(["trainerImage"])} data-cms-kind="image" data-cms-label="Trainer image"
                src={cms.trainerImage?.url || cms.trainerImage || trainerVisual}
                alt={cms.trainerImageAlt || "Prime Easy Learn trainer"}
              />

            </div>

            <div className="pel-trainer__copy">

              <span className="pel-mini-label" data-cms-path={JSON.stringify(["trainerEyebrow"])} data-cms-kind="text" data-cms-label="Trainer eyebrow">
                {cms.trainerEyebrow || "MEET YOUR TRAINER"}
              </span>

              <h2>
                <span data-cms-path={JSON.stringify(["trainerTitle"])} data-cms-kind="text" data-cms-label="Trainer heading">{cms.trainerTitle || "Learn From"}</span>{" "}
                <span data-cms-path={JSON.stringify(["trainerAccent"])} data-cms-kind="text" data-cms-label="Trainer heading accent">
                  {cms.trainerAccent || "Experience"}
                </span>
              </h2>

              <p data-cms-path={JSON.stringify(["trainerDescription"])} data-cms-kind="textarea" data-cms-label="Trainer description">{cms.trainerDescription || "With years of industry experience and a passion for teaching, our trainer has helped thousands of learners build successful careers in tech and digital skills."}</p>

              <div className="pel-trainer-stats">

                <span>
                  <Clock3 />

                  <b>
                    <span data-cms-path={JSON.stringify(["trainerExperience"])} data-cms-kind="text" data-cms-label="Experience number">{cms.trainerExperience || "8+"}</span>
                    <small>
                      <span data-cms-path={JSON.stringify(["trainerExperienceLabel"])} data-cms-kind="text" data-cms-label="Experience label">{cms.trainerExperienceLabel || "Years of Experience"}</span>
                    </small>
                  </b>
                </span>

                <span>
                  <Users />

                  <b>
                    <span data-cms-path={JSON.stringify(["trainerStudents"])} data-cms-kind="text" data-cms-label="Student count">{cms.trainerStudents || "5,000+"}</span>
                    <small>
                      <span data-cms-path={JSON.stringify(["trainerStudentsLabel"])} data-cms-kind="text" data-cms-label="Student count label">{cms.trainerStudentsLabel || "Students Trained"}</span>
                    </small>
                  </b>
                </span>

                <span>
                  <BriefcaseBusiness />

                  <b>
                    <span data-cms-path={JSON.stringify(["trainerIndustry"])} data-cms-kind="text" data-cms-label="Industry value">{cms.trainerIndustry || "Industry"}</span>
                    <small>
                      <span data-cms-path={JSON.stringify(["trainerIndustryLabel"])} data-cms-kind="text" data-cms-label="Industry label">{cms.trainerIndustryLabel || "Professional"}</span>
                    </small>
                  </b>
                </span>

              </div>

              <a
                className="pel-btn pel-btn--orange"
                href={cms.trainerCtaUrl || "/login/student"}
                data-cms-path={JSON.stringify(["trainerCtaUrl"])} data-cms-kind="url" data-cms-label="Trainer button URL"
              >
                <span data-cms-path={JSON.stringify(["trainerCtaLabel"])} data-cms-kind="text" data-cms-label="Trainer button text">{cms.trainerCtaLabel || "Know More"}</span>
                <ArrowRight size={17} />
              </a>

            </div>

            <div className="pel-quote" data-cms-path={JSON.stringify(["trainerQuote"])} data-cms-kind="textarea" data-cms-label="Trainer quote">

              <span>“</span>

              <p>{cms.trainerQuote || "My goal is to make quality education accessible to everyone and help you achieve your career dreams."}</p>

              <i>
                — Trainer
              </i>

            </div>

          </div>
        </section>

        {/* =====================================================
            VIDEOS
            ===================================================== */}

        <section
          className="pel-section pel-videos" data-section-key="videos" style={{ order: sectionPosition("videos") }}
          id="resources"
          data-cms-path={JSON.stringify(["videos"])} data-cms-kind="section" data-cms-label="Video resources section"
        >
          <div className="pel-container">

            <div className="pel-section-head pel-section-head--video">

              <h2>
                <span data-cms-path={JSON.stringify(["videosTitle"])} data-cms-kind="text" data-cms-label="Video section heading">{cms.videosTitle || "Watch & Learn"}</span>

                <small>
                  <span data-cms-path={JSON.stringify(["videosDescription"])} data-cms-kind="textarea" data-cms-label="Video section description">{cms.videosDescription || "Explore our videos, tutorials and success stories."}</span>
                </small>
              </h2>

              <a href="#resources">
                View More Videos
                <ArrowRight size={15} />
              </a>

            </div>

            <div className="pel-video-grid">

              {visibleVideos.map(
                (video, i) => (
                  <article
                    className={
                      i === 0
                        ? "pel-video pel-video--large"
                        : "pel-video"
                    }
                    key={video.title}
                    data-cms-path={JSON.stringify(["videos", i])} data-cms-kind="section" data-cms-label={`${video.title || "Video"} card`}
                  >

                    <img
                      data-cms-path={JSON.stringify(["videos", i, "thumbnail"])} data-cms-kind="image" data-cms-label="Video thumbnail"
                      src={video.image}
                      alt={video.title}
                    />

                    <div className="pel-video-overlay">

                      {i === 0 && (
                        <strong>
                          <span data-cms-path={JSON.stringify(["videos", i, "title"])} data-cms-kind="text" data-cms-label="Video title">{video.title}</span>
                        </strong>
                      )}

                      <span className="pel-video-play">
                        <Play
                          size={17}
                          fill="currentColor"
                        />
                      </span>

                      <small>
                        <span data-cms-path={JSON.stringify(["videos", i, "duration"])} data-cms-kind="text" data-cms-label="Video duration">{video.duration}</span>
                      </small>

                    </div>

                    {i !== 0 && (
                      <b>
                        <span data-cms-path={JSON.stringify(["videos", i, "title"])} data-cms-kind="text" data-cms-label="Video title">{video.title}</span>
                      </b>
                    )}

                  </article>
                )
              )}

            </div>
          </div>
        </section>

        {/* =====================================================
            STUDENT STORIES
            ===================================================== */}

        <section
          className="pel-section pel-stories" data-section-key="testimonials" style={{ order: sectionPosition("testimonials") }}
          id="stories"
          data-cms-path={JSON.stringify(["testimonials"])} data-cms-kind="section" data-cms-label="Student stories section"
        >
          <div className="pel-container">

            <div className="pel-section-head pel-section-head--stack">

              <div>

                <h2>
                  <span data-cms-path={JSON.stringify(["testimonialsTitle"])} data-cms-kind="text" data-cms-label="Stories heading">{cms.testimonialsTitle || "What Our Students Say"}</span>
                </h2>

                <p>
                  <span data-cms-path={JSON.stringify(["testimonialsDescription"])} data-cms-kind="textarea" data-cms-label="Stories description">{cms.testimonialsDescription || "Real stories. Real growth. Real careers."}</span>
                </p>

              </div>

            </div>

            <div className="pel-testimonials" data-cms-path={JSON.stringify(["testimonials"])} data-cms-kind="section" data-cms-label="Student stories section">

              {visibleTestimonials.map((item) => (
                <article
                  className="pel-testimonial"
                  key={item.name}
                  data-cms-path={JSON.stringify(["testimonials", visibleTestimonials.indexOf(item)])} data-cms-kind="section" data-cms-label={`${item.name || "Student story"} card`}
                >

                  <img
                    data-cms-path={JSON.stringify(["testimonials", visibleTestimonials.indexOf(item), "image"])} data-cms-kind="image" data-cms-label="Student photo"
                    src={item.avatar || avatarPriya}
                    alt={item.name}
                  />

                  <div>

                    <h3 data-cms-path={JSON.stringify(["testimonials", visibleTestimonials.indexOf(item), "name"])} data-cms-kind="text" data-cms-label="Student name">
                      {item.name}
                    </h3>

                    <span data-cms-path={JSON.stringify(["testimonials", visibleTestimonials.indexOf(item), "role"])} data-cms-kind="text" data-cms-label="Course or role">
                      {item.course}
                    </span>

                    <div className="pel-stars">
                      ★★★★★
                    </div>

                    <p data-cms-path={JSON.stringify(["testimonials", visibleTestimonials.indexOf(item), "quote"])} data-cms-kind="textarea" data-cms-label="Student testimonial">
                      “{item.text}”
                    </p>

                  </div>

                  <b className="pel-quote-mark">
                    “
                  </b>

                </article>
              ))}

            </div>

          </div>
        </section>

        {/* =====================================================
            WHY CHOOSE
            ===================================================== */}

        <section
          className="pel-section pel-why" data-section-key="why" style={{ order: sectionPosition("why") }}
          id="why"
          data-cms-path={JSON.stringify(["whyItems"])} data-cms-kind="section" data-cms-label="Why choose section"
        >
          <div className="pel-container">

            <div className="pel-section-head">

              <h2>
                <span data-cms-path={JSON.stringify(["whyEyebrow"])} data-cms-kind="text" data-cms-label="Why section eyebrow">{cms.whyEyebrow || "Why Choose"}</span>{" "}
                <span data-cms-path={JSON.stringify(["whyTitle"])} data-cms-kind="text" data-cms-label="Why section heading">{cms.whyTitle || "Prime Easy Learn?"}</span>
              </h2>

              <a data-cms-path={JSON.stringify(["whyActionUrl"])} data-cms-kind="url" data-cms-label="Why section link URL" href={cms.whyActionUrl || "#contact"}>
                <span data-cms-path={JSON.stringify(["whyActionLabel"])} data-cms-kind="text" data-cms-label="Why section link text">{cms.whyActionLabel || "More Than Learning. A Brighter Future."}</span>
                <ArrowRight size={15} />
              </a>

            </div>

            <div className="pel-why-grid">

              {visibleWhyItems.map((item, index) => { const Icon = [Laptop, FolderKanban, Users, Award, BriefcaseBusiness, Clock3][index % 6]; return <article key={`${item.title}-${index}`} data-cms-path={JSON.stringify(["whyItems", index])} data-cms-kind="section" data-cms-label={`${item.title || "Benefit"} card`}><span><Icon size={23} /></span><div><b data-cms-path={JSON.stringify(["whyItems", index, "title"])} data-cms-kind="text" data-cms-label="Benefit heading">{item.title}</b><small data-cms-path={JSON.stringify(["whyItems", index, "description"])} data-cms-kind="text" data-cms-label="Benefit description">{item.description}</small></div></article>; })}

            </div>
          </div>
        </section>

        {/* =====================================================
            FINAL CTA
            ===================================================== */}

        <section
          className="pel-final-cta" data-section-key="finalCta" style={{ order: sectionPosition("finalCta") }}
          id="contact"
          data-cms-path={JSON.stringify(["finalCtaTitle"])} data-cms-kind="section" data-cms-label="Final call to action section"
        >
          <div className="pel-container">

            <div className="pel-final-rocket">
              <Rocket size={43} />
            </div>

            <div>

              <h2 data-cms-path={JSON.stringify(["finalCtaTitle"])} data-cms-kind="text" data-cms-label="Final call to action heading">
                {cms.finalCtaTitle || "Ready to start learning?"}
              </h2>

              <p data-cms-path={JSON.stringify(["finalCtaDescription"])} data-cms-kind="textarea" data-cms-label="Final call to action text">
                {cms.finalCtaDescription || "Join thousands of learners and take the next step towards your dream career."}
              </p>

            </div>

            <div className="pel-final-actions">

              <a
                className="pel-btn pel-btn--orange"
                href={cms.finalCtaButtonUrl || "/login/student"}
                data-cms-path={JSON.stringify(["finalCtaButtonUrl"])} data-cms-kind="url" data-cms-label="Final button URL"
              >
                <span data-cms-path={JSON.stringify(["finalCtaButtonLabel"])} data-cms-kind="text" data-cms-label="Final button text">{cms.finalCtaButtonLabel || "Browse All Courses"}</span>
                <ArrowRight size={16} />
              </a>

              <a
                className="pel-btn pel-btn--outline"
                href={cms.finalCtaLoginUrl || "/login/student"}
                data-cms-path={JSON.stringify(["finalCtaLoginUrl"])} data-cms-kind="url" data-cms-label="Final login URL"
              >
                <span data-cms-path={JSON.stringify(["finalCtaLoginLabel"])} data-cms-kind="text" data-cms-label="Final login button text">{cms.finalCtaLoginLabel || "Login as Student"}</span>
              </a>

            </div>

            <div className="pel-final-note">
              Your
              <br />
              Future
              <br />
              <span>
                Starts Here!
              </span>
            </div>

          </div>
        </section>

      </main>

      {/* =====================================================
          FOOTER
          ===================================================== */}

      <footer className="pel-footer">

        <div className="pel-container pel-footer__grid">

          <div className="pel-footer-brand">

            <img
              data-cms-path={JSON.stringify(["logo", "url"])} data-cms-kind="image" data-cms-label="Footer logo"
              src={cms.logo?.url || logoReference}
              alt={cms.organization || "Prime Easy Learn"}
            />

            <p data-cms-path={JSON.stringify(["footerBrandDescription"])} data-cms-kind="textarea" data-cms-label="Footer brand description">
              {cms.footerBrandDescription || "Empowering learners with practical skills, expert training and real opportunities."}
            </p>

          </div>

          <div>

            <h4>
              Quick Links
            </h4>

            {visibleFooterNav.map((item, index) => <a href={item.url || "#"} key={`${item.label}-${index}`} data-cms-path={JSON.stringify(["footerNav", index, "url"])} data-cms-kind="url" data-cms-label="Footer navigation URL"><span data-cms-path={JSON.stringify(["footerNav", index, "label"])} data-cms-kind="text" data-cms-label="Footer navigation label">{item.label}</span></a>)}

          </div>

          <div>

            <h4>
              Popular Courses
            </h4>

            {visibleFooterCourses.map((item, index) => <a href={item.url || "#courses"} key={`${item.label}-${index}`} data-cms-path={JSON.stringify(["footerCourses", index, "url"])} data-cms-kind="url" data-cms-label="Footer course URL"><span data-cms-path={JSON.stringify(["footerCourses", index, "label"])} data-cms-kind="text" data-cms-label="Footer course label">{item.label}</span></a>)}

          </div>

          <div>

            <h4>
              Support
            </h4>

            <a href={`mailto:${cms.supportEmail || "help@primeeasylearn.com"}`} data-cms-path={JSON.stringify(["supportEmail"])} data-cms-kind="text" data-cms-label="Support email">
              <Mail size={13} />
              {cms.supportEmail || "help@primeeasylearn.com"}
            </a>

            <a href={`tel:${cms.phone || "+919876543210"}`} data-cms-path={JSON.stringify(["phone"])} data-cms-kind="text" data-cms-label="Support phone">
              <MessageCircle size={13} />
              {cms.phone || "+91 98765 43210"}
            </a>

            <span data-cms-path={JSON.stringify(["address"])} data-cms-kind="text" data-cms-label="Office address">
              <MapPin size={13} />
              {cms.address || "Gaya, Bihar, India"}
            </span>

          </div>

          <div>

            <h4>
              Follow Us
            </h4>

            <div className="pel-socials">

              <a href={cms.socialLinks?.[0]?.url || "#"} data-cms-path={JSON.stringify(["socialLinks", 0, "url"])} data-cms-kind="url" data-cms-label="Facebook URL" aria-label={cms.socialLinks?.[0]?.label || "Facebook"}>
                <Facebook size={17} />
              </a>

              <a href={cms.socialLinks?.[1]?.url || "#"} data-cms-path={JSON.stringify(["socialLinks", 1, "url"])} data-cms-kind="url" data-cms-label="Instagram URL" aria-label={cms.socialLinks?.[1]?.label || "Instagram"}>
                <Instagram size={17} />
              </a>

              <a href={cms.socialLinks?.[2]?.url || "#"} data-cms-path={JSON.stringify(["socialLinks", 2, "url"])} data-cms-kind="url" data-cms-label="YouTube URL" aria-label={cms.socialLinks?.[2]?.label || "YouTube"}>
                <Youtube size={17} />
              </a>

              <a href={cms.socialLinks?.[3]?.url || "#"} data-cms-path={JSON.stringify(["socialLinks", 3, "url"])} data-cms-kind="url" data-cms-label="LinkedIn URL" aria-label={cms.socialLinks?.[3]?.label || "LinkedIn"}>
                <Linkedin size={17} />
              </a>

            </div>

          </div>

        </div>

        <div className="pel-container pel-footer-bottom">

          <span data-cms-path={JSON.stringify(["footerCopyright"])} data-cms-kind="text" data-cms-label="Copyright text">
            © 2026 Prime Easy Learn Training Institute.
            All rights reserved.
          </span>

          <div>{(cms.footerLegalLinks || []).map((item, index) => <span key={`${item.label}-${index}`}><a href={item.url || "#"} data-cms-path={JSON.stringify(["footerLegalLinks", index, "url"])} data-cms-kind="url" data-cms-label="Legal link URL"><span data-cms-path={JSON.stringify(["footerLegalLinks", index, "label"])} data-cms-kind="text" data-cms-label="Legal link label">{item.label}</span></a>{index < cms.footerLegalLinks.length - 1 && <i>|</i>}</span>)}</div>

        </div>

      </footer>

    </div>
  );
}

function EditableLanding({ cms }) {
  const sections = Array.isArray(cms.sections) ? cms.sections : [];
  const headerNav = Array.isArray(cms.headerNav) ? cms.headerNav : sections.filter((section) => section.navLabel || section.title).map((section, index) => ({ label: section.navLabel || section.title, url: `#editable-section-${index}` }));
  const footerLinks = Array.isArray(cms.footerLinks) ? cms.footerLinks : [];
  return <div className="editable-landing" style={{ "--editable-brand": cms.primaryColor || "#1769ff", "--editable-accent": cms.accentColor || "#f59a23", "--editable-bg": cms.backgroundColor || "#f8faff", "--editable-text": cms.textColor || "#172033" }}>
    <header className="editable-landing__header"><a href="#top"><img data-cms-path={JSON.stringify(["logo", "url"])} data-cms-kind="image" data-cms-label="Header logo" src={cms.logo?.url || logoReference} alt={cms.organization || "Brand"} /><b data-cms-path={JSON.stringify(["organization"])} data-cms-kind="text" data-cms-label="Organization name">{cms.organization || "Prime Easy Learn"}</b></a><nav>{headerNav.map((item, index) => <a data-cms-path={JSON.stringify(["headerNav", index, "url"])} data-cms-kind="url" data-cms-label={`Navigation link ${index + 1} URL`} key={`${item.label}-${index}`} href={item.url || "#"}><span data-cms-path={JSON.stringify(["headerNav", index, "label"])} data-cms-kind="text" data-cms-label={`Navigation link ${index + 1} label`}>{item.label}</span></a>)}</nav><a data-cms-path={JSON.stringify(["headerLoginUrl"])} data-cms-kind="url" data-cms-label="Header button URL" href={cms.headerLoginUrl || "/login/student"}><span data-cms-path={JSON.stringify(["headerLoginText"])} data-cms-kind="text" data-cms-label="Header button text">{cms.headerLoginText || "Learner login"}</span></a></header>
    <main id="top">{sections.map((section, index) => {
      const collectionKey = section.source || (section.type === "courses" ? "courses" : section.type === "videos" ? "videos" : section.type === "testimonials" ? "testimonials" : "");
      const sourceItems = collectionKey ? cms[collectionKey] : null;
      const manualItems = Array.isArray(section.items) && section.items.length > 0;
      const items = manualItems ? section.items : Array.isArray(sourceItems) ? sourceItems : [];
      const title = section.title;
      const description = section.description;
      const defaultImages = section.type === "courses" ? [courseWeb, courseMarketing, courseDesign, courseData] : section.type === "videos" ? [videoWeb, videoMarketing, videoDesign, videoData] : section.type === "testimonials" ? [avatarPriya, avatarRahul, avatarSneha] : [];
      const sectionImage = section.image?.url || section.image || (section.type === "hero" ? (cms.heroImage?.url || cms.heroImage || heroVisual) : section.navLabel === "About Us" ? trainerVisual : "");
      const path = ["sections", index];
      return <section data-cms-path={JSON.stringify([...path, "backgroundColor"])} data-cms-kind="color" data-cms-label={`${section.title || section.type || "Section"} background color`} className={`editable-landing__section editable-landing__section--${section.type || "content"}`} style={{ backgroundColor: section.backgroundColor || undefined, color: section.textColor || undefined }} id={section.anchor || `editable-section-${index}`} key={`${section.type}-${index}`}>
      <div className="editable-landing__inner">
        {sectionImage && <img data-cms-path={JSON.stringify([...path, "image"])} data-cms-kind="image" data-cms-label={`${section.title || "Section"} image`} className="editable-landing__image" src={sectionImage} alt={section.imageAlt || ""} />}
        <div className="editable-landing__copy">{section.eyebrow && <span data-cms-path={JSON.stringify([...path, "eyebrow"])} data-cms-kind="text" data-cms-label="Section eyebrow">{section.eyebrow}</span>}{title && <h1 data-cms-path={JSON.stringify([...path, "title"])} data-cms-kind="text" data-cms-label="Section heading">{title}</h1>}{description && <p data-cms-path={JSON.stringify([...path, "description"])} data-cms-kind="textarea" data-cms-label="Section description">{description}</p>}{(section.ctaText || section.buttonLabel) && <a data-cms-path={JSON.stringify([...path, section.ctaText ? "ctaHref" : "buttonUrl"])} data-cms-kind="url" data-cms-label="Button URL" className="editable-landing__cta" href={section.ctaHref || section.buttonUrl || "/login/student"}><span data-cms-path={JSON.stringify([...path, section.ctaText ? "ctaText" : "buttonLabel"])} data-cms-kind="text" data-cms-label="Button text">{section.ctaText || section.buttonLabel}</span></a>}{section.secondaryCtaText && <a data-cms-path={JSON.stringify([...path, "secondaryCtaHref"])} data-cms-kind="url" data-cms-label="Second button URL" className="editable-landing__cta" href={section.secondaryCtaHref || "#"}><span data-cms-path={JSON.stringify([...path, "secondaryCtaText"])} data-cms-kind="text" data-cms-label="Second button text">{section.secondaryCtaText}</span></a>}</div>
        {(section.video || section.mediaUrl) && <video data-cms-path={JSON.stringify([...path, section.video ? "video" : "mediaUrl"])} data-cms-kind="video" data-cms-label="Section video" className="editable-landing__video" src={section.video || section.mediaUrl} poster={section.videoPoster || section.image?.url || section.image} controls preload="metadata" />}
        {items.length > 0 && <div className="editable-landing__items">{items.map((item, itemIndex) => {
          const itemPath = manualItems ? [...path, "items", itemIndex] : [collectionKey, itemIndex];
          const image = item.image?.url || item.image || defaultImages[itemIndex % Math.max(defaultImages.length, 1)];
          return <article key={`${item.title || item.name}-${itemIndex}`} data-cms-path={JSON.stringify(itemPath)} data-cms-kind="section" data-cms-label={`${item.title || item.name || "Card"} card`} style={{ backgroundColor: item.backgroundColor || undefined, color: item.textColor || undefined }}>
            {image && <img data-cms-path={JSON.stringify([...itemPath, "image"])} data-cms-kind="image" data-cms-label="Card image" src={image} alt={item.imageAlt || item.title || item.name || ""} />}
            {(item.video || item.mediaUrl || item.url && section.type === "videos") && <video data-cms-path={JSON.stringify([...itemPath, item.video ? "video" : item.mediaUrl ? "mediaUrl" : "url"])} data-cms-kind="video" data-cms-label="Card video" src={item.video || item.mediaUrl || item.url} poster={item.videoPoster || item.thumbnail?.url || item.thumbnail || image} controls preload="metadata" />}
            {item.category && <small data-cms-path={JSON.stringify([...itemPath, "category"])} data-cms-kind="text" data-cms-label="Category">{item.category}</small>}
            {item.title && <h2 data-cms-path={JSON.stringify([...itemPath, "title"])} data-cms-kind="text" data-cms-label="Card title">{item.title}</h2>}
            {item.name && !item.title && <h2 data-cms-path={JSON.stringify([...itemPath, "name"])} data-cms-kind="text" data-cms-label="Name">{item.name}</h2>}
            {item.description && <p data-cms-path={JSON.stringify([...itemPath, "description"])} data-cms-kind="textarea" data-cms-label="Card description">{item.description}</p>}
            {item.text && <p data-cms-path={JSON.stringify([...itemPath, "text"])} data-cms-kind="textarea" data-cms-label="Card text">{item.text}</p>}
            {item.quote && <p data-cms-path={JSON.stringify([...itemPath, "quote"])} data-cms-kind="textarea" data-cms-label="Testimonial">{item.quote}</p>}
            {item.meta && <small data-cms-path={JSON.stringify([...itemPath, "meta"])} data-cms-kind="text" data-cms-label="Details">{item.meta}</small>}
            {item.duration && <small data-cms-path={JSON.stringify([...itemPath, "duration"])} data-cms-kind="text" data-cms-label="Duration">{item.duration}</small>}
            {item.role && <small data-cms-path={JSON.stringify([...itemPath, "role"])} data-cms-kind="text" data-cms-label="Role">{item.role}</small>}
            {item.rating && <small data-cms-path={JSON.stringify([...itemPath, "rating"])} data-cms-kind="text" data-cms-label="Rating">{item.rating}</small>}
            {item.price && <strong data-cms-path={JSON.stringify([...itemPath, "price"])} data-cms-kind="text" data-cms-label="Price">{item.price}</strong>}
            {(item.ctaText || item.buttonLabel || section.type === "courses") && <a data-cms-path={JSON.stringify([...itemPath, item.ctaText ? "ctaHref" : "url"])} data-cms-kind="url" data-cms-label="Card button URL" className="editable-landing__cta" href={item.ctaHref || item.buttonUrl || item.url || "/login/student"}><span data-cms-path={JSON.stringify([...itemPath, item.ctaText ? "ctaText" : "buttonLabel"])} data-cms-kind="text" data-cms-label="Card button text">{item.ctaText || item.buttonLabel || "View Course"}</span></a>}
          </article>;
        })}</div>}
      </div>
    </section>; })}
    </main>
    <footer className="editable-landing__footer"><span data-cms-path={JSON.stringify(["footerDescription"])} data-cms-kind="text" data-cms-label="Footer text">{cms.footerDescription || cms.organization || "Prime Easy Learn"}</span>{footerLinks.map((item, index) => <a data-cms-path={JSON.stringify(["footerLinks", index, "url"])} data-cms-kind="url" data-cms-label={`Footer link ${index + 1} URL`} key={`${item.label}-${index}`} href={item.url || "#"}><span data-cms-path={JSON.stringify(["footerLinks", index, "label"])} data-cms-kind="text" data-cms-label={`Footer link ${index + 1} label`}>{item.label}</span></a>)}{cms.supportEmail && <a data-cms-path={JSON.stringify(["supportEmail"])} data-cms-kind="text" data-cms-label="Support email" href={`mailto:${cms.supportEmail}`}>{cms.supportEmail}</a>}{cms.phone && <a data-cms-path={JSON.stringify(["phone"])} data-cms-kind="text" data-cms-label="Phone" href={`tel:${cms.phone}`}>{cms.phone}</a>}</footer>
  </div>;
}

export default LandingPage;
