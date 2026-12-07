import React from "react";
import { useParams, Link } from "react-router-dom";
import InnerHero from "../components/InnerHero";
import FacultyProfileLinks from "../components/FacultyProfileLinks";
import { findProgramme } from "./departments/programmeIndex";
import {
  findFaculty,
  facultyByDept,
} from "./departments/UG/facultyData/facultyDirectory";
import { ArrowLeft, Mail, Phone, BookOpen, Award, Briefcase } from "lucide-react";

const splitRecognitionItem = (item) => {
  if (typeof item !== "string") return [item];

  return item
    .replace(/\s+(?:and|&)\s+(?=(?:A\s+member|Life\s+Member|Member(?:\s+of)?|IEI|ISTE|IAENG|IETE|IEEE|ACM|CSI)\b)/gi, "\n")
    .replace(/\s*[,/]\s+(?=(?:A\s+member|Life\s+Member|Member(?:\s+of)?|IEI|ISTE|IAENG|IETE|IEEE|ACM|CSI)\b)/gi, "\n")
    .split("\n")
    .map((part) => part.trim())
    .filter(Boolean);
};

const getRecognitionItems = (recognition) => {
  if (!recognition || recognition.length === 0) return [];
  return recognition.flatMap(splitRecognitionItem);
};

const isHodFaculty = (facultyMember, department) => {
  if (!facultyMember) return false;
  if (facultyMember.isHod) return true;
  if (department?.hodId && department.hodId === facultyMember.id) return true;

  return /\b(HOD|Head of Department|Department Head)\b|Assistant Professor\s*&\s*Head/i.test(facultyMember.role || "");
};

const getTelHref = (phone) => `tel:${phone.replace(/[^\d+]/g, "")}`;

const hasPositiveValue = (value) => {
  if (value === undefined || value === null || value === "") return false;

  const numericValue = Number(value);
  return Number.isNaN(numericValue) || numericValue > 0;
};

const FacultyProfile = () => {
  const { id } = useParams();
  const f = findFaculty(id);

  if (!f) {
    return (
      <main className="max-w-3xl mx-auto px-6 py-24">
        <p className="text-brand text-xl">Faculty profile not found.</p>
        <Link to="/about/people" className="inline-flex items-center gap-2 text-brand underline mt-3">
          <ArrowLeft size={14} /> Back to People
        </Link>
      </main>
    );
  }
  const dept = findProgramme(f.deptId);
  const peers = facultyByDept(f.deptId).filter((p) => p.id !== f.id);
  const showPhone = isHodFaculty(f, dept) && f.phone;
  const recognitionItems = getRecognitionItems(f.recognition);
  const glanceItems = [
    f.experience && {
      icon: Briefcase,
      text: `${f.experience} of experience`,
    },
    hasPositiveValue(f.publications) && {
      icon: BookOpen,
      text: `${f.publications} publication${Number(f.publications) === 1 ? "" : "s"}`,
    },
  ].filter(Boolean);

  return (
    <main>
      <InnerHero
        title={f.name}
        image={dept ? dept.image : "https://images.pexels.com/photos/8423416/pexels-photo-8423416.jpeg?w=2400"}
        breadcrumbs={[
          { label: "About", to: "/about" },
          { label: "People @ VDIT", to: "/about/people" },
          { label: f.name },
        ]}
      />
      <section className="max-w-7xl mx-auto px-6 lg:px-10 py-12">
        <div className="grid lg:grid-cols-3 gap-10">
          <aside className="space-y-5">
            <div className="aspect-[3/4] overflow-hidden bg-white">
              <img
                src={f.image || "/dummy_image.jpeg"}
                alt={f.name}
                className="w-full h-full object-contain"
                onError={(e) => {
                  if (!e.currentTarget.dataset.fallbackTried) {
                    e.currentTarget.dataset.fallbackTried = "true";
                    if (f.image && f.image.endsWith(".jpeg")) {
                      e.currentTarget.src = f.image.replace(/\.jpeg$/, ".jpg");
                    } else if (f.image && f.image.endsWith(".jpg")) {
                      e.currentTarget.src = f.image.replace(/\.jpg$/, ".jpeg");
                    } else {
                      e.currentTarget.src = "/dummy_image.jpeg";
                    }
                  } else {
                    e.currentTarget.src = "/dummy_image.jpeg";
                  }
                }}
              />
            </div>
            <div className="bg-white border border-brand/15 p-5 space-y-3 text-sm">
              <div>
                <p className="text-brand font-semibold text-lg">{f.name}</p>
                <p className="italic text-[#3a3a3a]">{f.role}</p>
                {f.qualifications && (
                  <p className="text-sm text-[#2a2a2a]/80 mt-1">
                    {f.qualifications}
                  </p>
                )}
                {dept && (
                  <Link to={`/programme/${dept.id}`} className="text-xs text-brand underline mt-1 inline-block">
                  {dept.name}
                  </Link>
                )}
              </div>
              <div className="pt-2 border-t border-brand/10 faculty-contact-list">
                {f.email && (
                  <div className="faculty-contact-row items-start">
                    <Mail size={14} className="text-brand flex-shrink-0 mt-0.5" />
                    <span className="flex-1 flex flex-wrap gap-x-1">
                      {f.email.split(",").map((email, idx, arr) => {
                        const trimmed = email.trim();
                        return (
                          <React.Fragment key={trimmed}>
                            <a href={`mailto:${trimmed}`} className="hover:underline">
                              {trimmed}
                            </a>
                            {idx < arr.length - 1 && <span>,</span>}
                          </React.Fragment>
                        );
                      })}
                    </span>
                  </div>
                )}
                {showPhone && (
                  <p className="faculty-contact-row">
                    <Phone size={14} className="text-brand" />
                    <a href={getTelHref(f.phone)} className="hover:underline">{f.phone}</a>
                  </p>
                )}
                <FacultyProfileLinks faculty={f} variant="detail" />
              </div>
            </div>
            <div className="bg-surface-alt/60 p-5 border border-brand/15">
              <p className="text-xs uppercase tracking-widest text-brand font-semibold font-sans-ui mb-3">At a glance</p>
              <div className="space-y-2 text-sm">
                {glanceItems.map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2">
                    <Icon size={14} className="text-brand" />
                    {text}
                  </div>
                ))}
              </div>
            </div>
          </aside>
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h2 className="text-3xl text-brand font-semibold" style={{ fontFamily: "'Cormorant Garamond', serif" }}>About</h2>
              <p className="mt-3 text-[#2a2a2a]/85 leading-relaxed text-[15.5px]">{f.bio}</p>
            </div>
            <div>
              <h3 className="text-2xl text-brand font-semibold mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Research Interests</h3>
              <div className="flex flex-wrap gap-2">
                {f.areas.map((a) => (
                  <span key={a} className="px-3 py-1.5 bg-brand/10 text-brand text-sm rounded-full">{a}</span>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-2xl text-brand font-semibold mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>Courses Taught</h3>
              <ul className="grid sm:grid-cols-2 gap-2">
                {f.courses.map((c) => (
                  <li key={c} className="bg-white p-3 border-l-4 border-brand text-sm">{c}</li>
                ))}
              </ul>
            </div>
            {recognitionItems.length > 0 && (
              <div>
                <h3 className="text-2xl text-brand font-semibold mb-3 flex items-center gap-2" style={{ fontFamily: "'Cormorant Garamond', serif" }}><Award size={20} /> Selected Recognition</h3>
                <ul className="list-disc list-inside text-[#2a2a2a]/85 space-y-1.5 text-[15px]">
                  {recognitionItems.map((item, index) => (
                    <li key={`${item}-${index}`}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* {peers.length > 0 && (
              <div>
                <h3 className="text-2xl text-brand font-semibold mb-4" style={{ fontFamily: "'Cormorant Garamond', serif" }}>More from {dept ? dept.short : "the department"}</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {peers.slice(0, 2).map((p) => (
                    <article key={p.id} className="flex items-start gap-4 bg-white p-4 border border-brand/15 card-hover">
                      <Link to={`/faculty/${p.id}`} className="flex-shrink-0">
                        <img src={p.image} alt={p.name} className="w-16 h-20 object-contain bg-white" />
                      </Link>
                      <div className="min-w-0 flex-1">
                        <Link to={`/faculty/${p.id}`} className="hover:underline">
                          <p className="text-brand font-semibold text-sm leading-tight whitespace-nowrap overflow-hidden text-ellipsis">
                            {p.name}
                          </p>
                        </Link>
                        <p className="text-xs text-[#3a3a3a] italic">{p.role}</p>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            )} */}
          </div>
        </div>
      </section>
    </main>
  );
};

export default FacultyProfile;
