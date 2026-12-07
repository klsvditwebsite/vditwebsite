import React from "react";
import { Link } from "react-router-dom";
import InnerHero from "../components/InnerHero";
import { announcements } from "../data/mock";
import { Megaphone, Calendar } from "lucide-react";

const Announcements = () => (
  <main>
    <InnerHero
      title="Announcements"
      image="https://images.unsplash.com/photo-1607013407627-6ee814329547?w=2400&q=80"
      breadcrumbs={[{ label: "Announcements" }]}
    />
    <section className="max-w-5xl mx-auto px-6 lg:px-10 py-12">
      <div className="space-y-3">
        {announcements.map((a) => {
          const isExternal = a.link && a.link.startsWith("http");
          const CardComponent = isExternal ? "a" : Link;
          const cardProps = isExternal
            ? { href: a.link, target: "_blank", rel: "noopener noreferrer" }
            : { to: a.link || `/announcement/${a.id}` };

          return (
            <CardComponent
              {...cardProps}
              key={a.id}
              className={`flex items-start gap-4 p-5 border card-hover ${
                a.highlight
                  ? "bg-amber-50/40 border-amber-300"
                  : "bg-white border-brand/15"
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                a.highlight ? "bg-amber-100 text-amber-700" : "bg-brand/10 text-brand"
              }`}>
                <Megaphone size={18} />
              </div>
              <div className="flex-1">
                <p className="text-[#2a2a2a] font-medium leading-snug">
                  {a.highlight && (
                    <span className="px-1.5 py-0.5 text-[9px] bg-red-600 text-white font-bold rounded animate-pulse mr-2 inline-block align-middle">
                      NEW
                    </span>
                  )}
                  <span className="align-middle">{a.text}</span>
                </p>
                <p className="text-xs text-brand mt-1 flex items-center gap-1 font-sans-ui"><Calendar size={12} /> {a.date}</p>
              </div>
            </CardComponent>
          );
        })}
      </div>
    </section>
  </main>
);

export default Announcements;
