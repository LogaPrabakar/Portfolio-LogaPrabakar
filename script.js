/* ========================================
   EDIT YOUR PORTFOLIO DATA HERE
   ======================================== */

/*NOTE :    DRIVE LINK FORM =======================  cybersecurity & networking */

const portfolioData = {
  name: "Loga Prabakar V S",
  title: "Cybersecurity Enthusiast | Developer",
  profileImage: "/profile.jpg", // replace this image file with your own photo
  introduction:
    "I am passionate about Cybersecurity,Networking,Development,Technology and Building practical technology solutions",
  about:
    "Secure Developer | Aspiring Cybersecurity Professional | Cybersecurity Researcher (Student) | Memeber of WiCys Student Chapter | Networking Enthusiast | MERN Stack Developer | Creative Thinker | Strong Team Planner & Builder.",
  skills: ["Cybersecurity", "Networking", "Linux", "Git", "MERN Stack", "C", "Python"],
  education: {
    degree: "B.E. Electronics and Communication Engineering",
    institution: "Sri Eshwar College of Engineering",
    year: "2023–2027",
  },
  interests: ["Cybersecurity", "Networking", "Web Development", "Software Development"],
  linkedin: "https://www.linkedin.com/in/loga-prabakar-vs-498371290",
  scholar: "https://scholar.google.com/citations?hl=en&user=VzUZQv8AAAAJ", // Paste your Google Scholar profile link here
  // Obfuscated (salted XOR + Base64) to deter simple scrapers from reading raw strings in source.
  // Note: client-side JS cannot provide true secrecy against DevTools or network inspection.
  _emailEnc: "IDhERlxjfX4qNUtLWRRpFxBof9DdwPehrKCnsJzQsOCj",
  _formspreeEnc: "JCNXV18rMzMtMVhUBBJoQEV0JdqRw5i/rKKp6JjC5w==",
  phone: "9698834366", // leave "" to hide the phone row
  appointmentUrl: "", // optional: Calendly / Google Calendar booking link (leave "" to use the built-in enquiry form)
};

/* ========================================
   RESEARCH PAPERS & PUBLICATIONS
   ======================================== */
const researchPapers = [
  {
    title: "Keylogging in the Digital Age: Techniques, Threats and Countermeasures",
    status: "Published", // "Published" | "Under Copyright" | "Under Processing"
    authors: "Loga Prabakar V S",
    publisher: "Scitepress / International Conference on Cybersecurity",
    date: "2025",
    description: "Exploring keylogging techniques, ethical concerns, password attacks, and effective strategies for detecting and preventing data theft.",
    link: "https://www.scitepress.org/Papers/2025/139430/139430.pdf", // leave "" or paste paper / DOI URL
  },
  {
    title: "AI-Based Adaptive Artifact Prioritization for Anomaly Detection on Linux Systems",
    status: "Under Processing", // "Published" | "Under Copyright" | "Under Processing"
    authors: "Loga Prabakar V S",
    publisher: "International Conference on Advances in Intelligence Systems, Security, and Cybernetics",
    date: "2026",
    description: "Developed an AI-driven adaptive artifact prioritization system to detect anomalies in Linux environments by intelligently analyzing and ranking system artifacts based on risk and behavioral patterns.",
    link: "",
  },
  // Template: Copy and paste below to add more research papers:
  /* {
     title: "Your Research Paper Title",
     status: "Under Copyright", // Options: "Published", "Under Copyright", "Under Processing"
     authors: "Loga Prabakar V S",
     publisher: "Journal or Conference Name",
     date: "2026",
     description: "Brief summary or abstract of your research paper.",
     link: "", // Add paper link or leave "" if not yet published
   },
   */
];

/* ========================================
   EXPERIENCE (Full-Time / Employee Roles)
   ======================================== */
const experience = [
  // Sample entry — replace with your actual company details:
  {
    // status: "Current", // optional: shows a green badge (leave "" for past roles)
    company: "Infinite Computer Solutions",
    role: "Tech Support",
    // duration: "Dec 2026 - Present",
    // description: "Working on network security monitoring, vulnerability assessments, and secure application development.",
    skills: ["Cybersecurity", "Networking", "OS", "Cloud"], //,"Hardware/Software Troubleshooting", "Ticketing/Documentation","Python",
    logo: "https://media.licdn.com/dms/image/v2/D560BAQGkLZR5zzAI3g/company-logo_200_200/B56aI75C4DKsAM-/0/1796301139663/infinite_computer_solutions_logo?e=2147483647&v=beta&t=aWtbRUykwa_yagQ_AzbitNZIKGUiDbYD0dUOaXfu8lI", // replace with your company logo URL
  },
];

const internships = [
  {
    company: "Ethical EduFabrica Pvt.Ltd.",
    role: "Ethical Hacking",
    duration: "December 2024 - January 2025",
    description: "Learned about Firewall Concepts & Ethical Hacking.",
    skills: ["Firewall Concepts", "Ethical Hacking"],
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvHC_K2Vc12WxpzHummffxlqc6ReIYYvmxPJ6oDFU5ng&s=10", // optional image path or URL
  },
  {
    company: "Better Tomorrow",
    role: "MERN Stack Intern",
    duration: "January 2025 - February 2025",
    description: "Worked on MERN Stack projects.",
    skills: ["Front-End Web Development", "Back-End Web Development"],
    logo: "https://www.thebettertomorrow.in/static/media/Logo.965de5df1b741c022786.jpg", // optional image path or URL
  },
  {
    company: "Cisco AICTE Virtual Internship",
    role: "Cybersecurity Intern",
    duration: "June 2025 - August 2025",
    description: "Worked on Cybersecurity & Networking projects.",
    skills: ["CISCO Packet Tracer"],
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmtXjd4LTl-V2hGzKKx99e0rhnHo9GOg_v7XEJB73SUALwu4qxVemax2c&s=10", // optional image path or URL
  },
  {
    company: "Prompt InfoTech",
    role: "Cybersecurity & Bug Bounty Intern",
    duration: "June 2025",
    description: "Worked on Cybersecurity & Bug Bounty practices.",
    skills: ["CyberSecurity Tools", "Bug Bounty Practices"],
    logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8MwxF3LXUlyt_-l6YlBWyygc3z_A6uyEsUZ1U1I0u3A&s=10", // optional image path or URL
  },
];

const certificates = [
  {
    name: "Honours Diploma in Computer Application",
    organization: "Computer Software College",
    date: "2023",
    description: "MS-Word,MS-Excel,MS-PowerPint,MS-Windows,Python,C",
    link: "https://drive.google.com/file/d/1M1mBSW3fFc2uo3ZNjeRMgLFfjEgZza_8/view?usp=sharing",
  },
  {
    name: "Introduction to Cybersecurity",
    organization: "Cisco",
    date: "2024",
    description: "Basic Cybersecurity Concepts",
    link: "https://drive.google.com/file/d/15Z1Src-msprXgZtdPWS5Ng2r0CjyY4Fz/view?usp=sharing",
  },
  {
    name: "Red Hat System Administration I (RH124)",
    organization: "Red Hat",
    date: "2024",
    description: "Linux System Administration",
    link: "https://drive.google.com/file/d/1WodXMJx0QGO_ciQYEyksZWrVCe94tRso/view?usp=sharing",
  },
  {
    name: "Cybersecurity Analyst (C3SA)",
    organization: "CyberWarfare Labs",
    date: "2025",
    description: "Cybersecurity Analyzing and Threat Detection",
    link: "https://drive.google.com/file/d/1Ca4ziMRK7vJ2ekX2DbYcIGBmyViRNiQ8/view?usp=sharing",
  },
  {
    name: "CCNA: Introductions to Networks",
    organization: "Cisco",
    date: "2025",
    description: "Networking Concpets",
    link: "https://drive.google.com/file/d/1xXG6epTpgo6fkPGzUkbcnPwpRLa_EHCs/view?usp=sharing",
  },
  {
    name: "Cybersecurity Essentials",
    organization: "Cisco",
    date: "2025",
    description: "Core Concepts of Cybersecurity",
    link: "https://drive.google.com/file/d/1BEuhzdEzFJVFjqGzIUI9yWICqW7otZ5T/view?usp=sharing",
  },
  {
    name: "Networking Essentials",
    organization: "Cisco",
    date: "2025",
    description: "Networking Essentials Concepts",
    link: "https://drive.google.com/file/d/1Ze_t81pLjWHgpjbNUzX_e4LBGtfjLAoM/view?usp=sharing",
  },
  {
    name: "CCNA: Enterprise Networking, Security, and Automation",
    organization: "Cisco",
    date: "2026",
    description: "Enterprise Networking, Security, and Automation Concepts",
    link: "https://drive.google.com/file/d/1u9fv5m1O0YV7O9rJX6yYG1Jg-4KNTjJ_/view?usp=sharing",
  },
  {
    name: "Python Essentials",
    organization: "Cisco",
    date: "2026",
    description: "Python Concepts",
    link: "https://drive.google.com/file/d/1qNgTM8tA8v9bGwHoAWKSGqgz096UOWpZ/view?usp=sharing",
  },
  {
    name: "Oracle Cloud Infrastructure Foundations I – English",
    organization: "Oracle Academy",
    date: "2026",
    description: "Oracle Cloud Infrastructure Foundations Concepts",
    link: "https://drive.google.com/file/d/1aBu6KqjxpKCkC_lSrVEe9SGUls2LuzWo/view?usp=sharing",
  },
  {
    name: "Introduction to Linux (LFS101)",
    organization: "Linux Foundation",
    date: "2026",
    description: "Linux architecture, Foundational system administration",
    link: "https://drive.google.com/file/d/1HjuJu4K9egof6puAdrSBZUqsiSXIUztV/view?usp=sharing",
  },
  {
    name: "Industrial Cybersecurity Essential",
    organization: "Cisco",
    date: "2026",
    description: "Learned OT security, industrial threats, risks, and defense",
    link: "https://drive.google.com/file/d/1S-bwYncoddyvYnDl6QKwqB6SzRtIeqUD/view?usp=sharing",
  },
  {
    name: "Computer Hardware Basics",
    organization: "Cisco",
    date: "2026",
    description: "Learned computer hardware fundamentals, system configuration, hardware installation, and troubleshooting procedures.",
    link: "https://drive.google.com/file/d/1HQC7_6dtuLxn3k3PCBMOmy5v9SsYWKb7/view?usp=sharing",
  },
];

const projects = [
  {
    name: "CTF Platform",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6fsZne3wI1YMeXg1OoFfdJ3CfzQGSz_F8e7VwCGxtQy3CyhhyZH3oMwVl&s=10",
    description: "Capture The Flag platform for cybersecurity competitions.",
    technologies: ["MERN Stack", "CyberSecurity"],
   /* live: "", */
  },
  {
    name: "SilentN0te",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTAnwJQVBAygrrGANBhNEX5qye1kU1dumoVb1nSsaXj9UE3IAPRwcGeDfvW&s=10",
    description: "Audio Steganography Tool.",
    technologies: ["Python", "Linux"],
   /* live: "", */
  },
  {
    name: "DIRB, DIRSEARCH & UNISCAN – DIRECTORY BRUTE-FORCING",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgz3u-lYeyBaPXDWYduI1DvkVdNY-RmCqfG4nAyt5oIQCRyvai6LI9v2R2&s=10",
    description: "A Cybersecurity tool for Directory Bruteforce.",
    technologies: ["MERN Stack"],
    /* live: "", */
  },
  {
    name: "Evil-Twin Wi-fi Detector",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLMfkl60krwOcLGrWzTX6DlTfFIxgYrQ9GahzdZtLpOejlv6E9-ob5zS4&s=10",
    description: "A IoT based device for detecting Evil-Twin Wi-fi attacks.",
    technologies: ["ESP 32", "Arduino Framework", "Arduino code"],
    /* live: "", */
  },
  {
    name: "Threat Detection in Cybersecurity Using AI",
    image: "https://www.onec1.com/hs-fs/hubfs/website-images/C1_Highlight_AI-Driven_Threat_Detection.jpg?width=1201&height=828&name=C1_Highlight_AI-Driven_Threat_Detection.jpg",
    description: "AI-powered system for detecting cyber attacks in local networks.",
    technologies: ["Python", "Machine Learning", "NumPy", "Pandas"],
    /* live: "", */
  },
  {
    name: "Grievance App",
    image: "https://cdn.prod.website-files.com/63135f0b6c1bca50e76ef01d/67ade5d9410a56c15c5b724d_Frame%201321.png",
    description: "Hostel grievance management Web Application.",
    technologies: ["MERN Stack"],
   /* live: "", */
  },
  {
    name: "RetailEdge",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQE6_25pqJP-hy7phGu6TwwY1Rg0exKStMkGEaut5_uaQ&s=10",
    description: "Retail management Web Application for Shop Owners.",
    technologies: ["MERN Stack"],
   /* live: "", */
  },
  {
    name: "Expense Tracker",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfWTq_r_Hjhx5TEiBQpShxwezaHtVBm6Q1XGjc_kiYAneUCREhh69lOTRw&s=10",
    description: "Expance Tracker to manage our daily expances.",
    technologies: ["MERN Stack"],
    /* live: "", */
  },
];

const achievements = [
  {
    title: "Paper Presentation",
    organization: "Karpagam College of Engineering",
    date: "2024",
    description: "2nd Place in Paper Presentation with cash prize of Rs 750",
  },
  {
    title: "Capture The Flag (CTF) Hackathon",
    organization: "Sri Eshwar College of Engineering",
    date: "2024",
    description: "1st Place in CTF Hackathon with cash prize of Rs 1500.",
  },
  {
    title: "MatrixzCTF Hackathon",
    organization: "SRM Valliammai Engineering College",
    date: "2024",
    description: "Secured 4th place in State Level MatrixzCTF Hackathon.",
  },
  {
    title: "SIH 2025 Hackathon",
    organization: "Gov of India",
    date: "2024",
    description: "Shorlisted for final round intercollege competition & review.",
  },
  {
    title: "CyberStormCTF Hackathon",
    organization: "Redfox Cybersecurity ",
    date: "2025",
    description: "Secured 22nd Place in National Level CyberStormCTF.",
  },
  {
    title: "Capture the Flag Hackathon",
    organization: "KPMG",
    date: "2025",
    description: "Participated in the Capture the Flag Hackathon.",
  },
];

/* ========================================
   LEADERSHIP & EVENTS
   ======================================== */
const leadership = [
  // Sample entries — replace with your actual leadership events & image URLs:
  {
    eventName: "NSS - National Service Scheme",
    date: "March 2024",
    position: "Event Organizer & Finance Management",
    image: "https://www.manoramayearbook.in/content/dam/yearbook/learn/world/images/2022/sept/nss.jpg", // replace with your event image URL
  },
  {
    eventName: "Tamil Mandram - THIRAN'25",
    date: "February 2025",
    position: "Volunteer & Overall Coordinator",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIE-AnduVpgbQIp1pHzwHQFt9rqoWNTnYjB3atzPK8A&s=10", // replace with your event image URL
  },
  {
    eventName: "WiCyS Student Chapter",
    date: "April 2025",
    position: "Member",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTV2j24qiiwu2003evZToghfCT_NaJMBq0Ec7E8iRo_dw&s=10", // replace with your event image URL
  },
  {
    eventName: "World of Networkig Catalyst'25",
    date: "August 2025",
    position: "Trainer and Host",
    image: "https://thrivenextgen.com/wp-content/uploads/AdobeStock_162765779_45-scaled.webp", // replace with your event image URL
  },
  {
    eventName: "Tamil Mandram - THIRAN'26",
    date: "February 2026",
    position: "Event Organizer & Overall Coordinator",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIE-AnduVpgbQIp1pHzwHQFt9rqoWNTnYjB3atzPK8A&s=10", // replace with your event image URL
  },
  {
    eventName: "Sports - DHRONA'26",
    date: "February 2026",
    position: "Event Organizer and Trainer",
    image: "https://upload.wikimedia.org/wikipedia/commons/4/40/Silambam_vector.svg?utm_source=en.wikipedia.org&utm_campaign=index&utm_content=original", // replace with your event image URL
  },
  {
    eventName: "CTF Hackathon",
    date: "April 2026",
    position: "Event Organizer",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvs6wqb3huBvWZ0uxoCc4OUopVVkLBFyrkVVWS1wNSe487Fxx4F1Popa8&s=10", // replace with your event image URL
  },
  {
    eventName: "Cybersecurity COE",
    date: "September 2026",
    position: "Project Evaluator",
    image: "https://optimizory.com/assets/img/tech-talk-blog/uses-of-project.jpg", // replace with your event image URL
  },
  /* {
    eventName: "Tamil Mandram",
    date: "October 2024",
    position: "Event Organizer",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIE-AnduVpgbQIp1pHzwHQFt9rqoWNTnYjB3atzPK8A&s=10", // replace with your event image URL
  }, */
  /* {
   eventName: "Tamil Mandram",
   date: "October 2024",
   position: "Event Organizer",
   image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQCIE-AnduVpgbQIp1pHzwHQFt9rqoWNTnYjB3atzPK8A&s=10", // replace with your event image URL
 }, */
];

/* ========================================
   FREELANCING WORK
   ======================================== */
const freelancingProjects = [
  // Sample entries — replace with your actual freelance projects:
  // Note: `image` and `productUrl` (live link) are both optional; leave "" to hide.
  {
    name: "Financial Audit & Data Management – Total Energy Gas Agency",
    work: "Performed financial auditing and data verification for a gas agency using Microsoft Excel and Tally. Worked with financial records, transaction data, account reconciliation, error identification, and data accuracy checks to support reliable financial reporting.",
    duration: "8 days",
    stack: ["Microsoft Excel", "Tally", "Financial Auditing", "Data Analysis"],
    image: "https://365financialanalyst.com/wp-content/uploads/2021/08/Audit-Reports_thumb-1024x683.jpg", // replace with your preview image URL
    // productUrl: "https://example.com", // optional: live hosted link (leave "" to hide)
  },
  {
    name: "Chit Fund Management Software",
    work: "Designed and developed a responsive web-based platform for managing chit fund operations, featuring member management, payment tracking, financial records, and an intuitive user interface.",
    duration: "2 Weeks",
    stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
    image: "https://www.globalbizsoft.in/images/it_service/Chit-Fund-Software.jpg", // replace with your preview image URL
    // productUrl: "https://example.com", // optional: live hosted link (leave "" to hide)
  },
  {
    name: "CTF Platform",
    work: "Developed a full-stack Capture The Flag (CTF) cybersecurity platform inspired by picoCTF, featuring challenge management, flag submission, user participation, and an admin dashboard for managing challenges and competitions.",
    duration: "12 Days",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    image: "https://kodestree.com/wp-content/uploads/2026/09/ctf-training-course-113222604129453m-53388527722811_m-1.webp", // replace with your preview image URL
    // productUrl: "https://example.com", // optional: live hosted link (leave "" to hide)
  },
  /*{
  name: "Website Security Audit & Hardening",
  work: "Performed vulnerability assessment, fixed common OWASP issues, configured security headers, and delivered a remediation report.",
  duration: "1 Week",
  stack: ["Cybersecurity", "OWASP", "Linux", "Python"],
  image: "https://placehold.co/800x450/181e26/3ddc97?text=Security+Audit+%26+Hardening", // replace with your preview image URL
  productUrl: "", // optional: leave "" if there is no hosted link
},*/
  /*{
 name: "Website Security Audit & Hardening",
 work: "Performed vulnerability assessment, fixed common OWASP issues, configured security headers, and delivered a remediation report.",
 duration: "1 Week",
 stack: ["Cybersecurity", "OWASP", "Linux", "Python"],
 image: "https://placehold.co/800x450/181e26/3ddc97?text=Security+Audit+%26+Hardening", // replace with your preview image URL
 productUrl: "", // optional: leave "" if there is no hosted link
},*/
];

/* ========================================
   WORKSPACE ENGINE (no need to edit)
   ======================================== */

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];
const esc = (s) =>
  String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* --- Obfuscation helper (salted XOR + Base64) --- */
const _SALT = "LP-2026-salt#9x";
function _decodeValue(b64) {
  if (!b64) return "";
  const bin = atob(b64);
  let out = "";
  for (let i = 0; i < bin.length; i++) {
    out += String.fromCharCode(
      bin.charCodeAt(i) ^ _SALT.charCodeAt(i % _SALT.length) ^ ((i * 7) & 0xff)
    );
  }
  return out;
}

const VIEW_META = {
  home: { title: "Home", color: "#2f80ed", collection: false },
  all: { title: "All items", color: "#2f80ed", collection: true },
  about: { title: "About Me", color: "#475569", collection: false },
  experience: { title: "Experience", color: "#0f766e", collection: true },
  internships: { title: "Internships", color: "#7b61ff", collection: true },
  certificates: { title: "Certificates", color: "#0ea5e9", collection: true },
  projects: { title: "Projects", color: "#22a06b", collection: true },
  research: { title: "Research", color: "#d97706", collection: true },
  achievements: { title: "Achievements", color: "#ca8a04", collection: true },
  leadership: { title: "Leadership", color: "#8b5cf6", collection: true },
  freelancing: { title: "Freelancing", color: "#be3b4e", collection: true },
  published: { title: "Published", color: "#16a34a", collection: true },
  connect: { title: "Connect", color: "#0a66c2", collection: false },
  contact: { title: "Contact", color: "#b86246", collection: false },
};

const VALID_VIEWS = Object.keys(VIEW_META);

function getStatusClass(status = "") {
  const s = status.toLowerCase();
  if (s.includes("published") || s.includes("current") || s.includes("full-time")) return "status-published";
  if (s.includes("copyright")) return "status-copyright";
  if (s.includes("process") || s.includes("review")) return "status-processing";
  return "status-default";
}

function initials(text = "") {
  const words = String(text).trim().split(/\s+/).filter(Boolean);
  if (!words.length) return "P";
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
}

function tagListHtml(list = []) {
  return `<div class="tags">${list.map((t) => `<span class="tag">${esc(t)}</span>`).join("")}</div>`;
}

/* --- Normalize all portfolio records into a unified inbox model --- */
function buildAllItems() {
  const items = [];

  experience.forEach((e, idx) => {
    items.push({
      id: `experience-${idx}`,
      category: "experience",
      categoryLabel: e.type || "",
      color: VIEW_META.experience.color,
      title: e.role,
      sender: e.company,
      meta: e.duration,
      description: e.description,
      tags: e.skills || [],
      logo: e.logo || "",
      image: "",
      status: e.status || "",
      actions: [],
    });
  });

  internships.forEach((i, idx) => {
    items.push({
      id: `internship-${idx}`,
      category: "internships",
      categoryLabel: "Internship",
      color: VIEW_META.internships.color,
      title: i.role,
      sender: i.company,
      meta: i.duration,
      description: i.description,
      tags: i.skills || [],
      logo: i.logo || "",
      image: "",
      status: "",
      actions: [],
    });
  });

  projects.forEach((p, idx) => {
    const actions = [];
    if (p.github) actions.push({ label: "View on GitHub", href: p.github, style: "btn-ghost" });
    if (p.live) actions.push({ label: "Live Demo", href: p.live, style: "btn-primary" });
    items.push({
      id: `project-${idx}`,
      category: "projects",
      categoryLabel: "Project",
      color: VIEW_META.projects.color,
      title: p.name,
      sender: "Personal Project",
      meta: p.technologies?.[0] || "Project",
      description: p.description,
      tags: p.technologies || [],
      logo: "",
      image: p.image || "",
      status: "",
      actions,
    });
  });

  researchPapers.forEach((r, idx) => {
    const actions = [];
    if (r.link) actions.push({ label: "Read Paper", href: r.link, style: "btn-primary" });
    items.push({
      id: `research-${idx}`,
      category: "research",
      categoryLabel: "Research",
      color: VIEW_META.research.color,
      title: r.title,
      sender: r.publisher || r.authors || "Research",
      meta: r.date || "",
      description: r.description,
      subline: r.authors ? `Authors: ${r.authors}` : "",
      tags: [],
      logo: "",
      image: "",
      status: r.status || "",
      published: String(r.status || "").toLowerCase().includes("published"),
      actions,
    });
  });

  freelancingProjects.forEach((f, idx) => {
    const actions = [];
    if (f.productUrl) actions.push({ label: "View Live Product", href: f.productUrl, style: "btn-primary" });
    items.push({
      id: `freelance-${idx}`,
      category: "freelancing",
      categoryLabel: "Freelance",
      color: VIEW_META.freelancing.color,
      title: f.name,
      sender: "Client Work",
      meta: f.duration || "",
      description: f.work,
      tags: f.stack || [],
      logo: "",
      image: f.image || "",
      status: "",
      actions,
    });
  });

  certificates.forEach((c, idx) => {
    const actions = [];
    if (c.link) actions.push({ label: "View Certificate", href: c.link, style: "btn-primary" });
    items.push({
      id: `cert-${idx}`,
      category: "certificates",
      categoryLabel: "Certificate",
      color: VIEW_META.certificates.color,
      title: c.name,
      sender: c.organization,
      meta: c.date,
      description: c.description,
      tags: [],
      logo: "",
      image: "",
      status: "",
      actions,
    });
  });

  achievements.forEach((a, idx) => {
    items.push({
      id: `achievement-${idx}`,
      category: "achievements",
      categoryLabel: "Achievement",
      color: VIEW_META.achievements.color,
      title: a.title,
      sender: a.organization,
      meta: a.date,
      description: a.description,
      tags: [],
      logo: "",
      image: "",
      status: "",
      actions: [],
    });
  });

  leadership.forEach((l, idx) => {
    items.push({
      id: `leadership-${idx}`,
      category: "leadership",
      categoryLabel: "Leadership",
      color: VIEW_META.leadership.color,
      title: l.eventName,
      sender: l.position,
      meta: l.date,
      description: "",
      tags: [],
      logo: "",
      image: l.image || "",
      status: "",
      actions: [],
    });
  });

  return items;
}

const ALL_ITEMS = buildAllItems();

/* --- App State --- */
const state = {
  view: "home",
  tabs: ["home"],
  layout: "split", // "split" | "list" | "grid"
  selectedId: null,
  mobileDetailOpen: false,
  mobileListScrollY: 0,
  search: "",
  activeTag: "",
};

const isMobileViewport = () => window.matchMedia("(max-width: 820px)").matches;

/* --- Filtering --- */
function getFilteredItems(view = state.view) {
  let list = [];
  if (view === "all") list = [...ALL_ITEMS];
  else if (view === "published") list = ALL_ITEMS.filter((x) => x.published);
  else list = ALL_ITEMS.filter((x) => x.category === view);

  if (state.activeTag) {
    const t = state.activeTag.toLowerCase();
    list = list.filter((x) => {
      const hay = [x.title, x.sender, x.description, ...(x.tags || [])].join(" ").toLowerCase();
      return hay.includes(t);
    });
  }

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    list = list.filter((x) => {
      const hay = [
        x.title,
        x.sender,
        x.meta,
        x.description,
        x.subline || "",
        x.categoryLabel,
        x.status,
        ...(x.tags || []),
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }

  return list;
}

/* --- Chrome Updates (Sidebar counts, Tags, Tabs, Toolbar) --- */
function updateStaticChrome() {
  $("#topbar-avatar").src = portfolioData.profileImage || "/profile.jpg";
  const drawerAvatar = $("#drawer-avatar");
  if (drawerAvatar) drawerAvatar.src = portfolioData.profileImage || "/profile.jpg";
  const drawerName = $("#drawer-name");
  if (drawerName) drawerName.textContent = portfolioData.name;
  $("#footer-name").textContent = portfolioData.name;
  $("#year").textContent = new Date().getFullYear();
  $("#rail-linkedin-link").href = portfolioData.linkedin;
  $("#rail-scholar-link").href = portfolioData.scholar || "https://scholar.google.com";

  $("#count-all").textContent = ALL_ITEMS.length;
  $("#count-experience").textContent = experience.length;
  $("#count-internships").textContent = internships.length;
  $("#count-certificates").textContent = certificates.length;
  $("#count-projects").textContent = projects.length;
  $("#count-research").textContent = researchPapers.length;
  $("#count-achievements").textContent = achievements.length;
  $("#count-leadership").textContent = leadership.length;
  $("#count-freelancing").textContent = freelancingProjects.length;
  $("#count-published").textContent = ALL_ITEMS.filter((x) => x.published).length;

  renderSidebarTags();
}

function renderSidebarTags() {
  const wrap = $("#sidebar-tags");
  wrap.innerHTML = (portfolioData.skills || [])
    .map(
      (skill) =>
        `<button class="sidebar-tag ${state.activeTag === skill ? "active" : ""}" type="button" data-tag="${esc(skill)}">${esc(skill)}</button>`
    )
    .join("");
}

function renderTabs() {
  const bar = $("#tabs-bar");
  bar.innerHTML = state.tabs
    .map((key) => {
      const meta = VIEW_META[key] || VIEW_META.home;
      const closable = key !== "home";
      return `
        <div class="tab-item ${state.view === key ? "active" : ""}" role="tab" aria-selected="${state.view === key}" data-tab="${esc(key)}">
          <span class="tab-dot" style="background:${meta.color}"></span>
          <span>${esc(meta.title)}</span>
          ${closable ? `<span class="tab-close" data-close-tab="${esc(key)}" title="Close tab">&times;</span>` : ""}
        </div>`;
    })
    .join("");
}

function syncNavHighlights() {
  $$(".nav-link[data-go]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.go === state.view);
  });
  $$(".rail-item[data-rail]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.rail === state.view);
  });
  $$(".bottom-nav button[data-go]").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.go === state.view);
  });
}

function updateToolbar(itemCount = 0) {
  const meta = VIEW_META[state.view] || VIEW_META.home;
  const isCollection = meta.collection || Boolean(state.search.trim()) || Boolean(state.activeTag);

  $("#topbar-title").textContent = state.view === "home" ? "Portfolio" : meta.title;
  $("#view-heading").textContent =
    state.search.trim() && !meta.collection ? `Search: "${state.search.trim()}"` : meta.title;
  $("#search-scope").textContent = meta.collection ? meta.title : "All";

  const badge = $("#view-badge");
  if (isCollection) {
    badge.textContent = itemCount;
    badge.hidden = false;
  } else {
    badge.hidden = true;
  }

  $("#layout-switcher").hidden = !isCollection;
  const effectiveLayout = isMobileViewport() && state.layout === "split" ? "list" : state.layout;
  $$("#layout-switcher [data-layout]").forEach((b) => {
    b.classList.toggle("active", b.dataset.layout === effectiveLayout);
  });

  const hasFilter = Boolean(state.search.trim() || state.activeTag);
  const resetBtn = $("#filter-reset-btn");
  resetBtn.hidden = !hasFilter;

 const hint = $("#toolbar-hint");
 const divider = $("#toolbar-sub .sub-divider");
 if (state.activeTag && state.search.trim()) {
 hint.innerHTML = `Filtered by tag <code>${esc(state.activeTag)}</code> &amp; search <code>${esc(state.search.trim())}</code>`;
 if (divider) divider.hidden = false;
 } else if (state.activeTag) {
hint.innerHTML = `Tag: <code>${esc(state.activeTag)}</code>`;
  if (divider) divider.hidden = false;
  } else if (state.search.trim()) {
     hint.innerHTML = `Showing matches for <code>${esc(state.search.trim())}</code>`;
     if (divider) divider.hidden = false;
   } else {
     hint.innerHTML = "";
     if (divider) divider.hidden = true;
  }

  $("#search-clear").hidden = !state.search.length;
}

/* --- Render Views --- */
function renderHomeView() {
  return `
    <div class="home-view">
      <section class="hero-card">
        <img class="hero-avatar" src="${esc(portfolioData.profileImage || "/profile.jpg")}" alt="${esc(portfolioData.name)}" />
        <div class="hero-copy">
          <h2>${esc(portfolioData.name)}</h2>
          <p class="hero-role">${esc(portfolioData.title)}</p>
          <p class="hero-intro">${esc(portfolioData.introduction)}</p>
          <div class="hero-actions">
            <button class="btn btn-gold" type="button" data-action="book">Book Appointment</button>
            <button class="btn btn-primary" type="button" data-go="projects">Explore Projects</button>
            <button class="btn btn-green" type="button" data-go="freelancing">Freelancing</button>
          </div>
        </div>
      </section>

      <div class="stats-row">
        <button class="stat-tile" type="button" data-go="projects">
          <div class="stat-num">${projects.length}</div>
          <div class="stat-lbl">Projects</div>
        </button>
        <button class="stat-tile" type="button" data-go="experience">
          <div class="stat-num">${experience.length}</div>
          <div class="stat-lbl">Experience</div>
        </button>
        <button class="stat-tile" type="button" data-go="internships">
          <div class="stat-num">${internships.length}</div>
          <div class="stat-lbl">Internships</div>
        </button>
        <button class="stat-tile" type="button" data-go="certificates">
          <div class="stat-num">${certificates.length}</div>
          <div class="stat-lbl">Certificates</div>
        </button>
        <button class="stat-tile" type="button" data-go="research">
          <div class="stat-num">${researchPapers.length}</div>
          <div class="stat-lbl">Research</div>
        </button>
        <button class="stat-tile" type="button" data-go="achievements">
          <div class="stat-num">${achievements.length}</div>
          <div class="stat-lbl">Achievements</div>
        </button>
        <button class="stat-tile" type="button" data-go="freelancing">
          <div class="stat-num">${freelancingProjects.length}</div>
          <div class="stat-lbl">Freelancing</div>
        </button>
      </div>
    </div>`;
}

function renderAboutView() {
  const e = portfolioData.education || {};
  return `
    <div class="doc-view">
      <div class="doc-card">
        <p class="detail-label">Profile Summary</p>
        <p>${esc(portfolioData.about)}</p>
      </div>
      <div class="doc-card">
        <p class="detail-label">Education</p>
        <h3>${esc(e.degree)}</h3>
        <p class="doc-role">${esc(e.institution)}</p>
        <p class="doc-meta">${esc(e.year)}</p>
      </div>
      <div class="doc-card">
        <p class="detail-label">Skills</p>
        ${tagListHtml(portfolioData.skills)}
      </div>
      <div class="doc-card">
        <p class="detail-label">Areas of Interest</p>
        ${tagListHtml(portfolioData.interests)}
      </div>
    </div>`;
}

function renderConnectView() {
  return `
    <div class="doc-view">
      <div class="doc-card">
        <h3>LinkedIn</h3>
        <p>I am active on LinkedIn — reach out any time for opportunities, collaboration, or tech discussions.</p>
        <div class="btn-row">
          <a class="btn btn-linkedin" href="${esc(portfolioData.linkedin)}" target="_blank" rel="noopener">
            Connect on LinkedIn
          </a>
        </div>
      </div>
      <div class="doc-card">
        <h3>Google Scholar</h3>
        <p>Follow my research publications, citations, and academic profile on Google Scholar.</p>
        <div class="btn-row">
          <a class="btn btn-scholar" href="${esc(portfolioData.scholar || "https://scholar.google.com")}" target="_blank" rel="noopener">
            Google Scholar Profile
          </a>
        </div>
      </div>
    </div>`;
}

function renderContactView() {
  const email = _decodeValue(portfolioData._emailEnc);
  const mail = `mailto:${email}`;
  return `
    <div class="doc-view">
      <div class="doc-card">
        <p class="detail-label">Contact Details</p>
        <div class="contact-row">
          <div class="contact-ico">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="5" width="18" height="14" rx="2" />
              <path d="M3 8l9 6 9-6" />
            </svg>
          </div>
          <div>
            <span class="contact-label">Email</span>
            <a class="contact-value" href="${esc(mail)}">${esc(email)}</a>
          </div>
        </div>
        <div class="contact-row">
          <div class="contact-ico">
            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
              <path d="M4.98 3.5A2.5 2.5 0 1 1 2.5 6 2.5 2.5 0 0 1 4.98 3.5zM3 8.98h4v12H3zM9.5 8.98h3.8v1.64h.05a4.2 4.2 0 0 1 3.77-2.07c4.03 0 4.78 2.65 4.78 6.1v6.33h-4v-5.61c0-1.34-.02-3.07-1.87-3.07-1.87 0-2.16 1.46-2.16 2.97v5.71h-4z" />
            </svg>
          </div>
          <div>
            <span class="contact-label">LinkedIn</span>
            <a class="contact-value" href="${esc(portfolioData.linkedin)}" target="_blank" rel="noopener">Loga Prabakar VS</a>
          </div>
        </div>
        ${portfolioData.phone
      ? `
        <div class="contact-row">
          <div class="contact-ico">
            <svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M5 3h3l2 5-2 1a12 12 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z" />
            </svg>
          </div>
          <div>
            <span class="contact-label">Phone</span>
            <a class="contact-value" href="tel:${esc(portfolioData.phone.replace(/\s+/g, ""))}">${esc(portfolioData.phone)}</a>
          </div>
        </div>`
      : ""}
        <div class="btn-row">
          <a class="btn btn-primary" href="${esc(mail)}">Let's Connect</a>
          <button class="btn btn-gold" type="button" data-action="book">Fix an Appointment</button>
        </div>
      </div>
    </div>`;
}

function renderBanner(view) {
  if (view === "research") {
    return `
      <div class="inline-banner">
        <div class="banner-left">
          <div class="banner-ico ico-scholar">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
              <path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3z" />
              <path d="M5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z" />
            </svg>
          </div>
          <div>
            <h3>Google Scholar Profile</h3>
            <p>Citations, publications, and academic research records.</p>
          </div>
        </div>
        <a class="btn btn-scholar" href="${esc(portfolioData.scholar || "https://scholar.google.com")}" target="_blank" rel="noopener">
          View Google Scholar
        </a>
      </div>`;
  }
  if (view === "freelancing") {
    return `
      <div class="inline-banner banner-gold">
        <div class="banner-left">
          <div class="banner-ico ico-freelance">
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2">
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
            </svg>
          </div>
          <div>
            <h3>Have a project in mind?</h3>
            <p>Fix an appointment to discuss the work to be done, timeline, and charges enquiry.</p>
          </div>
        </div>
        <button class="btn btn-gold" type="button" id="book-appointment-btn" data-action="book">
          Book Appointment &amp; Charges Enquiry
        </button>
      </div>`;
  }
  return "";
}

function renderAvatar(item, extraClass = "") {
  const fallback = initials(item.sender || item.title);
  if (item.logo) {
    return `<div class="row-avatar has-logo ${extraClass}" data-fallback-color="${esc(item.color)}" data-fallback-initials="${esc(fallback)}"><img src="${esc(item.logo)}" alt="${esc(item.sender)} logo" referrerpolicy="no-referrer" loading="lazy" /></div>`;
  }
  return `<div class="row-avatar ${extraClass}" style="background:${item.color}">${esc(fallback)}</div>`;
}

function renderMailRow(item, selectable = true) {
  const isSelected = selectable && state.selectedId === item.id;
  const statusHtml = item.status
    ? `<span class="status-badge ${getStatusClass(item.status)}">${esc(item.status)}</span>`
    : "";
  const extraTags = (item.tags || [])
    .slice(0, 2)
    .map((t) => `<span class="tag">${esc(t)}</span>`)
    .join("");

  return `
    <button class="mail-row ${isSelected ? "selected" : ""}" type="button" data-select-id="${esc(item.id)}" ${selectable ? "" : `data-jump-cat="${esc(item.category)}"`}>
      ${renderAvatar(item)}
      <div class="row-main">
        <div class="row-top">
          <span class="row-sender">${esc(item.sender)}</span>
          <span class="row-date">${esc(item.meta)}</span>
        </div>
        <div class="row-subject">${esc(item.title)}</div>
        ${item.description ? `<div class="row-snippet">${esc(item.description)}</div>` : ""}
        <div class="row-meta">
          ${item.categoryLabel ? `<span class="cat-chip">${esc(item.categoryLabel)}</span>` : ""}
          ${statusHtml}
          ${extraTags}
        </div>
      </div>
      <span class="row-chevron" aria-hidden="true">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2">
          <polyline points="9 6 15 12 9 18" />
        </svg>
      </span>
    </button>`;
}

function renderGridCard(item) {
  const statusHtml = item.status
    ? `<span class="status-badge ${getStatusClass(item.status)}">${esc(item.status)}</span>`
    : "";
  const actionButtons = (item.actions || [])
    .map((a) =>
      a.action === "book"
        ? `<button class="btn ${a.style}" type="button" data-action="book">${esc(a.label)}</button>`
        : `<a class="btn ${a.style}" href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.label)}</a>`
    )
    .join("");

  return `
    <article class="grid-card">
      ${item.image ? `<img class="grid-card-img" src="${esc(item.image)}" alt="${esc(item.title)}" loading="lazy" />` : ""}
      <div class="grid-card-top">
        ${item.categoryLabel ? `<span class="cat-chip">${esc(item.categoryLabel)}</span>` : ""}
        ${statusHtml || `<span class="row-date">${esc(item.meta)}</span>`}
      </div>
      ${item.logo
      ? `<div class="grid-card-head">${renderAvatar(item, "lg")}<div><h3>${esc(item.title)}</h3><p class="grid-card-sub">${esc(item.sender)}</p></div></div>`
      : `<h3>${esc(item.title)}</h3><p class="grid-card-sub">${esc(item.sender)}</p>`}
      ${item.description ? `<p class="grid-card-desc">${esc(item.description)}</p>` : ""}
      ${item.tags?.length ? tagListHtml(item.tags) : ""}
      ${actionButtons ? `<div class="btn-row">${actionButtons}</div>` : ""}
    </article>`;
}

function renderReadingPane(item) {
  if (!item) {
    return `
      <div class="empty-state">
        <h3>Select an item to preview</h3>
        <p>Click any entry from the list to view full details, stack, and links.</p>
      </div>`;
  }

  const statusHtml = item.status
    ? `<span class="status-badge ${getStatusClass(item.status)}">${esc(item.status)}</span>`
    : "";
  const actionButtons = (item.actions || [])
    .map((a) =>
      a.action === "book"
        ? `<button class="btn ${a.style}" type="button" data-action="book">${esc(a.label)}</button>`
        : `<a class="btn ${a.style}" href="${esc(a.href)}" target="_blank" rel="noopener">${esc(a.label)}</a>`
    )
    .join("");

  return `
    <button class="btn btn-ghost detail-back-btn" type="button" id="detail-back-btn">&larr; Back to list</button>
    <div class="detail-header">
      <div class="detail-tags-top">
        ${item.categoryLabel ? `<span class="cat-chip">${esc(item.categoryLabel)}</span>` : ""}
        ${statusHtml}
      </div>
      <h2 class="detail-title">${esc(item.title)}</h2>
      <div class="detail-sender">
        <div class="sender-left">
          ${renderAvatar(item, "lg")}
          <div>
            <div class="sender-name">${esc(item.sender)}</div>
            ${item.subline ? `<div class="sender-sub">${esc(item.subline)}</div>` : ""}
          </div>
        </div>
        ${item.meta ? `<span class="sender-date">${esc(item.meta)}</span>` : ""}
      </div>
    </div>
    <div class="detail-body">
      ${item.image ? `<img class="detail-img" src="${esc(item.image)}" alt="${esc(item.title)}" />` : ""}
      ${item.description ? `<p class="detail-desc">${esc(item.description)}</p>` : ""}
      ${item.tags?.length
      ? `<p class="detail-label">Stack / Skills</p>${tagListHtml(item.tags)}`
      : ""}
      ${actionButtons ? `<div class="btn-row">${actionButtons}</div>` : ""}
    </div>`;
}

function renderCollectionView(view) {
  const items = getFilteredItems(view);
  updateToolbar(items.length);

  if (!items.length) {
    return `
      <div class="collection-shell">
        ${renderBanner(view)}
        <div class="empty-state">
          <h3>No messages found in this folder</h3>
          <p>Try clearing your search or selecting another category.</p>
          ${state.search || state.activeTag ? `<button class="btn btn-ghost" type="button" data-action="clear-filters">Clear filters</button>` : ""}
        </div>
      </div>`;
  }

  if (!state.selectedId || !items.some((x) => x.id === state.selectedId)) {
    state.selectedId = items[0].id;
  }
  const activeItem = items.find((x) => x.id === state.selectedId) || items[0];

  const listContent =
    state.layout === "grid"
      ? items.map(renderGridCard).join("")
      : items.map((item) => renderMailRow(item, true)).join("");

  return `
    <div class="collection-shell">
      ${renderBanner(view)}
      <div class="collection-wrap mode-${state.layout} ${state.mobileDetailOpen ? "has-mobile-detail" : ""}">
        <div class="mail-list" id="mail-list">${listContent}</div>
        <div class="reading-pane" id="reading-pane">${renderReadingPane(activeItem)}</div>
      </div>
    </div>`;
}

function render() {
  const body = $("#content-body");
  const effectiveSearchView =
    state.search.trim() && !VIEW_META[state.view].collection ? "all" : state.view;
  const isCollection = VIEW_META[effectiveSearchView].collection;

  if (isCollection) {
    body.innerHTML = renderCollectionView(effectiveSearchView);
  } else {
    updateToolbar(0);
    if (state.view === "home") body.innerHTML = renderHomeView();
    else if (state.view === "about") body.innerHTML = renderAboutView();
    else if (state.view === "connect") body.innerHTML = renderConnectView();
    else if (state.view === "contact") body.innerHTML = renderContactView();
  }

  renderTabs();
  syncNavHighlights();
  renderSidebarTags();
}

/* --- Navigation --- */
function navigateTo(view, push = true, preselectId = null) {
  if (!VALID_VIEWS.includes(view)) view = "home";
  state.view = view;
  state.mobileDetailOpen = Boolean(preselectId);
  if (preselectId) state.selectedId = preselectId;
  else state.selectedId = null;

  if (!state.tabs.includes(view)) {
    state.tabs.push(view);
  }

  closeMobileSidebar();
  render();

  if (isMobileViewport()) {
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  if (push) history.pushState({ view }, "", `#${view}`);
}

function closeTab(key) {
  if (key === "home") return;
  const idx = state.tabs.indexOf(key);
  if (idx === -1) return;
  state.tabs.splice(idx, 1);
  if (state.view === key) {
    const next = state.tabs[Math.max(0, idx - 1)] || "home";
    navigateTo(next);
  } else {
    renderTabs();
  }
}

/* --- Mobile Sidebar Drawer & Search Toggle --- */
function openMobileSidebar() {
  $("#sidebar").classList.add("is-open");
  $("#sidebar-backdrop").hidden = false;
  document.body.classList.add("modal-open");
}

function closeMobileSidebar() {
  $("#sidebar").classList.remove("is-open");
  $("#sidebar-backdrop").hidden = true;
  if ($("#appointment-modal")?.hidden) {
    document.body.classList.remove("modal-open");
  }
}

function setMobileSearchOpen(open) {
  const topbar = $(".topbar");
  const btn = $("#mobile-search-btn");
  if (!topbar || !btn) return;
  topbar.classList.toggle("is-search-open", open);
  btn.setAttribute("aria-expanded", String(open));
  if (open) {
    setTimeout(() => $("#global-search")?.focus(), 40);
  }
}

/* --- Appointment Modal (Formspree) --- */
function openAppointmentModal() {
  closeMobileSidebar();
  const dropdown = $("#compose-dropdown");
  if (dropdown) {
    dropdown.hidden = true;
    $("#compose-menu-btn")?.setAttribute("aria-expanded", "false");
  }
  if (portfolioData.appointmentUrl) {
    window.open(portfolioData.appointmentUrl, "_blank", "noopener");
    return;
  }
  const modal = $("#appointment-modal");
  const feedback = $("#appointment-feedback");
  const directBtn = $("#appointment-direct-btn");
  if (!modal) return;
  feedback.hidden = true;
  feedback.classList.remove("is-error");
  if (directBtn) directBtn.hidden = true;
  modal.hidden = false;
  document.body.classList.add("modal-open");
  modal.querySelector(".modal-card")?.scrollTo(0, 0);
  if (!isMobileViewport()) {
    $("#appt-name")?.focus();
  }
}

function initAppointmentModal() {
  const modal = $("#appointment-modal");
  const closeBtn = $("#appointment-modal-close");
  const form = $("#appointment-form");
  const feedback = $("#appointment-feedback");
  const submitBtn = $("#appointment-submit-btn") || form?.querySelector('button[type="submit"]');
  const directBtn = $("#appointment-direct-btn");
  const subjectInput = $("#appt-subject");
  const replyToInput = $("#appt-replyto");
  const gotchaInput = $("#appt-gotcha");
  if (!modal || !closeBtn || !form || !submitBtn) return;

  const endpoint = _decodeValue(portfolioData._formspreeEnc);
  if (endpoint) {
    form.setAttribute("action", endpoint);
    form.setAttribute("method", "POST");
  }

  let isSubmitting = false;
  let allowNativeSubmit = false;
  const originalLabel = submitBtn.textContent;

  const setFeedback = (msg, isError = false, showDirectFallback = false) => {
    feedback.textContent = msg;
    feedback.classList.toggle("is-error", isError);
    feedback.hidden = false;
    if (directBtn) {
      directBtn.hidden = !showDirectFallback;
    }
  };

  const syncHiddenMeta = () => {
    const name = $("#appt-name").value.trim();
    const email = $("#appt-email").value.trim();
    if (subjectInput) {
      subjectInput.value = name
        ? `Freelancing Appointment Request — ${name}`
        : "Freelancing Appointment Request";
    }
    if (replyToInput) {
      replyToInput.value = email;
    }
  };

  const fetchWithTimeout = async (url, options, timeoutMs) => {
    if (typeof AbortController === "undefined") {
      return fetch(url, options);
    }
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
    }
  };

  const buildPayload = (asFormData = false) => {
    const name = $("#appt-name").value.trim();
    const email = $("#appt-email").value.trim();
    const date = $("#appt-date").value;
    const time = $("#appt-time").value;
    const details = $("#appt-details").value.trim();
    const subject = `Freelancing Appointment Request — ${name}`;

    // Use FormData or URLSearchParams (NOT JSON) so the browser sends a
    // CORS simple request with no OPTIONS preflight — avoids flaky network errors.
    const container = asFormData ? new FormData() : new URLSearchParams();
    container.append("name", name);
    container.append("email", email);
    container.append("date", date);
    container.append("time", time);
    container.append("details", details);
    container.append("_subject", subject);
    container.append("_replyto", email);
    if (gotchaInput?.value) {
      container.append("_gotcha", gotchaInput.value);
    }
    return container;
  };

  const submitToFormspree = async () => {
    const attempts = [
      { asFormData: false, timeoutMs: 15000 },
      { asFormData: true, timeoutMs: 20000 },
    ];

    let lastError = null;
    for (let i = 0; i < attempts.length; i++) {
      if (i > 0) {
        if (navigator.onLine === false) break;
        submitBtn.textContent = "Retrying...";
        await new Promise((resolve) => setTimeout(resolve, 900));
      }

      try {
        const res = await fetchWithTimeout(
          endpoint,
          {
            method: "POST",
            headers: { Accept: "application/json" },
            body: buildPayload(attempts[i].asFormData),
          },
          attempts[i].timeoutMs
        );

        // Retry once on transient gateway/server errors
        if ((res.status === 502 || res.status === 503 || res.status === 504) && i === 0) {
          lastError = new Error(`Temporary server error (${res.status})`);
          continue;
        }
        return { res, error: null };
      } catch (err) {
        lastError = err;
      }
    }
    return { res: null, error: lastError };
  };

  const closeModal = () => {
    modal.hidden = true;
    document.body.classList.remove("modal-open");
  };

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });

  if (directBtn) {
    directBtn.addEventListener("click", () => {
      if (!form.reportValidity() || !endpoint) return;
      syncHiddenMeta();
      directBtn.disabled = true;
      directBtn.textContent = "Sending...";
      allowNativeSubmit = true;
      if (typeof form.requestSubmit === "function") {
        form.requestSubmit();
      } else {
        form.submit();
      }
    });
  }

  form.addEventListener("submit", async (e) => {
    if (allowNativeSubmit) {
      allowNativeSubmit = false;
      syncHiddenMeta();
      return;
    }

    e.preventDefault();
    if (isSubmitting || !form.reportValidity()) return;

    // Silent drop if honeypot was filled by a bot
    if (gotchaInput?.value) {
      form.reset();
      setFeedback("Appointment request submitted successfully! I will get back to you via email.");
      return;
    }

    if (!endpoint) {
      setFeedback("Form endpoint is not configured right now. Please contact me via email.", true);
      return;
    }

    if (navigator.onLine === false) {
      setFeedback("You appear to be offline. Please check your internet connection and try again.", true);
      return;
    }

    syncHiddenMeta();
    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Submitting...";
    feedback.hidden = true;
    if (directBtn) {
      directBtn.hidden = true;
      directBtn.disabled = false;
      directBtn.textContent = "Send Directly (No Background Request)";
    }

    try {
      const { res, error } = await submitToFormspree();

      if (res) {
        if (res.ok) {
          form.reset();
          setFeedback("Appointment request submitted successfully! I will get back to you via email.");
        } else if (res.status === 429) {
          setFeedback("Too many submissions right now. Please wait a moment and try again.", true);
        } else {
          const data = await res.json().catch(() => null);
          const msg =
            data?.errors?.map((err) => err.message).filter(Boolean).join(", ") ||
            data?.error ||
            "Could not submit your request. Please try again.";
          const offerFallback = res.status === 403 || res.status === 405 || res.status === 415 || res.status >= 500;
          setFeedback(msg, true, offerFallback);
        }
      } else if (navigator.onLine === false) {
        setFeedback("You appear to be offline. Please check your internet connection and try again.", true);
      } else if (error?.name === "AbortError") {
        setFeedback(
          "Request timed out on a slow connection. Please try again or tap 'Send Directly' below.",
          true,
          true
        );
      } else {
        setFeedback(
          "Could not submit in the background (often caused by a weak connection, VPN, or ad blocker). Tap 'Send Directly' below to send your request.",
          true,
          true
        );
      }
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = originalLabel;
    }
  });
}

/* --- Event Delegation & Shortcuts --- */
function initEvents() {
  // Gracefully fall back to initials if an external company logo fails to load
  document.addEventListener(
    "error",
    (e) => {
      const img = e.target;
      if (!(img instanceof HTMLImageElement)) return;
      const avatar = img.closest(".row-avatar.has-logo");
      if (!avatar) return;
      avatar.classList.remove("has-logo");
      avatar.style.background = avatar.dataset.fallbackColor || "#334155";
      avatar.textContent = avatar.dataset.fallbackInitials || "C";
    },
    true
  );

  // Delegated click handler
  document.addEventListener("click", (e) => {
    // Close compose dropdown when clicking outside
    const dropdown = $("#compose-dropdown");
    if (dropdown && !dropdown.hidden && !e.target.closest(".compose-wrap")) {
      dropdown.hidden = true;
      $("#compose-menu-btn")?.setAttribute("aria-expanded", "false");
    }

    const closeTabBtn = e.target.closest("[data-close-tab]");
    if (closeTabBtn) {
      e.stopPropagation();
      return closeTab(closeTabBtn.dataset.closeTab);
    }

    const tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) return navigateTo(tabBtn.dataset.tab);

    const bookAction = e.target.closest('[data-action="book"]');
    if (bookAction) return openAppointmentModal();

    const clearAction = e.target.closest('[data-action="clear-filters"]');
    if (clearAction) {
      state.search = "";
      state.activeTag = "";
      $("#global-search").value = "";
      return render();
    }

    const tagBtn = e.target.closest("[data-tag]");
    if (tagBtn) {
      const clicked = tagBtn.dataset.tag;
      state.activeTag = state.activeTag === clicked ? "" : clicked;
      if (state.activeTag && !VIEW_META[state.view].collection) {
        return navigateTo("all");
      }
      closeMobileSidebar();
      return render();
    }

    const layoutBtn = e.target.closest("[data-layout]");
    if (layoutBtn) {
      state.layout = layoutBtn.dataset.layout;
      state.mobileDetailOpen = false;
      return render();
    }

    const jumpEl = e.target.closest("[data-jump-cat]");
    if (jumpEl) {
      return navigateTo(jumpEl.dataset.jumpCat, true, jumpEl.dataset.selectId);
    }

    const selectEl = e.target.closest("[data-select-id]");
    if (selectEl) {
      if (isMobileViewport() && !state.mobileDetailOpen) {
        state.mobileListScrollY = window.scrollY;
      }
      state.selectedId = selectEl.dataset.selectId;
      state.mobileDetailOpen = true;
      render();
      if (isMobileViewport()) {
        window.scrollTo({ top: 0, behavior: "instant" });
      }
      return;
    }

    if (e.target.closest("#detail-back-btn")) {
      state.mobileDetailOpen = false;
      render();
      if (isMobileViewport()) {
        window.scrollTo({ top: state.mobileListScrollY || 0, behavior: "instant" });
      }
      return;
    }

    const go = e.target.closest("[data-go]");
    if (go) {
      if (dropdown) dropdown.hidden = true;
      return navigateTo(go.dataset.go);
    }
  });

  // Brand logo -> Home
  $("#brand-trigger").addEventListener("click", () => navigateTo("home"));

  // Book Meeting triggers
  $("#compose-book-btn").addEventListener("click", openAppointmentModal);
  $("#dd-book-btn").addEventListener("click", () => {
    $("#compose-dropdown").hidden = true;
    openAppointmentModal();
  });
  $("#rail-calendar-btn").addEventListener("click", openAppointmentModal);
  $("#rail-book-btn").addEventListener("click", openAppointmentModal);
  $("#status-book-btn").addEventListener("click", openAppointmentModal);

  // Compose dropdown toggle
  $("#compose-menu-btn").addEventListener("click", (e) => {
    e.stopPropagation();
    const dd = $("#compose-dropdown");
    const open = dd.hidden;
    dd.hidden = !open;
    e.currentTarget.setAttribute("aria-expanded", String(open));
  });

  // Mobile drawer & search bar
  $("#mobile-menu-btn").addEventListener("click", openMobileSidebar);
  $("#mobile-sidebar-close")?.addEventListener("click", closeMobileSidebar);
  $("#sidebar-backdrop").addEventListener("click", closeMobileSidebar);
  $("#mobile-search-btn")?.addEventListener("click", () => {
    const isOpen = $(".topbar")?.classList.contains("is-search-open");
    setMobileSearchOpen(!isOpen);
  });

  // Keep layout switcher active state accurate across desktop/mobile resize
  window.addEventListener("resize", () => {
    const effectiveView = state.search.trim() && !VIEW_META[state.view]?.collection ? "all" : state.view;
    const items = VIEW_META[effectiveView]?.collection ? getFilteredItems(effectiveView).length : 0;
    updateToolbar(items);
  });

  // Search input
  const searchInput = $("#global-search");
  searchInput.addEventListener("input", () => {
    state.search = searchInput.value;
    state.selectedId = null;
    state.mobileDetailOpen = false;
    render();
  });
  $("#search-clear").addEventListener("click", () => {
    state.search = "";
    searchInput.value = "";
    render();
    searchInput.focus();
  });
  $("#filter-reset-btn").addEventListener("click", () => {
    state.search = "";
    state.activeTag = "";
    searchInput.value = "";
    render();
  });

  // Keyboard shortcuts ("/" focuses search, ArrowUp/Down navigates items)
  document.addEventListener("keydown", (e) => {
    const tag = document.activeElement?.tagName;
    const typing = tag === "INPUT" || tag === "TEXTAREA";

    if (e.key === "/" && !typing && $("#appointment-modal").hidden) {
      e.preventDefault();
      searchInput.focus();
      return;
    }

    if (e.key === "Escape" && document.activeElement === searchInput && state.search) {
      state.search = "";
      searchInput.value = "";
      searchInput.blur();
      render();
      return;
    }

    if ((e.key === "ArrowDown" || e.key === "ArrowUp") && !typing && $("#appointment-modal").hidden) {
      const effectiveView = state.search.trim() && !VIEW_META[state.view].collection ? "all" : state.view;
      if (!VIEW_META[effectiveView].collection || state.layout === "grid") return;
      const items = getFilteredItems(effectiveView);
      if (!items.length) return;
      e.preventDefault();
      const idx = Math.max(0, items.findIndex((x) => x.id === state.selectedId));
      const nextIdx = e.key === "ArrowDown" ? Math.min(items.length - 1, idx + 1) : Math.max(0, idx - 1);
      state.selectedId = items[nextIdx].id;
      render();
    }
  });

  // Browser back/forward
  window.addEventListener("popstate", (e) => {
    const target = e.state?.view || location.hash.replace("#", "") || "home";
    navigateTo(target, false);
  });
}

/* --- Boot --- */
updateStaticChrome();
initAppointmentModal();
initEvents();

const startView = location.hash.replace("#", "") || "home";
const initial = VALID_VIEWS.includes(startView) ? startView : "home";
history.replaceState({ view: initial }, "", `#${initial}`);
navigateTo(initial, false);
