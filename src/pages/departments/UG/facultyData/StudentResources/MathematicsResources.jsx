import React from "react";
import StudentResourceTemplate from "./StudentResourceTemplate";

const resourcePage = {
  department: "Mathematics",
  short: "Mathematics",
  programmePath: "/programme/bsh/maths",
  description:
    "Student Resources for the Department of Mathematics including syllabus, academic calendar, question papers, and mentor details.",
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
          label: "Mathematics Question Papers and Solutions",
          href: "https://drive.google.com/drive/folders/1oh6GSIV-GOUheG3J16cc3TFgwRhMx_t6?usp=drive_link",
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

const MathematicsResources = () => (
  <StudentResourceTemplate resourcePage={resourcePage} />
);

export default MathematicsResources;
