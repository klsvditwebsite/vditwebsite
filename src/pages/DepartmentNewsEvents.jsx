import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { findProgramme } from "./departments/programmeIndex";
import InnerHero from "../components/InnerHero";
import {
  ArrowLeft,
  Calendar,
  Clock,
  MapPin,
  Users,
  User,
  FileText,
  Download,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  X,
  Award,
  Sparkles,
  Eye,
} from "lucide-react";

const normalizeDownload = (item, fallbackTitle) => ({
  title: item.title || item.label || fallbackTitle,
  href: item.href || "#",
});

const getDepartmentReports = (dept) => {
  const reports = dept.newsEvents?.reports || dept.reports || [];
  return reports.map((report, index) =>
    normalizeDownload(report, `${dept.short || dept.name} Report ${index + 1}`)
  );
};

const DepartmentNewsEvents = () => {
  const { id } = useParams();
  const dept = findProgramme(id);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activeTab, setActiveTab] = useState("all");

  if (!dept) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-24 min-h-[55vh]">
        <p className="text-brand text-xl">Department page not found.</p>
        <Link
          to="/academics"
          className="inline-flex items-center gap-2 text-brand underline mt-3"
        >
          <ArrowLeft size={14} /> Back to Academics
        </Link>
      </main>
    );
  }

  const events = dept.newsEvents?.events || [];
  const reports = getDepartmentReports(dept);

  return (
    <main className="min-h-screen bg-slate-50/50">
      <InnerHero
        title={`${dept.short || dept.name} — News & Events`}
        sub="Technical Talks, Hands-on Workshops, Student Engagement & Department Activity Reports"
        image={dept.image || "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=2400&q=80"}
        breadcrumbs={[
          { label: "Academics", to: "/academics" },
          { label: dept.short || dept.name, to: `/programme/${dept.id}` },
          { label: "News & Events" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        {/* Navigation / Header Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 mb-8 border-b border-brand/15">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand/80 font-sans-ui">
              <span>Department of {dept.name}</span>
            </div>
            <h1
              className="text-2xl sm:text-3xl md:text-4xl text-brand font-bold mt-1"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Academic Events, Hands-on Workshops &amp; Reports
            </h1>
          </div>

          <Link
            to={`/programme/${dept.id}`}
            className="inline-flex items-center gap-2 self-start md:self-auto bg-brand text-surface px-4 py-2 text-sm font-semibold hover:bg-brand-dark transition rounded shadow-sm flex-shrink-0"
          >
            <ArrowLeft size={16} /> Back to {dept.short || "Department"}
          </Link>
        </div>

        {/* Tab Filter if department has both events and reports */}
        {events.length > 0 && reports.length > 0 && (
          <div className="flex items-center gap-2 sm:gap-3 mb-10 overflow-x-auto pb-2 font-sans-ui">
            <button
              type="button"
              onClick={() => setActiveTab("all")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "all"
                  ? "bg-brand text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-brand/40"
              }`}
            >
              All Activities ({events.length + reports.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("events")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "events"
                  ? "bg-brand text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-brand/40"
              }`}
            >
              Events &amp; Workshops ({events.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reports")}
              className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                activeTab === "reports"
                  ? "bg-brand text-white shadow-md"
                  : "bg-white text-slate-700 border border-slate-200 hover:border-brand/40"
              }`}
            >
              Document Reports ({reports.length})
            </button>
          </div>
        )}

        {/* Section 1: Structured Events Showcase */}
        {(activeTab === "all" || activeTab === "events") && events.length > 0 && (
          <div className="space-y-12 mb-16">
            <div className="flex items-center gap-3">
              <Sparkles className="text-amber-500 w-6 h-6" />
              <h2
                className="text-2xl sm:text-3xl font-semibold text-brand tracking-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Featured Hands-on Sessions &amp; Technical Talks
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10">
              {events.map((event) => (
                <article
                  key={event.id}
                  id={event.id}
                  className="bg-white rounded-2xl border border-brand/15 shadow-sm hover:shadow-md transition-shadow overflow-hidden"
                >
                  {/* Event Top Banner */}
                  <div className="bg-gradient-to-r from-brand to-brand-dark text-white p-5 sm:p-6">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      <div className="flex items-center gap-2">
                        {event.tag && (
                          <span className="px-2.5 py-0.5 rounded text-[11px] font-bold tracking-wider uppercase bg-amber-400 text-slate-950 shadow-sm">
                            {event.tag}
                          </span>
                        )}
                        <span className="text-white/80 text-xs font-medium font-sans-ui">
                          {event.organizedBy}
                        </span>
                      </div>
                      {event.reportPdf && (
                        <a
                          href={event.reportPdf}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded bg-white/15 hover:bg-white/25 text-white text-xs font-semibold transition backdrop-blur-sm"
                        >
                          <FileText size={13} />
                          <span>Official PDF Report</span>
                          <ExternalLink size={11} />
                        </a>
                      )}
                    </div>

                    <h3
                      className="text-xl sm:text-2xl md:text-3xl font-semibold text-white mt-1 leading-snug"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {event.title}
                    </h3>

                    {/* Metadata Pills */}
                    <div className="flex flex-wrap items-center gap-y-2 gap-x-5 mt-4 text-xs sm:text-sm text-white/90 font-sans-ui">
                      <div className="flex items-center gap-1.5">
                        <Calendar size={15} className="text-amber-300" />
                        <span>{event.date}</span>
                      </div>
                      {event.time && (
                        <div className="flex items-center gap-1.5">
                          <Clock size={15} className="text-amber-300" />
                          <span>{event.time}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1.5">
                        <MapPin size={15} className="text-amber-300" />
                        <span>{event.venue}</span>
                      </div>
                      {event.beneficiaries && (
                        <div className="flex items-center gap-1.5">
                          <Users size={15} className="text-amber-300" />
                          <span>{event.beneficiaries}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Event Main Content Grid */}
                  <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Left Column: Details, Highlights & Outcomes (7 cols) */}
                    <div className="lg:col-span-7 space-y-6">
                      {/* Resource Persons */}
                      {event.resourcePersons && event.resourcePersons.length > 0 && (
                        <div className="bg-amber-50/60 rounded-xl p-4 border border-amber-200/60">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-amber-900 mb-2.5 flex items-center gap-1.5">
                            <User size={14} className="text-amber-700" />
                            <span>Resource Person{event.resourcePersons.length > 1 ? "s" : ""} &amp; Affiliation</span>
                          </h4>
                          <div className="space-y-2">
                            {event.resourcePersons.map((rp, i) => (
                              <div key={i} className="flex items-start gap-2 text-sm text-[#2a2a2a]">
                                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 mt-2 flex-shrink-0" />
                                <div>
                                  <strong className="text-brand font-semibold">{rp.name}</strong>
                                  {rp.designation && (
                                    <span className="text-gray-600 ml-1.5">({rp.designation})</span>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Description */}
                      {event.description && (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-brand/70 mb-2">
                            About The Session
                          </h4>
                          <p className="text-[#2a2a2a]/90 text-sm sm:text-base leading-relaxed font-sans-ui">
                            {event.description}
                          </p>
                        </div>
                      )}

                      {/* Workshop Highlights */}
                      {event.highlights && event.highlights.length > 0 && (
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-brand/70 mb-2.5">
                            Key Workshop Highlights &amp; Topics
                          </h4>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs sm:text-sm text-[#2a2a2a]">
                            {event.highlights.map((h, i) => (
                              <li key={i} className="flex items-start gap-2 bg-slate-50 p-2.5 rounded border border-slate-100">
                                <CheckCircle2 size={15} className="text-emerald-600 mt-0.5 flex-shrink-0" />
                                <span className="leading-snug">{h}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* PO Mapping & Outcomes */}
                      {event.poMapping && event.poMapping.length > 0 && (
                        <div className="pt-2">
                          <h4 className="text-xs font-bold uppercase tracking-wider text-brand/70 mb-2.5 flex items-center justify-between">
                            <span>Program Outcomes (PO / PSO Mapping)</span>
                            <span className="text-[11px] font-normal text-gray-500 lowercase">
                              (Level 2: Moderate Correlation)
                            </span>
                          </h4>
                          <div className="border border-brand/10 rounded-lg overflow-hidden text-xs">
                            <table className="w-full text-left">
                              <thead className="bg-brand/5 text-brand font-semibold border-b border-brand/10">
                                <tr>
                                  <th className="p-2.5 w-20">Outcome</th>
                                  <th className="p-2.5 w-16 text-center">Level</th>
                                  <th className="p-2.5">Justification &amp; Competency</th>
                                </tr>
                              </thead>
                              <tbody className="divide-y divide-brand/5">
                                {event.poMapping.map((po, i) => (
                                  <tr key={i} className="hover:bg-slate-50/60">
                                    <td className="p-2.5 font-bold text-brand">{po.po}</td>
                                    <td className="p-2.5 text-center font-medium">{po.level}</td>
                                    <td className="p-2.5 text-gray-700 leading-snug">{po.justification}</td>
                                  </tr>
                                ))}
                              </tbody>
                            </table>
                          </div>
                        </div>
                      )}

                      {/* Feedback & Attainment Badges */}
                      {event.feedback && (
                        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 flex flex-wrap items-center justify-between gap-3 text-xs sm:text-sm">
                          <div className="flex items-center gap-2">
                            <Award className="text-amber-500 w-5 h-5 flex-shrink-0" />
                            <div>
                              <span className="text-gray-500 text-xs block">Student Feedback Score</span>
                              <strong className="text-brand text-base font-bold">
                                {event.feedback.average}
                              </strong>
                            </div>
                          </div>
                          {event.feedback.attainment && (
                            <div className="text-right">
                              <span className="text-gray-500 text-xs block">PO Attainment Result</span>
                              <span className="font-mono text-xs font-semibold text-slate-800">
                                {Object.entries(event.feedback.attainment).map(([k, v]) => `${k}: ${v}`).join(" | ")}
                              </span>
                            </div>
                          )}
                        </div>
                      )}

                      {/* Coordinators & HoD footer */}
                      <div className="pt-2 text-xs text-gray-500 border-t border-brand/10 flex flex-wrap items-center justify-between gap-2">
                        <span>Event Coordinator: <strong>{event.coordinators}</strong></span>
                        <span>HoD: <strong>{event.hod}</strong> | Principal: <strong>{event.principal}</strong></span>
                      </div>

                      {/* Download CTA Button */}
                      {event.reportPdf && (
                        <div className="pt-2">
                          <a
                            href={event.reportPdf}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 bg-brand text-white px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-brand-dark transition shadow-sm hover:shadow"
                          >
                            <Download size={16} />
                            <span>Download Full Verified Event Report (PDF)</span>
                          </a>
                        </div>
                      )}
                    </div>

                    {/* Right Column: Visual Media Gallery (Flyer + Photos) (5 cols) */}
                    <div className="lg:col-span-5 space-y-4">
                      {/* Flyer Preview Card */}
                      {event.flyer && (
                        <div className="space-y-1.5">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-brand/70 block">
                            Official Event Flyer
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setSelectedImage({
                                url: event.flyer,
                                title: `${event.shortTitle || event.title} — Official Flyer`,
                              })
                            }
                            className="group relative block w-full rounded-xl overflow-hidden border border-brand/15 shadow-sm hover:shadow-lg transition-all focus:outline-none focus:ring-2 focus:ring-brand text-left cursor-pointer"
                          >
                            <img
                              src={event.flyer}
                              alt={event.title}
                              className="w-full h-auto object-cover max-h-[380px] transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                            <div className="absolute inset-0 bg-brand/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-3">
                              <span className="bg-brand text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow flex items-center gap-1.5">
                                <Eye size={13} /> Click to View Full Flyer
                              </span>
                            </div>
                          </button>
                        </div>
                      )}

                      {/* Event Photo Thumbnails */}
                      {event.photos && event.photos.length > 0 && (
                        <div className="space-y-1.5 pt-2">
                          <span className="text-[11px] font-bold uppercase tracking-wider text-brand/70 block">
                            Event Photo Gallery ({event.photos.length})
                          </span>
                          <div className="grid grid-cols-2 gap-2.5">
                            {event.photos.map((photo, pIdx) => (
                              <button
                                key={pIdx}
                                type="button"
                                onClick={() =>
                                  setSelectedImage({
                                    url: photo.url,
                                    title: photo.caption || `${event.title} Photo ${pIdx + 1}`,
                                  })
                                }
                                className="group relative block rounded-lg overflow-hidden border border-brand/10 shadow-sm hover:shadow-md transition-all focus:outline-none focus:ring-2 focus:ring-brand aspect-[4/3] bg-neutral-100 text-left"
                              >
                                <img
                                  src={photo.url}
                                  alt={photo.caption || "Event Photo"}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-2">
                                  <span className="text-white text-[10px] font-semibold bg-black/60 px-2 py-1 rounded backdrop-blur-sm flex items-center gap-1">
                                    <Eye size={11} /> Enlarge
                                  </span>
                                </div>
                                {photo.caption && (
                                  <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-1.5">
                                    <p className="text-[10px] text-white/95 line-clamp-1 leading-tight">
                                      {photo.caption}
                                    </p>
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Section 2: Department Reports & Documentation */}
        {(activeTab === "all" || activeTab === "reports") && reports.length > 0 && (
          <div className="mt-8">
            <div className="flex items-center gap-2 mb-6">
              <FileText className="text-brand w-5 h-5" />
              <h2
                className="text-2xl sm:text-3xl font-semibold text-brand tracking-tight"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Department Reports &amp; Documentation
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {reports.map((report, idx) => (
                <a
                  key={idx}
                  href={report.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-white p-4 sm:p-5 rounded-xl border border-brand/15 hover:border-brand hover:shadow-md transition-all flex items-start justify-between gap-3"
                >
                  <div className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-brand/10 text-brand flex items-center justify-center flex-shrink-0 group-hover:bg-brand group-hover:text-white transition-colors">
                      <FileText size={18} />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-[#2a2a2a] group-hover:text-brand transition-colors line-clamp-2 leading-snug">
                        {report.title}
                      </h4>
                      <span className="text-[11px] text-gray-500 mt-1 inline-flex items-center gap-1">
                        Official Academic Document
                      </span>
                    </div>
                  </div>
                  <Download
                    size={16}
                    className="text-brand/60 group-hover:text-brand flex-shrink-0 mt-1 transition-transform group-hover:translate-y-0.5"
                  />
                </a>
              ))}
            </div>
          </div>
        )}

        {/* Bottom Back Button */}
        <div className="mt-14 pt-6 border-t border-brand/10 text-center">
          <Link
            to={`/programme/${dept.id}`}
            className="inline-flex items-center gap-2 bg-brand text-white px-6 py-3 rounded-lg text-sm font-semibold hover:bg-brand-dark transition shadow-sm"
          >
            <ArrowLeft size={16} /> Return to {dept.name} Overview
          </Link>
        </div>
      </section>

      {/* Interactive Lightbox Modal for Photo / Flyer Zoom */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm p-4 sm:p-6 flex items-center justify-center animate-fadeIn"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl max-h-[92vh] w-full bg-slate-900 rounded-2xl overflow-hidden shadow-2xl border border-white/20 flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 bg-slate-950/80 border-b border-white/10 text-white">
              <p className="text-xs sm:text-sm font-medium line-clamp-1 pr-4">
                {selectedImage.title}
              </p>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition"
                aria-label="Close image"
              >
                <X size={20} />
              </button>
            </div>
            <div className="p-3 sm:p-4 overflow-auto flex items-center justify-center bg-black/50">
              <img
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-h-[75vh] w-auto max-w-full object-contain rounded"
              />
            </div>
            <div className="p-3 bg-slate-950/80 text-center border-t border-white/10">
              <a
                href={selectedImage.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs text-amber-300 hover:text-amber-200 underline font-medium"
              >
                <span>Open Original High-Resolution Image</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default DepartmentNewsEvents;

