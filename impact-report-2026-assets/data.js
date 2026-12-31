// The Hash Future School Impact Report 2026 — COMPREHENSIVE Positive-Only Full-Year Dataset
// Source: Live Production Future Assist (FA) Database (Jan 1 – Dec 22, 2026) & @hashfutureschool (553 posts, Jan 1 – Dec 25, 2026)
// Pulled read-only over OCI SSH on December 22, 2026; merged with Instagram Year in Review on December 26, 2026. Zero duplicates; zero sensitive/private records included.

window.IMPACT_DATA = {
  meta: {
    title: "The Hash Future School Impact Report 2026",
    subtitle: "Complete Full-Year Celebration of Learning, Leadership, Innovation & Character",
    period: "January 1 – December 25, 2026 (Live FA Production + 553 @hashfutureschool Posts)",
    generatedOn: "December 26, 2026",
    instagramHandle: "@hashfutureschool",
    instagramUrl: "https://www.instagram.com/hashfutureschool/",
    website: "https://www.hashfuture.school"
  },

  // Hero Headline KPIs (ALL verified live from OCI production MySQL, Jan 1 – Dec 22, 2026)
  heroStats: [
    { id: "points", value: 2045367, suffix: "", label: "Positive Skill Points", sub: "160,204 recognition moments" },
    { id: "submissions", value: 8181, suffix: "", label: "Student Submissions", sub: "6,217 creative artifacts shared" },
    { id: "sessions", value: 3742, suffix: "", label: "Live Class Sessions", sub: "Active Jan 22 – Dec 18, 2026" },
    { id: "rating", value: 4.64, decimals: 2, suffix: "/5", label: "Session Satisfaction", sub: "78.5% rated 5 stars (7,237 reviews)" },
    { id: "parentReports", value: 14554, suffix: "", label: "Daily Parent Reports", sub: "10,590 daily student reports" },
    { id: "badges", value: 7207, suffix: "", label: "Badges Earned", sub: "823 stickers · 5 skill certificates" }
  ],

  // Full-Year Monthly Momentum (Jan – Dec 2026, live production)
  monthly: {
    labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
    sessions:     [16, 322, 304, 192, 155, 544, 651, 292, 366, 326, 369, 205],
    activities:   [11, 190, 274, 265, 413, 274, 330, 193, 1788, 847, 981, 691],
    submissions:  [1, 453, 715, 313, 332, 881, 1208, 755, 1249, 646, 930, 698],
    messages:     [11, 903, 1801, 481, 378, 3499, 5370, 3108, 5018, 3412, 4537, 2746],
    points:       [1081, 70274, 69631, 26070, 25360, 102203, 118020, 80902, 473609, 394832, 400398, 282987],
    presentMarks: [62, 1283, 7065, 749, 719, 2782, 3311, 2473, 3481, 2715, 2993, 1720]
  },

  // Community & Programs
  community: {
    activeMembers: 393,
    activeParents: 255,
    activeStudents: 108,
    studentsRecognized: 140,
    studentsAttended: 138,
    activeFacilitators: 21,
    staffAndLeadership: 9,
    activeClassrooms: 69,
    totalClassrooms: 147,
    activeGradeRooms: 15,
    newAdmissionsConverted: 36,
    demoRequests: 70,
    wonLeads: 41,
    programs: [
      { name: "HashFutureSchool Regular", code: "hashfuture_regular", desc: "AI-first online school with live mentor-led sessions, cohorts of 8 learners per mentor, real-world projects, and NIOS (10 & 12) / IGCSE private-candidate pathways." },
      { name: "SuperKids", code: "superkids", desc: "40-day programme for ages 8–17 covering entrepreneurship, financial literacy, website creation, communication & AI-powered career discovery (Batches 20 & 21; praised by Anam, Shafana & parents in Jun)." },
      { name: "SuperLearn", code: "superlearn", desc: "Consistent-study mastery tracks powering Winners & Achievers cohorts — credited by learners such as Dua Juwan Ashad for strong exam results." },
      { name: "Internship 2026", code: "internship", desc: "Real-world career exposure, mentorship, and applied project building — including remote video editing internships opened in June." }
    ],
    gradeRooms: [
      "Akmis Grooming", "Akmis Higher", "Brainiacs Higher", "Brainiacs Lower",
      "Cosmos Higher", "Discovery Lower", "Explorers Higher", "Explorers Middle",
      "Explorers Lower", "Explorers Induction (Nov 2026)", "SuperKids Batch 20",
      "SuperKids Batch 21", "SuperLearn Winners", "SuperLearn Achievers", "Internship 2026"
    ]
  },

  // Student Voice & Feedback Dimensions (7,237 reflections)
  feedback: {
    total: 7237,
    avgRating: 4.64,
    avgUnderstanding: 4.47,
    avgEnjoyment: 4.21,
    avgInterest: 3.80,
    avgActive: 3.80,
    fiveStars: 5678,
    fourStars: 872,
    threeStars: 391,
    fourAndFivePct: 90.5,
    fiveStarPct: 78.5,
    ratingsDistribution: [
      { label: "5 Stars (78.5%)", count: 5678 },
      { label: "4 Stars (12.0%)", count: 872 },
      { label: "3 Stars (5.4%)", count: 391 }
    ],
    positiveFeelings: [
      { label: "Confident", count: 2977, color: "#84cc16" },
      { label: "Excited", count: 2665, color: "#10b981" },
      { label: "Reflective (Thinking)", count: 283, color: "#38bdf8" },
      { label: "Steady (Neutral)", count: 433, color: "#94a3b8" }
    ],
    confidentOrExcitedPct: 85.6
  },

  // Top Positive Skill Points Awarded (Jan–Dec 2026)
  topSkills: [
    { name: "Camera On Presence", awards: 12713, pts: 127130, tag: "Engagement" },
    { name: "Punctuality", awards: 10456, pts: 73192, tag: "Discipline" },
    { name: "Critical Thinking", awards: 6805, pts: 68050, tag: "Academic" },
    { name: "Assignment Submission", awards: 6282, pts: 62820, tag: "Academic" },
    { name: "Active Participation", awards: 7721, pts: 61768, tag: "Engagement" },
    { name: "Independent Researcher", awards: 4803, pts: 57636, tag: "Inquiry" },
    { name: "Conceptual Understanding", awards: 2828, pts: 56560, tag: "Mastery" },
    { name: "Reading Habit", awards: 5295, pts: 52950, tag: "Literacy" },
    { name: "Creativity", awards: 9398, pts: 46990, tag: "Innovation" },
    { name: "No Screen Time", awards: 4639, pts: 46390, tag: "Wellbeing" },
    { name: "Critical Thinking & Logic", awards: 1843, pts: 36860, tag: "Academic" },
    { name: "Reflection Entry", awards: 3648, pts: 36480, tag: "Mindset" }
  ],

  // Real Top 3 Monthly Star Point Leaders for ALL 12 MONTHS (Jan 1 – Dec 22, 2026, live FA DB!)
  monthlyStars: [
    { month: "Jan 2026", stars: ["Husna Salima (196)", "Hussain (132)", "Dua Juwan (124)"] },
    { month: "Feb 2026", stars: ["Reeha (2,532)", "Nafeesa (2,170)", "Mehrin (2,083)"] },
    { month: "Mar 2026", stars: ["Nafeesa (2,661)", "Mehrin (1,841)", "Fizan Muhammed (1,799)"] },
    { month: "Apr 2026", stars: ["Fizan Muhammed (1,283)", "Akash (1,071)", "Muhammed (1,007)"] },
    { month: "May 2026", stars: ["Nafeesa (1,236)", "Honyo (1,152)", "Muhammed (1,139)"] },
    { month: "Jun 2026", stars: ["Nafeesa (2,872)", "Akash (2,253)", "Shreya (2,133)"] },
    { month: "Jul 2026", stars: ["Muhammad (3,146)", "Riza (2,912)", "Akash (2,580)"] },
    { month: "Aug 2026", stars: ["Muhammad (2,678)", "Yahya (2,443)", "Muhammed (1,820)"] },
    { month: "Sep 2026", stars: ["Naina (44,948)", "Yahya (32,724)", "Ahmad (27,528)"] },
    { month: "Oct 2026", stars: ["Reeha (77,404)", "Naina (64,933)", "Muhammed (12,344)"] },
    { month: "Nov 2026", stars: ["Reeha (65,223)", "Naina (25,269)", "Muhammed (11,736)"] },
    { month: "Dec 2026", stars: ["Reeha (74,261)", "Naina (13,324)", "Mehrin (6,846)"] }
  ],

  // Top Positive Point Earners (First names only, full-year live!)
  topEarners: [
    { name: "Reeha", pts: 242801, badges: 220, awards: 3804 },
    { name: "Naina", pts: 153156, badges: 216, awards: 2561 },
    { name: "Yahya", pts: 59548, badges: 182, awards: 3156 },
    { name: "Muhammed", pts: 53884, badges: 187, awards: 3132 },
    { name: "Ahmad", pts: 53121, badges: 131, awards: 1234 },
    { name: "Muhammad", pts: 49855, badges: 173, awards: 3514 },
    { name: "Riza", pts: 40566, badges: 141, awards: 2647 },
    { name: "Mehrin", pts: 34460, badges: 142, awards: 3085 },
    { name: "Umar Farooq", pts: 33971, badges: 108, awards: 1509 },
    { name: "Hafsah", pts: 32937, badges: 119, awards: 2186 }
  ],

  // Official Skill Mastery Certificates Issued in 2026
  certificates: [
    { name: "Nafeesa", skill: "Inquiry & Scientific Investigation", date: "Dec 9, 2026" },
    { name: "Nafeesa", skill: "Team Work", date: "Nov 10, 2026" },
    { name: "Muhammed", skill: "Side Hustle", date: "Nov 5, 2026" },
    { name: "Fathima", skill: "Critical Thinking", date: "Nov 4, 2026" },
    { name: "Hafsah", skill: "Analytical Deduction", date: "Oct 21, 2026" }
  ],

  // Flagship Badges Earned (7,207 total badges awarded in 2026!)
  badges: [
    { name: "Rising Star", count: 134, desc: "First steps into greatness", tier: "Starter" },
    { name: "Shadow Ninja", count: 123, desc: "Speed & precision", tier: "Builder" },
    { name: "Cyber Warrior", count: 109, desc: "Mastering the digital realm", tier: "Achiever" },
    { name: "Galaxy Guard", count: 106, desc: "Leading with wisdom", tier: "Champion" },
    { name: "First Mission", count: 91, desc: "First mission submitted", tier: "Starter" },
    { name: "Dragon Master", count: 90, desc: "Harnessing legendary consistency", tier: "Master" },
    { name: "Camera On Master", count: 84, desc: "300+ pts in active presence", tier: "Skill Master" },
    { name: "Grand Sovereign", count: 83, desc: "Ultimate leader of the future", tier: "Legend" },
    { name: "Critical Thinking Master", count: 80, desc: "300+ pts in critical thinking", tier: "Skill Master" },
    { name: "Creativity Master", count: 77, desc: "300+ pts in creativity", tier: "Skill Master" },
    { name: "Punctuality Master", count: 76, desc: "300+ pts in punctuality", tier: "Skill Master" },
    { name: "Researcher Master", count: 74, desc: "300+ pts in independent research", tier: "Skill Master" }
  ],

  // Elected Student Council 2026–27 (1,552 votes, 171 nominations, 16 positions!)
  studentCouncil: [
    { role: "Technology Leader", name: "Ehan Backer" },
    { role: "Sustainability Leader", name: "Ishana Rajesh" },
    { role: "Community Leader", name: "Aidin Amen" },
    { role: "Media & Communications Leader", name: "Zahrah Anoop" },
    { role: "Entrepreneurship Leader", name: "Aadhila Nemrin" },
    { role: "Asst. Entrepreneurship Leader", name: "Fathima Farhana P.S." },
    { role: "STEM Leader", name: "Fathima Amna" },
    { role: "Assistant STEM Leader", name: "Ruhan Rajesh" },
    { role: "Reading & Literacy Leader", name: "Afra Zainab" },
    { role: "Sports & Wellness Leader", name: "Aneeq" },
    { role: "Creative Arts Leader", name: "Akash Milind" },
    { role: "Wellbeing Leader", name: "Hanna Maryam A.S." },
    { role: "Council Leader", name: "Mohammed Aamir" },
    { role: "Council Leader", name: "Riza Maryam" }
  ],

  // Real Student-Built Projects, Ventures & Vehicle Concepts (30 projects in FA + @hashfutureschool 2026!)
  projects: [
    { title: "FOOD SAVER AI", tag: "AI & Eco" },
    { title: "MDESK DRIVE", tag: "Productivity" },
    { title: "VYRO — YoYoCase", tag: "Product Design" },
    { title: "HYDRA GO", tag: "Health Tech" },
    { title: "Hydrobloom (IIT Madras School Connect)", tag: "Agri-Innovation" },
    { title: "VERSE BY VERSE", tag: "Hackathon" },
    { title: "ChillStep — Walk Cooler, Walk Smarter", tag: "Wearable" },
    { title: "PAGEPOP", tag: "Reading" },
    { title: "DueDay", tag: "Student App" },
    { title: "Time Balance", tag: "Wellbeing" },
    { title: "Find My Meal (Find Your Meal) — Naina Kozhisseri", tag: "Web App" },
    { title: "Artline Studio Website — Muhammed Ashraf A.A", tag: "Live Client Site" },
    { title: "PetPal (IIT Madras School Connect)", tag: "Community" },
    { title: "CRUMB & CO.", tag: "Micro-Business" },
    { title: "Munchies", tag: "Entrepreneurship" },
    { title: "NUSH Snack Business — Manav (₹7,500 earned)", tag: "Micro-Business" },
    { title: "A Piece of Pretty (Crochet) — Naina Kozhisseri", tag: "Handmade Brand" },
    { title: "Crochet Collective", tag: "Creative Venture" },
    { title: "Loop & Love", tag: "Craft Brand" },
    { title: "Rain Dry", tag: "Engineering" },
    { title: "Design It Your Way", tag: "Design" },
    { title: "Future Founders — IIT Mumbai", tag: "National Pitch" },
    { title: "SolarWave X (Solar & Flood Sensing)", tag: "Vehicle Concept" },
    { title: "FlexiPod (Modular Interior)", tag: "Vehicle Concept" },
    { title: "Zevora (Drive, Float & Fly)", tag: "Vehicle Concept" },
    { title: "HellCat (3-Seat Electric w/ Voice Commands)", tag: "Vehicle Concept" },
    { title: "Nova Motors (Road & Water Modes)", tag: "Vehicle Concept" },
    { title: "Flying-Car Wing Deployment Concept", tag: "Vehicle Concept" }
  ],

  // Flagship Events & Showcases across ALL 12 months (82 total events, 423 sub-activities, 1,832 registrations!)
  events: [
    { month: "Feb 2026", title: "Cultural Fest 2026", category: "Culture", activities: 6, highlight: "Kicking off 2026 with music, art, heritage, and community joy." },
    { month: "Mar 2026", title: "IWD :: Gift of Gratitude (10 Grade Editions)", category: "Values", activities: 10, highlight: "School-wide International Women's Day celebration honoring gratitude and role models." },
    { month: "Mar 2026", title: "Voices for Peace: Student SDG Showcase", category: "Global", activities: 5, highlight: "Young changemakers presenting UN SDG ideas for peace." },
    { month: "Mar 2026", title: "TWD Talk Event — Ernakulam", category: "Stage", activities: 4, highlight: "Real-world public speaking showcase on the Ernakulam stage." },
    { month: "Mar 2026", title: "Eid Celebrations (9 Grade Editions)", category: "Culture", activities: 56, highlight: "Vibrant cross-grade festivities bringing families, stories, and togetherness." },
    { month: "Mar 2026", title: "The Big Pitch: Student Innovation Showcase", category: "Innovation", activities: 9, highlight: "Flagship pitch event where students defended original startup ideas." },
    { month: "Mar 2026", title: "Design AI Courses — Student Showcase", category: "AI & Tech", activities: 6, highlight: "Learners flipped the script by designing AI courses and teaching peers." },
    { month: "Mar 2026", title: "The Zeeker Re-Engineering Challenge", category: "Innovation", activities: 7, highlight: "Engineering minds reimagining everyday products through creative design." },
    { month: "Apr 18, 2026", title: "FutureTalk — KSUM Amphitheatre, Kalamassery", category: "Stage", activities: 14, highlight: "Full-day (10 AM–4 PM) in-person student speaker showcase guided by facilitator Abitha Salih. 14 speakers: Fathima Farhana, Mohammed Aamir, Ahana Rajesh, Panchika, Muhammed Aslam, Aydin Amen, Rizva Therese Roy (also sang), Fathima Dua Salam, Iman Zara, Zohal, Abdullah, Adhila Nemrin, Aneeq & Omer Abdullah. Themes ranged from 'Small Hands, Big Dreams' & self-paced learning to consistency, scrolling culture, plastic/oceans, overthinking & learning from failure." },
    { month: "May 2026", title: "Skill Market 2026", category: "Entrepreneurship", activities: 5, highlight: "Young creators showcasing, trading, and celebrating real-world skills." },
    { month: "Jun 2026", title: "Publish Your App in Google AI Studio", category: "AI & Tech", activities: 4, highlight: "Students shipping real AI-powered applications live with Google AI Studio." },
    { month: "Jun 2026", title: "FIFA World Cup Prediction Lab", category: "AI & Tech", activities: 4, highlight: "Probability, data thinking, and joyful sports analytics." },
    { month: "Jun 2026", title: "Reading Day Celebration", category: "Literacy", activities: 10, highlight: "Celebrating stories, authors, and lifelong reading habits." },
    { month: "Jun 2026", title: "Yoga Day + Father's Day + Music Day", category: "Wellbeing", activities: 10, highlight: "Mindfulness, family gratitude, and music woven into one joyful week." },
    { month: "Jul 2026", title: "Build the Change: Bring Animals Back", category: "Eco", activities: 11, highlight: "Biodiversity design challenge with 11 creative conservation tracks." },
    { month: "Jul 2026", title: "Buildathon 2026", category: "AI & Tech", activities: 6, highlight: "High-energy rapid prototyping week turning ideas into working builds." },
    { month: "Jul 2026", title: "AI Explorer Challenge: Learn • Earn • Showcase", category: "AI & Tech", activities: 8, highlight: "Gamified AI literacy marathon celebrating curiosity and mastery." },
    { month: "Jul 2026", title: "Climate Challenge — Japan & India", category: "Global", activities: 5, highlight: "Cross-national sustainability learning comparing climate innovation." },
    { month: "Aug 2026", title: "Independence Day Celebration 2026", category: "Culture", activities: 9, highlight: "Proud patriotic tributes, reflections, and creative performances." },
    { month: "Aug 2026", title: "HASH Onam — Thiruvona Thaalam!", category: "Culture", activities: 12, highlight: "School-wide Onam festival with pookalam, AI Maveli contests & family joy." },
    { month: "Sep 2026", title: "Poster Making & Future Founders [NEC IIT Bombay]", category: "Entrepreneurship", activities: 8, highlight: "The springboard for HFS's national NEC Junior IIT Bombay Finals run!" },
    { month: "Sep 2026", title: "Teachers' Day: Step Into Facilitators' Shoes", category: "Values", activities: 9, highlight: "Students led classes paired with 'A Wall of Gratitude' (9 more activities)." },
    { month: "Sep 2026", title: "Beginner's Paradise Hackathon", category: "AI & Tech", activities: 4, highlight: "Welcoming first-time builders to ship real software together." },
    { month: "Sep 2026", title: "HFS Online Science Model Fair", category: "Science", activities: 11, highlight: "11 hands-on inquiry tracks celebrating student-built science models." },
    { month: "Sep 2026", title: "Puppets for the Planet Workshop", category: "Eco", activities: 5, highlight: "Creative storytelling and sustainability brought alive through puppetry." },
    { month: "Sep 19, 2026", title: "Trash Hunt 5.0 — Fort Kochi Beach Cleanup", category: "Community", activities: 1, highlight: "Learners & families joined Kerala's largest beach cleanup on International Coastal Cleanup Day (Captains Social Foundation, VFS Global, Bhumi & NSS Regional Directorate Kerala)." },
    { month: "Oct 2026", title: "Startup Mela & Sell & Earn Sprint", category: "Entrepreneurship", activities: 10, highlight: "Two-week entrepreneurship sprint where learners pitched, sold & earned — including Manav earning ₹7,500 with his snack business NUSH in Nov." },
    { month: "Oct 2026", title: "ProjectX Electronics Excellence Program", category: "AI & Tech", activities: 2, highlight: "Hands-on electronics mastery completed by Muhammed Shakir and Muhammed Swalih." },
    { month: "Oct–Nov 2026", title: "English Pronunciation Series", category: "Literacy", activities: 4, highlight: "Short lessons on word stress, intonation, accent, and speaking pace." },
    { month: "Oct 31, 2026", title: "Free Parent Webinar (Malayalam)", category: "Community", activities: 1, highlight: "Live Malayalam-language session on meaningful education, timed for India and Gulf time zones." },
    { month: "Oct 2026", title: "World Space Week: Space Explorer & Builder", category: "Science", activities: 9, highlight: "Dual space challenges imagining habitats, missions & the future in space." },
    { month: "Oct 2026", title: "Beyond the Kickflip Re-Engineering Week", category: "Innovation", activities: 4, highlight: "Deep engineering week for higher-grade builders and designers." },
    { month: "Oct 2026", title: "International Repair Day Workshop", category: "Eco", activities: 9, highlight: "Hands-on fixing, sustainability & maker mindset." },
    { month: "Oct 2026", title: "Digital Citizenship Week (3-Part Series)", category: "AI & Tech", activities: 9, highlight: "Critical media literacy: trust online, fact vs. opinion & algorithms." },
    { month: "Oct 2026", title: "Unity in Diversity & Halloween Celebration", category: "Culture", activities: 18, highlight: "Joyful twin celebrations honoring inclusion, culture & creativity." },
    { month: "Nov 2026", title: "Build It, Share It & Connect with a Founder!", category: "Entrepreneurship", activities: 4, highlight: "Direct founder mentorship paired with student shipping." },
    { month: "Nov 2026", title: "Seva First Innovation Challenge", category: "Global", activities: 4, highlight: "Government of India initiative — human-centered innovation rooted in empathy and community service." },
    { month: "Nov 2026", title: "Science Fair Hands-On Experiments", category: "Science", activities: 3, highlight: "Follow-on showcase featuring light refraction (Ishana Rajesh), mini lava lamp (Aisha Aiza), and volcano & balloon-powered fountain (Aydin Amen)." },
    { month: "Nov 2026", title: "Financial Literacy & Lower-Grade Small Businesses", category: "Entrepreneurship", activities: 2, highlight: "Saving, budgeting & pricing curriculum in action: lower-grade learners ran popcorn & hand-drawn bag businesses and reported profit." },
    { month: "Nov 2026", title: "Animated Explainers & Expert Shorts", category: "Wellbeing", activities: 3, highlight: "Explainer on maths in learning, plus expert shorts with Dr. S. D. Singh (sleep) and Dr. Harsha Haridas (parenting time)." },
    { month: "Nov 2026", title: "The Curiosity Lab: From Wonder to Innovation", category: "Innovation", activities: 8, highlight: "Turning student questions into tested prototypes." },
    { month: "Nov 2026", title: "Cyber Safety Champions Challenge", category: "AI & Tech", activities: 6, highlight: "Equipping every learner with smart, safe digital habits." },
    { month: "Dec 8, 2026", title: "HFS Mini MUN (Model United Nations)", category: "Global", activities: 3, highlight: "Three committees: UNSC (Security & Peace), UNHRC (Human Rights & AI), and UNEP (Environment & Plastic Crisis)." },
    { month: "Dec 2026", title: "Hour of AI — Explorables Challenge", category: "AI & Tech", activities: 4, highlight: "Interactive AI building & competition week across HFS." },
    { month: "Dec 2026", title: "Build a Bug Hotel", category: "Eco", activities: 5, highlight: "Hands-on biodiversity habitat building for young scientists." },
    { month: "Dec 18 & 25, 2026", title: "Christmas & New Year Celebration 2026", category: "Culture", activities: 9, highlight: "Closing 2026 with 'Jolly Together' virtual Christmas (18 Dec, 10:30 AM IST), warmth, music, games & school-wide joy." }
  ],

  // National & Global Competitions Shared in 2026 (69 total, 118 registrations!)
  competitions: [
    { name: "Mohammed bin Rashid Al Maktoum Global Water Award", tag: "Global", regs: 18 },
    { name: "Brilliant Science Olympiads", tag: "STEM", regs: 11 },
    { name: "International Caricature Contest & Exhibition — India 2026", tag: "Arts", regs: 9 },
    { name: "Bring Back Animals Challenge", tag: "Eco", regs: 9 },
    { name: "Logo Designer for KSRTC", tag: "Design", regs: 9 },
    { name: "Emergent AI App Builder Contest", tag: "AI & Tech", regs: 6 },
    { name: "HackerRank Orchestrate — October '26", tag: "Coding", regs: 5 },
    { name: "Code the Countdown", tag: "Coding", regs: 5 },
    { name: "I Love Monday Summer Internship", tag: "Career", regs: 5 },
    { name: "Neighborhood Hacks", tag: "Hackathon", regs: 4 },
    { name: "Parameter Golf (OpenAI Challenge)", tag: "AI & Tech", regs: 3 },
    { name: "Fundable — IIT Bombay", tag: "Startup", regs: 2 },
    { name: "VITASTA Publishing — Calling Authors", tag: "Writing", regs: 2 },
    { name: "SheBuilds — Lovable App", tag: "AI & Tech", regs: 2 },
    { name: "ICTN 2026 School Competition", tag: "STEM", regs: 2 },
    { name: "IOQM Maths Olympiads", tag: "STEM", regs: 2 },
    { name: "Apple Certified Mobile App & AI Coding Program", tag: "AI & Tech", regs: 1 },
    { name: "Young Innovators Program (YIP — K-DISC)", tag: "Innovation", regs: 1 },
    { name: "Arduino Physical AI Challenge India", tag: "Hardware", regs: 0 },
    { name: "TiE Young Entrepreneurs (TYE) Summit", tag: "Startup", regs: 0 },
    { name: "International Entrepreneurship Olympiad (IEntO) 2026 — E-Cell, IIT Bombay", tag: "Entrepreneurship", regs: 3 },
    { name: "International Junior Entrepreneurship Challenge (IJEC) 2026 (Ages 7–17)", tag: "Entrepreneurship", regs: 0 }
  ],

  // Student-Led & Community Live Webinars (67 total in FA DB; 60 unique featured below — merged Jan–Dec without duplicates!)
  webinars: [
    { date: "Dec 16", topic: "The Future of Artificial Intelligence", presenter: "Hanna Mariam A.S.", tag: "AI & Tech" },
    { date: "Dec 16", topic: "Why Are Schools Built For?", presenter: "Nafeesa Marziya", tag: "Education" },
    { date: "Dec 16", topic: "Welcome to the World of Gaming!", presenter: "Devadharsh Adarsh", tag: "Tech" },
    { date: "Dec 09", topic: "Journey Into the Green World of Plants", presenter: "Honyo Yangya", tag: "Science" },
    { date: "Dec 09", topic: "NIOS — Learn Your Way Workshop", presenter: "Archana Muralidharan", tag: "Academic" },
    { date: "Dec 07", topic: "IGCSE Exam Strategies", presenter: "Archana Muralidharan", tag: "Academic" },
    { date: "Dec 03", topic: "Smart With Money", presenter: "Zoya Annah Ameer", tag: "Finance" },
    { date: "Dec 03", topic: "Mysteries of the Amazon", presenter: "Aabid M. Hashir", tag: "Nature" },
    { date: "Dec 03", topic: "Learn More About Animals", presenter: "Amina Amal Musthafa", tag: "Science" },
    { date: "Nov 25", topic: "Life in 2036: Future Technology", presenter: "Muhammad Ameen Faizal", tag: "AI & Tech" },
    { date: "Nov 25", topic: "What If Humans Could Live on Mars?", presenter: "Aneeq Abdulla", tag: "Space" },
    { date: "Nov 25", topic: "Exploring the Wonders of the Sky", presenter: "Fatimah A.R.", tag: "Space" },
    { date: "Nov 18", topic: "The Future Starts With Young Innovators", presenter: "Yahya Ibn Junaid", tag: "Innovation" },
    { date: "Nov 18", topic: "Extinct Animals", presenter: "Zihni Zakirah Ameer", tag: "Eco" },
    { date: "Nov 18", topic: "Digital Wellness: Use Tech Mindfully", presenter: "Rizva Therese Roy", tag: "Wellbeing" },
    { date: "Oct", topic: "The Deep Ocean", presenter: "Yahya (Brainiacs Lower)", tag: "Nature" },
    { date: "Oct", topic: "The Science Behind Games", presenter: "Adeen (Brainiacs Higher)", tag: "Science" },
    { date: "Oct", topic: "The Power of Taking a Break", presenter: "Nafeesa (AKMIS Higher)", tag: "Wellbeing" },
    { date: "Oct", topic: "Plastics", presenter: "Omer (Discovery Lower)", tag: "Eco" },
    { date: "Sep", topic: "Who Invented Webinars?", presenter: "Aydin (Brainiacs Higher)", tag: "Tech" },
    { date: "Sep", topic: "Happiness", presenter: "Shibili (Brainiacs Lower)", tag: "Wellbeing" },
    { date: "Sep", topic: "The Rubik's Cube", presenter: "Ehan (Brainiacs Higher)", tag: "Skill" },
    { date: "Sep", topic: "Scratch", presenter: "Shakir (Discovery Lower)", tag: "Coding" },
    { date: "Sep", topic: "Healthy Food", presenter: "Nanma (Explorers Lower)", tag: "Wellbeing" },
    { date: "Sep", topic: "Why Are We More Creative When We Are Relaxed?", presenter: "Naina (Cosmos Higher)", tag: "Mindset" },
    { date: "Sep", topic: "Animal Superpowers", presenter: "Yezlin (Explorers Middle)", tag: "Nature" },
    { date: "Sep", topic: "Social Media and the Infinite Scroll", presenter: "Afra (Explorers Higher)", tag: "Wellbeing" },
    { date: "Aug 21", topic: "HASH Onam — Thiruvona Thaalam!", presenter: "Omer Abdullah & Afra Zainab", tag: "Culture" },
    { date: "Aug 21", topic: "What Can a Yo-Yo Do? (Physics & Tricks)", presenter: "Ruhan Rajesh", tag: "Science" },
    { date: "Aug", topic: "Failures: It's Not the End", presenter: "Iman (Discovery Lower)", tag: "Mindset" },
    { date: "Aug", topic: "Cats", presenter: "Amina (Explorers Lower)", tag: "Nature" },
    { date: "Aug", topic: "Why Your Mindset Matters More Than Talent", presenter: "Shezil (Brainiacs Higher)", tag: "Mindset" },
    { date: "Aug", topic: "Space", presenter: "Armaan (AKMIS Higher)", tag: "Space" },
    { date: "Aug", topic: "Healthy Habits", presenter: "Bilal (Brainiacs Lower)", tag: "Wellbeing" },
    { date: "Aug", topic: "Roller Skating", presenter: "Shreya (Cosmos Higher)", tag: "Sports" },
    { date: "Aug", topic: "Time", presenter: "Manav (Discovery Lower)", tag: "Mindset" },
    { date: "Jul 24", topic: "The Entrepreneurial Mindset", presenter: "Riza Maryam", tag: "Startup" },
    { date: "Jul 24", topic: "Little AI Webinar", presenter: "Devadharsh Adarsh", tag: "AI & Tech" },
    { date: "Jul 10", topic: "Scratch Coding Live", presenter: "Muhammed Abdullah", tag: "Coding" },
    { date: "Jul", topic: "Story of Flowers", presenter: "Farha (Brainiacs Lower)", tag: "Nature" },
    { date: "Jul", topic: "What is the Brain", presenter: "Nooh (Discovery Lower)", tag: "Science" },
    { date: "Jul", topic: "The AI That Secretly Controls Your Daily Life", presenter: "Ashraf (Explorers Higher)", tag: "AI & Tech" },
    { date: "Jul", topic: "A Colorful Journey Through Fruits", presenter: "Swalih (Explorers Middle)", tag: "Wellbeing" },
    { date: "Jul", topic: "Why Failure is a Great Teacher", presenter: "Saniha (Brainiacs Higher)", tag: "Mindset" },
    { date: "Jul", topic: "Iran and the US: The Friendship That Failed", presenter: "Aamir (AKMIS Higher)", tag: "Global" },
    { date: "Jul", topic: "Life Cycle of a Butterfly", presenter: "Arwa (Explorers Lower)", tag: "Nature" },
    { date: "Jul", topic: "Should Students Be Allowed to Use AI for Homework?", presenter: "Aysha Aiza (Cosmos Higher)", tag: "AI & Tech" },
    { date: "Jun", topic: "Why Art Matters", presenter: "Ishana Rajesh (Brainiacs Higher)", tag: "Arts" },
    { date: "Jun", topic: "The Magic of Plants", presenter: "Fathima Dua Salam (Discovery Lower)", tag: "Science" },
    { date: "Jun", topic: "The Rainforest", presenter: "Reeha (Cosmos Higher)", tag: "Nature" },
    { date: "Mar", topic: "The Sun", presenter: "Inara Zareen Garlafi (Brainiacs Lower)", tag: "Space" },
    { date: "Mar", topic: "How AI is Changing the World", presenter: "Aysha Aiza (Brainiacs Higher)", tag: "AI & Tech" },
    { date: "Mar", topic: "Sea Animals", presenter: "Zihni Zakirah (Cosmos Lower)", tag: "Nature" },
    { date: "Mar", topic: "Football", presenter: "Honyo Yangya (Discovery Middle)", tag: "Sports" },
    { date: "Mar", topic: "Colors", presenter: "Ameen (Discovery Middle)", tag: "Arts" },
    { date: "Feb", topic: "Pattern Thinking", presenter: "Ruhan Rajesh", tag: "Mindset" },
    { date: "Feb", topic: "Small Habits Make Big Changes", presenter: "Muhammed Fuad Rahman (AKMIS Lower)", tag: "Mindset" },
    { date: "Jan", topic: "Screen Time Addiction", presenter: "Ayham Shabeer (Explorers Middle)", tag: "Wellbeing" },
    { date: "Jan", topic: "Spirals in Nature", presenter: "Ishana Rajesh (AKMIS Higher)", tag: "Science" },
    { date: "Jan", topic: "Why We Fear the Dark", presenter: "Diya Maryam & Reeha (Brainiacs Higher)", tag: "Mindset" }
  ],

  // COMPLETE 2026 Storyboard Hall of Fame (June – Dec 2026, live production!)
  spotlights: [
    // --- Special National & School Milestones ---
    { badge: "Special Honor", name: "NEC Junior IIT Bombay Team", period: "Dec 2026", quote: "Ehan Backer, Fathima Farhana P.S, Ruhan Rajesh, Naina Kozhisseri & Shreya Soorej (plus Akash Milind provisionally shortlisted) — finalists & Startup Mela winners representing HFS in Mumbai!" },
    { badge: "Special Honor", name: "IEntO 2026 National Ranks (IIT Bombay)", period: "Nov–Dec 2026", quote: "Among 25,000+ participants in the International Entrepreneurship Olympiad: Naina ranked 32nd and Ruhan Rajesh ranked 67th (47.75/50); Akash Milind also reached Round 2." },
    { badge: "Special Honor", name: "Standout Student — Naina Kozhisseri", period: "Nov 2026", quote: "Named Standout Student on @hashfutureschool for November 2026." },
    { badge: "Facilitator & Mentor", name: "Ms. Fathima Naja", period: "Nov 2026 (FA)", quote: "Facilitator of the Month (FA Storyboard) — honored for dedication, enthusiasm, and creating joyful, engaging learning experiences." },
    { badge: "Facilitator & Mentor", name: "Minha Ma'am", period: "Nov 2026 (FA)", quote: "Mentor of the Month (FA Storyboard) — celebrated for guidance, warmth, and meaningful support across every learner's journey." },
    { badge: "Facilitator & Mentor", name: "Jasreena Nizam & Nidina Saidu", period: "Nov 2026 (IG)", quote: "Facilitator of the Month (Jasreena Nizam) & Mentor of the Month (Nidina Saidu), recognised in @hashfutureschool's November spotlight." },
    { badge: "Special Honor", name: "Nanma Nafeesa", period: "Nov 2026", quote: "Lower Grade learner celebrated for completing the 5 KM Wandoor Marathon — unstoppable grit and joy!" },
    { badge: "Special Honor", name: "Tinyprenuer & Startup Mela", period: "Nov 2026", quote: "Celebrating HFS Tinyprenuer Challenge Winners & Startup Mela NEC Junior Finalists (including Manav earning ₹7,500 with NUSH)." },
    { badge: "Special Honor", name: "IIT Madras School Connect", period: "Sep–Nov 2026", quote: "Partner school announced Sep 2026; 6+ HFS students enrolled; HydroBloom & Pet Pal venture ideas shared; Jan 2027 batch opened in Nov (17 existing + 3 new courses for Classes IX–XII)." },
    { badge: "Special Honor", name: "Fathima Dua Salam", period: "Sep 2026", quote: "Winner — First Prize in the English Speech Competition at Milad Fest 2026!" },
    { badge: "Special Honor", name: "Shezil V. (Brainiacs Higher)", period: "Aug–Sep 2026", quote: "Earned ~₹20,000 helping with his family's food delivery work and invested it in a laptop — celebrated for real-world entrepreneurship." },

    // --- Gems of Hash Future School ---
    { badge: "Gem of #Future School", name: "Devadharsh Adarsh", period: "Nov 2026", quote: "Named Gem of HashFuture on @hashfutureschool (November 2026)." },
    { badge: "Gem of #Future School", name: "Reeha", period: "Nov 2026", quote: "A confident and dedicated leader who consistently supports others, takes initiative, and gives her best." },
    { badge: "Gem of #Future School", name: "Yamin", period: "Nov 2026", quote: "Remarkable progress, enthusiastic engagement, independent learning, and a cheerful, positive spirit." },
    { badge: "Gem of #Future School", name: "Ruhan & Akash", period: "Aug 2026", quote: "Named Gems of HashFuture on @hashfutureschool (August 2026)." },
    { badge: "Gem of #Future School", name: "Sudharsh", period: "Aug 2026", quote: "Kind at heart. Independent in spirit. Dedicated to learning and continuously growing." },
    { badge: "Gem of #Future School", name: "Ayham", period: "Jun 2026", quote: "Named Gem of HashFuture on @hashfutureschool (June 2026)." },
    { badge: "Gem of #Future School", name: "Hadin & Ilan", period: "Mar 2026", quote: "Named Gems of HashFuture on @hashfutureschool (March 2026)." },

    // --- Perfect Attendance ---
    { badge: "Perfect Attendance", name: "Naina", period: "Aug 2026", quote: "100% present. 100% committed. Unwavering consistency and punctuality in every single class." },

    // --- Student of the Month: NOVEMBER 2026 ---
    { badge: "Student of the Month", name: "Ahmed", period: "Nov 2026", quote: "Stands out for his dedication, keen curiosity, and active engagement in everyday activities." },
    { badge: "Student of the Month", name: "Fathima Farhana", period: "Nov 2026", quote: "Sincerity, focused approach, and kind collaboration with peers make her a shining example." },
    { badge: "Student of the Month", name: "Marzook", period: "Nov 2026", quote: "Consistently puts in effort, embraces learning, and continues to show meaningful improvement." },
    { badge: "Student of the Month", name: "Riza", period: "Nov 2026", quote: "Consistent participation, curious mind, and timely submissions across every session." },
    { badge: "Student of the Month", name: "Nafeesa", period: "Nov 2026", quote: "Enthusiasm, dedication, and a strong sense of responsibility in every single class." },
    { badge: "Student of the Month", name: "Reeha", period: "Nov 2026", quote: "Confident and enthusiastic leader who takes initiative, supports others, and brings a can-do attitude." },
    { badge: "Student of the Month", name: "Bilal", period: "Nov 2026", quote: "Regular and attentive learner who listens carefully, responds thoughtfully, and completes activities consistently." },
    { badge: "Student of the Month", name: "Shakir", period: "Nov 2026", quote: "Independent learner with natural curiosity for research and a caring, helpful nature." },

    // --- Student of the Month: OCTOBER 2026 ---
    { badge: "Student of the Month", name: "Naina", period: "Oct 2026", quote: "Remarkable dedication, active contribution, and consistency that sets a beautiful example." },
    { badge: "Student of the Month", name: "Ahmad", period: "Oct 2026", quote: "Enthusiasm, creativity, engaging presentations, and eagerness to explore new concepts." },
    { badge: "Student of the Month", name: "Aamir", period: "Oct 2026", quote: "Approaches every activity with enthusiasm, curiosity, and original thinking." },
    { badge: "Student of the Month", name: "Aydin", period: "Oct 2026", quote: "Sharp thinking, thoughtful questions, and genuine love for discovering new concepts." },
    { badge: "Student of the Month", name: "Fatimah", period: "Oct 2026", quote: "Shines through excellent attendance, active participation, and positive confidence." },
    { badge: "Student of the Month", name: "Shakir", period: "Oct 2026", quote: "Independent learner with a strong passion for technology, creativity, and peer support." },
    { badge: "Student of the Month", name: "Ashraf", period: "Oct 2026", quote: "Consistency, active participation, innovative thinking, and collaborative spirit." },
    { badge: "Student of the Month", name: "Yahya", period: "Oct 2026", quote: "Explores topics deeply, shares ideas confidently, and stays committed to growth." },
    { badge: "Student of the Month", name: "Marzooq", period: "Oct 2026", quote: "Consistency, enthusiasm, inventive thinking, and wonderful team spirit." },

    // --- Student of the Month: SEPTEMBER 2026 ---
    { badge: "Student of the Month", name: "Naina Kozhisseri", period: "Sep 2026", quote: "Honored at Cosmos Higher for consistent dedication and inspiring leadership." },
    { badge: "Student of the Month", name: "Mohammed Aamir", period: "Sep 2026", quote: "Dedicated and enthusiastic learner showing remarkable talent, creativity, and growth." },
    { badge: "Student of the Month", name: "Riza Maryam", period: "Sep 2026", quote: "Recognized at Explorers Higher for outstanding creativity and active participation." },
    { badge: "Student of the Month", name: "Zihni Zakirah", period: "Sep 2026", quote: "Celebrated for discipline, curiosity, and positive attitude toward learning." },
    { badge: "Student of the Month", name: "Devadharsh Adarsh", period: "Sep 2026", quote: "Honored for being a confident, expressive, and technically curious learner." },
    { badge: "Student of the Month", name: "Naifah Naseeb", period: "Sep 2026", quote: "Strong leadership, supportive spirit, and willingness to uplift peers at Explorers Middle." },
    { badge: "Student of the Month", name: "Hafsah Sidheek", period: "Sep 2026", quote: "Named Student of the Month at Brainiacs Higher for dedicated, curious learning." },
    { badge: "Student of the Month", name: "Muhammed Shibili", period: "Sep 2026", quote: "Curious and enthusiastic learner asking thoughtful questions across every activity." },

    // --- Student of the Month: JULY 2026 ---
    { badge: "Student of the Month", name: "Riza", period: "Jul 2026", quote: "Actively sharing ideas and bringing a vibrant spirit to every session." },
    { badge: "Student of the Month", name: "Hafsah", period: "Jul 2026", quote: "Curiosity with a commitment to excellence and sincere effort." },
    { badge: "Student of the Month", name: "Varnika", period: "Jul 2026", quote: "Curious, responsible, and inspiring — stepping forward with initiative and teamwork." },
    { badge: "Student of the Month", name: "Nafeesa", period: "Jul 2026", quote: "Confident, sincere, responsible leader ready to support others." },
    { badge: "Student of the Month", name: "Naifah", period: "Jul 2026", quote: "Leadership with a heart — confidence paired with genuine willingness to help." },
    { badge: "Student of the Month", name: "Zihni", period: "Jul 2026", quote: "Calm, disciplined, and bringing a beautiful love for learning into every session." },
    { badge: "Student of the Month", name: "Amina", period: "Jul 2026", quote: "Curiosity in her mind, kindness in her interactions, and steady dedication." },
    { badge: "Student of the Month", name: "Shibili", period: "Jul 2026", quote: "Positive mindset, gentle nature, and helping spirit that brightens class." },

    // --- Student of the Month: JUNE 2026 ---
    { badge: "Student of the Month", name: "Afthab", period: "Jun–Jul 2026", quote: "Curious mind, independent spirit, confident learner exploring in his own way." },
    { badge: "Student of the Month", name: "Ziyan", period: "Jun 2026", quote: "Curiosity, consistency, and eagerness turning every challenge into growth." },
    { badge: "Student of the Month", name: "Armaan", period: "Jun 2026", quote: "Exploring new technologies and supporting peers with discipline and purpose." },
    { badge: "Student of the Month", name: "Akash", period: "Jun 2026", quote: "Creativity, technical expertise, and calm humility inside and outside class." },
    { badge: "Student of the Month", name: "Reeha", period: "Jun 2026", quote: "Sincerity, positive spirit, and dedication brightening every classroom." },
    { badge: "Student of the Month", name: "Saniha", period: "Jun 2026", quote: "Responsible, cheerful spirit completing every task with consistency." },
    { badge: "Student of the Month", name: "Nafeesa Marziya", period: "Jun 2026", quote: "Thoughtful ideas, creative mindset, and sincere commitment to excellence." },
    { badge: "Student of the Month", name: "Ameen", period: "Jun 2026", quote: "Bright mind, punctuality, and enthusiasm enriching thoughtful discussions." },
    { badge: "Student of the Month", name: "Ziihni", period: "Jun 2026", quote: "Calm demeanor, punctuality, and thoughtful curiosity every single day." },
    { badge: "Student of the Month", name: "Devadharsh", period: "Jun 2026", quote: "Passionate about technology and taking real ownership of his learning." }
  ],

  // Houses & Global Citizenship Committees (27 total)
  houses: [
    { name: "Art Fusion", members: 91, group: "Creative" },
    { name: "Amber House", members: 24, group: "House" },
    { name: "Coral House", members: 21, group: "House" },
    { name: "Reading & Literacy Club", members: 21, group: "Club" },
    { name: "GCP • Creative Impact Committee", members: 17, group: "GCP" },
    { name: "GCP • Innovation & Tech Committee", members: 17, group: "GCP" },
    { name: "Future Builders", members: 14, group: "Club" },
    { name: "Emerald House", members: 13, group: "House" },
    { name: "Topaz House", members: 12, group: "House" },
    { name: "Zircon House", members: 11, group: "House" },
    { name: "Garnet House", members: 9, group: "House" },
    { name: "GCP • Eco Warriors Committee", members: 7, group: "GCP" },
    { name: "GCP • Inclusion & Well-Being", members: 7, group: "GCP" },
    { name: "SmartDrive Lab (Brainiacs)", members: 7, group: "Lab" },
    { name: "Jade House", members: 7, group: "House" }
  ],

  // Verified Positive Parent Testimonials from Live PTM Records (22 stories spanning Mar–Dec 2026!)
  parentVoices: [
    { label: "Parent of Aslam", date: "Dec 2026", quote: "Great happiness with his overall development! Parents noticed his leadership qualities shining at a community event where he took responsibility and led effectively — plus growing confidence, goal-setting, and a new passion for cooking." },
    { label: "Parent of Christy", date: "Dec 2026", quote: "As a newly joined family, Christy's parents are thrilled with HFS — happy to see him valued for his curiosity, strengths, and active participation rather than just marks." },
    { label: "Parent of Halima", date: "Dec 2026", quote: "Great satisfaction with Halima's overall progress and independent learning habits — she secured 1st rank in her class and 2nd rank overall in the Madrasa exam through self-study." },
    { label: "Parent of Ashraf", date: "Dec 2026", quote: "Expressed great satisfaction with his learning experience and appreciated his recent initiative launching Artline Studio, a website venture." },
    { label: "Parent of Iman", date: "Dec 2026", quote: "Great satisfaction with the overall learning system — noticing significant positive growth in Iman's character, calm focus, and maturity." },
    { label: "Parent of Adam Bin Safir", date: "Dec 2026", quote: "Very happy with his improvement! Adam is now more active, speaking more, and interacting confidently during sessions." },
    { label: "Parent of Manav", date: "Nov 2026", quote: "Parents are very happy with Manav's progress — he has become far more independent in completing his learning activities." },
    { label: "Parent of Shakir", date: "Nov 2026", quote: "Parents are very happy with Shakir's remarkable turnaround and strong momentum, performing well across activities and projects." },
    { label: "Parent of Ruhan", date: "Nov 2026", quote: "Great happiness and satisfaction with his learning experience, appreciating his commitment, dedication, and the facilitators' consistent efforts." },
    { label: "Parent of Fatimah", date: "Oct 2026", quote: "Delighted with Fatimah's positive development and overjoyed to see her receive Student of the Month recognition." },
    { label: "Parent of Reeha", date: "Sep 2026", quote: "Very happy with her performance and school activities in all subjects — appreciating her regular attendance, energy, and joyful participation." },
    { label: "Parent of Mehrin", date: "Sep 2026", quote: "Overall happy with the system and how things are handled. Mehrin is doing well academically, punctual, and quite independent with her tasks." },
    { label: "Parent of Fathima", date: "Aug 2026", quote: "Very happy and satisfied with her learning environment, classroom experience, and overall progress. We deeply appreciate the activity-based, student-centred approach and facilitator support." },
    { label: "Parent of Azbin", date: "Aug 2026", quote: "Significant improvement in communication skills since joining Hash Future School — increased confidence in expressing thoughts and strong presentation skills." },
    { label: "Parent of Devadharsh", date: "Aug 2026", quote: "Consistent and meaningful improvement across multiple areas — stronger interaction, active participation, and joyful learning." },
    { label: "Parent of Yahya", date: "Aug 2026", quote: "Both parents shared happiness with his overall progress — Yahya is deeply engaged with 19 reflections and high self-reported understanding." },
    { label: "Parent of Akash", date: "Aug 2026", quote: "Improving consistently day by day! Great development in learning activities, with creativity and art shining as standout strengths." },
    { label: "Parent of Arwa & Marzooque", date: "Aug 2026", quote: "Joined the meeting feeling very happy and at peace — shared that the children have shown significant improvement after joining Hash Future School." },
    { label: "Parent of Sudharsh", date: "Jul 2026", quote: "Parents came with great happiness, sharing that Sudharsh has improved in every aspect and expressing deep satisfaction with his progress." },
    { label: "Parent of Amina", date: "Jul 2026", quote: "So happy with the positive changes in Amina — noticeable improvement in both communication and studies." },
    { label: "Parent of Nafeesa", date: "Jul 2026", quote: "Very happy with her overall growth — Nafeesa has become more responsible and actively helps with household chores, reflecting positive life-skills growth." },
    { label: "Parent of Creative Learner", date: "May 2026", quote: "Parents are thrilled with her progress — she is building her crochet craft and even planning to start teaching classes around it!" },
    { label: "Shamseena, Bijumon & Fancy Khadhar", date: "2026 · @hashfutureschool", quote: "Parent reflection reels shared throughout 2026 — highlighting children's growing confidence, quality family time, and the value of choosing a different learning path." }
  ],

  // Student Leadership & Democracy
  elections: {
    votesCast: 1552,
    nominations: 171,
    positions: 16,
    highlights: ["School Election 2026–27", "Sports Leader Election", "Student Council Polling"]
  },

  // AI & Tech Updates Shared in FA (1,184 total in 2026!)
  techHighlights: [
    "Java 27 JVM Speed Gains",
    "iOS 27.3 Multi-Step Siri",
    "Meet Gemini Spark",
    "NotebookLM → Gemini Notebook",
    "Claude Sonnet 5 Launch",
    "Hands-Free Breath & Blink Switch",
    "Goodfire $200M AI Safety",
    "Publish Apps in Google AI Studio"
  ],

  // Instagram 2026 Public Highlights (Verified via @hashfutureschool — 553 posts, Jan 1 – Dec 25, 2026)
  instagram: {
    status: "verified",
    handle: "@hashfutureschool",
    url: "https://www.instagram.com/hashfutureschool/",
    followers: "1,240",
    totalPosts: "2,712",
    reviewedPosts2026: 553,
    monthlyPostCounts: { Jan: 58, Feb: 39, Mar: 58, Apr: 53, May: 41, Jun: 51, Jul: 27, Aug: 28, Sep: 38, Oct: 41, Nov: 65, Dec: 54 },
    tagline: "AI-first school for ages 6–17 · Small cohorts (8:1), real projects · Build apps, books & businesses",
    heroWin: {
      title: "IIT Bombay E-Cell NEC Junior 2026 Finals",
      team: ["Ehan Backer", "Fathima Farhana P.S", "Ruhan Rajesh", "Naina Kozhisseri", "Shreya Soorej"],
      timeline: "Joined Jul → Qualified early Nov (Rank 11 finalist; 6 provisionally shortlisted incl. Akash Milind) → 5 travelled to IIT Bombay E-Summit in Dec (Poster Making: Fathima Farhana P.S & Ehan Backer; Startup Pitchathon: Ruhan Rajesh, Naina Kozhisseri & Shreya Soorej; Startup Mela: Fathima Farhana P.S & Shreya Soorej).",
      mentors: "Guided by Ms. Vaishnavi (initiative & coordination) and Ms. Aadhila Salah (on-ground care & mentorship)",
      stats: [
        { num: "3rd", label: "in Kerala" },
        { num: "2nd", label: "in Ernakulam" },
        { num: "42nd", label: "Rank Nationally" },
        { num: "69/100", label: "Finals Score" }
      ]
    },
    highlights: [
      { tag: "School Recognition", title: "Common Sense Media Recognized School 2026", detail: "Announced in November for teaching learners to think critically and use technology responsibly." },
      { tag: "National Olympiad", title: "IEntO 2026 — Top 70 of 25,000+", detail: "Akash Milind, Ruhan Rajesh & Naina Kozhisseri reached Round 2 (Nov). Naina finished Rank 32 and Ruhan Rajesh Rank 67 (47.75/50)." },
      { tag: "National Finals", title: "IIT Bombay NEC Junior 2026", detail: "5-student HFS team traveled to Mumbai (Mumbai Darshan reel: 29 likes), shining in Poster Making & Quiz to place 3rd in Kerala, 2nd in Ernakulam & 42nd nationally (Rank 11 at qualification)." },
      { tag: "Thought Leadership", title: "RISE TOGETHER 2026 Curtain Raiser", detail: "Co-Founder Shihabudheen P.K. spoke on behalf of Hash Future School (Dec 2026) at Park Centre, Thiruvananthapuram on learning beyond the syllabus." },
      { tag: "Global Highlight", title: "NASA Space Apps Challenge", detail: "Featured story highlight celebrating the HFS Global Nominee journey." },
      { tag: "Viral Reel · 260 Likes", title: "Learning Today, Living Independently Tomorrow", detail: "Collab reel showcasing how practical life skills grow alongside academics at Hash Future School." },
      { tag: "Community Service", title: "Trash Hunt 5.0 — Fort Kochi (19 Sep)", detail: "Learners & families joined Kerala's largest beach cleanup on International Coastal Cleanup Day (Captains Social Foundation, VFS Global, Bhumi & NSS Kerala)." },
      { tag: "Financial Literacy", title: "Christy Joseph Alex — Top 3 Winner", detail: "Brainiacs Higher learner earned Top 3 honors (₹2,000 Amazon gift voucher) in the Finquo Junior Financial Literacy Video Contest (Dec)." },
      { tag: "UAE Youth Festival", title: "Mariyat Jissa Alex — Music Honor", detail: "Cosmos Higher learner recognized for Excellent Performance in Western Song Karaoke (Senior) at Santhwanam Youth Festival 2026, UAE (Dec)." },
      { tag: "Micro-Business & Kindness", title: "Fatima Dua — Small Hands, Big Heart", detail: "Discovery Lower (age 9) earned ₹635 from her handmade gifts micro-business and donated her entire piggy bank to a community wedding collection (Dec)." },
      { tag: "Sports · 1st & MVP", title: "Shezil — Senior Basketball Champion", detail: "Trained 2 years (academy + self-learning) to win 1st Place (Senior Category) & Man of the Match in Bengaluru (Nov)." },
      { tag: "Endurance · 4,000+ Field", title: "Palakkad Marathon 5K & Noor Striders", detail: "Ehan & Nanma earned 5K finisher medals alongside ~30 family & friends running together as Noor Striders (Dec)." },
      { tag: "Global Fitness", title: "Dubai Run 2026 (Sheikh Zayed Road)", detail: "Ruhan, Ishana & Ahana ran Dubai Run 2026 alongside their mother, Athira (Nov)." },
      { tag: "Community Run · 1,000+", title: "Thoofan 360 Mini Marathon", detail: "Alumna Fathima Zohal ran this anti-drug awareness run in Muvattupuzha organised by Muvattupuzha Municipality (Dec)." },
      { tag: "Academic Excellence", title: "Fathima A.R. — 99.2% First Term", detail: "Scored 248/250 across Quran & Hifz, Arabic, Dua, Tajweed & Islamic Studies (Class 2, Dec)." },
      { tag: "Top Honors", title: "Haleema & Dua Maryam", detail: "Haleema achieved 1st in class & 2nd in Madrassa Exam; Dua Maryam won 1st Prize in Madrassa Exam (Dec)." },
      { tag: "Literary Award", title: "Naina — 3rd Place Essay", detail: "Secured 3rd Place in the KNM Sargamela English Essay Competition (Dec)." },
      { tag: "Global Community", title: "Qatar National Day & Virtual Christmas", detail: "Celebrating HFS families across Kochi, Bengaluru, Dubai & Doha — plus the 'Jolly Together' virtual Christmas celebration on 18 Dec (10:30 AM IST)." },
      { tag: "Re-Shared Honor*", title: "Best Innovative School Award", detail: "Re-shared in Oct from the 20th World School Summit in Dubai (chosen across 23 countries). *One post dates the summit to 2024, so it belongs to an earlier year." }
    ],
    // Additional verified 2026 items from the 553-post Instagram review (zero duplicates with sections above)
    academicResults: [
      { month: "Jan", learner: "Faheem Yoonus", achievement: "Completed the NIOS Senior Secondary Examination" },
      { month: "Mar", learner: "Nafeesa Marziya (Class 5)", achievement: "First Class, Samastha Kerala Islam Matha Vidyabhyasa Board Examination" },
      { month: "Mar", learner: "Yezlin Ayesha (Class 5)", achievement: "Distinction, Samastha Kerala Islam Matha Vidyabhyasa Board Examination" },
      { month: "Mar", learner: "Amina", achievement: "Class topper, Second Standard Madrasa Final Examination" },
      { month: "Mar", learner: "Ameen Faizal", achievement: "Good score in the Madrasa Final Examination" },
      { month: "May", learner: "Dua Juwan Ashad", achievement: "Second position in March final examinations; credited Super Learn Batch for her study habit" },
      { month: "Jun", learner: "Abrar", achievement: "Cleared the NIOS Secondary Examination" },
      { month: "Dec", learner: "Reeha Fathima C & Mehrin C", achievement: "Second position each in Samastha Half Yearly Examination, Ansarul Islam Secondary Madrasa" },
      { month: "Dec", learner: "Ruhan Rajesh", achievement: "97/100 in the final exam of IIT Madras School Connect (October 2026 batch)" }
    ],
    sportsAndArts: [
      { month: "Jan", category: "Sport", learner: "Ehan Backer & Nanma Nafeesa", achievement: "Ran at the Malappuram Half-Marathon (Malappuram Runners Club)" },
      { month: "Feb", category: "Sport", learner: "Aslam", achievement: "Represented the school at the Pasumai Marathon, Tirupur 2026" },
      { month: "Mar", category: "Sport", learner: "Class 10 learner (name TBC)", achievement: "Progressed from state to national level in sport and won a bronze medal (reel)" },
      { month: "Jul", category: "Sport", learner: "Ayham Shabeer", achievement: "Rising Star Award at his football year-end ceremony" },
      { month: "Jul", category: "Karate", learner: "Ayham Shabeer & Rizva Therese", achievement: "Earned their Purple Belt in karate" },
      { month: "Jul", category: "Cubing", learner: "Ehan Backer", achievement: "Reached Round 2 in multiple events; new official one-handed PR at Malabar Cubing Clash 2026" },
      { month: "Jul", category: "Quiz", learner: "Nafeesa & Zainaba", achievement: "Certificates of Participation, Mathrubhumi Quiz Competition" },
      { month: "Sep", category: "Karate", learner: "Rizva", achievement: "2nd place in the Brown Belt Karate Competition" },
      { month: "Nov", category: "Sport", learner: "Fathima Dua Salam", achievement: "Recognised for her performance at the Decathlon Sports Utsav Junior" },
      { month: "Nov", category: "Arts", learner: "Iman Zarah & Zohal (alumna)", achievement: "Took part in a creative art initiative" },
      { month: "Nov", category: "Music", learner: "Siddharth & Akash (Qatar)", achievement: "Taught themselves the piano using YouTube" },
      { month: "Dec", category: "Writing", learner: "Varnika (Cosmos Higher)", achievement: "1st Place, ScriptSphere Poem Making Competition" }
    ],
    ventures: [
      { month: "Jan", learner: "Nooh (Cosmos Lower)", venture: "Earned his first payment through poster design work" },
      { month: "Mar", learner: "Iman", venture: "Designed a poster for her father's shop using her digital skills" },
      { month: "Apr", learner: "Nooh", venture: "Led a 'Let's Explore Canva' session for 8 students and earned ₹800" },
      { month: "May", learner: "Fathima Dua Salam", venture: "Designed customised name slips in Canva as her first business step" },
      { month: "May", learner: "Zihni", venture: "Ran a paid ChatGPT session for her cousin" },
      { month: "May", learner: "Aamir", venture: "Guided younger students through learning, creativity and problem-solving" },
      { month: "2026", learner: "Amaan Mohammed Ali (Brainiacs Higher) & sister", venture: "Ran their own food stall with homemade treats at Indian Cultural Day 2026, Doha" },
      { month: "Dec", learner: "Riza Maryam", venture: "Started independent Arabic classes: 3 students, ₹1,500 each, 20 classes of 45 min" },
      { month: "Dec", learner: "Yezlin Ayesha Hannaniyah", venture: "Launched handmade jewellery business (30 Nov); sold 11 bracelets & a necklace in 4 days" },
      { month: "Dec", learner: "Ayesha Aaliya Rimzy (Discovery Lower)", venture: "Creates digital media promotions for her parents' and relatives' businesses" }
    ],
    outreachNotes: [
      "2025 Year-in-Review (posted 1 Jan 2026): 50+ new students, 10+ new educators, 30+ student entrepreneurial ventures, 100+ learner-led sessions (incl. peers in Bahrain), community meets in Bangalore & Ernakulam, and KSUM Fab Fest 2025.",
      "Nov 2026 Intake: opened on Vijayadashami for ages 6–17; free demo classes capped at 10/day; closed 1 Nov.",
      "Global Reach & Model: Kochi, Bengaluru, Dubai & Doha (plus Qatar & UAE) sharing one classroom; cohorts of 8 learners per mentor; homeschooling support with structured skills-based curriculum.",
      "Thought-Leadership Reels: steady series through the year on self-directed learning, AI in education, exam pressure & parenting (~half of the 553 posts).",
      "School Recognition Cadence: Student of the Month posted in Jan, Feb, Jul, Aug & Dec; Class Appreciation posts in Mar, May & Sep for punctuality, creativity & kindness."
    ],
    celebrations: [
      { when: "26 Jan", occasion: "Republic Day" },
      { when: "Mar", occasion: "Holi & Eid" },
      { when: "14 Apr", occasion: "Vishu" },
      { when: "May", occasion: "Mother's Day & Eid" },
      { when: "Jun", occasion: "World Environment Day & Islamic New Year" },
      { when: "15 Aug", occasion: "Independence Day" },
      { when: "21 Aug", occasion: "Thiruvona Thaalam (Onam live on YouTube)" },
      { when: "Sep", occasion: "Krishna Janmashtami, Teachers' Day & Ganesh Chaturthi" },
      { when: "Oct", occasion: "Gandhi Jayanti, World Students' Day, Mahanavami, Vijayadashami & Kerala Piravi" },
      { when: "Nov", occasion: "Diwali, National Education Day & Children's Day" },
      { when: "18 Dec", occasion: "Qatar National Day & 'Jolly Together' Virtual Christmas (10:30 AM IST)" },
      { when: "25 Dec", occasion: "Christmas" }
    ]
  }
};
