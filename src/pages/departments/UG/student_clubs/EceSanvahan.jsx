import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Lightbulb, Network, Trophy, Users, FileText, ExternalLink } from "lucide-react";
import { PageHero } from "../../../About";

const overview = [
  "ಸಂವಹನ (Sanvahan), the student association of the Department of Electronics and Communication Engineering (E&CE), serves as a vibrant platform dedicated to fostering technical competence, innovation, leadership, and holistic student development. The association actively bridges the gap between academic learning and industry expectations by organizing a wide range of technical, professional, and co-curricular activities throughout the academic year.",
  "A key strength of Sanvahan is its strong engagement with alumni, whose continued support significantly enriches the learning experience of students. Through expert talks, technical workshops, mentorship programs, career guidance sessions, and industry interactions, alumni share valuable insights from their professional journeys, helping students gain a deeper understanding of emerging technologies and career opportunities.",
  "Sanvahan encourages students to actively participate in national and international conferences, project exhibitions, hackathons, technical competitions, workshops, and innovation challenges. These opportunities enable students to apply theoretical knowledge, showcase their creativity, enhance problem-solving abilities, and build professional networks.",
  "To promote student leadership and responsibility, the association conducts elections every academic year to select Student Office Bearers from eligible candidates. Positions such as President, Secretary, Treasurer, and various Executive roles provide students with opportunities to develop organizational, communication, and teamwork skills while contributing to the growth of the department.",
  "By bringing together students, faculty members, alumni, and industry professionals, Sanvahan continues to cultivate a culture of excellence, collaboration, innovation, and lifelong learning, empowering future Electronics and Communication Engineers to excel in both academic and professional domains.",
];

const focusAreas = [
  ["Technical Competence", "Workshops, expert talks, project exhibitions, and technical events that strengthen practical engineering skills.", Lightbulb],
  ["Alumni Engagement", "Mentorship, career guidance, and industry insights from alumni working across emerging technology domains.", Network],
  ["Student Leadership", "Annual elections and office bearer roles that build organization, communication, teamwork, and responsibility.", Users],
  ["Innovation Culture", "Hackathons, competitions, conferences, and innovation challenges that encourage creative problem solving.", Trophy],
];

const sanvahanReports = [
  { title: "Fresher's Day Celebration Report (2025)", href: "/student-club/EC&E/ECO/Sanvahan_Freshers_Day_Report_2025.pdf" },
  { title: "Farewell Day Celebration Report (2025)", href: "/student-club/EC&E/ECO/Sanvahan_Farewell_Day_Report_2025.pdf" },
  { title: "Farewell Day Celebration Report (2024)", href: "/student-club/EC&E/ECO/Sanvahan_Farewell_Day_Report_2024.pdf" },
  { title: "Farewell Day Celebration to 2023 Graduates", href: "/student-club/EC&E/ECO/DocScanner-18-Mar-2026-15-14-1.pdf" },
  { title: "Sanvahan Annual Activities Report (2023-24)", href: "/student-club/EC&E/ECO/Aug2023-to-July-2024.pdf" },
  { title: "Sanvahan Newsletter (September 2024)", href: "/student-club/EC&E/ECO/ECE_SEPT_2024.pdf" },
];

const EceSanvahan = () => (
  <main>
    <PageHero
      title="ಸಂವಹನ (Sanvahan)"
      sub="Student association of the Department of Electronics and Communication Engineering"
      image="https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?w=2400"
    />

    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
      <Link
        to="/programme/ece"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline mb-8"
      >
        <ArrowLeft size={16} />
        Back to E&CE Department
      </Link>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <section className="lg:col-span-2 bg-white border border-brand/15 p-7 md:p-9">
          <p className="text-xs uppercase tracking-[0.24em] text-brand font-semibold">
            Student Association
          </p>
          <h2
            className="text-3xl md:text-5xl text-brand font-semibold leading-tight mt-3"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            A platform for technical excellence, leadership, and lifelong learning.
          </h2>
          <div className="mt-6 space-y-4 text-[16px] text-[#2a2a2a]/85 leading-relaxed">
            {overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </section>

        <aside className="bg-brand text-white p-6 lg:sticky lg:top-32">
          <p className="text-xs uppercase tracking-[0.24em] opacity-80 font-semibold">
            Department
          </p>
          <h3
            className="text-3xl font-semibold mt-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Electronics & Communication Engineering
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Connecting students, faculty, alumni, and industry professionals through technical,
            professional, and co-curricular activities.
          </p>
        </aside>
      </div>

      <section className="mt-12">
        <p className="text-xs uppercase tracking-[0.24em] text-brand font-semibold mb-4">
          Focus Areas
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {focusAreas.map(([title, description, Icon]) => (
            <article key={title} className="bg-white border border-brand/15 p-5">
              <div className="w-11 h-11 border border-brand/20 flex items-center justify-center text-brand">
                <Icon size={21} />
              </div>
              <h3 className="text-xl text-brand font-semibold leading-snug mt-4">
                {title}
              </h3>
              <p className="text-sm text-[#2a2a2a]/85 leading-relaxed mt-2">
                {description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-12 bg-white border border-brand/15 p-7 md:p-9">
        <p className="text-xs uppercase tracking-[0.24em] text-brand font-semibold mb-2">
          Activity Documentation
        </p>
        <h3
          className="text-2xl md:text-3xl text-brand font-semibold mb-6"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          Reports & Publications
        </h3>

        <div className="grid sm:grid-cols-2 gap-4">
          {sanvahanReports.map((report) => (
            <a
              key={report.title}
              href={report.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between gap-3 p-4 border border-brand/15 hover:border-brand bg-stone-50/50 hover:bg-brand/5 transition rounded-sm group"
            >
              <div className="flex items-center gap-3">
                <FileText className="w-5 h-5 text-brand flex-shrink-0" />
                <span className="text-sm font-medium text-[#2a2a2a] group-hover:text-brand transition">
                  {report.title}
                </span>
              </div>
              <ExternalLink className="w-4 h-4 text-brand/60 group-hover:text-brand flex-shrink-0" />
            </a>
          ))}
        </div>
      </section>
    </section>
  </main>
);

export default EceSanvahan;
