(() => {
  "use strict";
  const root = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const year = document.getElementById("copyrightYear");

  try {
    const saved = localStorage.getItem("kizora-theme");
    if (saved === "light" || saved === "dark") root.setAttribute("data-theme", saved);
  } catch (_) {}

  themeToggle?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem("kizora-theme", next); } catch (_) {}
  });

  if (year) year.textContent = new Date().getFullYear();

  const sessionDetail = document.querySelector("[data-session-detail]");
  if (!sessionDetail) return;

  const sessions = {
    framework: {
      day: "AAROH Day 1",
      title: "The Aaroh Framework",
      date: "10 July 2026",
      image: "Image/events/people-learning.jpg",
      imageAlt: "The Aaroh Framework workshop",
      overview: [
        "The Aaroh Framework was a transformational workshop designed to empower employees with essential leadership skills, an agile mindset, and a growth-oriented approach to both personal and professional development.",
        "The session focused on \"Leading Self and Fostering Ownership,\" encouraging participants to take greater responsibility for their actions, decisions, and professional growth. The workshop provided valuable insights into self-leadership, accountability, and the importance of cultivating a proactive mindset in today's dynamic corporate environment."
      ],
      highlights: [
        "The workshop was highly interactive and engaging, featuring a variety of activities, discussions, and question-and-answer sessions that encouraged active participation. Employees were invited to share their perspectives through feedback exercises and reflective activities aimed at understanding professional behaviour, workplace values, and effective collaboration.",
        "The session served as a valuable platform for employees to enhance their leadership capabilities, strengthen interpersonal skills, and broaden their outlook toward emerging opportunities and technological advancements. It reinforced the importance of ownership, continuous learning, and professional excellence in achieving individual and organizational success."
      ],
      speakers: [{ name: "Mr. Vikas Sunkad", bio: "The session was led by Mr. Vikas Sunkad, a seasoned business leader with over 27 years of experience in leading CPG companies. His expertise spans supply chain management, sales leadership, and business growth with full P&L accountability. Throughout his distinguished career, he has contributed significantly to organizations such as Coca-Cola India and Britannia, gaining extensive experience in market expansion strategies across India and the APAC region. His practical insights and leadership experience provided participants with valuable perspectives on growth, ownership, and professional excellence." }]
    },
    "financial-wellbeing": {
      day: "AAROH Day 3",
      title: "Financial Well-being Seminar",
      date: "12 July 2026",
      image: "Image/events/ahm.png",
      imageAlt: "Financial Well-being Seminar",
      overview: ["A Financial Well-being Seminar was organized to build awareness around personal finance management and long-term financial planning. The session provided valuable insights into budgeting, saving, investment strategies and financial goal setting. Employees gained practical guidance on making informed financial decisions, managing expenses effectively, and securing their financial future. The interactive session encouraged participants to address their financial queries and learn essential strategies for achieving greater financial stability and long-term well-being."],
      highlights: [],
      speakers: [{ name: "Mrs. Shwetali Thakare (CA)", role: "Chairperson and Economic Member, Water Resources Regulatory Authority", bio: "Mrs. Shwetali Thakare is a seasoned finance and economics professional with over 23 years of experience in economics, taxation, financial management, government accounting, tariff preparation, and public policy. Her extensive expertise and leadership in financial governance provided valuable insights on personal finance, financial discipline, and long-term financial planning." }]
    },
    "health-wellness": {
      day: "AAROH Day 3",
      title: "General Health & Wellness Seminar",
      date: "12 July 2026",
      image: "Image/events/aaroh-culture.jpg",
      imageAlt: "General Health and Wellness Seminar",
      overview: [
        "A General Health & Wellness Seminar was organized to promote awareness about physical, mental, and emotional well-being among employees. The session provided practical guidance on maintaining a healthy lifestyle, with expert insights on eye care, preventive healthcare, balanced nutrition, fitness, and effective exercise routines. Participants gained valuable knowledge and actionable tips to support their overall health and wellness.",
        "The seminar was highly interactive, encouraging employees to actively participate and discuss their health-related concerns. The speakers addressed individual queries, offered practical solutions, and shared professional recommendations, making the session both informative and engaging. The event reinforced the importance of proactive healthcare and healthy living, empowering employees to make informed choices for their long-term well-being."
      ],
      highlights: [],
      speakers: [
        { name: "Dr. Abhijeet Ambhaikar", role: "General Physician", bio: "An esteemed member of the Indian Medical Association (IMA), Dr. Ambhaikar brings over 33 years of extensive medical experience. His expertise in general healthcare and preventive medicine provided employees with valuable guidance on maintaining overall health and adopting healthier lifestyle practices." },
        { name: "Dr. Abhijit Deshpande", role: "Ophthalmologist", bio: "A renowned and highly respected ophthalmologist based in Nagpur, Dr. Deshpande has earned a strong reputation for his expertise in eye care and vision health. Drawing from his rich experience in ophthalmology, he shared important insights on eye wellness, preventive care, and best practices for maintaining healthy vision in today's digital age." }
      ]
    }
  };

  const session = sessions[new URLSearchParams(window.location.search).get("session")] || sessions.framework;
  document.title = `${session.title} | AAROH 2026 | Kizora`;
  document.querySelector("[data-session-day]").textContent = session.day;
  document.querySelector("[data-session-title]").textContent = session.title;
  document.querySelector("[data-session-date]").textContent = session.date;
  const image = document.querySelector("[data-session-image]");
  image.src = session.image;
  image.alt = session.imageAlt;
  document.querySelector("[data-session-caption]").textContent = session.title;

  const makeParagraphs = (items) => items.map((item) => `<p>${item}</p>`).join("");
  const highlights = session.highlights.length ? `<section class="session-article__section"><p class="detail-section__label">Event Highlights</p><h2>Key takeaways</h2>${makeParagraphs(session.highlights)}</section>` : "";
  const speakers = session.speakers.map((speaker) => `<div class="session-speaker"><strong>${speaker.name}</strong>${speaker.role ? `<p>${speaker.role}</p>` : ""}<p>${speaker.bio}</p></div>`).join("");
  sessionDetail.innerHTML = `<section class="session-article__section"><p class="detail-section__label">Event Overview</p><h2>About the session</h2>${makeParagraphs(session.overview)}</section>${highlights}<section class="session-article__section"><p class="detail-section__label">Speaker${session.speakers.length > 1 ? "s" : ""}</p><h2>Meet the speaker${session.speakers.length > 1 ? "s" : ""}</h2>${speakers}</section>`;
})();
