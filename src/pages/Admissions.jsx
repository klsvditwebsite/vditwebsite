import React, { useState } from "react";
import { PageHero } from "./About";
import { Check, ArrowRight, Download, Building, CreditCard } from "lucide-react";
import { undergraduateProgrammes, postgraduateProgrammes } from "./departments/programmeIndex";

const Admissions = () => {
  const enquiryApiUrl = `${process.env.REACT_APP_ENQUIRY_API_BASE_URL || ""}/api/enquiry.php`;
  const hiddenEnquiryProgrammeIds = ["bsh", "industrial-electronics", "thermal-power"];
  const admissionProgrammes = [...undergraduateProgrammes, ...postgraduateProgrammes].filter(
    (programme) => !hiddenEnquiryProgrammeIds.includes(programme.id)
  );
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    city: "",
    email: "",
    phone: "",
    source: "",
    courses: [],
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const toggleCourse = (id) => {
    setForm((p) => ({
      ...p,
      courses: p.courses.includes(id)
        ? p.courses.filter((c) => c !== id)
        : [...p.courses, id],
    }));
  };

  const handlePhoneChange = (e) => {
    setForm({ ...form, phone: e.target.value.replace(/\D/g, "").slice(0, 10) });
  };

  const submit = async (e) => {
    e.preventDefault();
    setError("");

    if (form.phone.length !== 10) {
      setError("Please enter a valid 10 digit phone number.");
      return;
    }

    if (form.courses.length === 0) {
      setError("Please select at least one course.");
      return;
    }

    setSubmitting(true);

    try {
      const formBody = new URLSearchParams();
      Object.entries(form).forEach(([key, value]) => {
        if (Array.isArray(value)) {
          value.forEach((item) => formBody.append(`${key}[]`, item));
        } else {
          formBody.append(key, value);
        }
      });

      const response = await fetch(enquiryApiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8",
        },
        body: formBody.toString(),
      });
      const responseText = await response.text();
      let data = {};

      try {
        data = responseText ? JSON.parse(responseText) : {};
      } catch {
        data = {};
      }

      if (!response.ok || !data.success) {
        const textPreview = responseText ? responseText.slice(0, 500) : "";
        const serverMessage =
          response.status >= 500
            ? "Unable to send enquiry right now. Please contact the admissions office directly."
            : data.message;

        throw new Error(
          serverMessage ||
            `Unable to send enquiry. Server returned ${response.status} ${response.statusText}. Response: ${textPreview || "No response body"}`
        );
      }

      setSubmitted(true);
    } catch (err) {
      const isNetworkError =
        err instanceof TypeError ||
        ["Failed to fetch", "Load failed", "NetworkError when attempting to fetch resource."].includes(err.message);
      const fallbackNetworkMessage = [
        "Request failed before the server returned a readable response.",
        `API URL: ${enquiryApiUrl}`,
        "Possible causes: API file not uploaded, CORS blocked the response, SSL/network issue, or PHP crashed before sending headers.",
        "Open DevTools > Network > enquiry.php to inspect the status and response.",
      ].join(" ");

      setError(
        isNetworkError
          ? fallbackNetworkMessage :
        err.message ||
          fallbackNetworkMessage
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main>
      <PageHero
        title="Admissions 2026-27"
        sub="Join VDIT and shape the next generation of engineers"
        image="/Campus/admissionhero.jpg"
      />

      <section id="apply" className="max-w-7xl mx-auto px-6 lg:px-10 py-16 grid lg:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-4xl text-brand mb-4 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            How to Apply
          </h2>
          <p className="text-[#2a2a2a]/85 leading-relaxed mb-6">
            Admission to all undergraduate engineering programmes at VDIT is
            through Karnataka CET / COMEDK / management quota as per VTU and
            Government of Karnataka norms. Postgraduate programmes are
            admitted via PGCET / GATE / unfilled seats by management.
          </p>
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            {[
              ["CET", "E135"],
              ["COMEDK", "E-74"],
            ].map(([label, value]) => (
              <div key={label} className="bg-brand text-white px-5 py-4">
                <p className="text-xs uppercase tracking-[0.16em] font-sans-ui font-semibold">
                  {label}
                </p>
                <p
                  className="text-2xl font-semibold mt-1"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
          <ol className="space-y-4">
            {[
              "Register and complete KCET / COMEDK / PGCET as applicable",
              "Participate in Karnataka Examinations Authority counselling",
              "Choose VDIT (College code: E184) and your preferred programme",
              "Report at VDIT with original documents and complete enrolment",
            ].map((step, i) => (
              <li key={i} className="flex gap-3 items-start">
                <span className="w-7 h-7 rounded-full bg-brand text-surface text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-sans-ui font-semibold">
                  {i + 1}
                </span>
                <span className="text-[15px] text-[#2a2a2a]">{step}</span>
              </li>
            ))}
          </ol>

          <div className="mt-9 flex flex-wrap gap-3 justify-start">
            <a
              href="/downloads/admissions/KLS-Admission-Brochure.pdf"
              download
              className="inline-flex items-center justify-center gap-2 bg-brand px-4 py-2.5 text-xs font-bold uppercase tracking-normal text-surface shadow-sm transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
            >
              <Download size={14} strokeWidth={2.4} />
              Download Brochure
            </a>
          </div>


        </div>

        <div className="bg-white p-6 md:p-8 border border-brand/15 shadow-sm">
          <h3 className="text-2xl text-brand mb-1 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Admission Enquiry 2026-27</h3>
          <p className="text-sm text-[#3a3a3a]/80 mb-5">Fill in your details and our team will get in touch.</p>

          {submitted ? (
            <div className="py-10 text-center">
              <div className="w-14 h-14 rounded-full bg-brand mx-auto flex items-center justify-center text-surface mb-4">
                <Check size={28} />
              </div>
              <p className="text-brand font-semibold text-xl mb-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Thank you!</p>
              <p className="text-[#3a3a3a]/85 text-sm">Your enquiry has been recorded. Our admissions team will reach out shortly.</p>
              <button onClick={() => { setSubmitted(false); setForm({ firstName: "", lastName: "", city: "", email: "", phone: "", source: "", courses: [] }); }} className="mt-5 text-brand underline text-sm">Submit another enquiry</button>
            </div>
          ) : (
            <form onSubmit={submit} className="space-y-3 font-sans-ui">
              <div className="grid grid-cols-2 gap-3">
                <input required value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First Name *" className="px-3 py-2.5 border border-brand/30 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 rounded" />
                <input required value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last Name *" className="px-3 py-2.5 border border-brand/30 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 rounded" />
              </div>
              <input required value={form.city} onChange={(e) => setForm({ ...form, city: e.target.value })} placeholder="City *" className="w-full px-3 py-2.5 border border-brand/30 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 rounded" />
              <input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email *" className="w-full px-3 py-2.5 border border-brand/30 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 rounded" />
              <input required type="tel" inputMode="numeric" pattern="[0-9]{10}" maxLength={10} value={form.phone} onChange={handlePhoneChange} placeholder="Phone Number *" className="w-full px-3 py-2.5 border border-brand/30 text-sm focus:outline-none focus:ring-2 focus:ring-brand/40 rounded" />
              <select required value={form.source} onChange={(e) => setForm({ ...form, source: e.target.value })} className="w-full px-3 py-2.5 border border-brand/30 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-brand/40 rounded">
                <option value="">How did you hear about us? *</option>
                <option>Friends &amp; Family</option>
                <option>Web Search</option>
                <option>Social Media</option>
                <option>Education Fair</option>
                <option>Newspaper / Print</option>
              </select>
              <div>
                <p className="text-sm text-[#3a3a3a] mb-2">Courses you are interested in *</p>
                <div className="space-y-2">
                  {admissionProgrammes.map((d) => (
                    <label key={d.id} className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={form.courses.includes(d.id)} onChange={() => toggleCourse(d.id)} className="w-4 h-4 accent-brand" />
                      <span>{d.name}</span>
                    </label>
                  ))}
                </div>
              </div>
              {error && (
                <p className="text-sm text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded">
                  {error}
                </p>
              )}
              <button disabled={submitting} type="submit" className="w-full bg-brand text-surface py-3 text-sm font-semibold hover:bg-brand-dark transition flex items-center justify-center gap-2 rounded disabled:opacity-70 disabled:cursor-not-allowed">
                {submitting ? "Sending..." : "Enquire"} <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </section>

      {/* FEE PAYMENT SECTION */}
      <section id="fees-payment" className="bg-surface-alt/40 border-y border-brand/10 py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <div className="max-w-xl mb-10">
            <h2 className="text-3xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Fee Payment Bank Accounts
            </h2>
            <p className="text-xs text-[#2a2a2a]/80 mt-2 leading-relaxed">
              Parents and students can pay the college academic fees and hostel accommodation fees directly using the respective bank account details below.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* College Fee Details Card */}
            <div className="bg-white border border-brand/15 hover:border-brand/35 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col justify-between group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[4px] bg-brand" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    College Fee Payment
                  </h3>
                  <div className="w-9 h-9 rounded-full bg-brand/5 flex items-center justify-center text-brand">
                    <Building size={18} />
                  </div>
                </div>
                <p className="text-xs text-[#2a2a2a]/70 mb-6 leading-relaxed">
                  Pay the academic or admission fees directly through NEFT / RTGS / IMPS or UPI.
                </p>
                <div className="space-y-4 text-xs">
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Account Holder</span>
                    <span className="font-semibold text-brand text-right">PRINCIPAL KLS VDIT</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Bank Name</span>
                    <span className="font-semibold text-[#2a2a2a] text-right">KARNATAKA BANK LTD.</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Account Number</span>
                    <span className="font-mono font-semibold text-brand text-right select-all">1812500101964601</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">IFSC Code</span>
                    <span className="font-mono font-semibold text-[#2a2a2a] text-right select-all">KARB0000181</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Branch Name</span>
                    <span className="font-semibold text-[#2a2a2a] text-right">DANDELI</span>
                  </div>
                  <div className="flex justify-between items-baseline pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">UPI ID</span>
                    <span className="font-mono font-semibold text-[#2a2a2a] text-right select-all">9449454542@kbl</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-brand/10 pt-4 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] text-[#3a3a3a]/80 italic max-w-[70%] leading-relaxed">
                  * Note: Please email transaction proof to <a href="mailto:accounts@klsvdit.edu.in" className="text-brand underline font-medium">accounts@klsvdit.edu.in</a>.
                </p>
                <a
                  href="/downloads/admissions/KBL-Bank-Details.pdf"
                  download
                  className="inline-flex items-center justify-center gap-1.5 border border-brand text-brand hover:bg-brand hover:text-white px-3.5 py-2 text-xs font-bold uppercase tracking-normal shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30 self-start sm:self-center whitespace-nowrap"
                >
                  <Download size={13} strokeWidth={2.4} />
                  Download PDF
                </a>
              </div>
            </div>

            {/* Hostel Fee Details Card */}
            <div className="bg-white border border-brand/15 hover:border-brand/35 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-8 flex flex-col justify-between group relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-[4px] bg-[#d97706]" />
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-2xl text-[#d97706] font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                    Hostel Fee Payment
                  </h3>
                  <div className="w-9 h-9 rounded-full bg-[#d97706]/5 flex items-center justify-center text-[#d97706]">
                    <CreditCard size={18} />
                  </div>
                </div>
                <p className="text-xs text-[#2a2a2a]/70 mb-6 leading-relaxed">
                  Pay the hostel accommodation fees directly through NEFT / RTGS / IMPS.
                </p>
                <div className="space-y-4 text-xs">
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Account Holder</span>
                    <span className="font-semibold text-brand text-right">PRINCIPAL KLS VDIT</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Bank Name</span>
                    <span className="font-semibold text-[#2a2a2a] text-right">UNION BANK OF INDIA</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Account Number</span>
                    <span className="font-mono font-semibold text-brand text-right select-all">520101227314499</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">IFSC Code</span>
                    <span className="font-mono font-semibold text-[#2a2a2a] text-right select-all">UBIN0900630</span>
                  </div>
                  <div className="flex justify-between items-baseline border-b border-brand/10 pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">Branch Name</span>
                    <span className="font-semibold text-[#2a2a2a] text-right">HALIYAL</span>
                  </div>
                  <div className="flex justify-between items-baseline pb-2">
                    <span className="text-[10px] uppercase text-[#3a3a3a]/70 tracking-wider font-semibold">MICR Code</span>
                    <span className="font-mono font-semibold text-[#2a2a2a] text-right select-all">581026552</span>
                  </div>
                </div>
              </div>
              <div className="border-t border-brand/10 pt-4 mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <p className="text-[11px] text-[#3a3a3a]/80 italic max-w-[70%] leading-relaxed">
                  * Note: Please email transaction proof to <a href="mailto:accounts@klsvdit.edu.in" className="text-brand underline font-medium">accounts@klsvdit.edu.in</a>.
                </p>
                <a
                  href="/downloads/admissions/Hostel-Bank-Details.pdf"
                  download
                  className="inline-flex items-center justify-center gap-1.5 border border-[#d97706] text-[#d97706] hover:bg-[#d97706] hover:text-white px-3.5 py-2 text-xs font-bold uppercase tracking-normal shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d97706]/30 self-start sm:self-center whitespace-nowrap"
                >
                  <Download size={13} strokeWidth={2.4} />
                  Download PDF
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="eligibility" className="bg-surface-alt/60 py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2 className="text-3xl text-brand mb-6 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Eligibility</h2>
          <ul className="space-y-3 text-[15px] text-[#2a2a2a]/85">
            <li>• <strong>B.E. (4 years):</strong> Pass in PUC II / 10+2 with Physics, Mathematics and one of Chemistry/Biology/Computer Science with at least 45% (40% for OBC) and a valid KCET / COMEDK rank.</li>
            <li>• <strong>M.Tech (2 years):</strong> A B.E./B.Tech in the relevant branch with first class and a valid PGCET / GATE score.</li>
            <li>• <strong>Lateral Entry (B.E. 2nd year):</strong> A 3-year diploma in engineering with at least 45% and a valid Diploma CET rank.</li>
          </ul>
        </div>
      </section>

      {/* <section id="fees" className="max-w-5xl mx-auto px-6 lg:px-10 py-16">
        <h2 className="text-3xl text-brand mb-6 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Fee Structure (Indicative)</h2>
        <div className="overflow-x-auto bg-white border border-brand/15">
          <table className="w-full text-sm">
            <thead className="bg-brand text-surface">
              <tr>
                <th className="text-left p-3">Programme</th>
                <th className="text-left p-3">CET / Govt. Quota</th>
                <th className="text-left p-3">COMEDK</th>
                <th className="text-left p-3">Management Quota</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["B.E. CSE / CSE (AI & ML) / CSE(Data Science)", "₹ 75,000", "₹ 1,75,000", "₹ 2,25,000"],
                ["B.E. E&CE / EEE", "₹ 65,000", "₹ 1,55,000", "₹ 1,95,000"],
                ["B.E. Mech / Civil", "₹ 55,000", "₹ 1,35,000", "₹ 1,65,000"],
                ["M.Tech (CSE / DE)", "₹ 60,000", "—", "₹ 1,20,000"],
              ].map((row) => (
                <tr key={row[0]} className="odd:bg-surface/40">
                  {row.map((c, i) => (
                    <td key={i} className="p-3 border-t border-brand/10">{c}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-[#3a3a3a]/70 mt-3">* Fees are indicative and subject to revision per VTU / KEA / KLS norms each academic year.</p>
      </section> */}

      <section id="scholarships" className="bg-surface-alt/60 py-16">
        <div className="max-w-5xl mx-auto px-6 lg:px-10">
          <h2 className="text-3xl text-brand mb-6 font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Scholarships</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              ["Merit Scholarships", "Awarded to top KCET / COMEDK rankers and toppers of every semester at VDIT."],
              ["Government Schemes", "SC/ST/OBC/Minority post-matric scholarships processed through SSP, NSP, GoI Karnataka."],
              ["VDIT Need-based Aid", "Financial assistance for academically promising students from economically weaker sections."],
              ["AICTE Pragati / Saksham", "Centrally sponsored schemes for girl students and differently-abled students."],
            ].map(([t, d]) => (
              <div key={t} className="bg-white p-5 border-l-4 border-brand">
                <h3 className="text-brand font-semibold text-lg">{t}</h3>
                <p className="text-[#3a3a3a]/85 text-sm mt-1">{d}</p>
              </div>
            ))}
          </div>
          <div className="mt-9 flex justify-start">
            <a
              href="/Academics/Scholarship.pdf"
              download
              className="inline-flex items-center justify-center gap-2 bg-brand px-5 py-3 text-sm font-bold uppercase tracking-normal text-surface shadow-sm transition hover:bg-brand-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
            >
              <Download size={15} strokeWidth={2.4} />
              Scholarships Document
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Admissions;