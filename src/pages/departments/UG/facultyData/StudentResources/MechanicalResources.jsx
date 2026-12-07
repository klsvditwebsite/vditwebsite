import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "mechanical-resources",
  department: "Mechanical Engineering",
  short: "Mechanical",
  programmePath: "/programme/mechanical",
  description: "Student Resources for the Department of Mechanical Engineering.",
  resourceSet: "aiml",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "COE 3rd & 5th Sem (2026-27)",
          href: "/student_resources/ME/COE/Mechanical CoE.jpeg",
        },
        {
          label: "COE 7th Sem (2026-27)",
          href: "/student_resources/ME/COE/ME_7th_sem_coe.jpg",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "3rd Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/ME/TimeTable/ME_3rd_Sem.jpeg",
        },
        {
          label: "5th Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/ME/TimeTable/ME_5th_Sem.jpeg",
        },
        {
          label: "7th Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/ME/TimeTable/ME 7th.jpeg",
        },
      ],
    },
    {
      title: "Syllabus",
      items: [
        {
          label: "3rd Semester IA Schedule & Syllabus (2026-27)",
          href: "/student_resources/ME/IA SYLLABUS/ME 3rd Sem IA Schedule & Syllabus 2026-27.pdf",
        },
        {
          label: "5th Semester IA Schedule & Syllabus (2026-27)",
          href: "/student_resources/ME/IA SYLLABUS/ME 5th Semester IA Schedule & Syllabus 2026-27.pdf",
        },
        {
          label: "7th Semester IA Coverage (2026-27)",
          href: "/student_resources/ME/IA SYLLABUS/ME 7th 2026-27.jpeg",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/18OlUbMnKVfq1grCAzQP9ni_SQe1K245i?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor Mentee List (2026-27)",
          href: "/student_resources/ME/MentorMentee/ME_2026-27.pdf",
        },
      ],
    },
    {
      title: "Add-On Courses",
      items: [
        {
          label: "Add-On Course Syllabus",
          href: "https://drive.google.com/drive/folders/1UGWwlOc66a_NsRFxsfKQTtl9ALNTA4j2?usp=drive_link",
        },
      ],
    },
  ],
};

const MechanicalResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default MechanicalResources;
