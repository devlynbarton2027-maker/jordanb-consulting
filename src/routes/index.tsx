import { createFileRoute } from "@tanstack/react-router";
import { Facebook, Instagram, Linkedin, Mail, ArrowRight, ArrowDown, Briefcase, ArrowUpRight } from "lucide-react";
import portrait from "@/assets/jordan-portrait.png";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Jordan B Consulting Group — Strategic Leadership Consulting" },
      { name: "description", content: "Jordan B Consulting Group partners with leaders and organizations to build the mindsets, strategies, and systems that drive transformative growth." },
      { property: "og:title", content: "Jordan B Consulting Group" },
      { property: "og:description", content: "Strategic leadership consulting for ambitious organizations." },
    ],
  }),
  component: Index,
});

const NAV = ["About", "Experience", "Services", "Testimonials", "Contact"];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Nav */}
      <header className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-primary flex items-center justify-center font-serif text-lg text-primary-foreground">
              JB
            </div>
            <div className="leading-tight hidden sm:block">
              <div className="font-serif text-sm font-semibold tracking-wide">Jordan B Consulting</div>
              <div className="text-[10px] tracking-[0.2em] uppercase text-muted-foreground">Group</div>
            </div>
          </a>
          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((n) => (
              <a key={n} href={`#${n.toLowerCase()}`} className="text-sm font-medium text-foreground/80 hover:text-primary transition">
                {n}
              </a>
            ))}
          </nav>
          <a href="#contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-lg text-sm font-semibold hover:bg-primary/90 transition">
            Let's Talk <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </header>

      {/* Hero — stacked, editorial layout */}
      <section id="home" className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 pt-16 md:pt-24 pb-20 md:pb-32">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 bg-muted px-3 py-1.5 rounded-full text-xs font-medium text-primary mb-8">
                <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                Now booking Q3 2026 engagements
              </div>
              <h1 className="font-script text-6xl md:text-8xl leading-[0.95] text-foreground">
                Jordan B. Davis
              </h1>
              <p className="font-serif italic text-xl md:text-2xl mt-6 text-muted-foreground">
                Strategic Leadership Consultant &amp; Founder
              </p>
              <p className="mt-8 text-foreground/75 leading-relaxed text-lg max-w-xl">
                Partnering with educational leaders and organizations to build the mindsets, strategies, and systems behind transformative growth.
              </p>
              <div className="flex flex-wrap items-center gap-4 mt-10">
                <a href="#contact" className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg text-sm font-semibold hover:bg-primary/90 transition">
                  Start a Project <ArrowRight className="w-4 h-4" />
                </a>
                <a href="#about" className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-lg text-sm font-semibold hover:bg-muted transition">
                  Learn More <ArrowDown className="w-4 h-4" />
                </a>
              </div>
              <div className="flex items-center gap-4 mt-10">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition"
                    aria-label="Social link"
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
            <div className="lg:col-span-5 relative">
              <div className="relative">
                <div className="absolute -top-4 -left-4 w-full h-full rounded-2xl bg-accent/20" />
                <img
                  src={portrait}
                  alt="Jordan B. Davis, Founder of Jordan B Consulting Group"
                  width={1024}
                  height={1280}
                  className="relative rounded-2xl w-full object-cover shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About / Bio */}
      <section id="about" className="bg-muted">
        <div className="max-w-7xl mx-auto px-6 py-20 md:py-28">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-3">About</p>
              <h2 className="font-serif text-3xl md:text-4xl">
                <span className="font-semibold">Jordan B. Davis</span>
                <span className="text-muted-foreground"> is the Founder and Principal of Jordan B Consulting Group</span>
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-6 text-foreground/80 leading-relaxed text-[17px]">
              <p>
                Through JBCG, Jordan partners with educational leaders, schools, and organizations to build the mindsets,
                strategies, and systems necessary for transformative leadership and instructional excellence. Drawing on
                over a decade of hands-on experience in classrooms, coaching, and school leadership, he advises
                executives and cross-functional teams to accelerate organizational growth, operational excellence,
                and people development.
              </p>
              <p>
                Most recently, Jordan served as Senior Manager of Program — NYC Math Coach Development at Teaching Lab,
                where he led coach development initiatives, designed professional learning systems, and supported a network
                of math coaches across New York City. Prior to that, he held roles as Program Manager for Coaching and
                Math Instructional Coach & Facilitator at Teaching Lab, shaping the organization's approach to
                instructional coaching and adult learning.
              </p>
              <p>
                Jordan's career spans the full arc of education: from classroom teacher and grade team leader at Uncommon
                Schools, to Assistant Principal at KIPP Texas Public Schools, to Math Instructor & Instructional Coach at
                Achievement First, and Professional Development Provider with the National Summer School Initiative (NSSI).
                He also served as a Pre-Service Instructional Leader with the New York City Teaching Fellows and began his
                professional journey as Events Coordinator and Contracted Project Manager at Indiana Black Expo, Inc.
              </p>
              <p>
                Known as a sharp, dynamic facilitator, Jordan has led engagements with educators and leaders across the
                country — from New York and Texas to Indianapolis — and continues to support organizations committed to
                equity, excellence, and sustainable growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="bg-background">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-3">Career Journey</p>
              <h2 className="font-serif text-4xl md:text-5xl">Where I've Led &amp; Served</h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Over a decade of impact across classrooms, coaching, and organizational leadership.
              </p>
            </div>
            <div className="lg:col-span-8 space-y-8">
              {[
                {
                  org: "Teaching Lab",
                  total: "2 yrs 11 mos",
                  roles: [
                    { title: "Senior Manager, Program — NYC Math Coach Development", type: "Full-time", date: "Apr 2025 – Present · 1 yr 3 mos" },
                    { title: "Program Manager — Coaching", type: "Full-time", date: "Sep 2024 – Apr 2025 · 8 mos · Hybrid" },
                    { title: "Math Instructional Coach & Facilitator", type: "", date: "Aug 2023 – Sep 2024 · 1 yr 2 mos · NYC · Hybrid" },
                  ],
                },
                {
                  org: "The National Summer School Initiative (NSSI)",
                  total: "1 yr 6 mos · Contract · NYC · Remote",
                  roles: [
                    { title: "Professional Development Provider", type: "", date: "Apr 2023 – Sep 2024" },
                  ],
                },
                {
                  org: "Achievement First",
                  total: "4 yrs 4 mos",
                  roles: [
                    { title: "Math Instructor & Instructional Coach", type: "", date: "Jun 2019 – Sep 2023" },
                  ],
                },
                {
                  org: "KIPP Texas Public Schools",
                  total: "2 yrs",
                  roles: [
                    { title: "Assistant Principal", type: "", date: "Jul 2017 – Jun 2019" },
                  ],
                },
                {
                  org: "Uncommon Schools",
                  total: "2 yrs · Brooklyn, New York",
                  roles: [
                    { title: "Middle Academy Teacher & Grade Team Leader", type: "", date: "Jul 2014 – Jun 2016" },
                  ],
                },
                {
                  org: "Indiana Black Expo, Inc.",
                  total: "4 yrs 4 mos · Indianapolis, IN",
                  roles: [
                    { title: "Events Coordinator / Contracted Project Manager", type: "", date: "May 2011 – Aug 2015" },
                  ],
                },
              ].map((entry) => (
                <div key={entry.org} className="group">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-lg md:text-xl text-foreground flex items-center gap-2">
                        <Briefcase className="w-4 h-4 text-primary" />
                        {entry.org}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">{entry.total}</p>
                    </div>
                  </div>
                  <div className="mt-3 ml-6 space-y-2">
                    {entry.roles.map((role, i) => (
                      <div key={i} className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                        <p className="font-medium text-foreground text-sm">{role.title}</p>
                        <p className="text-xs text-muted-foreground sm:ml-auto shrink-0">{role.date}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 h-px bg-border" />
                </div>
              ))}

              <div className="group">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-serif text-lg md:text-xl text-foreground flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary" />
                      New York City Teaching Fellows
                    </h3>
                  </div>
                </div>
                <div className="mt-3 ml-6">
                  <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-4">
                    <p className="font-medium text-foreground text-sm">Pre-Service Instructional Leader</p>
                    <p className="text-xs text-muted-foreground sm:ml-auto shrink-0">May 2016 – Jul 2016 · 3 mos · NYC</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-4">
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-accent mb-3">What We Do</p>
              <h2 className="font-serif text-4xl md:text-5xl">Built for leaders ready to scale</h2>
            </div>
            <div className="lg:col-span-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "Executive Coaching",
                  body: "1:1 coaching engagements designed to sharpen decision-making, executive presence, and the operating habits of high-performing leaders.",
                },
                {
                  title: "Strategy & Operations",
                  body: "Hands-on strategic planning, org design, and operational system builds that move organizations from reactive to repeatable.",
                },
                {
                  title: "Leadership Development",
                  body: "Custom programs that develop emerging leaders and align teams around a shared standard of excellence and accountability.",
                },
              ].map((s) => (
                <div key={s.title} className="bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/15 rounded-xl p-6 hover:bg-primary-foreground/15 transition group">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl">{s.title}</h3>
                    <ArrowUpRight className="w-5 h-5 opacity-50 group-hover:opacity-100 transition" />
                  </div>
                  <p className="text-primary-foreground/70 leading-relaxed text-sm">{s.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="bg-background">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="max-w-3xl mx-auto text-center">
            <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-6">Client Voices</p>
            <blockquote className="font-serif text-2xl md:text-3xl leading-relaxed italic text-foreground">
              "Jordan brought clarity to a moment when our leadership team needed it most. The strategy work was sharp,
              but it was the way he coached our executives that created lasting change."
            </blockquote>
            <p className="mt-8 text-sm tracking-[0.2em] uppercase text-muted-foreground">
              — CEO, National Operations Firm
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-muted">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-xs font-semibold tracking-[0.3em] uppercase text-primary mb-3">Get In Touch</p>
              <h2 className="font-script text-5xl md:text-7xl">Let's build together</h2>
              <p className="mt-6 text-foreground/75 text-lg leading-relaxed max-w-md">
                Tell us about your organization, the moment you're navigating, and the outcomes you're after. We'll be in touch within two business days.
              </p>
            </div>
            <div className="flex flex-col items-start lg:items-end gap-6">
              <a
                href="mailto:hello@jordanbconsulting.com"
                className="inline-flex items-center gap-3 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold tracking-wide hover:bg-primary/90 transition"
              >
                <Mail className="w-5 h-5" /> hello@jordanbconsulting.com
              </a>
              <div className="flex gap-4">
                {[Facebook, Instagram, Linkedin].map((Icon, i) => (
                  <a
                    key={i}
                    href="#"
                    className="w-12 h-12 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition"
                    aria-label="Social link"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-md bg-primary flex items-center justify-center font-serif text-sm text-primary-foreground">
              JB
            </div>
            <span className="font-serif text-sm font-semibold">Jordan B Consulting Group</span>
          </div>
          <p className="text-sm text-background/60">© {new Date().getFullYear()} Jordan B Consulting Group. All rights reserved.</p>
          <div className="flex gap-4">
            <a href="#" aria-label="Facebook" className="text-background/60 hover:text-background transition"><Facebook className="w-4 h-4" /></a>
            <a href="#" aria-label="Instagram" className="text-background/60 hover:text-background transition"><Instagram className="w-4 h-4" /></a>
            <a href="#" aria-label="LinkedIn" className="text-background/60 hover:text-background transition"><Linkedin className="w-4 h-4" /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
