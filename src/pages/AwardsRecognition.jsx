import React, { useState } from "react";
import InnerHero from "../components/InnerHero";
import { X } from "lucide-react";

const recognitionImages = [
  "iic_3_5_star_rank_2024_25.jpg",
  "iei_commendable_performance_award_2026.jpg",
  "fkcci_excellence_skill_development_award_2026.jpg",
  "IMG-20260203-WA0039.jpg",
  "image9.png",
  "image8.png",
  "image11.png",
  "image19.jpeg",
  "image22.jpeg",
  "Carrer 360.jpg",
  "image15.png",
  "col.jpg",
  "Seema b award.jpeg",
  "image1.png",
  "IMG-20260122-WA0074.jpg",
  "image12.png",
  "image21.jpeg",
  "image14.png",
  "IMG-20260121-WA0009.jpg",
  "Cancer Hospital Appriciation.jpg",
  "image7.jpeg",
  "image17.png",
  "Screenshot_20260104_082252_Chrome.jpg",
  "UPSC 739 rank KLS VDIT.jpg",
  "Kannada Kalasha 2024.jpg",
  "IMG-20260402-WA0020.jpg",
  "image10.png",
  "20260122_213005.jpg",
  "IEI award details.jpg",
  
  "UPSC.jpg",
  "image18.png",
  "image13.jpeg",
  "image3.jpeg",
  "MOU Russia.jpg",
  "Gate clear 1.jpg",
  "platinum award.jpg",
  "Rossia MoU.jpg",
  "image16.png",
];

const customTitles = {
  "iic_3_5_star_rank_2024_25.jpg": "Institution's Innovation Council (IIC 7.0) - 3.5 Star / 5 Star Rank Award (AY 2024-25)",
  "iei_commendable_performance_award_2026.jpg": "IEI Commendable Performance Award (2026)",
  "fkcci_excellence_skill_development_award_2026.jpg": "FKCCI Excellence in Skill Development Award (2026)",
};

const getTitle = (fileName) =>
  customTitles[fileName] ||
  fileName
    .replace(/\.[^.]+$/, "")
    .replace(/[-_]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const masonryOffsets = [
  "sm:mt-0",
  "sm:mt-8",
  "sm:mt-3",
  "sm:mt-12",
  "sm:mt-5",
  "sm:mt-0",
  "sm:mt-10",
  "sm:mt-4",
];

const AwardsRecognition = () => {
  const [selectedImage, setSelectedImage] = useState(null);

  return (
    <main>
      <InnerHero
        title="Awards & Recognition"
        image="/Recognitions/platinum award.jpg"
        breadcrumbs={[
          { label: "About" },
          { label: "Awards & Recognition" },
        ]}
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-5 [column-fill:_balance]">
          {recognitionImages.map((fileName, index) => (
            <article
              key={fileName}
              onClick={() => setSelectedImage(fileName)}
              className={`mb-5 break-inside-avoid overflow-hidden rounded-sm bg-white border border-brand/15 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand/10 cursor-pointer ${
                masonryOffsets[index % masonryOffsets.length]
              }`}
            >
              <div className="bg-surface-alt">
                <img
                  src={`/Recognitions/${fileName}`}
                  alt={getTitle(fileName)}
                  className="block w-full h-auto"
                  loading="lazy"
                  onError={(e) => {
                    e.target.onerror = null;
                    if (fileName === "iei_commendable_performance_award_2026.jpg") {
                      e.target.src = "/Recognitions/iei_commendable_performance_award_2026.png";
                    }
                  }}
                />
              </div>
            </article>
          ))}
        </div>
      </section>

      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm px-4 py-6 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="bg-white max-w-3xl w-full max-h-[92vh] overflow-auto border border-brand/20 shadow-2xl relative rounded-sm"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 border-b border-brand/10 bg-white sticky top-0 z-10">
              <h2
                className="text-xl md:text-2xl text-brand font-semibold capitalize"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {getTitle(selectedImage)}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedImage(null)}
                className="text-brand hover:text-brand-dark p-1 rounded transition-colors"
                aria-label="Close"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-2 bg-[#f8f9fa] flex items-center justify-center">
              <img
                src={`/Recognitions/${selectedImage}`}
                alt={getTitle(selectedImage)}
                className="max-h-[75vh] w-auto object-contain mx-auto"
                onError={(e) => {
                  e.target.onerror = null;
                  if (selectedImage === "iei_commendable_performance_award_2026.jpg") {
                    e.target.src = "/Recognitions/iei_commendable_performance_award_2026.png";
                  }
                }}
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default AwardsRecognition;
