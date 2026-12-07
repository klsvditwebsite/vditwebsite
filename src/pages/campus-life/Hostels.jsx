import React from "react";
import InnerLayout from "../InnerLayout";
import { Link } from "react-router-dom";
import { Shield, ArrowRight } from "lucide-react";

const hostelSections = [
  {
    id: "girls-hostel",
    label: "Girls Residence",
    title: "Girls Hostel",
    description:
      "The Girls Hostel provides a safe, comfortable, and student-friendly residential environment. It supports academic focus, personal growth, and community living through disciplined management.",
    to: "/campus-life/girls-hostel",
    stats: [
      { label: "Hostels", value: "2" },
      { label: "Total Rooms", value: "104" },
      { label: "Capacity", value: "247" },
    ],
    highlights: [
      "24/7 CCTV surveillance & secure boundary",
      "RO Purified drinking water & coolers",
      "Dedicated 500 Mbps internet & Wi-Fi",
      "Indoor/outdoor sports & mini gym",
    ],
  },
  {
    id: "boys-hostel",
    label: "Boys Residence",
    title: "Boys Hostel",
    description:
      "The Boys Hostel offers residential facilities with essential amenities for students. The hostel environment encourages academic discipline, peer learning, and a balanced campus life experience.",
    to: "/campus-life/boys-hostel",
    stats: [
      { label: "Hostels", value: "1" },
      { label: "Total Rooms", value: "82" },
      { label: "Capacity", value: "218" },
    ],
    highlights: [
      "Well-furnished rooms & study environment",
      "Hygienic mess serving quality meals",
      "Pure drinking water & hot water facilities",
      "24/7 Wi-Fi & electricity backup",
    ],
  },
];

const Hostels = () => {
  return (
    <InnerLayout
      title="Hostels"
      image="/Campus/hostel.jpg"
      breadcrumbs={[
        { label: "Campus Life", to: "/campus" },
        { label: "Hostels" },
      ]}
      sidebar={null}
    >
      <section>
        <div className="mb-10">
          <h2
            className="text-3xl md:text-4xl text-brand font-semibold"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Hostel Facilities
          </h2>
          <p className="text-[#3a3a3a]/80 mt-2 text-sm max-w-2xl">
            KLS VDIT offers secure and comfortable on-campus housing, providing students with a home away from home to support their academic journey.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 md:gap-10">
          {hostelSections.map((hostel) => (
            <div
              key={hostel.title}
              id={hostel.id}
              className="bg-white border border-brand/15 hover:border-brand/35 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col justify-between group"
            >
              <div>
                {/* Header Badge */}
                <div className="flex items-center justify-between mb-6">
                  <span className="text-[11px] uppercase tracking-[0.25em] bg-brand/10 text-brand px-3 py-1 font-semibold font-sans-ui">
                    {hostel.label}
                  </span>
                  <div className="w-10 h-10 rounded-full bg-brand/5 flex items-center justify-center text-brand">
                    <Shield size={20} />
                  </div>
                </div>

                {/* Title */}
                <h3
                  className="text-3xl text-brand font-semibold mb-4"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {hostel.title}
                </h3>

                {/* Description */}
                <p className="text-[#2a2a2a]/85 leading-relaxed text-[15px] mb-6">
                  {hostel.description}
                </p>

                {/* Quick Dashboard */}
                <div className="grid grid-cols-3 gap-2 bg-brand/5 p-4 mb-6 border border-brand/10">
                  {hostel.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <div className="text-lg font-bold text-brand leading-none">
                        {stat.value}
                      </div>
                      <div className="text-[9px] uppercase tracking-wider text-[#3a3a3a]/70 font-sans-ui font-semibold mt-1">
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Highlights List */}
                <div className="space-y-2 mb-8">
                  <h4 className="text-xs uppercase tracking-wider text-brand font-semibold font-sans-ui mb-3">
                    Key Features
                  </h4>
                  {hostel.highlights.map((highlight) => (
                    <div key={highlight} className="flex items-start gap-2.5 text-sm text-[#2a2a2a]/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-brand mt-1.5 flex-shrink-0" />
                      <span>{highlight}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* View Details Link */}
              <div className="pt-6 border-t border-brand/10 mt-auto">
                <Link
                  to={hostel.to}
                  className="inline-flex items-center gap-2 text-sm text-brand font-semibold group-hover:text-brand-hover transition-colors"
                >
                  View Details & Rules
                  <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </InnerLayout>
  );
};

export default Hostels;