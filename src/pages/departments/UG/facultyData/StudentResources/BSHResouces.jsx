import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "bsh-resources",
  department: "Basic Science & Humanities",
  short: "BSH",
  programmePath: "/programme/bsh",
  description: "Student Resources for the Department of Basic Science & Humanities.",
  resourceSet: "aiml",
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
          label: "1st Semester Timetable (Physics Cycle) - Division A (2026-27)",
          href: "/student_resources/Physics/TimeTable/1st-sem-physics-cycle-div-a-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Physics Cycle) - Division B (2026-27)",
          href: "/student_resources/Physics/TimeTable/1st-sem-physics-cycle-div-b-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Physics Cycle) - Division C (2026-27)",
          href: "/student_resources/Physics/TimeTable/1st-sem-physics-cycle-div-c-timetable-2026-27.pdf",
        },
        {
          label: "1st Semester Timetable (Physics Cycle) - Division D (2026-27)",
          href: "/student_resources/Physics/TimeTable/1st-sem-physics-cycle-div-d-timetable-2026-27.pdf",
        },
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
        {
          label: "2nd Semester Chemistry Cycle Timetable",
          href: "/student_resources/BSH/Time Table/time-table-second-sem-chemistry-cycle.pdf",
        },
        {
          label: "2nd Semester Physics Cycle Timetable",
          href: "/student_resources/BSH/Time Table/time-table-second-sem-phy-cycle.pdf",
        },
      ],
    },
    {
      title: "IA Syllabus",
      items: [
        {
          label: "1st Year IA Syllabus Coverage",
          href: "https://drive.google.com/drive/folders/1bA5OEqWZh1AdwHsh50AMKu7HjmSjNU6m?usp=drive_link",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1L8Yg6el6ew-EjdqpPr4-p6zALroiLIeN?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor Mentee List (2025-26)",
          href: "/student_resources/BSH/Mentor-Mentee/Adobe-Scan-27-Mar-2026-1.pdf",
        },
      ],
    },
  ],
};

const BSHResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default BSHResources;
