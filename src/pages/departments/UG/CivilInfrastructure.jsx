import React from "react";
import { Link } from "react-router-dom";
import InnerHero from "../../../components/InnerHero";
import {
  ArrowLeft,
  Building2,
  Images,
  HardHat,
  CheckCircle2,
} from "lucide-react";

const infrastructureImages = [
  {
    src: "/Infrastructure/CIVIL/new/Basic-Surveying-Practice-Laboratory.JPG",
    title: "Basic Surveying Practice Laboratory",
    alt: "Basic Surveying Practice Laboratory",
  },
  {
    src: "/Infrastructure/CIVIL/new/Building-Material-and-Testing-Laboratory.JPG",
    title: "Building Material and Testing Laboratory",
    alt: "Building Material and Testing Laboratory",
  },
  {
    src: "/Infrastructure/CIVIL/new/Concrete-and-Highway-Material-testing-Laboratory.JPG",
    title: "Concrete and Highway Material testing Laboratory",
    alt: "Concrete and Highway Material testing Laboratory",
  },
  {
    src: "/Infrastructure/CIVIL/new/Engineering-Geology-Laboratory.JPG",
    title: "Engineering Geology Laboratory",
    alt: "Engineering Geology Laboratory",
  },
  {
    src: "/Infrastructure/CIVIL/new/Environmental-Engineering-Laboratory.JPG",
    title: "Environmental Engineering Laboratory",
    alt: "Environmental Engineering Laboratory",
  },
  {
    src: "/Infrastructure/CIVIL/new/Fluid-Mechanics-and-Hydraulic-Machine-Laboratory.JPG",
    title: "Fluid Mechanics and Hydraulic Machine Laboratory",
    alt: "Fluid Mechanics and Hydraulic Machine Laboratory",
  },
];

const facilities = [

  "Building Material and Testing Laboratory",
  "Basic Surveying Practice Laboratory",
  "Engineering Geology Laboratory",
  "Fluid Mechanics and Hydraulic Machine Laboratory",
  "CAD lab and SAL lab",
  "Concrete and Highway Material testing Laboratory",
  "Geotechnical Engineering Laboratory",
  "Environmental Engineering Laboratory.",

  // "Survey Laboratory",
  // "Geotechnical Engineering Laboratory",
  // "Environmental Engineering Laboratory",
  // "Concrete Technology Laboratory",
  // "Transportation Engineering Laboratory",
  // "CAD Laboratory",
  // "Project Work Facilities",
  // "Smart Classrooms",
];

const CivilInfrastructure = () => (
  <main>
    <InnerHero
      title="Civil Engineering Infrastructure"
      image="/Infrastructure/CIVIL/CIVIL (10).png"
      breadcrumbs={[
        { label: "Academics", to: "/academics" },
        { label: "Civil Engineering", to: "/programme/civil" },
        { label: "Infrastructure" },
      ]}
    />

    <section className="bg-surface-alt/60 border-b border-brand/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-3 text-xs font-sans-ui font-semibold tracking-wider text-brand">
        <Link
          to="/programme/civil"
          className="inline-flex items-center gap-2 uppercase hover:underline"
        >
          <ArrowLeft size={14} />
          Back to Civil Engineering
        </Link>
      </div>
    </section>

    <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
      <div className="grid lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          <section>
            <div className="flex items-end justify-between gap-4 mb-5">
              <div>
                <h2
                  className="text-2xl md:text-3xl text-brand font-semibold flex items-center gap-2"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  <Images size={22} />
                  Infrastructure Gallery
                </h2>

                <p className="text-sm text-[#3a3a3a]/80 italic mt-1">
                  Laboratories, facilities, and learning spaces
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              {infrastructureImages.map((image) => (
                <figure
                  key={image.src}
                  className="bg-white border border-brand/15 overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>

                  <figcaption className="px-4 py-3">
                    <span className="text-xs uppercase tracking-widest text-brand font-semibold">
                      {image.title}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>

          <section>
            <h2
              className="text-2xl md:text-3xl text-brand font-semibold flex items-center gap-2 mb-5"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <Building2 size={22} />
              Facilities
            </h2>

            <div className="bg-white border border-brand/15 p-5">
              <ul className="grid md:grid-cols-2 gap-x-6 gap-y-2 pl-5 list-disc text-sm text-[#2a2a2a]/85 leading-relaxed">
                {facilities.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        <aside className="space-y-5">
          <div className="bg-white border border-brand/15 p-5 lg:sticky lg:top-36 self-start">
            <h4 className="text-xs uppercase tracking-widest text-brand font-semibold">
              Infrastructure Facts
            </h4>

            <div className="mt-3 space-y-3 text-sm">
              <div className="flex items-center gap-2">
                <HardHat size={14} className="text-brand" />
                <span>
                  Department Labs: <strong>05+</strong>
                </span>
              </div>

              <div>
                Survey Lab: <strong>Available</strong>
              </div>

              <div>
                CAD Lab: <strong>Available</strong>
              </div>

              <div>
                Smart Classrooms: <strong>1</strong>
              </div>

              <div>
                Software Tools<strong> – E survey </strong>
              </div>
            </div>

            <Link
              to="/programme/civil"
              className="block mt-5 text-center bg-brand text-surface py-2.5 text-sm font-semibold hover:bg-brand-dark transition"
            >
              Department Overview
            </Link>

            <div className="mt-6 pt-5 border-t border-brand/10">
              <h4 className="text-xs uppercase tracking-widest text-brand font-semibold mb-3">
                Key Laboratories
              </h4>

              <ul className="space-y-2 text-sm text-[#2a2a2a]">
                {[
                  "Building Material and Testing Laboratory",
                  "Basic Surveying Practice Laboratory",
                  "Engineering Geology Laboratory",
                  "Fluid Mechanics and Hydraulic Machine Laboratory",
                  "CAD lab and SAL lab",
                  "Concrete and Highway Material testing Laboratory",
                  "Geotechnical Engineering Laboratory",
                  "Environmental Engineering Laboratory.",

                ].map((item) => (
                  <li key={item} className="flex items-start gap-2 leading-snug">
                    <CheckCircle2
                      size={14}
                      className="mt-0.5 shrink-0 text-brand"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </aside>
      </div>
    </section>
  </main>
);

export default CivilInfrastructure;
