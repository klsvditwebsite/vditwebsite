import React from "react";
import { useParams, Link } from "react-router-dom";
import InnerHero from "../components/InnerHero";
import { findAnnouncement, announcements } from "../data/mock";
import { ArrowLeft, Calendar, Megaphone, ChevronRight, ExternalLink } from "lucide-react";

const renderTextWithLinks = (text) => {
  const urlRegex = /(https?:\/\/[^\s]+)/g;
  const parts = text.split(urlRegex);
  return parts.map((part, i) => {
    if (urlRegex.test(part)) {
      return (
        <a
          key={i}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="text-brand font-semibold underline hover:text-brand-dark inline-flex items-center gap-1 break-all"
        >
          {part} <ExternalLink size={13} className="inline flex-shrink-0" />
        </a>
      );
    }
    return part;
  });
};

const AnnouncementDetail = () => {
  const { id } = useParams();
  const a = findAnnouncement(id);

  if (!a) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-24">
        <p className="text-brand text-xl">Announcement not found.</p>
        <Link to="/announcements" className="inline-flex items-center gap-2 text-brand underline mt-3">
          <ArrowLeft size={14} /> Back
        </Link>
      </main>
    );
  }
  const others = announcements.filter((x) => x.id !== a.id);
  return (
    <main>
      <InnerHero
        title="Announcement"
        image="https://images.unsplash.com/photo-1607013407627-6ee814329547?w=2400&q=80"
        breadcrumbs={[{ label: "Announcements", to: "/announcements" }, { label: "Detail" }]}
      />
      <section className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
        <div className="flex items-center gap-2 text-xs text-brand font-sans-ui">
          <Megaphone size={14} /> Notice <span className="opacity-50">•</span>
          <Calendar size={12} /> {a.date}
        </div>
        <h2 className="text-3xl md:text-4xl text-brand font-semibold mt-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
          {a.text}
        </h2>
        {a.description && (
          <p className="mt-6 text-[#2a2a2a]/85 text-lg leading-relaxed font-sans-ui">
            {a.description}
          </p>
        )}
        {(a.externalLink || (a.link && a.link !== `/announcement/${a.id}`)) && (
          <div className="mt-6">
            {a.externalLink ? (
              <a
                href={a.externalLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-brand text-surface px-6 py-3 text-base font-semibold hover:bg-brand-dark transition rounded shadow-sm group"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                <span>{a.linkText || "View Details"}</span>
                <ExternalLink size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            ) : (
              <Link
                to={a.link}
                className="inline-flex items-center gap-2 bg-brand text-surface px-6 py-3 text-base font-semibold hover:bg-brand-dark transition rounded shadow-sm"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {a.linkText || "View Details"}
              </Link>
            )}
          </div>
        )}
        {(a.images?.length > 0 || a.image) && (
          <div
            className={`mt-8 ${
              a.images?.length >= 3
                ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch"
                : a.images?.length === 2
                ? "grid grid-cols-1 sm:grid-cols-2 gap-6 items-stretch max-w-4xl"
                : "max-w-xl"
            }`}
          >
            {(a.images?.length > 0 ? a.images : [{ src: a.image, caption: a.text }]).map((imgItem, idx) => {
              const imgSrc = typeof imgItem === "string" ? imgItem : imgItem.src;
              const imgCaption = typeof imgItem === "string" ? a.text : (imgItem.caption || a.text);
              const isMulti = (a.images?.length || 0) > 1;
              return (
                <div key={imgSrc || idx} className="flex flex-col space-y-2">
                  {a.externalLink ? (
                    <a
                      href={a.externalLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`group relative block rounded-lg overflow-hidden border border-brand/20 shadow-md hover:shadow-2xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-brand cursor-pointer bg-white ${
                        isMulti ? "aspect-[724/1024] w-full" : ""
                      }`}
                      title={`Click to open ${a.linkText || imgCaption} in a new tab`}
                    >
                      <img
                        src={imgSrc}
                        alt={imgCaption}
                        className={`${
                          isMulti ? "w-full h-full object-fill" : "w-full h-auto object-contain"
                        } transition-transform duration-300 group-hover:scale-[1.01]`}
                      />
                      <div className="absolute inset-0 bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                        <span className="bg-brand text-surface text-sm font-semibold px-5 py-2.5 rounded-full shadow-lg flex items-center gap-2 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-200">
                          <ExternalLink size={15} /> {a.linkText || "Open Website"}
                        </span>
                      </div>
                    </a>
                  ) : (
                    <a
                      href={imgSrc}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`block rounded-lg overflow-hidden border border-brand/15 shadow-sm hover:shadow-md transition bg-white ${
                        isMulti ? "aspect-[724/1024] w-full" : ""
                      }`}
                    >
                      <img
                        src={imgSrc}
                        alt={imgCaption}
                        className={isMulti ? "w-full h-full object-fill" : "w-full h-auto object-contain"}
                      />
                    </a>
                  )}
                  {typeof imgItem === "object" && imgItem.caption && (
                    <p className="text-xs font-semibold text-brand/90 font-sans-ui text-center">
                      {imgItem.caption}
                    </p>
                  )}
                </div>
              );
            })}
            {a.externalLink && (
              <p className="text-xs text-brand/80 font-sans-ui flex items-center gap-1.5 italic sm:col-span-2 lg:col-span-3">
                <ExternalLink size={12} className="flex-shrink-0" />
                <span>Click on any flyer above to visit the official website directly.</span>
              </p>
            )}
          </div>
        )}
        {a.body ? (
          <div className="mt-8 space-y-4 text-[#2a2a2a]/85 leading-relaxed font-sans-ui text-base">
            {a.body.map((para, idx) => (
              <p key={idx}>{renderTextWithLinks(para)}</p>
            ))}
          </div>
        ) : (
          <p className="mt-5 text-[#2a2a2a]/85 leading-relaxed">
            For complete details, contact the relevant department / office at
            KLS VDIT, Haliyal. Notices are published in the order they were
            issued; for academic notices please reach out to the Examination
            Section, and for admissions notices please contact the Office of the
            Principal.
          </p>
        )}
      </section>
      <section className="bg-surface-alt/60 py-14">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h3 className="text-2xl text-brand font-semibold mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Other Announcements</h3>
          <ul className="space-y-2">
            {others.map((o) => (
              <li key={o.id}>
                <Link to={o.link || `/announcement/${o.id}`} className="flex items-center justify-between bg-white p-3 border border-brand/15 hover:border-brand">
                  <span className="text-sm text-[#2a2a2a]">{o.text}</span>
                  <ChevronRight size={16} className="text-brand" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
};

export default AnnouncementDetail;
