import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

const resourcePage = {
  department: "Chemistry",
  short: "Chemistry",
  programmePath: "/programme/bsh/chemistry",
  description:
    "Student Resources for the Department of Chemistry including syllabus, timetable, academic calendar, question papers, and mentor details.",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "2nd & 4th Semester COE (2025-26 Even Sem)",
          href: "/student_resources/BSH/COE/COE-25-26-AY-revised-2nd-and-4th-sem.xlsx-1.pdf",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "1st Semester Timetable (Chemistry Cycle) - Division E (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/1st-sem-chemistry-cycle-div-e-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Chemistry Cycle) - Division F (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/1st-sem-chemistry-cycle-div-f-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Chemistry Cycle) - Division G (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/1st-sem-chemistry-cycle-div-g-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Chemistry Cycle) - Division H (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/1st-sem-chemistry-cycle-div-h-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Chemistry Cycle) - Division I (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/1st-sem-chemistry-cycle-div-i-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester IA Timetable (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/IA_Time_Table_1st_Sem.pdf",
        },
      ],
    },
    {
      title: "IA Syllabus",
      items: [
        {
          label: "IA Syllabus Coverage",
          href: "https://drive.google.com/file/d/1nv7jsd4BepFeiYRkGXYq4eZu28jX3ALK/view?usp=drive_link",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Chemistry Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1SbT0iVQ5lqF7P2Dmlxz_8wsuBBw6ZxDF?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor Mentee List (2025-26)",
          href: "https://drive.google.com/file/d/1IfRQUtCD2p59R2Zf945kqLVnx3usvTu1/view?usp=drive_link",
        },
      ],
    },
  ],
};

const ChemistryResources = () => (
  <StudentResourceTemplate resourcePage={resourcePage} />
);

export default ChemistryResources;
