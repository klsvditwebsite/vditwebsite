import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "cse-aids-resources",
  department: "Computer Science & Engineering (Data Science)",
  short: "CSE (Data Science)",
  programmePath: "/programme/cse-aids",
  description:
    "Student Resources for the Department of Computer Science & Engineering (Data Science).",
  resourceSet: "aiml",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "COE 3rd & 5th Sem (2026-27)",
          href: "/student_resources/AIML/COE/COE 3rd and 5th 31-Aug-2026.pdf",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "1st Semester Timetable (Chemistry Cycle) - Division I (2026-27)",
          href: "/student_resources/Chemistry/TimeTable/1st-sem-chemistry-cycle-div-i-timetable-2026-27.pdf",
        },
      ],
    },
    {
      title: "IA Test Syllabus",
      items: [
        {
          label: "IA Test Syllabus",
          href: "https://drive.google.com/drive/folders/1bA5OEqWZh1AdwHsh50AMKu7HjmSjNU6m?usp=drive_link",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1vMFZ3WxpJDya2b-wzgTGL1AYFT8buA4P?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor Mentee List (2026-27)",
          href: "/student_resources/CSE/MentorMentee/Counselors_List_26-27.pdf",
        },
      ],
    },
    {
      title: "Add-On Courses",
      items: [
        {
          label: "Add-On Course Syllabus",
          href: "https://drive.google.com/drive/folders/1Gkpnwdcqlg5e4KLDBAvvys-ndcBNiMs9?usp=drive_link",
        },
      ],
    },
  ],
};

const CSEAIDSResources = () => (
  <StudentResourceTemplate resourcePage={resourcePage} />
);

export default CSEAIDSResources;
