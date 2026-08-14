"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Smooth entrance animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

export default function Portfolio() {
  const [activeProjectModal, setActiveProjectModal] = useState(null);
  const [carouselIndex, setCarouselIndex] = useState(0);

  // Smooth scroll handler with header offset
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -80;
      const y =
        element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  // Top 4 skills
  const skills = [
    {
      id: "01",
      title: "React & Next.js",
      description:
        "Architecting high-performance, SEO-friendly web applications with server-side rendering, dynamic routing, and scalable component state.",
      tags: [
        "App Router",
        "SSR / SSG",
        "Context API",
        "Component Architecture",
        "Performance Optimization",
      ],
    },
    {
      id: "02",
      title: "ERPNext & Frappe",
      description:
        "Implementing and customizing enterprise ERP solutions across core modules (Sales, CRM, HRMS, Accounting) and streamlining operational workflows.",
      tags: [
        "Workflow Mapping",
        "Module Customization",
        "API Integration",
        "Business Analysis",
        "Deployment",
      ],
    },
    {
      id: "03",
      title: "Tailwind CSS & UI Design",
      description:
        "Translating modern UI/UX concepts into clean, pixel-perfect interfaces with mobile-first responsiveness, smooth micro-interactions, and visual harmony.",
      tags: [
        "Responsive Systems",
        "Design Systems",
        "Figma to Code",
        "Accessibility",
        "Micro-animations",
      ],
    },
    {
      id: "04",
      title: "JavaScript & API Integration",
      description:
        "Building resilient client-server connectivity, integrating dynamic REST APIs, asynchronous state management, and robust backend data synchronization.",
      tags: [
        "Async/Await",
        "REST APIs",
        "State Management",
        "Data Processing",
        "Biometric Sync",
      ],
    },
  ];

  // Selected Projects Data
  const projects = [
    {
      id: "yoursub",
      title: "YourSub Platform",
      category: "SUBSCRIPTION MANAGEMENT",
      shortDesc:
        "Led frontend redesign architecting an intuitive interface for utility bill management and subscriptions using Next.js.",
      fullDesc:
        "YourSub is a dynamic subscription web application designed to simplify utility payment workflows. As the lead frontend developer, I architected the application layout from scratch, ensuring seamless user experience, clear hierarchy, and cross-device responsiveness.",
      tags: ["Next.js", "Tailwind CSS", "JavaScript", "REST API"],
      demoUrl: "https://yoursub.vercel.app",
      highlights: [
        "Architected modern responsive user interface using Next.js App Router.",
        "Designed intuitive navigation models for fast bill payments and top-ups.",
        "Integrated dynamic payment and transaction status tracking components.",
      ],
    },
    {
      id: "yoursub-admin",
      title: "YourSub Admin Dashboard",
      category: "ENTERPRISE DASHBOARD",
      shortDesc:
        "Comprehensive administrative dashboard featuring dynamic data visualization, financial charts, and protected routes.",
      fullDesc:
        "Built for back-office operations, the YourSub Admin Dashboard empowers platform managers with real-time analytics, user metrics, and subscription transaction logs in a grid-based desktop view.",
      tags: ["Next.js", "Tailwind CSS", "Data Viz", "Auth Routes"],
      demoUrl: "https://yoursub.vercel.app",
      highlights: [
        "Integrated interactive financial analytics charts and metrics tables.",
        "Implemented protected router middleware and dynamic authentication states.",
        "Optimized responsive layout for large screen desktop efficiency.",
      ],
    },
    {
      id: "cbox",
      title: "Cbox Movie Dashboard",
      category: "ENTERTAINMENT & TMDB API",
      shortDesc:
        "Cinematic movie discovery web application integrated with TMDB API featuring glassmorphism and server-side rendering.",
      fullDesc:
        "Cbox delivers an immersive movie browsing platform powered by real-time TMDB API integration. Built with Next.js dynamic routes, it features blurred backdrop previews, smooth page transitions, and server-side search query handling.",
      tags: ["Next.js", "TMDB API", "Tailwind CSS", "Glassmorphism"],
      demoUrl: "https://cbox-pied.vercel.app",
      highlights: [
        "Implemented dynamic search with dynamic route rendering for fast indexing.",
        "Engineered smooth glassmorphism visual aesthetics and custom backdrop image loaders.",
        "Created optimized lazy-loading components using Next.js Image.",
      ],
    },
    {
      id: "c-store",
      title: "C-Store E-Commerce",
      category: "E-COMMERCE SYSTEM",
      shortDesc:
        "Fully responsive online retail shop featuring global shopping cart state using React Context API and modern checkout flows.",
      fullDesc:
        "C-Store is a modern web application for electronic gadgets equipped with product filtering, dynamic cart management, subtotal calculations, and interactive modal checkout flows.",
      tags: ["React", "Context API", "Tailwind CSS", "Checkout Flow"],
      demoUrl: "https://c-store-puce.vercel.app",
      highlights: [
        "Global shopping cart state engine built using React Context API.",
        "Interactive product catalog grid with instant quantity modifiers.",
        "Smooth multi-step checkout workflow with dynamic success overlays.",
      ],
    },
  ];

  // Carousel Pagination Controls
  const itemsPerPage = 3;
  const maxPages = Math.ceil((projects.length + 1) / itemsPerPage);

  const handlePrevSlide = () => {
    setCarouselIndex((prev) => (prev === 0 ? maxPages - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCarouselIndex((prev) => (prev === maxPages - 1 ? 0 : prev + 1));
  };

  // Combine projects and "Coming Soon" card into slides
  const allCards = [
    ...projects.map((p) => ({ type: "project", data: p })),
    { type: "coming-soon" },
  ];

  const visibleCards = allCards.slice(
    carouselIndex * itemsPerPage,
    carouselIndex * itemsPerPage + itemsPerPage,
  );

  return (
    <div className="bg-[#FAF8F5] text-[#1F2421] font-sans min-h-screen selection:bg-[#2D5A27] selection:text-white">
      {/* ------------------- HEADER / NAVBAR ------------------- */}
      <header className="sticky top-0 z-40 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-[#E2DDD5] px-6 lg:px-16 py-4 transition-all">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Brand Logo */}
          <a
            href="#home"
            onClick={(e) => handleScrollTo(e, "home")}
            className="flex items-center gap-3 group"
          >
            <div className="w-10 h-10 bg-[#2D5A27] text-white font-serif text-xl font-bold rounded-sm flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              A
            </div>
            <div className="flex flex-col">
              <span className="font-serif font-bold text-lg leading-none text-[#1F2421]">
                Olusegun Ayomide
              </span>
              <span className="text-xs tracking-wider text-[#5A635B] uppercase font-medium mt-1">
                Frontend Developer & ERPNext Consultant
              </span>
            </div>
          </a>

          {/* Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-[#4A504B]">
            <a
              href="#home"
              onClick={(e) => handleScrollTo(e, "home")}
              className="hover:text-[#2D5A27] transition-colors"
            >
              Home
            </a>
            <a
              href="#about"
              onClick={(e) => handleScrollTo(e, "about")}
              className="hover:text-[#2D5A27] transition-colors"
            >
              About
            </a>
            <a
              href="#skills"
              onClick={(e) => handleScrollTo(e, "skills")}
              className="hover:text-[#2D5A27] transition-colors"
            >
              Skills
            </a>
            <a
              href="#projects"
              onClick={(e) => handleScrollTo(e, "projects")}
              className="hover:text-[#2D5A27] transition-colors"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => handleScrollTo(e, "contact")}
              className="hover:text-[#2D5A27] transition-colors"
            >
              Contact
            </a>

            <a
              href="/cv.pdf"
              download="Olusegun_Ayomide_CV.pdf"
              className="inline-flex items-center gap-2 border border-[#2D5A27] text-[#2D5A27] px-4 py-2 rounded-full text-xs uppercase tracking-wider font-semibold hover:bg-[#2D5A27] hover:text-white transition-all shadow-sm"
            >
              <span>Download CV</span>
              {/* Native Arrow Down SVG */}
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>
          </nav>
        </div>
      </header>

      {/* ------------------- HERO SECTION ------------------- */}
      <section
        id="home"
        className="px-6 lg:px-16 py-20 lg:py-28 max-w-7xl mx-auto scroll-mt-20"
      >
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          {/* Left Text */}
          <motion.div variants={fadeInUp} className="lg:col-span-7 space-y-6">
            <div className="inline-block text-xs uppercase tracking-widest text-[#2D5A27] font-semibold bg-[#E8F0E6] px-3 py-1 rounded-sm">
              PORTFOLIO — FRONTEND & ERP
            </div>

            <h1 className="text-5xl lg:text-7xl font-serif font-normal text-[#1F2421] leading-tight">
              Olusegun <br />
              <span className="italic text-[#2D5A27]">Ayomide</span>
            </h1>

            <p className="text-xl text-[#4A504B] font-medium tracking-wide">
              Frontend Developer{" "}
              <span className="text-[#2D5A27] font-serif">|</span> ERPNext
              Consultant
            </p>

            <p className="text-lg text-[#5A635B] max-w-xl font-light leading-relaxed">
              I turn UI designs and complex business requirements into
              beautiful, scalable digital web interfaces and seamless ERP
              workflows.
            </p>

            {/* Skill Tags */}
            <div className="flex flex-wrap gap-2 pt-2">
              {[
                "React",
                "Next.js",
                "Tailwind CSS",
                "ERPNext",
                "JavaScript",
              ].map((skill, idx) => (
                <span
                  key={idx}
                  className="bg-[#EFECE6] border border-[#E2DDD5] text-[#3B403C] text-xs font-semibold px-3 py-1.5 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-4 pt-4">
              <a
                href="#projects"
                onClick={(e) => handleScrollTo(e, "projects")}
                className="bg-[#2D5A27] text-white px-6 py-3.5 rounded-full text-sm font-semibold flex items-center gap-2 hover:bg-[#23471F] transition-all shadow-md"
              >
                <span>View projects</span>
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17L17 7M17 7H7M17 7V17"
                  />
                </svg>
              </a>
              <a
                href="#contact"
                onClick={(e) => handleScrollTo(e, "contact")}
                className="border border-[#C2BBB0] text-[#1F2421] px-6 py-3.5 rounded-full text-sm font-semibold hover:border-[#1F2421] transition-all"
              >
                Get in touch
              </a>
            </div>
          </motion.div>

          {/* Right Profile Frame */}
          <motion.div
            variants={fadeInUp}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md aspect-[4/5] rounded-2xl overflow-hidden border border-[#E2DDD5] bg-[#EFECE6] shadow-xl group">
              <img
                src="/Ay.png"
                alt="Olusegun Ayomide"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
              />
              <div className="absolute bottom-4 left-4 right-4 bg-[#FAF8F5]/90 backdrop-blur-sm p-4 rounded-xl border border-[#E2DDD5] flex justify-between items-center">
                <div>
                  <p className="text-xs uppercase tracking-wider text-[#5A635B]">
                    Based in
                  </p>
                  <p className="text-sm font-semibold text-[#1F2421]">
                    Lagos, Nigeria
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs uppercase tracking-wider text-[#5A635B]">
                    Status
                  </p>
                  <p className="text-sm font-semibold text-[#2D5A27] flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-[#2D5A27] animate-ping"></span>{" "}
                    Available
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------- ABOUT SECTION ------------------- */}
      <section
        id="about"
        className="px-6 lg:px-16 py-20 bg-[#F4F1EA] border-y border-[#E2DDD5] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
          >
            {/* Left Box Wireframe */}
            <motion.div variants={fadeInUp} className="lg:col-span-5">
              <div className="bg-[#FAF8F5] border border-[#E2DDD5] p-6 rounded-2xl shadow-sm space-y-4">
                <div className="flex justify-between items-center border-b border-[#E2DDD5] pb-3">
                  <div className="flex gap-1.5">
                    <span className="w-3 h-3 rounded-full bg-[#E57373]"></span>
                    <span className="w-3 h-3 rounded-full bg-[#FFB74D]"></span>
                    <span className="w-3 h-3 rounded-full bg-[#81C784]"></span>
                  </div>
                  <span className="text-xs font-mono text-[#5A635B]">
                    yoursub-preview.app
                  </span>
                </div>

                {/* YOURSUB REAL PRODUCTION CODE SNIPPET */}
                <div className="bg-[#1E1E1E] text-[#D4D4D4] rounded-xl p-4 font-mono text-xs shadow-md border border-[#333] space-y-3">
                  {/* Code Header */}
                  <div className="flex justify-between items-center border-b border-[#333] pb-2 text-[11px] text-[#858585]">
                    <div className="flex gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F56]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E]"></span>
                      <span className="w-2.5 h-2.5 rounded-full bg-[#27C93F]"></span>
                    </div>
                    <span>History.jsx — YourSub</span>
                  </div>

                  {/* Terminal / Code Body */}
                  <div className="space-y-1 text-[11px] font-mono leading-relaxed overflow-x-auto pt-1">
                    <p>
                      <span className="text-[#569CD6]">useEffect</span>(() =&gt;
                      &#123;
                    </p>
                    <p className="pl-3">
                      <span className="text-[#569CD6]">async function</span>{" "}
                      <span className="text-[#DCDCAA]">fetchHistory</span>()
                      &#123;
                    </p>
                    <p className="pl-6 text-[#6A9955]">
                      // Fetch wallet top-ups & billing purchases
                    </p>
                    <p className="pl-6">
                      <span className="text-[#C586C0]">if</span> (activeTab ==={" "}
                      <span className="text-[#CE9178]">'Funds'</span>) &#123;
                    </p>
                    <p className="pl-9">
                      <span className="text-[#569CD6]">const</span> res ={" "}
                      <span className="text-[#C586C0]">await</span>{" "}
                      <span className="text-[#DCDCAA]">
                        getTransactionHistory
                      </span>
                      (50, 0);
                    </p>
                    <p className="pl-9">
                      <span className="text-[#C586C0]">if</span> (!res.error){" "}
                      <span className="text-[#DCDCAA]">setTransactions</span>
                      (res.data?.top_ups);
                    </p>
                    <p className="pl-6">
                      &#125; <span className="text-[#C586C0]">else</span> &#123;
                    </p>
                    <p className="pl-9">
                      <span className="text-[#569CD6]">const</span> res ={" "}
                      <span className="text-[#C586C0]">await</span>{" "}
                      <span className="text-[#DCDCAA]">
                        getBillingPurchases
                      </span>
                      (100, 0);
                    </p>
                    <p className="pl-9">
                      <span className="text-[#C586C0]">if</span> (!res.error){" "}
                      <span className="text-[#DCDCAA]">setTransactions</span>
                      (res.data?.purchases);
                    </p>
                    <p className="pl-6">&#125;</p>
                    <p className="pl-3">&#125;</p>
                    <p className="pl-3">
                      <span className="text-[#DCDCAA]">fetchHistory</span>();
                    </p>
                    <p>&#125;, [activeTab]);</p>
                  </div>

                  {/* Status Footer */}
                  <div className="pt-2 border-t border-[#333] flex justify-between items-center text-[10px] text-[#4EC9B0]">
                    <span className="flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#4EC9B0] animate-pulse"></span>{" "}
                      YourSub Production Logic
                    </span>
                    <span className="text-[#858585]">React Async Hooks</span>
                  </div>
                </div>

                <div className="p-3 bg-[#E8F0E6] rounded-lg border border-[#D0E2CC] flex items-center gap-3">
                  <div className="w-6 h-6 rounded bg-[#2D5A27] text-white flex items-center justify-center text-[10px] font-bold">
                    ERP
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#1F2421]">
                      ERPNext & Frontend Integration
                    </p>
                    <p className="text-[11px] text-[#4A504B]">
                      Bridging modular enterprise data with client dashboards.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Right Text */}
            <motion.div variants={fadeInUp} className="lg:col-span-7 space-y-6">
              <div className="text-xs uppercase tracking-widest text-[#2D5A27] font-semibold">
                ABOUT / 02
              </div>
              <h2 className="text-3xl lg:text-5xl font-serif text-[#1F2421]">
                Bridging UI designs with scalable business solutions.
              </h2>

              <p className="text-base text-[#4A504B] leading-relaxed">
                My background sits at the intersection of modern frontend
                development, structured software engineering, and ERP enterprise
                business solutions.
              </p>

              <p className="text-sm text-[#5A635B] leading-relaxed">
                As a Computer Science Education graduate from the University of
                Ilorin, I combine technical engineering with clear
                communication. Currently, I work as a Frontend Developer at
                BuildON, crafting responsive web applications with React and
                Next.js, while simultaneously serving as an ERPNext Consultant
                at International Data Management Services LTD, implementing
                enterprise workflows across Sales, CRM, HRMS, and Accounting
                modules.
              </p>

              <div className="bg-[#2D5A27] text-white p-6 rounded-xl space-y-2">
                <div className="text-xs uppercase tracking-wider text-[#A3D99B] font-semibold">
                  DEGREE & EDUCATION
                </div>
                <h3 className="text-lg font-serif">
                  Bachelor of Science in Computer Science Education
                </h3>
                <p className="text-xs text-[#E2DDD5]">
                  University of Ilorin, Nigeria (2024)
                </p>
                <p className="text-xs text-[#E8F0E6] pt-1">
                  Built a strong foundation in computer systems, technical
                  problem solving, software algorithms, and practical web
                  delivery.
                </p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ------------------- SKILLS SECTION ------------------- */}
      <section
        id="skills"
        className="px-6 lg:px-16 py-20 max-w-7xl mx-auto scroll-mt-20"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
          className="space-y-12"
        >
          <div>
            <div className="text-xs uppercase tracking-widest text-[#2D5A27] font-semibold mb-2">
              CAPABILITIES / 03
            </div>
            <h2 className="text-3xl lg:text-5xl font-serif text-[#1F2421]">
              The toolkit behind the build.
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                variants={fadeInUp}
                className="bg-[#FAF8F5] border border-[#E2DDD5] p-8 rounded-2xl relative hover:border-[#2D5A27] transition-all group hover:shadow-md"
              >
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-serif text-[#1F2421] group-hover:text-[#2D5A27] transition-colors">
                    {skill.title}
                  </h3>
                  <span className="text-xs font-mono text-[#A39B8E]">
                    {skill.id}
                  </span>
                </div>

                <p className="text-sm text-[#5A635B] leading-relaxed mb-6">
                  {skill.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {skill.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="bg-[#F4F1EA] text-[#4A504B] text-xs px-3 py-1 rounded-full border border-[#E2DDD5]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* ------------------- PROJECTS SECTION (CAROUSEL) ------------------- */}
      <section
        id="projects"
        className="px-6 lg:px-16 py-20 bg-[#F4F1EA] border-y border-[#E2DDD5] scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col md:flex-row justify-between md:items-end gap-6">
            <div>
              <div className="text-xs uppercase tracking-widest text-[#2D5A27] font-semibold mb-2">
                SELECTED WORK / 04
              </div>
              <h2 className="text-3xl lg:text-5xl font-serif text-[#1F2421]">
                Featured Projects.
              </h2>
              <p className="text-sm text-[#5A635B] mt-2">
                Translating modern concepts into functional web platforms. Click
                any card for detailed views.
              </p>
            </div>

            {/* Carousel Controls */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-mono text-[#5A635B] mr-2">
                0{carouselIndex + 1} / 0{maxPages}
              </span>
              <button
                onClick={handlePrevSlide}
                className="w-10 h-10 rounded-full border border-[#C2BBB0] flex items-center justify-center hover:bg-[#2D5A27] hover:text-white hover:border-[#2D5A27] transition-all"
                aria-label="Previous Slide"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={handleNextSlide}
                className="w-10 h-10 rounded-full border border-[#C2BBB0] flex items-center justify-center hover:bg-[#2D5A27] hover:text-white hover:border-[#2D5A27] transition-all"
                aria-label="Next Slide"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Carousel Cards */}
          <div className="relative min-h-[360px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={carouselIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.4 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleCards.map((item) => {
                  if (item.type === "project") {
                    const project = item.data;
                    return (
                      <div
                        key={project.id}
                        className="bg-[#FAF8F5] border border-[#E2DDD5] rounded-2xl p-6 flex flex-col justify-between hover:border-[#2D5A27] hover:shadow-lg transition-all"
                      >
                        <div>
                          <div className="text-[10px] tracking-widest uppercase text-[#2D5A27] font-bold mb-2">
                            {project.category}
                          </div>
                          <h3 className="text-2xl font-serif text-[#1F2421] mb-3">
                            {project.title}
                          </h3>
                          <p className="text-xs text-[#5A635B] leading-relaxed mb-6">
                            {project.shortDesc}
                          </p>
                        </div>

                        <div>
                          <div className="flex flex-wrap gap-1.5 mb-6">
                            {project.tags.map((t, i) => (
                              <span
                                key={i}
                                className="text-[10px] bg-[#EFECE6] text-[#4A504B] px-2.5 py-1 rounded-sm"
                              >
                                {t}
                              </span>
                            ))}
                          </div>

                          <div className="flex items-center justify-between border-t border-[#E2DDD5] pt-4">
                            <button
                              onClick={() => setActiveProjectModal(project)}
                              className="text-xs font-semibold text-[#1F2421] hover:text-[#2D5A27] flex items-center gap-1"
                            >
                              <span>View Details</span>
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M7 17L17 7M17 7H7M17 7V17"
                                />
                              </svg>
                            </button>

                            <a
                              href={project.demoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs text-[#2D5A27] flex items-center gap-1 font-semibold"
                            >
                              <span>Live Demo</span>
                              <svg
                                className="w-3.5 h-3.5"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth="2"
                                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                                />
                              </svg>
                            </a>
                          </div>
                        </div>
                      </div>
                    );
                  } else {
                    return (
                      <div
                        key="coming-soon"
                        className="bg-transparent border-2 border-dashed border-[#C2BBB0] rounded-2xl p-8 flex flex-col justify-center items-center text-center"
                      >
                        <div className="w-12 h-12 rounded-full bg-[#E8F0E6] text-[#2D5A27] font-mono text-xl font-bold flex items-center justify-center mb-4">
                          +
                        </div>
                        <h3 className="text-xl font-serif text-[#1F2421] mb-2">
                          More Projects Coming Soon
                        </h3>
                        <p className="text-xs text-[#5A635B] max-w-xs">
                          Currently building custom ERPNext modules and
                          full-stack applications.
                        </p>
                      </div>
                    );
                  }
                })}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ------------------- CONTACT SECTION ------------------- */}
      <section
        id="contact"
        className="px-6 lg:px-16 py-20 max-w-7xl mx-auto scroll-mt-20"
      >
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center"
        >
          <motion.div variants={fadeInUp} className="lg:col-span-6 space-y-4">
            <div className="text-xs uppercase tracking-widest text-[#2D5A27] font-semibold">
              CONTACT / 05
            </div>
            <h2 className="text-4xl lg:text-6xl font-serif text-[#1F2421] leading-tight">
              Let’s help bring your designs or business needs to reality.
            </h2>
            <p className="text-sm text-[#5A635B] max-w-md">
              Open to frontend engineering roles, ERPNext implementation
              consulting, and dynamic web application collaborations.
            </p>
          </motion.div>

          <motion.div variants={fadeInUp} className="lg:col-span-6 space-y-4">
            <div className="divide-y divide-[#E2DDD5] border-y border-[#E2DDD5]">
              <a
                href="mailto:ayomidejohn82@gmail.com"
                className="py-4 flex justify-between items-center group hover:pl-2 transition-all"
              >
                <div>
                  <p className="text-[10px] uppercase text-[#A39B8E] tracking-wider">
                    EMAIL
                  </p>
                  <p className="text-lg font-serif text-[#1F2421] group-hover:text-[#2D5A27]">
                    ayomidejohn82@gmail.com
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-[#A39B8E] group-hover:text-[#2D5A27]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17L17 7M17 7H7M17 7V17"
                  />
                </svg>
              </a>

              <a
                href="tel:+2348169762813"
                className="py-4 flex justify-between items-center group hover:pl-2 transition-all"
              >
                <div>
                  <p className="text-[10px] uppercase text-[#A39B8E] tracking-wider">
                    PHONE
                  </p>
                  <p className="text-lg font-serif text-[#1F2421] group-hover:text-[#2D5A27]">
                    +234 816 976 2813
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-[#A39B8E] group-hover:text-[#2D5A27]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17L17 7M17 7H7M17 7V17"
                  />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/in/ayomide-john-3012122a7"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex justify-between items-center group hover:pl-2 transition-all"
              >
                <div>
                  <p className="text-[10px] uppercase text-[#A39B8E] tracking-wider">
                    LINKEDIN
                  </p>
                  <p className="text-lg font-serif text-[#1F2421] group-hover:text-[#2D5A27]">
                    linkedin.com/in/ayomide-john
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-[#A39B8E] group-hover:text-[#2D5A27]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17L17 7M17 7H7M17 7V17"
                  />
                </svg>
              </a>

              <a
                href="https://github.com/Casperisdname"
                target="_blank"
                rel="noopener noreferrer"
                className="py-4 flex justify-between items-center group hover:pl-2 transition-all"
              >
                <div>
                  <p className="text-[10px] uppercase text-[#A39B8E] tracking-wider">
                    GITHUB
                  </p>
                  <p className="text-lg font-serif text-[#1F2421] group-hover:text-[#2D5A27]">
                    github.com/Casperisdname
                  </p>
                </div>
                <svg
                  className="w-5 h-5 text-[#A39B8E] group-hover:text-[#2D5A27]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M7 17L17 7M17 7H7M17 7V17"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* ------------------- FOOTER ------------------- */}
      <footer className="border-t border-[#E2DDD5] px-6 lg:px-16 py-8 bg-[#F4F1EA]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-[#5A635B]">
          <div>
            <span className="font-serif font-bold text-[#1F2421]">
              Olusegun Ayomide
            </span>{" "}
            — Frontend Developer & ERPNext Consultant
          </div>
          <div className="flex gap-6">
            <a
              href="https://www.linkedin.com/in/ayomide-john-3012122a7"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2D5A27]"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#2D5A27]"
            >
              GitHub
            </a>
          </div>
          <div>© 2026 — ALL RIGHTS RESERVED</div>
        </div>
      </footer>

      {/* ------------------- PROJECT DETAIL MODAL ------------------- */}
      <AnimatePresence>
        {activeProjectModal && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#FAF8F5] border border-[#E2DDD5] w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl p-8 relative shadow-2xl"
            >
              <button
                onClick={() => setActiveProjectModal(null)}
                className="absolute top-6 right-6 text-[#5A635B] hover:text-[#1F2421] w-8 h-8 flex items-center justify-center bg-[#EFECE6] rounded-full transition-colors font-bold text-sm"
              >
                ✕
              </button>

              <div className="text-xs uppercase tracking-widest text-[#2D5A27] font-semibold mb-2">
                {activeProjectModal.category}
              </div>

              <h2 className="text-3xl font-serif text-[#1F2421] mb-4">
                {activeProjectModal.title}
              </h2>

              <p className="text-sm text-[#4A504B] leading-relaxed mb-6">
                {activeProjectModal.fullDesc}
              </p>

              <div className="mb-6 space-y-2">
                <h4 className="text-xs font-semibold text-[#1F2421] uppercase tracking-wider">
                  Key Technical Accomplishments
                </h4>
                <ul className="list-disc list-inside text-xs text-[#5A635B] space-y-1">
                  {activeProjectModal.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2 mb-8">
                {activeProjectModal.tags.map((t, idx) => (
                  <span
                    key={idx}
                    className="text-xs bg-[#E8F0E6] text-[#2D5A27] font-semibold px-3 py-1 rounded-full"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex gap-4 border-t border-[#E2DDD5] pt-6">
                <a
                  href={activeProjectModal.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#2D5A27] text-white text-xs font-semibold px-6 py-3 rounded-full flex items-center gap-2 hover:bg-[#23471F]"
                >
                  <span>Launch Live Application</span>
                  <svg
                    className="w-3.5 h-3.5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                    />
                  </svg>
                </a>
                <button
                  onClick={() => setActiveProjectModal(null)}
                  className="border border-[#C2BBB0] text-[#1F2421] text-xs font-semibold px-6 py-3 rounded-full hover:border-[#1F2421]"
                >
                  Close Case Study
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
