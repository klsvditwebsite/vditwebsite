import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "cse-aiml-resources",
  department: "Computer Science & Engineering (AI & ML)",
  short: "CSE (AI & ML)",
  programmePath: "/programme/cse-aiml",
  description: "Student Resources for the Department of Computer Science & Engineering (AI & ML).",
  resourceSet: "aiml",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "COE 3rd & 5th Sem (2026-27)",
          href: "/student_resources/AIML/COE/COE 3rd and 5th 31-Aug-2026.pdf",
        },
        {
          label: "COE 7th Sem (2026-27)",
          href: "/student_resources/AIML/COE/COE.pdf",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "3rd Semester Timetable",
          href: "/student_resources/AIML/TimeTable/3rd_sem_timetable_2026-27.pdf",
        },
        {
          label: "5th Semester Timetable",
          href: "/student_resources/AIML/TimeTable/5th_sem_timetable_2026-27.pdf",
        },
        {
          label: "7th Semester Timetable",
          href: "/student_resources/AIML/TimeTable/7th_sem_TT_AIML.pdf",
        },
        {
          label: "IA Test Timetable (2026-27 Odd Sem)",
          href: "/student_resources/AIML/TimeTable/ia_test_timetable_odd_sem_2026-27.pdf",
        },
      ],
    },
    {
      title: "Syllabus",
      items: [
        {
          label: "3rd Semester IA Coverage (2026-27)",
          href: "/student_resources/AIML/IA SYLLABUS/3rd sem AIML.jpg",
        },
        {
          label: "5th Semester IA Coverage (2026-27)",
          href: "/student_resources/AIML/IA SYLLABUS/5th sem AIML.jpg",
        },
        {
          label: "7th Semester IA Coverage (2026-27)",
          href: "/student_resources/AIML/IA SYLLABUS/7th sem AIML.pdf",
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
          href: "/student_resources/AIML/MentorMentee/Mentoring_list_26-27_odd_sem.pdf",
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
    {
      title: "Lab Manuals",
      items: [
        {
          label: "Lab Manuals",
          href: "https://drive.google.com/drive/folders/1OanjIlq6P3FCShk3ra05wdBbI3FlEVky?usp=drive_link",
        },
      ],
    },
  ],
};

const AIMLResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default AIMLResources;
