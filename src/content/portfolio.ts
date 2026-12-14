// Edit this file to update the portfolio. Replace "#" links with real ones.
export const profile = {
  name: "Malavika",
  title: "Aspiring Python Developer | Software Engineer",
  about:
    "I am a Computer Science and Engineering student passionate about software development and technology. I have knowledge of Python, SQL, HTML and CSS. I enjoy learning new technologies, solving problems and developing practical applications. I am currently improving my programming and development skills while working on real-world projects. I am looking for an opportunity to begin my career in the IT industry and contribute to meaningful projects.",
  resumeUrl: "/downloads/malavika-kurmachalam-resume.pdf", // e.g. "/resume.pdf" placed in the public folder
  email: "kurmachalammalavika@gmail.com",
  linkedin: "https://www.linkedin.com/in/malavika-kurmachalam-9592912bb/",
  github: "https://github.com/malavikakurmachalam",
};

export const education = [
  { degree: "B.Tech – Computer Science and Engineering", school: "Vaageswari College of Engineering", cgpa: "8.04" },
];

export const skills = ["Python", "SQL", "HTML", "CSS", "Data Structures"];

export const projects: { name: string; status: string; description: string; features: string[]; tech: string[] }[] = [
  {
    name: "FoodShare",
    status: "Ongoing Project",
    description:
      "FoodShare is a social impact web application designed to reduce food waste by connecting food donors with people who need food.",
    features: [
      "Food donation registration",
      "Food request management",
      "Donor dashboard",
      "Food availability tracking",
      "Pickup location details",
      "GPS-based location access",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Python Flask", "MySQL"],
  },

  {
    name: "E-Voting System",
    status: "Academic Guided Project",
    description:
      "An online voting system designed to simplify the voting process through digital voter registration, login and vote casting.",
    features: [
      "Voter registration",
      "Secure login",
      "Online vote casting",
      "Database management",
    ],
    tech: ["HTML", "CSS", "JavaScript", "Database"],
  },
  {
    name: "Machine Learning-Based Chatbot for Disease Detection",
    status: "Academic Guided Project",
    description:
      "A chatbot-based academic project that uses machine learning concepts to collect user symptoms and predict possible diseases.",
    features: [
      "Chatbot interaction",
      "Symptom collection",
      "Disease prediction",
      "Health information",
    ],
    tech: ["Python", "Machine Learning"],
  }
  ];  

// Add certifications as { name, issuer, year, link }
export const certifications: { name: string; issuer: string; year: string; link?: string }[] = [
  {
    name: "Gen AI Hackathon",
    issuer: "",
    year: "",
    link: "/certificates/Gen%20AI%20Hackathon.pdf",
  },
  {
    name: "IETE MC Participation Certificate",
    issuer: "IETE",
    year: "",
    link: "/certificates/IETE_MC_Participation_certificate_K.MALAVIKA.pdf",
  },
  {
    name: "Udemy Certificate",
    issuer: "Udemy",
    year: "",
    link: "/certificates/Udemy.pdf",
  },
];
