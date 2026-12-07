import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "./About";
import { X, ExternalLink } from "lucide-react";

export const newsColumn1 = [
  {
    id: "n-20261207-project-exhibition-inauguration-vdit",
    title: "ಇಂದು ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರದರ್ಶನ ಉದ್ಘಾಟನೆ: ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿ ಅಂತಿಮ ವರ್ಷದ ವಿದ್ಯಾರ್ಥಿಗಳ ಪ್ರಾಜೆಕ್ಟ್ ಪ್ರದರ್ಶನ",
    category: "Events",
    date: "07-12-2026",
    newspaper: "Print Media",
    image: "/newspaper/07-12-2026_project_exhibition_inauguration_vdit.jpg",
  },
  {
    id: "n-20261204-kannada-prabha-cyber-crime-awareness",
    title: "ಸೈಬರ್ ವಂಚಕರಿಂದ ದೂರವಿರಿ: ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿಯಲ್ಲಿ ಸೈಬರ್ ಅಪರಾಧಗಳ ಕುರಿತು ಜಾಗೃತಿ ಕಾರ್ಯಕ್ರಮ - ಕನ್ನಡಪ್ರಭ",
    category: "Events",
    date: "04-12-2026",
    newspaper: "Kannada Prabha",
    image: "/newspaper/04-12-2026_kannada_prabha_cyber_crime_awareness_vdit.jpg",
  },
  {
    id: "n-20261125-janamadhyama-academic-administrative-audit",
    title: "ವಿಡಿಐಟಿ: ಶೈಕ್ಷಣಿಕ ಹಾಗೂ ಆಡಳಿತಾತ್ಮಕ ಆಡಿಟ್ ಯಶಸ್ವಿ - ಜನಮಾಧ್ಯಮ",
    category: "Academic",
    date: "25-11-2026",
    newspaper: "Janamadhyama",
    image: "/newspaper/25-11-2026_janamadhyama_academic_administrative_audit.jpg",
  },
  {
    id: "n-20261125-loka-suddi-academic-administrative-audit",
    title: "ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿಯಲ್ಲಿ ಶೈಕ್ಷಣಿಕ, ಆಡಳಿತಾತ್ಮಕ ಆಡಿಟ್ ಯಶಸ್ವಿ - ಲೋಕ ಸುದ್ದಿ",
    category: "Academic",
    date: "25-11-2026",
    newspaper: "Loka Suddi",
    image: "/newspaper/25-11-2026_loka_suddi_academic_administrative_audit.jpg",
  },
  {
    id: "n-20261122-vijayavani-umang-2-0-cultural-fest",
    title: "ಉಮಂಗ್ 2.0 ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ: ಸಂಜನಾ ಧವಳೆಗೆ ಅತ್ಯುತ್ತಮ ವಿದ್ಯಾರ್ಥಿ ಪುರಸ್ಕಾರ - ವಿಜಯವಾಣಿ",
    category: "Events",
    date: "22-11-2026",
    newspaper: "Vijayavani",
    image: "/newspaper/22-11-2026_vijayavani_umang_2_0_cultural_fest_awards.jpg",
  },
  {
    id: "n-20261122-udayavani-sanjana-dhavale-best-student",
    title: "ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿಯ ಅತ್ಯುತ್ತಮ ವಿದ್ಯಾರ್ಥಿಯಾಗಿ ಸಂಜನಾ ಧವಳೆ ಸನ್ಮಾನ - ಉದಯವಾಣಿ",
    category: "Achievements",
    date: "22-11-2026",
    newspaper: "Udayavani",
    image: "/newspaper/22-11-2026_udayavani_sanjana_dhavale_best_student_award.jpg",
  },
  {
    id: "n-20261120-tatvanishtha-tanushree-bharatanatyam-award",
    title: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಭರತನಾಟ್ಯ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ತನುಶ್ರೀಗೆ ಪ್ರಶಸ್ತಿ - ತತ್ವನಿಷ್ಠ",
    category: "Achievements",
    date: "20-11-2026",
    newspaper: "Tatvanishtha",
    image: "/newspaper/20-11-2026_tatvanishtha_tanushree_international_bharatanatyam_award.jpg",
  },
  {
    id: "n-20261120-hosa-diganta-tanushree-bharatanatyam-award",
    title: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಭರತನಾಟ್ಯ ಸ್ಪರ್ಧೆ: ತನುಶ್ರೀಗೆ ಪುರಸ್ಕಾರ - ಹೊಸ ದಿಗಂತ",
    category: "Achievements",
    date: "20-11-2026",
    newspaper: "Hosa Diganta",
    image: "/newspaper/20-11-2026_hosa_diganta_tanushree_international_bharatanatyam_award.jpg",
  }
];

export const newsColumn2 = [
  {
    id: "n-20261204-cyber-crime-social-media-awareness",
    title: "ಸಾಮಾಜಿಕ ಜಾಲತಾಣಗಳಲ್ಲಿ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿ ಹಂಚಿಕೊಳ್ಳದಿರಿ: ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿಯಲ್ಲಿ ಸೈಬರ್ ಅಪರಾಧ ಜಾಗೃತಿ ಕಾರ್ಯಕ್ರಮ",
    category: "Events",
    date: "04-12-2026",
    newspaper: "Print Media",
    image: "/newspaper/04-12-2026_cyber_crime_social_media_awareness_vdit.jpg",
  },
  {
    id: "n-20261125-vijayavani-academic-administrative-audit",
    title: "ವಿಡಿಐಟಿ ಶೈಕ್ಷಣಿಕ, ಆಡಳಿತಾತ್ಮಕ ಆಡಿಟ್ ಪೂರ್ಣ - ವಿಜಯವಾಣಿ",
    category: "Academic",
    date: "25-11-2026",
    newspaper: "Vijayavani",
    image: "/newspaper/25-11-2026_vijayavani_academic_administrative_audit.jpg",
  },
  {
    id: "n-20261125-konkana-vahini-academic-administrative-audit",
    title: "ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿಯಲ್ಲಿ ಶೈಕ್ಷಣಿಕ ಹಾಗೂ ಆಡಳಿತಾತ್ಮಕ ಆಡಿಟ್: ನೂತನ ತಂತ್ರಜ್ಞಾನಗಳ ಬಳಕೆಗೆ ತಜ್ಞರ ಮೆಚ್ಚುಗೆ - ಕೊಂಕಣವಾಹಿನಿ",
    category: "Academic",
    date: "25-11-2026",
    newspaper: "Konkan Vahini",
    image: "/newspaper/25-11-2026_konkana_vahini_academic_administrative_audit.jpg",
  },
  {
    id: "n-20261123-konkana-vahini-umang-2-0-sanjana-dhavale",
    title: "ಹಳಿಯಾಳದ ವಿಡಿಐಟಿಯಲ್ಲಿ 'ಉಮಂಗ್ 2.0' ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವಕ್ಕೆ ತೆರೆ: ಸಂಜನಾ ಧವಳೆಗೆ ಅತ್ಯುತ್ತಮ ವಿದ್ಯಾರ್ಥಿ ಪುರಸ್ಕಾರ - ಕೊಂಕಣವಾಹಿನಿ",
    category: "Events",
    date: "23-11-2026",
    newspaper: "Konkan Vahini",
    image: "/newspaper/23-11-2026_konkana_vahini_umang_2_0_sanjana_dhavale.jpg",
  },
  {
    id: "n-20261122-janamadhyama-umang-2-0-cultural-fest",
    title: "ಹಳಿಯಾಳ: ಕೆಎಲ್‌ಎಸ್ ವಿಡಿಐಟಿ ಉಮಂಗ್ 2.0 ಯಶಸ್ವಿ ಸಂಪನ್ನ - ಜನಮಾಧ್ಯಮ",
    category: "Events",
    date: "22-11-2026",
    newspaper: "Janamadhyama",
    image: "/newspaper/22-11-2026_janamadhyama_umang_2_0_cultural_fest.jpg",
  },
  {
    id: "n-20261122-samadarshi-umang-2-0-kannada-songs-concert",
    title: "ವಿಡಿಐಟಿಯಲ್ಲಿ ಹರಿದ ಕನ್ನಡ ಗೀತೆಗಳ ಸುಧೆ - ಸಮದರ್ಶಿ",
    category: "Events",
    date: "22-11-2026",
    newspaper: "Samadarshi",
    image: "/newspaper/22-11-2026_samadarshi_umang_2_0_kannada_concert.jpg",
  },
  {
    id: "n-20261120-kannada-prabha-tanushree-bharatanatyam-award",
    title: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಭರತನಾಟ್ಯ ಸ್ಪರ್ಧೆ: ತನುಶ್ರೀಗೆ ಪುರಸ್ಕಾರ - ಕನ್ನಡಪ್ರಭ",
    category: "Achievements",
    date: "20-11-2026",
    newspaper: "Kannada Prabha",
    image: "/newspaper/20-11-2026_kannada_prabha_tanushree_international_bharatanatyam_award.jpg",
  },
  {
    id: "n-20261120-kannada-prabha-print-tanushree-bharatanatyam-award",
    title: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಭರತನಾಟ್ಯ ಸ್ಪರ್ಧೆ: ತನುಶ್ರೀಗೆ ಪುರಸ್ಕಾರ (ಮುದ್ರಣ ಆವೃತ್ತಿ) - ಕನ್ನಡಪ್ರಭ",
    category: "Achievements",
    date: "20-11-2026",
    newspaper: "Kannada Prabha",
    image: "/newspaper/20-11-2026_kannada_prabha_print_tanushree_bharatanatyam_award.jpg",
  }
];

export const newsColumn3 = [
  {
    id: "n-20261204-kannada-prabha-print-cyber-crime-awareness",
    title: "ಸೈಬರ್ ವಂಚಕರಿಂದ ದೂರವಿರಿ: ಸೈಬರ್ ಅಪರಾಧಗಳ ಕುರಿತು ಜಾಗೃತಿ ಕಾರ್ಯಾಗಾರ (ಮುದ್ರಣ ಆವೃತ್ತಿ) - ಕನ್ನಡಪ್ರಭ",
    category: "Events",
    date: "04-12-2026",
    newspaper: "Kannada Prabha",
    image: "/newspaper/04-12-2026_kannada_prabha_print_cyber_crime_awareness_vdit.jpg",
  },
  {
    id: "n-20261128-kanakadasa-jayanti-vdit",
    title: "ವಿಡಿಐಟಿಯಲ್ಲಿ ದಾಸ ಶ್ರೇಷ್ಠ ಕನಕದಾಸರ 539ನೇ ಜಯಂತಿ ಆಚರಣೆ",
    category: "Events",
    date: "28-11-2026",
    newspaper: "Shubhodaya Varte",
    image: "/newspaper/28-11-2026_kanakadasa_jayanti_celebration_vdit.jpg",
  },
  {
    id: "n-20261123-udayavani-umang-2-0-sanjana-dhavale",
    title: "ಸಂಭ್ರಮದ ಉಮಂಗ್ 2.0 ಉತ್ಸವ: ಅತ್ಯುತ್ತಮ ವಿದ್ಯಾರ್ಥಿ ಪ್ರಶಸ್ತಿ ಸ್ವೀಕರಿಸಿದ ಸಂಜನಾ ಧವಳೆ - ಉದಯವಾಣಿ",
    category: "Events",
    date: "23-11-2026",
    newspaper: "Udayavani",
    image: "/newspaper/23-11-2026_udayavani_umang_2_0_sanjana_dhavale.jpg",
  },
  {
    id: "n-20261122-kannada-prabha-umang-2-0-cultural-fest",
    title: "ವಿಡಿಐಟಿಯಲ್ಲಿ 'ಉಮಂಗ್ 2.0' ಸಾಂಸ್ಕೃತಿಕ ಉತ್ಸವ - ಕನ್ನಡಪ್ರಭ",
    category: "Events",
    date: "22-11-2026",
    newspaper: "Kannada Prabha",
    image: "/newspaper/22-11-2026_kannada_prabha_umang_2_0_cultural_fest.jpg",
  },
  {
    id: "n-20261120-samadarshi-tanushree-bharatanatyam-award",
    title: "ಅಂತರಾಷ್ಟ್ರೀಯ ಭರತನಾಟ್ಯ ಸ್ಪರ್ಧೆಯಲ್ಲಿ ತನುಶ್ರೀಗೆ ಪುರಸ್ಕಾರ - ಸಮದರ್ಶಿ",
    category: "Achievements",
    date: "20-11-2026",
    newspaper: "Samadarshi",
    image: "/newspaper/20-11-2026_samadarshi_tanushree_international_bharatanatyam_award.jpg",
  },
  {
    id: "n-20261120-janamadhyama-tanushree-bharatanatyam-award",
    title: "ಅಂತಾರಾಷ್ಟ್ರೀಯ ಭರತನಾಟ್ಯ ಸ್ಪರ್ಧೆ: ತನುಶ್ರೀಗೆ ಪುರಸ್ಕಾರ - ಜನಮಾಧ್ಯಮ",
    category: "Achievements",
    date: "20-11-2026",
    newspaper: "Janamadhyama",
    image: "/newspaper/20-11-2026_janamadhyama_tanushree_international_bharatanatyam_award.jpg",
  },
  {
    id: "n-20261120-tarun-bharat-dr-amit-chate-fdp",
    title: "व्यावसायिक कौशल्यवृद्धीसाठी डॉ. अमित चाटे यांचे मार्गदर्शन - तरुण भारत",
    category: "Academic",
    date: "20-11-2026",
    newspaper: "Tarun Bharat",
    image: "/newspaper/20-11-2026_tarun_bharat_dr_amit_chate_faculty_development.jpg",
  },
  {
    id: "n-20261120-loka-suddi-teaching-guidance-program",
    title: "ಬೋಧನಾ ಮಾರ್ಗದರ್ಶನ ಕಾರ್ಯಕ್ರಮ ಯಶಸ್ವಿ - ಲೋಕ ಸುದ್ದಿ",
    category: "Academic",
    date: "20-11-2026",
    newspaper: "Loka Suddi",
    image: "/newspaper/20-11-2026_loka_suddi_teaching_guidance_program.jpg",
  }
];

export const newsItems = [
  ...newsColumn1,
  ...newsColumn2,
  ...newsColumn3
];

export const flyerItems = [
  {
    id: "f-cyber-crime-awareness-red-ribbon-2026",
    title: "Cyber Crime Awareness: Think Before You Click — An Awareness Talk on Cyber Crime & Digital Safety by Mr. Kiran Patil (PSI, Haliyal Police Station), Red Ribbon Club (01-12-2026)",
    image: "/flyers/cyber_crime_awareness_talk_red_ribbon_club_2026.jpg",
  },
  {
    id: "f-mech-patent-heat-transfer-2026",
    title: "Congratulations on Publishing the Patent: 'Heat transfer enhancement using multi-jet nozzle with swirl' — Mechanical Engineering Dept. (Dr. Shankar Badiger, Dr. Gururaj Hatti, Prof. Naveen Hiremath & Final Year Students, 27-11-2026)",
    image: "/flyers/mech_patent_heat_transfer_enhancement_multi_jet_nozzle_2026.jpg",
  },
  {
    id: "f-best-outgoing-student-2027-announcement",
    title: "Announcement — Best Outgoing Student of the Year 2027: Celebrating Excellence, Dedication & Outstanding Contributions (21st November 2026)",
    image: "/flyers/best_outgoing_student_of_the_year_2027_announcement_2026.jpg",
  },
  {
    id: "f-umang-2-0-concert-shri-harsha-shweta-hiremath-2026",
    title: "UMANG 2.0 Annual Social Gathering — Live in Concert: Shri Harsha & Shweta Hiremath (20-11-2026)",
    image: "/flyers/umang_2_0_live_in_concert_shri_harsha_shweta_hiremath_2026.jpg",
  },
  {
    id: "f-umang-2-0-concert-shri-harsha-2026",
    title: "UMANG 2.0 Annual Social Gathering — Live in Concert: Shri Harsha (20-11-2026)",
    image: "/flyers/umang_2_0_live_in_concert_shri_harsha_2026.jpg",
  },
  {
    id: "f-umang-2-0-themed-days-2026",
    title: "UMANG 2.0 Cultural Extravaganza — Themed Days Celebration (16th – 19th November 2026)",
    image: "/flyers/umang_2_0_themed_days_celebration_2026.jpg",
  },
  {
    id: "f-eee-expert-talk-electric-motors-2026",
    title: "Expert Talk on Recent Advancements in Electric Motors by Dr. Amarkumar Kushwaha (IIT Dharwad) — Organized by Dept. of EEE (13-11-2026)",
    image: "/flyers/eee_expert_talk_electric_motors_2026.jpg",
  },
  {
    id: "f-prepindia-sprint-5-top-10-2026",
    title: "PrepIndia Sprint 5 — Top 10 Performers (AI Powered Career Readiness Platform) — Congratulations to 2027 Graduating Batch Outstanding Performers (11-11-2026)",
    image: "/flyers/prepindia_sprint_5_top_10_performers_2026.jpg",
  },
  {
    id: "f-sedemac-70-students-selected-2026",
    title: "Congratulations to 70 Students from 2027 Graduating Batch (ECE & EEE) Selected in SEDEMAC Mechatronics Ltd., Pune for Internship cum Placement (07-11-2026)",
    image: "/flyers/sedemac_mechatronics_70_students_selected_2026.jpg",
  },
  {
    id: "f-hackfusion-2-0-main-2026",
    title: "HACKFUSION 2.0 — National Level 24 Hours Hackathon (30 & 31 Oct 2026) Organized by Dept. of CSE & CSE (AIML)",
    image: "/flyers/hackfusion_2_0_main_flyer_2026.jpg",
    externalLink: "https://hackfusion20.vercel.app/#",
  },
  {
    id: "f-hackfusion-2-0-jury-2026",
    title: "Welcome to our Esteemed Jury Members for HACKFUSION 2.0 — National Level 24 Hours Hackathon (30 & 31 Oct 2026)",
    image: "/flyers/hackfusion_2_0_jury_members_2026.jpg",
    externalLink: "https://hackfusion20.vercel.app/#",
  },
  {
    id: "f-dandiya-beats-2026",
    title: "Dandiya Beats — Let's Play, Dance & Celebrate! Organized by VDIT Cultural Club (16-10-2026)",
    image: "/flyers/dandiya_beats_cultural_club_2026.jpg",
  },
  {
    id: "f-webcraft-aiml-2026",
    title: "WebCraft: Build Your First Website — One-Day Hands-On Web Development Session by Dept of CSE (AIML), CSI & ACM (15-10-2026)",
    image: "/flyers/webcraft_aiml_workshop_2026.jpg",
  },
  {
    id: "f-eduskills-innovation-driven-institution-award-2026",
    title: "Innovation Driven Institution Award — EduSkills Connect 2026 Next GEN Skill Conclave (Jaipur)",
    image: "/flyers/eduskills_innovation_driven_institution_award_2026.jpg",
  },
  {
    id: "f-eduskills-5-years-partnership-2026",
    title: "Certificate of Appreciation — Celebrating 5 Years of EduSkills Partnership & CoE Programme Excellence",
    image: "/flyers/eduskills_5_years_partnership_certificate.jpg",
  },
  {
    id: "f-iic-3-5-star-rank-2024-25",
    title: "Institution Innovation Council (IIC 7.0) — 3.5 Star / 5 Star Rank Award for Innovational & Entrepreneurial (I&E) Activities (Academic Year 2024-25)",
    image: "/flyers/iic_3_5_star_rank_2024_25.jpg",
  }
];

const NewsEvents = () => {
  const [tab, setTab] = useState("news");
  const [selectedNews, setSelectedNews] = useState(null);

  const renderNewsCard = (n) => (
    <button
      type="button"
      onClick={() => setSelectedNews(n)}
      key={n.id}
      className="bg-white border border-brand/10 card-hover block text-left w-full group overflow-hidden transition-all duration-300 hover:shadow-lg"
    >
      <div className="bg-neutral-50 overflow-hidden">
        <img
          src={n.image}
          alt={n.title}
          loading="lazy"
          className="w-full h-auto object-cover group-hover:scale-[1.01] transition-transform duration-300"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = "/dummy_image.jpeg";
          }}
        />
      </div>
      <div className="p-4 border-t border-brand/5">
        <div className="flex items-center justify-between text-xs text-brand/70 mb-2 font-medium">
          <span className="bg-brand/10 text-brand px-2 py-0.5 text-[11px] uppercase tracking-wider font-semibold">
            {n.category || "News"}
          </span>
          {n.date && (
            <span className="text-gray-500 text-[12px] font-sans">
              {n.date}
            </span>
          )}
        </div>
        <h3
          className="text-brand text-[15px] font-semibold leading-snug group-hover:text-gold transition-colors"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          {n.title}
        </h3>
      </div>
    </button>
  );

  return (
    <main>
      <PageHero
        title="News & Flyers"
        sub="Latest Press Releases, Media Coverage & Events at KLS VDIT"
        image="/Campus/newshero.jpg"
      />

      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="flex gap-2 border-b border-brand/20 mb-8 font-sans-ui">
          {[
            ["news", `Newspaper Coverage (${newsItems.length})`],
            ["flyers", `Flyers & Notices (${flyerItems.length})`],
          ].map(([k, l]) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`px-5 py-3 text-sm font-semibold tracking-widest transition-colors ${
                tab === k
                  ? "text-brand border-b-2 border-brand font-bold"
                  : "text-[#3a3a3a] hover:text-brand"
              }`}
            >
              {l.toUpperCase()}
            </button>
          ))}
        </div>

        {tab === "news" ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-start">
              <div className="space-y-8">
                {newsColumn1.map(renderNewsCard)}
              </div>
              <div className="space-y-8">
                {newsColumn2.map(renderNewsCard)}
              </div>
              <div className="space-y-8">
                {newsColumn3.map(renderNewsCard)}
              </div>
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {flyerItems.map((f) => (
                <button
                  type="button"
                  onClick={() => setSelectedNews(f)}
                  key={f.id}
                  className="bg-white border border-brand/10 card-hover block overflow-hidden text-left w-full group"
                >
                  <div className="bg-white aspect-[3/4] overflow-hidden flex-shrink-0 flex items-center justify-center">
                    <img
                      src={f.image}
                      alt={f.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/dummy_image.jpeg";
                      }}
                    />
                  </div>
                  <div className="p-5 border-t border-brand/5">
                    <h3
                      className="text-brand text-[15px] font-semibold leading-tight line-clamp-2 group-hover:text-gold transition-colors"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {f.title}
                    </h3>
                  </div>
                </button>
              ))}
            </div>
          </>
        )}
      </section>

      {selectedNews && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm px-4 py-6 flex items-center justify-center animate-fadeIn"
          role="dialog"
          aria-modal="true"
          aria-labelledby="news-modal-title"
          onClick={() => setSelectedNews(null)}
        >
          <div
            className="bg-white max-w-4xl w-full max-h-[92vh] overflow-auto border border-brand/20 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="sticky top-0 bg-white/95 backdrop-blur-md z-10 flex items-start justify-between gap-4 p-5 border-b border-brand/10">
              <div>
                <h2
                  id="news-modal-title"
                  className="text-xl md:text-2xl text-brand font-semibold leading-tight"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {selectedNews.title}
                </h2>
                {selectedNews.date && (
                  <p className="text-xs text-gray-500 mt-1">
                    Published: {selectedNews.date} {selectedNews.newspaper ? `| Source: ${selectedNews.newspaper}` : ""}
                  </p>
                )}
                {selectedNews.externalLink && (
                  <a
                    href={selectedNews.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 bg-brand text-white text-xs font-semibold rounded hover:bg-brand-dark transition-colors"
                  >
                    <span>Visit Official Website</span>
                    <ExternalLink size={12} />
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedNews(null)}
                className="text-brand hover:text-red-600 p-1.5 transition-colors"
                aria-label="Close news preview"
              >
                <X size={24} />
              </button>
            </div>
            <div className="p-4 bg-neutral-100 flex flex-col items-center">
              {selectedNews.externalLink ? (
                <div className="w-full flex flex-col items-center">
                  <a
                    href={selectedNews.externalLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative block cursor-pointer overflow-hidden rounded shadow hover:shadow-xl transition-all"
                    title="Click to visit website"
                  >
                    <img
                      src={selectedNews.image}
                      alt={selectedNews.title}
                      className="w-full h-auto max-w-3xl transition-transform duration-300 group-hover:scale-[1.01]"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = "/dummy_image.jpeg";
                      }}
                    />
                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
                      <span className="bg-brand text-white text-sm font-semibold px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                        <ExternalLink size={15} /> Visit Website
                      </span>
                    </div>
                  </a>
                  <p className="text-xs text-brand font-medium mt-2 flex items-center gap-1">
                    <ExternalLink size={12} /> Click the flyer above to visit {selectedNews.externalLink}
                  </p>
                </div>
              ) : (
                <img
                  src={selectedNews.image}
                  alt={selectedNews.title}
                  className="w-full h-auto max-w-3xl shadow"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = "/dummy_image.jpeg";
                  }}
                />
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
};

export default NewsEvents;
