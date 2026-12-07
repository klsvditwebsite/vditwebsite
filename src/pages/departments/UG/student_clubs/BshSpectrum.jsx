import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Calendar, FlaskConical, Presentation, Trophy } from "lucide-react";
import { PageHero } from "../../../About";

const clubActivities = [
  "Organises popular science talks, quiz competitions, and poster presentations.",
  "Celebrates National Science Day (February 28) with scientific exhibitions.",
  "Conducts paper presentations and model-making competitions.",
];

const annualEvents = [
  [
    "National Science Day Celebration",
    "Exhibitions, lectures, and experiments on Feb 28",
    "Annual",
  ],
  [
    "ANKUR- Project Exhibition Competition",
    "Periodic table quiz, lab demonstrations, poster contest",
    "Annual",
  ],
  [
    "Fresher's Orientation",
    "Welcoming first-year students with Induction Program",
    "Annual",
  ],
  [
    "Inter-departmental Science Quiz",
    "Open to all first-year students across branches",
    "Annual",
  ],
];

const focusAreas = [
  ["Science Talks", "Popular science talks that build curiosity and connect foundational science with engineering learning.", Presentation],
  ["Competitions", "Quiz, poster, paper presentation, and model-making competitions for active student participation.", Trophy],
  ["Exhibitions", "National Science Day exhibitions, lectures, and experiments that celebrate scientific thinking.", FlaskConical],
  ["Annual Events", "Regular departmental activities including ANKUR, orientation, and inter-departmental science quiz.", Calendar],
];

const BshSpectrum = () => (
  <main>
    <PageHero
      title="Science Club - SPECTRUM"
      sub="Science activities, exhibitions, competitions, and first-year student engagement"
      image="https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?w=2400"
    />

    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
      <Link
        to="/programme/bsh"
        className="inline-flex items-center gap-2 text-sm font-semibold text-brand hover:underline mb-8"
      >
        <ArrowLeft size={16} />
        Back to Basic Science & Humanities
      </Link>

      <div className="grid lg:grid-cols-3 gap-8 items-start">
        <section className="lg:col-span-2 bg-white border border-brand/15 p-7 md:p-9">
          <p className="text-xs uppercase tracking-[0.24em] text-brand font-semibold">
            Science Club
          </p>
          <h2
            className="text-3xl md:text-5xl text-brand font-semibold leading-tight mt-3"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            SPECTRUM encourages scientific curiosity through talks, quizzes, exhibitions, and competitions.
          </h2>
          <ul className="mt-6 space-y-3 text-[16px] text-[#2a2a2a]/85 leading-relaxed list-disc pl-5">
            {clubActivities.map((activity) => (
              <li key={activity}>{activity}</li>
            ))}
          </ul>
        </section>

        <aside className="bg-brand text-white p-6 lg:sticky lg:top-32">
          <p className="text-xs uppercase tracking-[0.24em] opacity-80 font-semibold">
            Department
          </p>
          <h3
            className="text-3xl font-semibold mt-2"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Basic Science & Humanities
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-white/85">
            Supporting first-year students through science activities that strengthen curiosity,
            experimentation, presentation skills, and interdisciplinary learning.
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

      <section className="mt-12">
        <p className="text-xs uppercase tracking-[0.24em] text-brand font-semibold mb-4">
          Annual Departmental Events
        </p>
        <div className="bg-white border border-brand/15 overflow-hidden">
          <table className="w-full table-fixed text-sm md:text-base">
            <thead className="bg-brand text-surface">
              <tr>
                <th className="w-1/3 text-left px-4 py-3 font-semibold align-top">
                  Event
                </th>
                <th className="text-left px-4 py-3 font-semibold align-top">
                  Description
                </th>
                <th className="w-28 text-left px-4 py-3 font-semibold align-top">
                  Frequency
                </th>
              </tr>
            </thead>
            <tbody>
              {annualEvents.map(([event, description, frequency]) => (
                <tr key={event} className="odd:bg-surface/40">
                  <td className="px-4 py-3 border-t border-brand/10 align-top font-semibold text-brand">
                    {event}
                  </td>
                  <td className="px-4 py-3 border-t border-brand/10 align-top text-[#2a2a2a]/85">
                    {description}
                  </td>
                  <td className="px-4 py-3 border-t border-brand/10 align-top text-[#2a2a2a]/85">
                    {frequency}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </section>
  </main>
);

export default BshSpectrum;
