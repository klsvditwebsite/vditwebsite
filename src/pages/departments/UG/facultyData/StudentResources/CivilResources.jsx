import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

export const resourcePage = {
  id: "civil-resources",
  department: "Civil Engineering",
  short: "Civil",
  programmePath: "/programme/civil",
  description: "Student Resources for the Department of Civil Engineering.",
  resourceSet: "aiml",
  sections: [
    {
      title: "Academic Calendar",
      items: [
        {
          label: "Academic Calendar of Events (Odd Sem 2026-27)",
          href: "/student_resources/CIVIL/COE/Academic_Calender_2026-27_ODD_SEM.pdf",
        },
        {
          label: "Calendar of Events (2026-27)",
          href: "/student_resources/CIVIL/COE/COE 2026-27.pdf",
        },
      ],
    },
    {
      title: "Timetable",
      items: [
        {
          label: "7th Semester Timetable (2026-27 Odd Sem)",
          href: "/student_resources/CIVIL/TimeTable/TT - 7 - 2026-27.pdf",
        },
      ],
    },
    {
      title: "IA Test Syllabus",
      items: [
        {
          label: "Consolidated IA Syllabus (2026-27)",
          href: "/student_resources/CIVIL/IA SYLLABUS/Consolidated IA.pdf",
        },
      ],
    },
    {
      title: "Question Papers & Solutions",
      items: [
        {
          label: "Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1Z7Pxhn-dMVA76kucUbbUAk5fGhRy6485?usp=drive_link",
        },
      ],
    },
    {
      title: "Mentor Mentee List",
      items: [
        {
          label: "Mentor Mentee List (Consolidated)",
          href: "/student_resources/CIVIL/MentorMentee/MENTOR MENTEE LIST.pdf",
        },
      ],
    },
    {
      title: "Add-On Courses",
      items: [
        {
          label:
            "Predictive Analytics using Python and Excel (Duration: 30 Hrs, NCrF Level: 6.0, Platform: SWAYAM Plus and Amypo Technologies)",
          href: "https://swayamplus.education.gov.in/courses/predictive-analytics-using-python-and-excel",
        },
      ],
    },
  ],
};

const CivilResources = () => <StudentResourceTemplate resourcePage={resourcePage} />;

export default CivilResources;
