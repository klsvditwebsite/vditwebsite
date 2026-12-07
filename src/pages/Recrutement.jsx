import React from "react";
import { Download, Bell, Calendar, Briefcase, FileText } from "lucide-react";
import { PageHero } from "./About";

const Recrutement = () => {
  return (
    <main>
      <PageHero
        title="Recruitment"
        sub="Career Opportunities & Appointments at KLS VDIT"
        image="/Campus/hero.jpg"
      />

      {/* Latest Advertisement: October 30, 2026 (Network System Analyst/Administrator & Driver) */}
      <section className="max-w-6xl mx-auto px-6 pt-10 pb-8 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start">
        {/* Left Side: Notification Info & Advertisement Image */}
        <div className="bg-amber-50 border-2 border-amber-300 rounded-lg p-6 space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <span className="px-2.5 py-1 text-xs font-bold uppercase tracking-wider bg-red-600 text-white rounded-full flex items-center gap-1.5 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-white animate-ping" /> Latest Appointment
            </span>
            <span className="text-xs text-amber-900 font-semibold font-sans-ui flex items-center gap-1">
              <Calendar size={13} /> Posted: 30-10-2026
            </span>
          </div>

          <div className="space-y-2 text-amber-950 text-sm sm:text-[15px]">
            <p><strong>Notification No:</strong> KLSVDIT/2026/12</p>
            <div>
              <p className="font-bold mb-1">Posts &amp; Qualification / Experience:</p>
              <ul className="list-decimal list-inside space-y-1.5 pl-1">
                <li>
                  <strong>Network System Analyst / Administrator:</strong> B.E. (CS/ECE/IS)/MCA or Certificate of passing in CCNA/MCSE/RSCT (Issued by Principal Examination Body). Knowledge in Kannada (reading and writing). Min 2 years&apos; experience in networking and maintaining networking equipments or 6 years&apos; experience as Instructor.
                </li>
                <li>
                  <strong>Driver:</strong> 7th Standard or above and must possess a valid driving license for both heavy and light motor vehicles (2–3 years of experience in driving).
                </li>
              </ul>
            </div>
            <p><strong>Last Date:</strong> Within 07 days from the date of advertisement (06-11-2026).</p>
            <p className="text-xs text-amber-900/80 pt-1">
              * Submit completed application with copies of testimonials to: <em>The Principal, KLS Vishwanathrao Deshpande Institute of Technology, Udyog Vidya Nagar, Dandeli Road Haliyal, Uttara Kannada District, -581329</em>.
            </p>
          </div>

          <div className="border-t border-amber-200 pt-4 flex flex-col items-center">
            <p className="text-xs text-amber-800 font-medium mb-2">Click image below to view or download full advertisement notice:</p>
            <a
              href="/recruitment-ad-2026-12.jpg"
              target="_blank"
              rel="noopener noreferrer"
              title="Click to view full image"
              className="block w-full max-w-md group"
            >
              <img
                src="/recruitment-ad-2026-12.jpg"
                alt="KLS VDIT Recruitment Advertisement October 30, 2026 - Network System Analyst/Administrator and Driver"
                className="w-full h-auto border border-amber-300 rounded shadow-md group-hover:shadow-xl transition-all duration-200 cursor-zoom-in"
              />
            </a>
          </div>
        </div>

        {/* Right Side: PDF Application Downloads */}
        <div className="space-y-5 md:sticky md:top-6">
          <div>
            <h3 className="text-2xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Download Application Forms
            </h3>
            <p className="text-sm text-[#3a3a3a]/80 leading-relaxed mt-1">
              Please download the prescribed application form below, fill it out completely, and submit it along with copies of your testimonials as indicated in the notification instructions.
            </p>
          </div>

          <div className="space-y-3.5">
            <a
              href="/downloads/application_non_teaching_staff.pdf"
              download="application_non_teaching_staff.pdf"
              className="w-full bg-brand text-surface py-3.5 px-4 text-base font-semibold hover:bg-brand-dark transition flex items-center justify-center gap-2.5 rounded shadow-sm group"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              <Download size={19} className="group-hover:translate-y-0.5 transition-transform" /> 
              Application Form for Non-Teaching Staff
            </a>
          </div>

          <div className="bg-surface/60 border border-brand/10 rounded p-4 text-xs text-[#3a3a3a]/80 space-y-1.5 leading-relaxed">
            <p className="font-semibold text-brand">Instructions for Applicants:</p>
            <ul className="list-disc list-inside space-y-1 pl-1">
              <li>Ensure all testimonials, marksheets, licenses, and experience certificates are attached.</li>
              <li>Candidates must possess working knowledge in Kannada (reading and writing).</li>
              <li>Applications must reach the Principal&apos;s office within 07 days of advertisement.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6 my-4">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-amber-200" />
          </div>
          <div className="relative flex justify-center text-xs uppercase tracking-widest text-[#3a3a3a]/60">
            <span className="bg-[#fbfbf9] px-3 font-semibold">Previous Notifications</span>
          </div>
        </div>
      </div>

      {/* Previous Advertisement: October 15, 2026 (Assistant Instructor) */}
      <section className="max-w-6xl mx-auto px-6 pt-6 pb-8 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start opacity-90 hover:opacity-100 transition-opacity">
        <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-6 space-y-4">
          <div className="space-y-1 text-amber-900 text-sm sm:text-base">
            <p><strong>Notification No:</strong> KLSVDIT/2026/11</p>
            <p><strong>Date:</strong> 15-10-2026</p>
            <p><strong>Post:</strong> Assistant Instructor (Civil, EEE &amp; ECE)</p>
            <p><strong>Status:</strong> Completed / Archived</p>
          </div>
          <div className="border-t border-amber-200/60 pt-4 flex justify-center">
            <a href="/recruitment-ad-2026-11.jpg" target="_blank" rel="noopener noreferrer" title="Click to view full image" className="block w-full max-w-md">
              <img
                src="/recruitment-ad-2026-11.jpg"
                alt="KLS VDIT Recruitment Advertisement October 15, 2026 - Assistant Instructor"
                className="w-full h-auto border border-amber-200/80 rounded shadow-sm hover:shadow-md transition-shadow duration-200 cursor-zoom-in"
              />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            October 2026 (15-10-2026) Notification Forms
          </h3>
          <p className="text-sm text-[#3a3a3a]/70 leading-relaxed mb-4">
            Archived application format for the October 2026 Assistant Instructor recruitment drive.
          </p>
          <a
            href="/downloads/application_non_teaching_staff.pdf"
            download="application_non_teaching_staff.pdf"
            className="w-full bg-surface-alt text-brand border border-brand/20 py-2.5 text-sm font-semibold hover:bg-brand/10 transition flex items-center justify-center gap-2 rounded shadow-sm"
          >
            <Download size={16} /> Application for Non-Teaching Staff / Assistant Instructor
          </a>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <hr className="border-t border-amber-200/40" />
      </div>

      {/* Previous Advertisement: August 2026 */}
      <section className="max-w-6xl mx-auto px-6 pt-6 pb-8 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start opacity-90 hover:opacity-100 transition-opacity">
        <div className="bg-amber-50/70 border border-amber-200 rounded-lg p-6 space-y-4">
          <div className="space-y-1 text-amber-900 text-sm sm:text-base">
            <p><strong>Notification No:</strong> KLSVDIT/2026/08</p>
            <p><strong>Date:</strong> 13-08-2026</p>
            <p><strong>Post:</strong> Assistant Professor (Civil & Mathematics)</p>
            <p><strong>Status:</strong> Completed / Archived</p>
          </div>
          <div className="border-t border-amber-200/60 pt-4 flex justify-center">
            <a href="/recruitment-ad-2026-08.jpg" target="_blank" rel="noopener noreferrer" title="Click to view full image" className="block w-full max-w-md">
              <img
                src="/recruitment-ad-2026-08.jpg"
                alt="KLS VDIT Recruitment Advertisement August 2026"
                className="w-full h-auto border border-amber-200/80 rounded shadow-sm hover:shadow-md transition-shadow duration-200 cursor-zoom-in"
              />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            August 2026 Notification Forms
          </h3>
          <p className="text-sm text-[#3a3a3a]/70 leading-relaxed mb-4">
            Archived application format for the August 2026 faculty recruitment drive.
          </p>
          <a
            href="/downloads/Application_Format_for_Asst_Prof.pdf"
            download="Application_Format_for_Asst_Prof.pdf"
            className="w-full bg-surface-alt text-brand border border-brand/20 py-2.5 text-sm font-semibold hover:bg-brand/10 transition flex items-center justify-center gap-2 rounded shadow-sm"
          >
            <Download size={16} /> Application for Assistant Professor
          </a>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-6xl mx-auto px-6">
        <hr className="border-t border-amber-200/40" />
      </div>

      {/* Previous Advertisement: July 2026 */}
      <section className="max-w-6xl mx-auto px-6 pt-8 pb-16 grid md:grid-cols-[1.1fr_0.9fr] gap-10 items-start opacity-75 hover:opacity-100 transition-opacity">
        <div className="bg-amber-50/50 border border-amber-200/60 rounded-lg p-6 space-y-4">
          <div className="space-y-1 text-amber-900 text-sm sm:text-base">
            <p><strong>Notification No:</strong> KLSVDIT/2026/07</p>
            <p><strong>Date:</strong> 30-07-2026</p>
            <p><strong>Status:</strong> Completed / Archived</p>
          </div>
          <div className="border-t border-amber-200/60 pt-4 flex justify-center">
            <a href="/recruitment-ad.jpg" target="_blank" rel="noopener noreferrer" title="Click to view full image" className="block w-full max-w-md">
              <img
                src="/recruitment-ad.jpg"
                alt="KLS VDIT Recruitment Advertisement July 2026"
                className="w-full h-auto border border-amber-200/80 rounded shadow-sm hover:shadow-md transition-shadow duration-200 cursor-zoom-in"
              />
            </a>
          </div>
        </div>

        <div className="space-y-4">
          <h3 className="text-xl text-brand/80 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            July 2026 Notification Forms
          </h3>
          <p className="text-sm text-[#3a3a3a]/70 leading-relaxed mb-4">
            Archived application formats for the July 2026 recruitment drive.
          </p>
          <div className="space-y-2.5">
            <a
              href="/downloads/application_non_teaching_staff.pdf"
              download="application_non_teaching_staff.pdf"
              className="w-full bg-surface-alt text-brand border border-brand/20 py-2.5 text-sm font-semibold hover:bg-brand/10 transition flex items-center justify-center gap-2 rounded shadow-sm"
            >
              <Download size={16} /> Application for non-teaching staff
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Recrutement;
