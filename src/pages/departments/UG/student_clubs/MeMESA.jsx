import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, BriefcaseBusiness, Factory, Lightbulb, Users } from "lucide-react";
import { PageHero } from "../../../About";

const overview = [
  "The Mechanical Engineering Students Association (MESA) serves as a platform for students to enhance their technical, leadership, and organizational skills through various academic and co-curricular activities. MESA regularly organizes technical talks, workshops, industrial visits, project exhibitions, competitions, and student development programs. These activities promote teamwork, innovation, professional networking, and holistic personality development among students.",
];

const focusAreas = [
  ["Technical Learning", "Technical talks, workshops, and project exhibitions that help students connect classroom concepts with practical engineering work.", Lightbulb],
  ["Industry Exposure", "Industrial visits and professional interactions that give students insight into real-world mechanical engineering practices.", Factory],
  ["Leadership Skills", "Student-led activities and association responsibilities that build communication, coordination, and teamwork.", Users],
  ["Professional Growth", "Competitions and development programs that support confidence, networking, innovation, and holistic personality development.", BriefcaseBusiness],
];

const MeMESA = () => (
  <main>
    <PageHero
      title="Mechanical Engineering Students Association (MESA)"
      sub="Student club of the Department of Mechanical Engineering"
      image="https://images.pexels.com/photos/3862132/pexels-photo-3862132.jpeg?w=2400"
    />

    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
      <Link
        to="/programme/me"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline mb-8"
      >
        <ArrowLeft size={16} />
        Back to Mechanical Department
      </Link>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <section className="lg:col-span-2 bg-white border border-brand/15 p-7 md:p-9">
          <p className="text-xs uppercase tracking-[0.24em] text-brand font-semibold">
            Student Club
          </p>
          <h2
            className="text-3xl md:text-5xl text-brand font-semibold leading-tight mt-3"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            A platform for technical growth, leadership, and professional confidence.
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
            Mechanical Engineering
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Encouraging students to develop technical ability, teamwork, innovation,
            organizational skills, and professional networks.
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
    </section>
  </main>
);

export default MeMESA;
