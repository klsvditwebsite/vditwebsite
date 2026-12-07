import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "eee-resources",
  department: "Electrical & Electronics Engineering",
  short: "EEE",
  programmePath: "/programme/eee",
  description: "Student Resources for the Department of Electrical & Electronics Engineering.",
  resourceSet: "aiml",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "COE 3rd & 5th Sem (2026-27)",
          href: "/student_resources/EEE/COE/3rd and 5th sem EEE CoE.pdf",
        },
        {
          label: "COE 7th Sem (2026-27)",
          href: "/student_resources/EEE/COE/7th sem EEE CoE.pdf",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "7th Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/EEE/TimeTable/7thSem EEE Time Table.pdf",
        },
      ],
    },
    {
      title: "Syllabus",
      items: [
        {
          label: "2022 Scheme Syllabus",
          href: "/student_resources/EEE/2022 scheme syllabus.pdf",
        },
        {
          label: "VTU Scheme & Syllabus Portal",
          href: "https://vtu.ac.in/en/b-e-scheme-syllabus/",
        },
      ],
    },
    {
      title: "IA Syllabus",
      items: [
        {
          label: "3rd Semester IA Syllabus (2026-27)",
          href: "/student_resources/EEE/IA TEST SYLLABUS/3rd sem IA Syllabus.pdf",
        },
        {
          label: "5th Semester IA Syllabus (2026-27)",
          href: "/student_resources/EEE/IA TEST SYLLABUS/5th sem IA Syllabus.pdf",
        },
        {
          label: "7th Semester IA Syllabus (2026-27)",
          href: "/student_resources/EEE/IA TEST SYLLABUS/7th sem IA Syllabus.pdf",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/18j__6gOBcOG23iy6OjEqHtHwj1dIqRNd?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor Mentee List (2026-27)",
          href: "/student_resources/EEE/MentorMentee/Mentor Mentee List.pdf",
        },
      ],
    },
    {
      title: "Add-On Courses",
      items: [
        {
          label: "Add-On Course Syllabus",
          href: "https://drive.google.com/drive/folders/1Z1aB2cD3eF4gH5iJ6kL7mN8oP9qR0sT?usp=drive_link",
        },
      ],
    },
  ],
};

const EEEResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default EEEResources;
