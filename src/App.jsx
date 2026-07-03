import { useState } from "react";
import "./App.css";

const content = {
  en: {
    nav: {
      about: "About",
      experience: "Experience",
      skills: "Skills",
      projects: "Projects",
      resume: "Resume",
      contact: "Contact",
    },
    hero: {
      label: "Personal Portfolio",
      name: "Abdelsalam Ismail Osman",
      title: "Travel Agent | Software Engineering & AI Student",
      status: [
        "Based in Canada",
        "Open to internship, junior developer, software, AI, and technology opportunities.",
      ],
      description:
        "I bring together travel industry experience, software engineering studies, and artificial intelligence learning to build practical and user-focused digital solutions.",
      primaryButton: "View Experience",
      secondaryButton: "GitHub Profile",
    },
    highlights: [
      "Travel Industry Experience",
      "Software Engineering Student",
      "AI & Machine Learning Focus",
    ],
    about: {
      label: "About Me",
      title: "A professional background moving toward technology.",
      description:
        "I have experience in travel consulting and customer support, where I developed strong communication, organization, and problem-solving skills. I am currently studying software engineering with a focus on artificial intelligence, programming, web development, databases, and practical technology projects.",
    },
    experience: {
      label: "Experience",
      title: "Experience that connects service, business, and technology.",
      items: [
        {
          title: "Travel Agent / Travel Consultant",
          description:
            "Helped clients with travel planning, booking guidance, customer support, and problem solving while building strong professional communication skills.",
        },
        {
          title: "Software Engineering & AI Student",
          description:
            "Studying programming, web development, databases, machine learning concepts, and practical software development workflows.",
        },
      ],
    },
    skills: {
      label: "Skills",
      title: "Technical and professional skills.",
      items: [
        "Software Engineering",
        "Artificial Intelligence",
        "Python",
        "Java",
        "C#",
        "React",
        "Web Development",
        "Git & GitHub",
        "SQL & Databases",
        "Customer Service",
        "Travel Planning",
        "Problem Solving",
      ],
    },
    projects: {
      label: "Projects",
      title: "Selected learning and development areas.",
      items: [
        {
          title: "Machine Learning Practice",
          description:
            "Regression, classification, SVM, model evaluation, and data preparation exercises.",
        },
        {
          title: "Web Development",
          description:
            "Modern responsive websites using React, Vite, Tailwind CSS, and clean UI structure.",
        },
        {
          title: "Database & SQL Work",
          description:
            "Database design, SQL queries, normalization concepts, and Oracle database coursework.",
        },
      ],
    },
    resume: {
      label: "Resume",
      title: "Resume available upon request.",
      description:
        "For professional opportunities, I can provide my resume directly through email.",
      button: "Request Resume",
    },
    contact: {
      label: "Contact",
      title: "Let’s connect.",
      description:
        "For professional opportunities, collaboration, or general contact, you can reach me by email or view my GitHub profile.",
      emailButton: "Email Me",
      githubButton: "GitHub",
    },
    footer: {
      name: "Abdelsalam Ismail Osman",
      email: "iabdusalam01@gmail.com",
      github: "https://github.com/aisamai63/",
    },
  },

  ar: {
    nav: {
      about: "نبذة",
      experience: "الخبرة",
      skills: "المهارات",
      projects: "المشاريع",
      resume: "السيرة الذاتية",
      contact: "التواصل",
    },
    hero: {
      label: "الملف الشخصي",
      name: "عبد السلام إسماعيل عثمان",
      title: "وكيل سفر | طالب هندسة برمجيات وذكاء اصطناعي",
      status: [
        "مقيم في كندا",
        "متاح لفرص التدريب، مطور مبتدئ، البرمجيات، الذكاء الاصطناعي، والفرص التقنية.",
      ],
      description:
        "أجمع بين خبرتي في مجال السفر ودراستي في هندسة البرمجيات والذكاء الاصطناعي لبناء حلول رقمية عملية تركز على احتياجات المستخدم.",
      primaryButton: "عرض الخبرة",
      secondaryButton: "حساب GitHub",
    },
    highlights: [
      "خبرة في مجال السفر",
      "طالب هندسة برمجيات",
      "اهتمام بالذكاء الاصطناعي وتعلم الآلة",
    ],
    about: {
      label: "نبذة عني",
      title: "خلفية مهنية تتجه نحو التقنية.",
      description:
        "لدي خبرة في استشارات السفر وخدمة العملاء، حيث طورت مهارات قوية في التواصل والتنظيم وحل المشكلات. أدرس حالياً هندسة البرمجيات مع التركيز على الذكاء الاصطناعي والبرمجة وتطوير الويب وقواعد البيانات والمشاريع التقنية العملية.",
    },
    experience: {
      label: "الخبرة",
      title: "خبرة تجمع بين الخدمة والأعمال والتقنية.",
      items: [
        {
          title: "وكيل سفر / مستشار سفر",
          description:
            "ساعدت العملاء في تخطيط السفر، إرشادات الحجز، خدمة العملاء، وحل المشكلات مع بناء مهارات تواصل مهنية قوية.",
        },
        {
          title: "طالب هندسة برمجيات وذكاء اصطناعي",
          description:
            "أدرس البرمجة، تطوير الويب، قواعد البيانات، مفاهيم تعلم الآلة، وأساليب تطوير البرمجيات العملية.",
        },
      ],
    },
    skills: {
      label: "المهارات",
      title: "مهارات تقنية ومهنية.",
      items: [
        "هندسة البرمجيات",
        "الذكاء الاصطناعي",
        "Python",
        "Java",
        "C#",
        "React",
        "تطوير الويب",
        "Git و GitHub",
        "SQL وقواعد البيانات",
        "خدمة العملاء",
        "تخطيط السفر",
        "حل المشكلات",
      ],
    },
    projects: {
      label: "المشاريع",
      title: "مجالات تعلم وتطوير مختارة.",
      items: [
        {
          title: "تطبيقات تعلم الآلة",
          description:
            "تدريبات على الانحدار، التصنيف، SVM، تقييم النماذج، وتجهيز البيانات.",
        },
        {
          title: "تطوير الويب",
          description:
            "مواقع حديثة ومتجاوبة باستخدام React و Vite و Tailwind CSS مع تصميم واجهات نظيف.",
        },
        {
          title: "قواعد البيانات و SQL",
          description:
            "تصميم قواعد البيانات، استعلامات SQL، مفاهيم التطبيع، ومشاريع قواعد بيانات Oracle.",
        },
      ],
    },
    resume: {
      label: "السيرة الذاتية",
      title: "السيرة الذاتية متاحة عند الطلب.",
      description:
        "للفرص المهنية، يمكنني إرسال سيرتي الذاتية مباشرة عبر البريد الإلكتروني.",
      button: "طلب السيرة الذاتية",
    },
    contact: {
      label: "التواصل",
      title: "يسعدني التواصل معكم.",
      description:
        "للفرص المهنية أو التعاون أو للتواصل العام، يمكنكم مراسلتي عبر البريد الإلكتروني أو زيارة حسابي على GitHub.",
      emailButton: "تواصل معي",
      githubButton: "GitHub",
    },
    footer: {
      name: "عبد السلام إسماعيل عثمان",
      email: "iabdusalam01@gmail.com",
      github: "https://github.com/aisamai63/",
    },
  },
};

function App() {
  const [language, setLanguage] = useState("en");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const t = content[language];
  const isArabic = language === "ar";
  const pageDirection = isArabic ? "rtl" : "ltr";
  const alignClass = isArabic ? "text-right" : "text-left";
  const mobileNavItems = [
    { href: "#about", label: t.nav.about },
    { href: "#experience", label: t.nav.experience },
    { href: "#skills", label: t.nav.skills },
    { href: "#projects", label: t.nav.projects },
    { href: "#resume", label: t.nav.resume },
    { href: "#contact", label: t.nav.contact },
  ];

  return (
    <main
      dir={pageDirection}
      lang={isArabic ? "ar" : "en"}
      className="min-h-screen bg-slate-950 text-white"
    >
      {/* Navbar */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/85 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 sm:py-4">
          <a
            href="#home"
            className="text-base font-bold tracking-tight transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            {t.footer.name}
          </a>

          <div className="hidden items-center gap-6 text-sm text-slate-300 md:flex">
            <a
              href="#about"
              className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {t.nav.about}
            </a>
            <a
              href="#experience"
              className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {t.nav.experience}
            </a>
            <a
              href="#skills"
              className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {t.nav.skills}
            </a>
            <a
              href="#projects"
              className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {t.nav.projects}
            </a>
            <a
              href="#resume"
              className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {t.nav.resume}
            </a>
            <a
              href="#contact"
              className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {t.nav.contact}
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={() => setLanguage(isArabic ? "en" : "ar")}
              aria-label={isArabic ? "Switch to English" : "Switch to Arabic"}
              className="rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              {isArabic ? "EN" : "AR"}
            </button>

            <a
              href="mailto:iabdusalam01@gmail.com"
              className="hidden rounded-full bg-cyan-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:inline-flex"
            >
              {t.nav.contact}
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((open) => !open)}
              aria-label={isArabic ? "افتح القائمة" : "Open menu"}
              className="inline-flex rounded-full border border-white/15 px-4 py-2 text-sm font-semibold text-slate-200 transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 md:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {isArabic ? "القائمة" : "Menu"}
            </button>
          </div>
        </nav>

        {mobileMenuOpen ? (
          <div className="border-t border-white/10 bg-slate-950 md:hidden">
            <div className="mx-auto max-w-6xl px-4 py-4 sm:px-5">
              <div
                id="mobile-navigation"
                className={`grid gap-2 rounded-3xl border border-white/10 bg-white/[0.04] p-3 ${alignClass}`}
              >
                {mobileNavItems.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="rounded-2xl border border-transparent px-4 py-3 text-sm font-medium leading-7 text-slate-200 transition hover:border-cyan-300/40 hover:bg-white/[0.04] hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    {item.label}
                  </a>
                ))}

                <a
                  href="mailto:iabdusalam01@gmail.com"
                  onClick={() => setMobileMenuOpen(false)}
                  className="rounded-2xl bg-cyan-400 px-4 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                >
                  {t.nav.contact}
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </header>

      {/* Hero */}
      <section id="home" className="mx-auto max-w-6xl px-4 py-14 sm:px-5 sm:py-16 md:py-20 lg:py-24">
        <div className="grid gap-8 md:grid-cols-[1.25fr_0.75fr] md:items-center lg:gap-10">
          <div className={alignClass}>
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300 sm:text-sm">
              {t.hero.label}
            </p>

            <h1 className="max-w-3xl text-3xl font-black leading-[1.08] tracking-tight sm:text-4xl sm:leading-[1.08] md:text-5xl lg:text-6xl">
              {t.hero.name}
            </h1>

            <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-200 sm:text-xl md:mt-5 md:text-2xl">
              {t.hero.title}
            </h2>

            <div className="mt-6 max-w-2xl rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-4 text-sm leading-7 text-slate-200 sm:p-5 sm:text-base">
              <p className="font-semibold text-cyan-300">{t.hero.status[0]}</p>
              <p className="mt-2 text-slate-300">{t.hero.status[1]}</p>
            </div>

            <p className={`mt-5 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base sm:leading-8 md:mt-6 md:text-lg ${alignClass}`}>
              {t.hero.description}
            </p>

            <div className="mt-7 flex flex-col flex-wrap gap-3 sm:mt-8 sm:flex-row sm:gap-4">
              <a
                href="#experience"
                className="rounded-full bg-white px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-slate-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-6 sm:text-base"
              >
                {t.hero.primaryButton}
              </a>

              <a
                href="https://github.com/aisamai63/"
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/20 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-6 sm:text-base"
              >
                {t.hero.secondaryButton}
              </a>
            </div>
          </div>

          <aside className={`rounded-3xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 ${alignClass}`}>
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300 sm:text-sm">
              {isArabic ? "نقاط رئيسية" : "Highlights"}
            </p>

            <div className="mt-5 space-y-3 sm:mt-6 sm:space-y-4">
              {t.highlights.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-white/10 bg-slate-900 p-4 transition duration-200 hover:border-cyan-300/30 hover:bg-slate-900/95 sm:p-5"
                >
                  <p className="font-bold leading-7 text-slate-100">{item}</p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* About */}
      <Section id="about" label={t.about.label} title={t.about.title}>
        <p className={`max-w-4xl text-base leading-8 text-slate-300 md:text-lg ${alignClass}`}>
          {t.about.description}
        </p>
      </Section>

      {/* Experience */}
      <Section
        id="experience"
        label={t.experience.label}
        title={t.experience.title}
        dark={false}
      >
        <div className="grid gap-4 md:grid-cols-2 lg:gap-5">
          {t.experience.items.map((item) => (
            <Card key={item.title} title={item.title}>
              {item.description}
            </Card>
          ))}
        </div>
      </Section>

      {/* Skills */}
      <Section id="skills" label={t.skills.label} title={t.skills.title}>
        <div className="flex flex-wrap gap-2.5 sm:gap-3">
          {t.skills.items.map((skill) => (
            <span
              key={skill}
              className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium leading-6 text-slate-200 transition duration-200 hover:border-cyan-300/30 hover:bg-white/[0.07] sm:px-5 sm:py-2.5"
            >
              {skill}
            </span>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section
        id="projects"
        label={t.projects.label}
        title={t.projects.title}
        dark={false}
      >
        <div className="grid gap-4 md:grid-cols-3 lg:gap-5">
          {t.projects.items.map((item) => (
            <Card key={item.title} title={item.title}>
              {item.description}
            </Card>
          ))}
        </div>
      </Section>

      {/* Resume */}
      <Section id="resume" label={t.resume.label} title={t.resume.title}>
        <p className={`max-w-3xl text-base leading-8 text-slate-300 md:text-lg ${alignClass}`}>
          {t.resume.description}
        </p>

        <a
          href="mailto:iabdusalam01@gmail.com?subject=Resume Request"
          className="mt-7 inline-flex rounded-full border border-white/20 px-5 py-3 text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:mt-8 sm:px-6 sm:text-base"
        >
          {t.resume.button}
        </a>
      </Section>

      {/* Contact */}
      <Section
        id="contact"
        label={t.contact.label}
        title={t.contact.title}
        dark={false}
      >
        <p className={`max-w-3xl text-base leading-8 text-slate-300 md:text-lg ${alignClass}`}>
          {t.contact.description}
        </p>

        <div className="mt-7 flex flex-col flex-wrap gap-3 sm:mt-8 sm:flex-row sm:gap-4">
          <a
            href="mailto:iabdusalam01@gmail.com"
            className="rounded-full bg-cyan-400 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-6 sm:text-base"
          >
            {t.contact.emailButton}
          </a>

          <a
            href="https://github.com/aisamai63/"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/20 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-cyan-300 hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 sm:px-6 sm:text-base"
          >
            {t.contact.githubButton}
          </a>
        </div>
      </Section>

      <footer className="border-t border-white/10 px-5 py-7 text-sm text-slate-400 sm:py-8">
        <div className={`mx-auto flex max-w-6xl flex-col gap-2.5 leading-7 text-center md:items-start md:text-start ${alignClass}`}>
          <p className="font-semibold text-slate-200">{t.footer.name}</p>
          <a
            className="transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            href="mailto:iabdusalam01@gmail.com"
            dir="ltr"
          >
            {t.footer.email}
          </a>
          <a
            className="break-all text-left transition hover:text-cyan-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/80 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            href="https://github.com/aisamai63/"
            target="_blank"
            rel="noreferrer"
            dir="ltr"
          >
            GitHub: https://github.com/aisamai63/
          </a>
        </div>
      </footer>
    </main>
  );
}

function Section({ id, label, title, children, dark = true }) {
  return (
    <section
      id={id}
      className={`border-t border-white/10 ${
        dark ? "bg-slate-900" : "bg-slate-950"
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-5 sm:py-14 md:py-20 lg:py-24">
        <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-300 sm:text-sm">
          {label}
        </p>

        <h2 className="mt-3 mb-6 text-2xl font-black leading-[1.15] tracking-tight sm:mt-4 sm:text-3xl md:mb-7 md:text-4xl">
          {title}
        </h2>

        {children}
      </div>
    </section>
  );
}

function Card({ title, children }) {
  return (
    <article className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition duration-200 hover:border-cyan-300/40 hover:bg-white/[0.06] sm:p-6 lg:p-7">
      <h3 className="text-lg font-bold leading-snug text-slate-50 sm:text-xl">
        {title}
      </h3>
      <p className="mt-3 leading-7 text-slate-300 sm:mt-4">{children}</p>
    </article>
  );
}

export default App;