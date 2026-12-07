import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "ece-resources",
  department: "Electronics & Communication Engineering",
  short: "ECE",
  programmePath: "/programme/ece",
  description: "Student Resources for the Department of Electronics & Communication Engineering.",
  resourceSet: "ece",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "COE 3rd & 5th Sem (2026-27)",
          href: "/student_resources/ECE/COE/ECE_3_5_COE_2026-27.jpg",
        },
        {
          label: "COE 7th Sem (2026-27)",
          href: "/student_resources/ECE/COE/ECE_CALENDER OF EVENTS(7TH SEM).jpeg",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "3rd Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/ECE/TimeTable/3rd sem 2026.pdf",
        },
        {
          label: "5th Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/ECE/TimeTable/5th sem 2026.pdf",
        },
        {
          label: "7th Semester Timetable - Division A (2026-27 Odd Sem)",
          href: "/student_resources/ECE/TimeTable/ECE_7A.pdf",
        },
        {
          label: "7th Semester Timetable - Division B (2026-27 Odd Sem)",
          href: "/student_resources/ECE/TimeTable/ECE_7B.pdf",
        },
        {
          label: "IA Test Timetable - 3rd, 5th & 7th Sem (2026-27 Odd Sem)",
          href: "/student_resources/ECE/TimeTable/ECE_IA_Timetable_2026-27.pdf",
        },
      ],
    },
    {
      title: "IA Timetable",
      items: [
        {
          label: "3rd Semester (Div A & B) - IA I Test Timetable (02/11/2026 to 04/11/2026)",
          href: "/student_resources/ECE/TimeTable/ECE_3rd_Sem_IA1_Timetable_2026-27.pdf",
        },
        {
          label: "5th Semester (Div A & B) - IA I Test Timetable (02/11/2026 to 04/11/2026)",
          href: "/student_resources/ECE/TimeTable/ECE_5th_Sem_IA1_Timetable_2026-27.pdf",
        },
        {
          label: "7th Semester (Div A & B) - IA II Test Timetable (27/10/2026 to 29/10/2026)",
          href: "/student_resources/ECE/TimeTable/ECE_7th_Sem_IA2_Timetable_2026-27.pdf",
        },
        {
          label: "Consolidated IA Test Timetable (3rd, 5th & 7th Sem - 2026-27 Odd Sem)",
          href: "/student_resources/ECE/TimeTable/ECE_IA_Timetable_2026-27.pdf",
        },
      ],
    },
    {
      title: "Syllabus",
      items: [
        {
          label: "VTU Syllabus",
          href: "https://vtu.ac.in/en/b-e-scheme-syllabus/",
        },
      ],
    },
    {
      title: "IA Syllabus",
      items: [
        {
          label: "3rd & 5th Semester IA Syllabus Coverage (2026-27 Odd Sem)",
          href: "/student_resources/ECE/IA SYLLABUS/ECE_3rd_5th_Sem_IA_Syllabus_Coverage_2026-27.pdf",
        },
        {
          label: "7th Semester IA Syllabus (2026-27)",
          href: "/student_resources/ECE/IA SYLLABUS/7th sem IA Syllabus.pdf",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1unyDp-lzNtKzuc_yOmPvcgv_RB5olx_R?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor List for 2025 - 29 Batch Students",
          href: "/student_resources/ECE/MentorMentee/Mentor_List_2025-29_Batch.pdf",
        },
        {
          label: "Mentor List for 2024 - 28 Batch Students",
          href: "/student_resources/ECE/MentorMentee/Mentor_List_2024-28_Batch.pdf",
        },
        {
          label: "Mentor List for 2023 - 27 Batch Students",
          href: "/student_resources/ECE/MentorMentee/Mentor_List_2023-27_Batch.pdf",
        },
        {
          label: "Updated Student Mentor List - Consolidated (AY 2026-27)",
          href: "/student_resources/ECE/MentorMentee/Updated_Student_Mentor_List_2026-27.pdf",
        },
      ],
    },
    {
      title: "Add-On Courses",
      items: [
        {
          label: "Add-On Course Syllabus (2026-27)",
          href: "/student_resources/ECE/ADD_ON/Addon2026-27.pdf",
        },
        {
          label: "Add-On Courses Resource Drive",
          href: "https://drive.google.com/drive/folders/1Y6zZ6f0G1H2J3K4L5M6N7O8P9Q0R1S2?usp=drive_link",
        },
      ],
    },
  ],
};

const ECEResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default ECEResources;
