import React, { useState } from "react";
import { Link } from "react-router-dom";
import { PageHero } from "./About";
import { X, ExternalLink } from "lucide-react";

export const newsColumn1 = [
  {
    id: "n-20261211-janamadhyama-ai-workshop-vdit",
    title: "ಆರ್ಟಿಫಿಶಿಯಲ್ ಇಂಟೆಲಿಜೆನ್ಸ್ ಕಾರ್ಯಾಗಾರ ಯಶಸ್ವಿ ಸಂಪನ್ನ - ಜನಮಾಧ್ಯಮ",
    category: "Events",
    date: "11-12-2026",
    newspaper: "Janamadhyama",
    image: "/newspaper/11-12-2026_janamadhyama_ai_workshop_vdit.jpg",
  },
  {
    id: "n-20261211-print-pg-certificate-course-vdit",
    title: "ಸ್ನಾತಕೋತ್ತರ ಪದವಿ ಪ್ರಮಾಣ ಪತ್ರ ಕೋರ್ಸ್ ಪೂರ್ಣ: ವಿಡಿಐಟಿ ಪ್ರಾಧ್ಯಾಪಕರಾದ ಪ್ರೊ. ನ್ಯಾನ್ಸಿ ಪಿ. ಹಾಗೂ ಪ್ರೊ. ಕಾಂಚನ ಕೆ. ಸಾಧನೆ",
    category: "Achievements",
    date: "11-12-2026",
    newspaper: "Print Media",
    image: "/newspaper/11-12-2026_print_pg_certificate_course_vdit_faculty.jpg",
  },
  {
    id: "n-20261210-lokadhwani-vdit-faculty-cyber-security-achievement",
    title: "ವಿಡಿಐಟಿ ಪ್ರಾಧ್ಯಾಪಕರ ಸಾಧನೆ: ಪ್ರೊ. ನ್ಯಾನ್ಸಿ ಪಿ ಹಾಗೂ ಪ್ರೊ. ಕಾಂಚನ್ ಕೆ ಸೈಬರ್ ಭದ್ರತೆ ಸ್ನಾತಕೋತ್ತರ ಪದವಿ ಪ್ರಮಾಣ ಪತ್ರ ಕೋರ್ಸ್ ಪೂರ್ಣ - ಲೋಕಧ್ವನಿ",
    category: "Achievements",
    date: "10-12-2026",
    newspaper: "Lokadhwani",
    image: "/newspaper/10-12-2026_lokadhwani_vdit_faculty_iiit_cyber_security_pg_cert.jpg",
  },
  {
    id: "n-20261208-tatvanishtha-entrepreneurship-program-vdit",
    title: "ಕಲ್ಪನೆಗಳನ್ನು ಉತ್ಪನ್ನಗಳಾಗಿ ಪರಿವರ್ತಿಸಿ ಉದ್ಯಮಿಗಳಾಗಿ: ಪ್ರವರ್ ಹೆಗಡೆ - ತತ್ವನಿಷ್ಠ",
    category: "Events",
    date: "08-12-2026",
    newspaper: "Tatvanishtha",
    image: "/newspaper/08-12-2026_tatvanishtha_entrepreneurship_program_vdit.jpg",
  },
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
  }
];

export const newsColumn2 = [
  {
    id: "n-20261211-samadarshi-ai-workshop-vdit",
    title: "ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ ಸಮರ್ಪಕ ಬಳಕೆ ಕುರಿತು ಪ್ರಾಯೋಗಿಕ ಕಾರ್ಯಾಗಾರ - ಸಮದರ್ಶಿ",
    category: "Events",
    date: "11-12-2026",
    newspaper: "Samadarshi",
    image: "/newspaper/11-12-2026_samadarshi_ai_workshop_vdit.jpg",
  },
  {
    id: "n-20261210-janamadhyama-vdit-faculty-cyber-security-achievement",
    title: "ಪಿಜಿ ಕೋರ್ಸ್: ವಿಡಿಐಟಿ ಪ್ರಾಧ್ಯಾಪಕರ ಸಾಧನೆ - ಜನಮಾಧ್ಯಮ",
    category: "Achievements",
    date: "10-12-2026",
    newspaper: "Janamadhyama",
    image: "/newspaper/10-12-2026_janamadhyama_vdit_faculty_iiit_cyber_security_pg_cert.jpg",
  },
  {
    id: "n-20261208-janamadhyama-entrepreneurship-program-vdit",
    title: "ಹಳಿಯಾಳ: ವಿಡಿಐಟಿಯಲ್ಲಿ ಉದ್ಯಮಶೀಲತೆ ಮಾಹಿತಿ ಕಾರ್ಯಕ್ರಮ ಯಶಸ್ವಿ - ಜನಮಾಧ್ಯಮ",
    category: "Events",
    date: "08-12-2026",
    newspaper: "Janamadhyama",
    image: "/newspaper/08-12-2026_janamadhyama_entrepreneurship_program_vdit.jpg",
  },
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
  }
];

export const newsColumn3 = [
  {
    id: "n-20261211-udayavani-pravar-hegde-entrepreneurship-vdit",
    title: "ವಿದ್ಯಾರ್ಥಿಗಳು ಕಲ್ಪನೆಯನ್ನು ಉತ್ಪನ್ನವಾಗಿ ಪರಿವರ್ತಿಸುವತ್ತ ಶ್ರಮಿಸಲಿ: ಪ್ರವರ್ ಹೆಗಡೆ - ಉದಯವಾಣಿ",
    category: "Events",
    date: "11-12-2026",
    newspaper: "Udayavani",
    image: "/newspaper/11-12-2026_udayavani_pravar_hegde_entrepreneurship_vdit.jpg",
  },
  {
    id: "n-20261210-konkana-vahini-vdit-faculty-cyber-security-achievement",
    title: "ಸೈಬರ್ ಭದ್ರತೆ ವಿಷಯದಲ್ಲಿ ವಿಡಿಐಟಿಯ ಪ್ರಾಧ್ಯಾಪಕರಿಗೆ ಸ್ನಾತಕೋತ್ತರ ಪ್ರಮಾಣಪತ್ರ - ಕೊಂಕಣವಾಹಿನಿ",
    category: "Achievements",
    date: "10-12-2026",
    newspaper: "Konkan Vahini",
    image: "/newspaper/10-12-2026_konkana_vahini_vdit_faculty_iiit_cyber_security_pg_cert.jpg",
  },
  {
    id: "n-20261210-print-vdit-faculty-cyber-security-achievement",
    title: "ಹಳಿಯಾಳ: ವಿಡಿಐಟಿ ಪ್ರಾಧ್ಯಾಪಕರ ಸಾಧನೆ",
    category: "Achievements",
    date: "10-12-2026",
    newspaper: "Print Media",
    image: "/newspaper/10-12-2026_print_vdit_faculty_iiit_cyber_security_pg_cert.jpg",
  },
  {
    id: "n-20261208-samadarshi-entrepreneurship-program-vdit",
    title: "ಉದ್ಯಮಶೀಲತೆ ಮಾಹಿತಿ ಕಾರ್ಯಕ್ರಮ ಯಶಸ್ವಿ - ಸಮದರ್ಶಿ",
    category: "Events",
    date: "08-12-2026",
    newspaper: "Samadarshi",
    image: "/newspaper/08-12-2026_samadarshi_entrepreneurship_program_vdit.jpg",
  },
  {
    id: "n-20261208-print-entrepreneurship-program-vdit",
    title: "ಕಲ್ಪನೆಗೆ ಉತ್ಪನ್ನದ ರೂಪ ನೀಡಲು ಮುಂದಾಗಿ: ಹೆಗಡೆ",
    category: "Events",
    date: "08-12-2026",
    newspaper: "Print Media",
    image: "/newspaper/08-12-2026_print_entrepreneurship_program_vdit.jpg",
  },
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
  }
];

export const newsItems = [
  ...newsColumn1,
  ...newsColumn2,
  ...newsColumn3
];

export const flyerItems = [
  {
    id: "f-walmi-water-conservation-seminar-2026",
    title: "One Day Seminar on 'Conservation of Water Bodies, Soil and Rain Water Harvesting' — Organized by WALMI Dharwad & KLS VDIT, Haliyal (11-12-2026)",
    image: "/flyers/walmi_conservation_water_bodies_soil_rainwater_harvesting_2026.jpg",
  },
  {
    id: "f-cse-value-added-courses-2026",
    title: "Department of Computer Science & Engineering — Value Added Courses (Add-on & Online Courses through Infosys Springboard & Cisco NetAcad, Academic Year 2025-26)",
    image: "/flyers/cse_value_added_courses_infosys_springboard_cisco_2026.jpg",
  },
  {
    id: "f-kls-87th-foundation-day-2026",
    title: "The Karnataka Law Society — 87th Foundation Day & Inaugural Function of the New Administrative Block (Chief Guest: Shri. D.K. Shivkumar, 10-12-2026)",
    image: "/flyers/kls_87th_foundation_day_new_admin_block_2026.jpg",
  },
  {
    id: "f-cse-ai-dev-tools-workshop-2026",
    title: "One-Day Hands-on Workshop on 'AI Dev Tools' by Mr. Adeep Konnur (Founder & CEO, Sales X AI) — Organized by Dept. of CSE, CSI & ACM (10-12-2026)",
    image: "/flyers/cse_ai_dev_tools_workshop_adeep_konnur_2026.jpg",
  },
  {
    id: "f-ece-futureskills-prime-137-students-2026",
    title: "Congratulations to 137 7th Semester ECE Students for Completing Certification Courses (Java Full Stack, Data Science, Computer Vision Onramp) on Future Skills Prime via AICTE & EduSkills (AY 2026-27)",
    image: "/flyers/ece_137_students_futureskills_prime_certifications_2026.jpg",
  },
  {
    id: "f-mech-applied-ai-amity-65-students-2026",
    title: "Department of Mechanical Engineering — 65 7th Semester Students Successfully Completed Skill Enhancement Course on 'Applied AI: Generative, Creative and Multimodal Intelligence' (Amity University, AY 2026-27)",
    image: "/flyers/mech_65_students_applied_ai_amity_university_2026.jpg",
  },
  {
    id: "f-utthan-network-psa-2026",
    title: "KLS VDIT Haliyal Joins the UTTHAN Network — Upscaling Tier-2 and Tier-3 Higher Education Institutions (Office of Principal Scientific Adviser to the Govt. of India, 08-12-2026)",
    image: "/flyers/utthan_network_psa_govt_of_india_2026.jpg",
  },
  {
    id: "f-ece-innovision-2026",
    title: "INNOVISION 2026 — Project Exhibition Organized by Department of Electronics and Communication Engineering (07-12-2026)",
    image: "/flyers/ece_project_exhibition_innovision_2026.jpg",
  },
  {
    id: "f-edc-idea-to-enterprise-2026",
    title: "From Idea to Enterprise — Interaction with an Entrepreneur: Pravar Hegde (Founder & Director, ProBharath Technologies), Entrepreneurship Development Cell (07-12-2026)",
    image: "/flyers/edc_from_idea_to_enterprise_pravar_hegde_2026.jpg",
  },
  {
    id: "f-cse-patent-iot-water-quality-2026",
    title: "Congratulations on Publishing the Patent: 'IoT-Based Water Quality Monitoring System Using RC Boat for Aquacultural Application' — Dept. of CSE (Dr. Shankar Badiger, Dr. Venkatesh Shankar, Mr. Pranesh Kulkarni & 2025 Batch Alumni, 04-12-2026)",
    image: "/flyers/cse_patent_iot_water_quality_monitoring_rc_boat_2026.jpg",
  },
  {
    id: "f-wipro-aerospace-joshi-kushal-2026",
    title: "Congratulations to Joshi Kushal Sudhir (Mechanical Engineering, 2027 Graduating Batch) on Being Selected in Wipro Aerospace (03-12-2026)",
    image: "/flyers/wipro_aerospace_joshi_kushal_sudhir_mech_2026.jpg",
  },
  {
    id: "f-spashtai-prepindia-career-readiness-2026",
    title: "Introducing AI-Driven Learning for Career Readiness & Placement Success in Association with SpashtAI & PrepIndia — Training & Placement Cell (03-12-2026)",
    image: "/flyers/spashtai_prepindia_ai_career_readiness_2026.jpg",
  },
  {
    id: "f-barclays-soft-skill-training-2026",
    title: "One Day Soft Skill Training Program by Barclays in Association with Hope Foundation — Training & Placement Cell (30-11-2026 to 12-12-2026)",
    image: "/flyers/barclays_hope_foundation_soft_skill_training_2026.jpg",
  },
  {
    id: "f-aiml-ict-academy-certificates-2026",
    title: "Department of CSE (AI&ML) in Association with ICT Academy — Certificate Programs Completed in Honeywell, UI/UX, IBM Cyber Security, Celonis Data Mining, Infosys Data Analytics & MongoDB",
    image: "/flyers/aiml_ict_academy_certificate_programs_2026.jpg",
  },
  {
    id: "f-cse-siemens-data-science-master-2026",
    title: "Celebrating Student Achievement — 95 Final Year CSE Students Successfully Completed Siemens Data Science Master Certification in Association with AICTE & EduSkills (2026-27)",
    image: "/flyers/cse_siemens_data_science_master_95_students_2026.jpg",
  },
  {
    id: "f-cyber-crime-awareness-red-ribbon-2026",
    title: "Cyber Crime Awareness: Think Before You Click — An Awareness Talk on Cyber Crime & Digital Safety by Mr. Kiran Patil (PSI, Haliyal Police Station), Red Ribbon Club (01-12-2026)",
    image: "/flyers/cyber_crime_awareness_talk_red_ribbon_club_2026.jpg",
  },
  {
    id: "f-mech-patent-heat-transfer-2026",
    title: "Congratulations on Publishing the Patent: 'Heat transfer enhancement using multi-jet nozzle with swirl' — Mechanical Engineering Dept. (Dr. Shankar Badiger, Dr. Gururaj Hatti, Prof. Naveen Hiremath & Final Year Students, 27-11-2026)",
    image: "/flyers/mech_patent_heat_transfer_enhancement_multi_jet_nozzle_2026.jpg",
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
