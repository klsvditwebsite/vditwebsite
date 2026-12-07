import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "cse-resources",
  department: "Computer Science & Engineering",
  short: "CSE",
  programmePath: "/programme/cse",
  description: "Student Resources for the Department of Computer Science & Engineering.",
  resourceSet: "aiml",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "COE 3rd & 5th Sem (2026-27)",
          href: "/student_resources/CSE/COE/COE_3rd_5th_Sem.pdf",
        },
        {
          label: "COE 7th Sem (2026-27)",
          href: "/student_resources/CSE/COE/7th_coe.jpeg",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "3rd Semester Timetable - Division A (2026-27 Odd Sem)",
          href: "/student_resources/CSE/TimeTable/CSE_III_A_DIV.pdf",
        },
        {
          label: "3rd Semester Timetable - Division B (2026-27 Odd Sem)",
          href: "/student_resources/CSE/TimeTable/CSE_III_B_DIV.pdf",
        },
        {
          label: "5th Semester Timetable - Division A (2026-27 Odd Sem)",
          href: "/student_resources/CSE/TimeTable/CSE_V_A_DIV.pdf",
        },
        {
          label: "5th Semester Timetable - Division B (2026-27 Odd Sem)",
          href: "/student_resources/CSE/TimeTable/CSE_V_B_DIV.pdf",
        },
        {
          label: "7th Semester Timetable - Division A (2026-27 Odd Sem)",
          href: "/student_resources/CSE/TimeTable/CSE_VII_A_DIV.jpg",
        },
        {
          label: "7th Semester Timetable - Division B (2026-27 Odd Sem)",
          href: "/student_resources/CSE/TimeTable/CSE_VII_B_DIV.jpg",
        },
        {
          label: "3rd Semester IA - 1 Time Table (02-11-2026 to 04-11-2026)",
          href: "/student_resources/CSE/TimeTable/CSE_3rd_Sem_IA1_Timetable_2026-27.jpg",
        },
        {
          label: "5th Semester IA - 1 Time Table (02-11-2026 to 04-11-2026)",
          href: "/student_resources/CSE/TimeTable/CSE_5th_Sem_IA1_Timetable_2026-27.jpg",
        },
      ],
    },
    {
      title: "IA Timetable",
      items: [
        {
          label: "3rd Semester IA - 1 Time Table (02-11-2026 to 04-11-2026, AY 2026-27)",
          href: "/student_resources/CSE/TimeTable/CSE_3rd_Sem_IA1_Timetable_2026-27.jpg",
        },
        {
          label: "5th Semester IA - 1 Time Table (02-11-2026 to 04-11-2026, AY 2026-27)",
          href: "/student_resources/CSE/TimeTable/CSE_5th_Sem_IA1_Timetable_2026-27.jpg",
        },
      ],
    },
    {
      title: "IA Test Syllabus",
      items: [
        {
          label: "5th Semester IA Syllabus Coverage (2026-27 Odd Sem)",
          href: "/student_resources/CSE/IA SYLLABUS/5th_Sem_IA_Coverage_2026-27.pdf",
        },
        {
          label: "7th Semester IA Syllabus Coverage (2026-27 Odd Sem)",
          href: "/student_resources/CSE/IA SYLLABUS/7th_Sem_IA_Coverage_2026-27.pdf",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1GiwWDjCdMC1L4IhL4dkD6IHMcYl7RE4i?usp=sharing",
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
          label: "Add-On Courses Notification & Details (Odd Sem 2026-27)",
          href: "/student_resources/CSE/ADD ON/CSE_Addon_Courses_Odd_Sem_2026-27.pdf",
        },
      ],
    },
  ],
};

const CSEResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default CSEResources;
