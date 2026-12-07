import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

const resourcePage = {
  department: "Physics",
  short: "Physics",
  programmePath: "/programme/bsh/physics",
  description:
    "Student Resources for the Department of Physics including syllabus, timetable, academic calendar, question papers, and mentor details.",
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
          label: "1st Semester IA Timetable (2026-27)",
          href: "/student_resources/Physics/TimeTable/IA_Time_Table_1st_Sem.pdf",
        },
      ],
    },
    {
      title: "IA Syllabus",
      items: [
        {
          label: "2nd Semester IA Syllabus Coverage (2025-26 Even Sem)",
          href: "/student_resources/Physics/IA SYLLABUS/2nd_Sem_IA_Syllabus_Coverage_2025-26.pdf",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Physics Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1RSJU4W9oZKZSRtPSZV1A9lwu0HYcVMSe?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Student Mentor List (AY 2025-26)",
          href: "/student_resources/Physics/MentorMentee/Student_Mentor_List_2025-26.pdf",
        },
      ],
    },
  ],
};

const PhysicsResources = () => (
  <StudentResourceTemplate resourcePage={resourcePage} />
);

export default PhysicsResources;
