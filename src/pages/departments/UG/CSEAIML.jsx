import React from "react";
import ProgrammeDetail from "../../ProgrammeDetail";
import cseAimlFacultyData from "./facultyData/cseAimlFacultyData";

const facultyOrder = [
  "f-ravindra-patil",
  "f-ekata-shanbhag",
  "f-bheerappa-sasanoor",
  "f-narasimha-dixit",
  "f-amarnath-swami",
  "f-kanchan-khokale",
  "f-jyoti-chitti",
  "f-laxmi-g-hattiholi",
];

const getOrderedFacultyMembers = (members = []) => [
  ...facultyOrder
    .map((id) => members.find((faculty) => faculty.id === id))
    .filter(Boolean),
  ...members.filter((faculty) => !facultyOrder.includes(faculty.id)),
];

const facultyData = {
  ...cseAimlFacultyData,
  members: getOrderedFacultyMembers(cseAimlFacultyData.members),
};

export const programme = {
  id: "cse-aiml",
  name: "Computer Science & Engineering (AI & ML)",
  short: "CSE (AI & ML)",
  programmeType: "ug",
  // programmeLabel: "B.E.",
  duration: "4 Years (8 Semesters)",
  intake: 60,
  // studentsEnrolled: 240,
  // facultyStrength: 8,
  phdFaculty: 1,
  established: 2022,
  description: "The Department of Computer Science and Engineering (Artificial Intelligence & Machine Learning) was established in 2022 to provide quality education in the rapidly growing fields of AI and ML. The department offers a B.E. program that equips students with strong foundations in programming, data science, machine learning, artificial intelligence, and intelligent systems.",
  overviewVideo: {
    embedUrl: "https://www.youtube.com/embed/7VDz_sDD1sY",
    iframeTitle: "Computer Science & Engineering (AI & ML) | KLS VDIT",
  },
  image: "/HomePage/dept/aiml.jpeg",
  hodId: "f-poornima-raikar",
  facultyData,
  labs: ["AI Lab", "Machine Learning Lab", "Data Structure Lab", "Python Lab", "C Programming Lab"],
  research: "Artificial Intelligence · Machine Learning · Data Science · Natural Language Processing",
  // researchFundedProjects: 2,
  accreditation: ["AICTE Approved Intake: 60 seats", "VTU Affiliated since 2022", "NAAC accreditation under preparation for first NBA cycle"],
  achievements: [
    {
      title: "Achievement Documents",
      items: [
        {
          label: "Merit Certificate - Aishwarya S. M.",
          href: "/Achievements/AIML/Aishwarya-S.-M.pdf"
        },
        {
          label: "Introduction to IoT Certificate - Ekata Shanbhag",
          href: "/Achievements/AIML/certificate-IOT-NPTLE.pdf"
        },
        {
          label: "Best Coordinator Award - Dr. Poornima Raikar",
          href: "/Achievements/AIML/Dr-Poornima-Raikar.pdf"
        },
        {
          label: "Robotrix 2024-25 Certificate - Sanjana Dhawale",
          href: "/Achievements/AIML/Robotix-Nitk.pdf"
        },
      ],
    },
  ],
  dashboard: [
    ["Faculty Members", "09"],
    ["Faculty with Ph.D.", "01"],
    ["Faculty pursuing Ph.D", "03"],
    ["Laboratories", "06"],
  ],
  academicVision:
    "To lead the way in the creation and application of cutting-edge Computer science and engineering (AIML) technologies, advancing the frontiers of knowledge, and empowering future generations to drive innovation and transformation on a global scale.",
  academicOverview: [
    {
      title: "Academic Strengths",
      text: "The institution is committed to academic excellence through qualified faculty, modern infrastructure, and outcome-based education. Strong industry collaborations and well-equipped laboratories support effective learning and skill development.",
    },
    {
      title: "Mission",
      text: [
        "To train students with a strong conceptual understanding using innovative pedagogies, empowering them to excel in the dynamic fields of Artificial Intelligence and Machine Learning.",
        "To imbibe professional, research, and entrepreneurial skills with a commitment to the nation's development at large.",
        "To strengthen the industry-institute interaction.",
        "To promote life-long learning with a sense of societal and ethical responsibilities.",
      ],
    },
    {
      title: "Beyond Syllabus",
      text: "The CSE (AI & ML) department enhances student learning through AISA student association activities, AI and Machine Learning laboratories, Generative AI and Data Science tool exposure, industry interactions, internships, research and innovation projects, technical workshops, hackathons, professional body activities, entrepreneurship initiatives, multidisciplinary project development, leadership opportunities, and placement-oriented skill training, fostering innovation, problem-solving, research aptitude, and industry readiness.",
    },
  ],
  curriculumSupport: [
    "Laboratory sessions provide hands-on experience in core and emerging technologies.",
    "Project-based learning enables students to apply theoretical knowledge to real-world problems.",
    "Internship opportunities help students gain industry exposure and practical experience.",
    "Regular workshops and seminars keep students updated with the latest technological advancements.",
    "Value-added courses and certification programs enhance technical skills beyond the university curriculum.",
    "Industry interactions bridge the gap between academic learning and industry requirements.",
    "Soft skills and employability training develop communication, leadership, and career readiness.",
    "Continuous mentoring and academic guidance support students' overall growth and success.",
  ],
  programmeOutcomes: [
    "Engineering knowledge: Apply the knowledge of mathematics, science, engineering fundamentals, and an engineering specialization to the solution of complex engineering problems.",
    "Problem analysis: Identify, formulate, review research literature, and analyze complex engineering problems reaching substantiated conclusions using the first principles of mathematics, natural sciences, and engineering sciences.",
    "Design/development of solutions: Design solutions for complex engineering problems and design system components or processes that meet the specified needs with appropriate consideration for public health and safety and cultural, societal, and environmental considerations.",
    "Conduct investigations of complex problems: Use research-based knowledge and research methods including design of experiments, analysis, interpretation of data, and synthesis of the information to provide valid conclusions.",
    "The engineer and society: Apply to reason informed by the contextual knowledge to assess societal, health, safety, legal and cultural issues and the consequent responsibilities relevant to the professional engineering practice.",
    "Environment and sustainability: Understand the impact of professional engineering solutions in societal and environmental contexts and demonstrate the knowledge of and need for sustainable development.",
    "Ethics: Apply ethical principles and commit to professional ethics and responsibilities and norms of the engineering practice.",
    "Individual and team work: Function effectively as an individual and as a member or leader in diverse teams and in multidisciplinary settings.",
    "Communication: Communicate effectively on complex engineering activities with the engineering community and with society at large, such as being able to comprehend and write effective reports and design documentation, make effective presentations and give and receive clear instructions.",
    "Project management and finance: Demonstrate knowledge and understanding of the engineering and management principles and apply these to one’s own work, as a member and leader in a team, to manage projects and in multidisciplinary environments.",
    "Recognize the need for lifelong learning and adapt to technological changes in mechanical engineering and allied fields.",
  ],
  pso: [
    "Develop abilities to model real-world problems using appropriate algorithms, computational theories, and programming languages in the area of AI and ML.",
    "Develop software applications and products in specialized areas of Artificial Intelligence and Machine Learning.",
  ],
  peo: [
    "Develop an ability to identify and analyze the requirements of Computer Science and Engineering in design and providing novel engineering solutions.",
    "Develop abilities to work in teams on multidisciplinary projects with effective communication skills, ethical qualities, and leadership roles.",
    "Develop abilities for successful Computer Science Engineering careers and achieve higher career goals.",
  ],
  // infrastructure: [
  //   ["Classrooms", "3"],
  //   ["Laboratories", "6"],
  //   ["Computing Facilities", "240"],
  //   ["Project Rooms", "1"],
  //   ["Department Library", "01"],
  //   ["Software Tools", "Code::Blocks, Anaconda, LaTeX, Oracle, Power BI"],
  //   ["Equipment Highlights", "Modern computing facilities with PCs configured to support academic, laboratory, and research activities."],
  // ],
  studentActivities: {
    clubs: [
      {
        name: "CISCO",
        category: "Professional Chapter",
        image: "/CSE_CLUB_LOGOS/CSE_CISCO.png",
        description:
          "CISCO activities expose students to networking, wireless technologies, security, cloud, collaboration, data center, virtualization, artificial intelligence, observability, software, and connected digital technologies.",
        reports: [
          { title: "CISCO", href: "/student-club/CSE/CISCO-2024-05-13.pdf" },
          // { title: "C-Force Report 2", href: "#" },
        ],
      },
      {
        name: "Infosys Springboard",
        category: "Professional Chapter",
        image: "/CSE_CLUB_LOGOS/CSE_INFOSYS_SPRINGBOARD.png",
        description:
          "Student engagement, workshops, certifications, and technical activities through Infosys Springboard.",
        reports: [
          { title: "Infosys Springboard", href: "/student-club/CSE/INFOSYS SPRINGBOARD.pdf" },
          // { title: "C-Force Report 2", href: "#" },
        ],
      },
      {
        name: "ACM Student Chapter",
        category: "Professional Chapter",
        image: "/CSE_CLUB_LOGOS/CSE_ACM.png",
        description:
          "Student chapter Group id: 200565. The ACM Student Chapter at KLS VDIT provides a premier platform for students to explore modern computing, competitive programming, research, and global technical collaboration.",
        reports: [
          {
            title: "Technical Talk on DevOps Automation and CI/CD Pipeline",
            href: "/student-club/CSE/ACM/Technical-Talk-on-DevOps-Automation-and-CICD-Pipeline.pdf",
          },
          {
            title: "Technical Talk on Unlocking the Power of Data Science with Python",
            href: "/student-club/CSE/ACM/Technical-Talk-on-Unlocking-the-Power-of-Data-Science-With-Python.pdf",
          },
        ],
      },
      {
        name: "AISA",
        category: "Student Club",
        description:
          "AISA, the student association of the Computer Science and Engineering[AIML] department, is a dynamic platform fostering academic excellence and technical empowerment through alumni interaction, expert-led talks, hands-on workshops, mentorship sessions, hackathons, project exhibitions, conferences, and technical events.",
        reports: [
          { title: "Freshers Party", href: "/student-club/CSE[AI&ML]/Student association/Freshers-function-26th-Oct-2024-AIML-1.pdf" },
          // { title: "Navigating the IT Industry", href: "/student-club/CSE/CFORCE/Technical-talk-on-Navigating-the-IT-Industry-on-12-09-2024.pdf" },
        ],
      },
    ],
  },
  newsEvents: {
    events: [
      {
        id: "webcraft-2026",
        title: "One Day Hands-on session on \"WebCraft — Build Your First Website\"",
        shortTitle: "WebCraft — Build Your First Website",
        tag: "Hands-on Workshop",
        date: "October 15, 2026",
        time: "9:00 AM – 4:00 PM",
        venue: "AIML Lab 3 & 4, KLS VDIT, Haliyal",
        organizedBy: "Dept. of Computer Science & Engineering (AI&ML) in association with ACM Student Chapter",
        resourcePersons: [
          {
            name: "Mr. Anil Ghaste",
            designation: "Founder, ISCT Group",
          },
          {
            name: "Mrs. Shashikala C. S.",
            designation: "Co-founder & Technical Educator, ISCT Group",
          },
        ],
        beneficiaries: "120 Students of 3rd & 5th Semester CSE (AIML) Department",
        description: "An intensive full-day hands-on workshop designed to introduce foundational and practical web engineering concepts. Students explored web architecture, created structured modern webpages using HTML5 tags, tables, hyperlinks, and interactive forms, applied CSS styling for responsive user-friendly designs, and successfully coded, built, and hosted their first live website.",
        highlights: [
          "Understanding how the Web works & client-server architecture",
          "Semantic HTML5 tags, elements, attributes, lists, tables & forms",
          "CSS box model, typography, color palettes & modern styling",
          "Hands-on coding practice in AIML Lab 3 & 4",
          "Building and deploying a complete live personal website",
        ],
        poMapping: [
          { po: "PO1", level: 2, justification: "Applies fundamental HTML concepts to develop webpages" },
          { po: "PO2", level: 2, justification: "Identifies and corrects errors in HTML and CSS code" },
          { po: "PO3", level: 2, justification: "Designs user-friendly webpages using HTML and CSS" },
          { po: "PO12", level: 2, justification: "Continuously learns and adapts to emerging web technologies and HTML/CSS features" },
          { po: "PSO2", level: 2, justification: "Gain Knowledge on front end and Back end practical Exposure to build complete Web applications" },
        ],
        feedback: {
          average: "2.51 / 3.0",
          poScores: { PO1: "2.52", PO2: "2.42", PO3: "2.39", PO12: "2.39" },
          attainment: { PO1: "1.68", PO2: "1.61", PO3: "1.59", PO12: "1.59" },
        },
        coordinators: "Prof. K. S. Biradar / Prof. Kanchan Khokale, Prof. Bheerappa Sasanoor",
        hod: "Dr. Poornima Raikar",
        principal: "Dr. V. A. Kulkarni",
        flyer: "/EVENTS/CSE[AI&ML]/webcraft_flyer.jpg",
        photos: [
          { url: "/EVENTS/CSE[AI&ML]/webcraft_group_photo.jpg", caption: "Participants, Resource Persons & Faculty Members at KLS VDIT" },
          { url: "/EVENTS/CSE[AI&ML]/webcraft_lab_session.jpg", caption: "Students actively engaged in hands-on webpage building in AIML Lab" },
          { url: "/EVENTS/CSE[AI&ML]/webcraft_lab_presentation.jpg", caption: "Resource Person delivering interactive technical session" },
        ],
        reportPdf: "/EVENTS/CSE[AI&ML]/WebCraft-Build-Your-First-Website-Report-15-10-2026.pdf",
      },
      {
        id: "connecting-theory-practicals-2026",
        title: "Hands-on Session on \"Connecting Theory to Practicals for Modern Web Applications\"",
        shortTitle: "Connecting Theory to Practicals for Modern Web Applications",
        tag: "Technical Talk & Hands-on",
        date: "September 16, 2026",
        time: "10:00 AM – 12:00 PM",
        venue: "Lab 5 & 6 / AIML Lab 3 & 4, KLS VDIT, Haliyal",
        organizedBy: "Dept. of Computer Science & Engineering (AIML) & Dept. of Computer Science & Engineering",
        resourcePersons: [
          {
            name: "Mr. Ranganath Kulkarni",
            designation: "Web Developer and Engineer Lead, Persistent Systems Bangalore",
          },
        ],
        beneficiaries: "99 Students of 5th Semester CSE and CSE(AI&ML) Department",
        description: "An expert industry technical talk and hands-on session connecting theoretical classroom principles with enterprise-scale software engineering. Mr. Ranganath Kulkarni demonstrated modern web architectures, component-driven frontend frameworks, robust database integration, and continuous software engineering workflows.",
        highlights: [
          "Connecting classroom theoretical models to real-world software architecture",
          "Modern web development stack: HTML5, CSS3, JavaScript, modern frameworks",
          "Database connectivity, RESTful APIs, and backend data flow",
          "Real-world enterprise demonstrations from Persistent Systems",
          "Continuous learning mindset and industry career development pathways",
        ],
        poMapping: [
          { po: "PO1", level: 2, justification: "Fundamental computing and web technology concepts to practical applications" },
          { po: "PO5", level: 2, justification: "Real-world demonstrations improve understanding and application of modern web technologies" },
          { po: "PO10", level: 2, justification: "Assesses understanding of the technical concepts presented" },
          { po: "PO12", level: 2, justification: "Encourages continuous learning and applying acquired web development knowledge to future projects" },
        ],
        feedback: {
          average: "2.38 / 3.0",
          poScores: { PO1: "2.33", PO5: "2.38", PO10: "2.36", PO12: "2.36" },
          attainment: { PO1: "1.55", PO5: "1.58", PO10: "1.57", PO12: "1.57" },
        },
        coordinators: "Prof. Jyoti Ghate, Prof. Rajesh Shanbag",
        hod: "Dr. Poornima Raikar (CSE-AIML) & Dr. Venkatesh S (CSE)",
        principal: "Dr. V. A. Kulkarni",
        flyer: "/EVENTS/CSE[AI&ML]/connecting_theory_flyer.jpg",
        photos: [
          { url: "/EVENTS/CSE[AI&ML]/connecting_theory_group_photo.jpg", caption: "Group photo with Resource Person Mr. Ranganath Kulkarni (Persistent Systems)" },
          { url: "/EVENTS/CSE[AI&ML]/connecting_theory_lab_session.jpg", caption: "Interactive technical talk and lab demonstration in session" },
        ],
        reportPdf: "/EVENTS/CSE[AI&ML]/Connecting-Theory-to-Practicals-for-Modern-Web-Applications-16-09-2026.pdf",
      },
    ],
    reports: [
      { label: "WebCraft — Build Your First Website (15-10-2026)", href: "/EVENTS/CSE[AI&ML]/WebCraft-Build-Your-First-Website-Report-15-10-2026.pdf" },
      { label: "Connecting Theory to Practicals for Modern Web Applications (16-09-2026)", href: "/EVENTS/CSE[AI&ML]/Connecting-Theory-to-Practicals-for-Modern-Web-Applications-16-09-2026.pdf" },
      { label: "Hands on Workshop Full Stack", href: "/EVENTS/CSE[AI&ML]/Hands-on-Workshop-FullStack.pdf" },
      { label: "Harnessing Java and Understanding AI", href: "/EVENTS/CSE[AI&ML]/Harnessing-Java-nad-Understanding-AI.pdf" },
      { label: "DevOps Automation and CI/CD Pipeline", href: "/EVENTS/CSE[AI&ML]/technical_talk_report_7thsem_AS_RP.pdf" },
    ],
  },
  featuredVideo: {
    title: "Department Video",
    sub: "A closer look at the CSE (AI & ML) department",
    embedUrl: "https://www.youtube.com/embed/ILUUPlRRj9M",
    iframeTitle: "CSE AI and ML department video",
  },

  facultyTable: [
    ["Dr. Poornima Raikar", "BE, M.Tech, Ph.D", "21 years"],
    ["Mr. Ravindra Patil", "BE, M.Tech", "14 years"],
    ["Mrs. Ekata Shanbhag", "BE, M.Tech", "3 years"],
    ["Mr. Bheerappa Sasanoor", "BE, M.Tech", "6 years"],
    ["Mr. Narasimha Dixit", "BE, M.Tech", "3 years"],
    ["Mr. Amarnath Swami", "BE, M.Tech", "1 year"],
    ["Mrs. Kanchan Khokale", "BE, M.Tech", "0.5 years"],
    ["Mrs. Jyoti Chitti", "BE, M.Tech", "6 years"],
  ],
  teachingStaff: [
    ["Dr. Poornima Raikar", "Assistant Professor"],
    ["Mr. Ravindra Patil", "Assistant Professor"],
    ["Mrs. Ekata Shanbhag", "Assistant Professor"],
    ["Mr. Bheerappa Sasanoor", "Assistant Professor"],
    ["Mr. Narasimha Dixit", "Assistant Professor"],
    ["Mr. Amarnath Swami", "Assistant Professor"],
    ["Mrs. Kanchan Khokale", "Assistant Professor"],
    ["Mrs. Jyoti Chitti", "Assistant Professor"],
    ["Miss. Laxmi Hattiholi", "Assistant Professor"],
  ],
  nonTeachingStaff: [
    ["Mr. Shankar Kuri", "Instructor"],
    ["Mrs. Radha Mavalange", "Asst. Instructor"],
    ["Mr. Nagesh Melinmani", "Peon"],
    ["Miss. Ujwala Honnoji", "Peon"],
    ["Mr. Hasan Kattimani", "Peon"],
  ],
};

const CSEAIML = () => <ProgrammeDetail programme={programme} />;

export default CSEAIML;
