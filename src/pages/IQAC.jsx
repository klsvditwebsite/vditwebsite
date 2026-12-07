import React from "react";
import InnerLayout from "./InnerLayout";
import { Award, Activity, Target, BookOpen } from "lucide-react";

const IQAC = () => (
  <InnerLayout
    title="Internal Quality Assurance Cell (IQAC)"
    image="https://images.pexels.com/photos/9243572/pexels-photo-9243572.jpeg?w=2400"
    breadcrumbs={[{ label: "About", to: "/about" }, { label: "IQAC" }]}
  >
    <div className="vdit-prose">
      <p>
        The primary aim of IQAC is to develop a system for conscious, consistent
        and catalytic action to improve the academic and administrative
        performance of the institution. It also promotes the measures for
        institutional functioning towards quality enhancement through
        internalization of quality culture and institutionalization of best
        practices.
      </p>
      <h3>Objectives</h3>
      <ul>
        <li>
          The Primary aim of the IQAC is to develop a system for conscious,
          consistent and catalytic action to improve the academic and
          administrative performance of the College.
        </li>
        <li>
          The IQAC will provide greater clarity and focus in institutional
          functioning towards quality enhancement and facilitate internalization
          of the quality culture.
        </li>
        <li>
          The IQAC will contribute towards enhancement and integration among the
          activities of the College and institutionalize many good practices.
        </li>
        {/* <li>
          Document programmes / activities leading to quality improvement.
        </li> */}
      </ul>
    </div>

    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
      {[
        [
          Award,
          "NAAC Accreditation",
          "VDIT is accredited by NAAC. Latest cycle SSR submitted for re-accreditation.",
        ],
        [
          Activity,
          "NBA Status",
          "Multiple UG programmes accredited by the National Board of Accreditation.",
        ],
        [
          Target,
          "AQAR",
          "Annual Quality Assurance Reports submitted regularly to NAAC.",
        ],
        [
          BookOpen,
          "OBE Framework",
          "All programmes designed under VTU's Outcome Based Education framework.",
        ],
      ].map(([Icon, t, d]) => (
        <div key={t} className="bg-white p-5 border border-brand/15 card-hover">
          <Icon size={22} className="text-brand mb-2" />
          <h3 className="text-brand font-semibold">{t}</h3>
          <p className="text-sm text-[#3a3a3a]/85 mt-1">{d}</p>
        </div>
      ))}
    </div>

    <h3
      className="text-2xl text-brand font-semibold mt-10 mb-4"
      style={{ fontFamily: "'Cormorant Garamond', serif" }}
    >
      IQAC Composition
    </h3>
    <div className="bg-white border border-brand/15">
      <table className="w-full text-sm">
        <thead className="bg-brand text-surface">
          <tr>
            <th className="text-left p-3">Member</th>
            <th className="text-left p-3">Designation</th>
          </tr>
        </thead>
        <tbody>
          {[
            ["Dr. Vadiraj A. Kulkarni", "Chair Person"],
            ["Shri. Prashant Kulkarni", "Management Nominee"],
            ["Shri. Narayan Tosur", "Industrialist"],
            ["Shri. H S Hallikeri", "Industrialist"],
            ["Prof. Laxmi G Hattiholi", "IQAC Coordinator"],
            ["Dr. Gururaj Hatti", "Member"],
            ["Dr. Shailesh Chanpatna", "Member"],
            ["Dr. Mahendra Dixit", "Member"],
            ["Dr. K. S. Pujari", "Member"],
            ["Dr Venkatesh Shankar", "Member"],
            ["Dr. Poornima Raikar", "Member"],
            ["Dr. Plasin Dias", "Member"],
            ["Dr. Shankar Badiger", "Registrar"],
            ["Prof. Rajeshwari N.", "Member"],
            ["Prof. Harsha Jadhav", "Member"],
            ["Prof. Naveen Hiremath", "Member"],
            [
              "Mrs. Radha Rani Mahadev Kolambe",
              "Local Society (Child welfare committee member-1 Karwar)",
            ],
            ["Mr. Madiwalappa Anapati", "Alumni"],
            ["Ms. Rakshita Vaidya", "Student"],
            ["Mr. Abhishek Kulkarni", "Student"],
          ].map(([n, r], i) => (
            <tr key={n + i} className="odd:bg-surface/40">
              <td className="p-3 border-t border-brand/10">{n}</td>
              <td className="p-3 border-t border-brand/10 italic">{r}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </InnerLayout>
);

export default IQAC;
