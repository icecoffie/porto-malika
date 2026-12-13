export interface HighlightProject {
  id: string;
  title: string;
  image: string;
  link: string;
  preview: string;
  status: string;
  tier: "S" | "A";
  tagline: string;
  description: string;

  why: string;
  how: string;
  what: string;
  
  impact: string;
  techStack: string[];
  features: string[];
  
  problem: string;
  solution: string;
  results: {
    metric: string;
    value: string;
  }[];
  timeline: string;
  role: string;
  challenges: string[];
  learnings: string[];
}

export const highlightProjects: HighlightProject[] = [
  {
    id: "kala-event",
    title: "Kala Event",
    image: "/kalaevent.webp",
    link: "https://kalaevent.my.id",
    preview: "https://kalaevent.my.id",
    status: "Startup under Msync",
    tier: "S",
    tagline: "A new way to keep the memories of every event alive",
    description: "Kala Event brings together a virtual photobooth, digital invitations, and a QR powered verified guestbook. Hosts can choose from more than 20 free ready to use themes, while guests join from their phones without waiting for a physical booth.",

    why: "Hosts want to make events memorable and collect guest moments without adding queues, physical booth equipment, or complicated setup.",

    how: "I am building Kala Event under Msync as an integrated event experience, combining QR access, a virtual photobooth, digital invitations, and a guestbook with free themes.",

    what: "An event platform for digital invitations, virtual photo moments, and QR based guestbook entries, with more than 20 free themes.",

    impact: "Kala Event gives hosts and guests a simple way to share and preserve event memories through their phones.",

    techStack: [],

    features: [
      "Virtual photobooth guests can use on their phones",
      "Digital invitations for important occasions",
      "QR based guestbook for verified guest entries",
      "More than 20 free ready to use themes",
      "Guest participation without queues at a physical booth"
    ],

    problem: "Traditional event photo booths can create queues, while invitations and guest messages are often handled across separate tools.",

    solution: "Kala Event combines invitations, a virtual photobooth, and a QR guestbook in one experience that guests can access from their phones.",

    results: [
      { metric: "Ready to Use Themes", value: "20+" },
      { metric: "Event Access", value: "QR Code" },
      { metric: "Photobooth", value: "Virtual" },
      { metric: "Platform", value: "Startup under Msync" }
    ],

    timeline: "Ongoing startup",
    role: "Founder and Product Builder",

    challenges: [
      "Bringing several event experiences together in one platform",
      "Making guest participation simple on mobile devices",
      "Offering flexible themes for different kinds of occasions"
    ],

    learnings: [
      "Event experiences work best when guests can join with minimal friction",
      "A clear product can connect practical event tools with lasting memories",
      "Ready to use themes help hosts personalize an event quickly"
    ]
  },
  {
    id: "cosmic",
    title: "Cosmic Agency",
    image: "/cosmic.webp",
    link: "https://cosmicagency.biz.id",
    preview: "https://cosmicagency.biz.id",
    status: "AI Agency",
    tier: "A",
    tagline: "A creative social media agency built for brands ready to stand out",
    description: "Cosmic Agency is an MVP for a social media creative studio that helps businesses turn ideas into content people want to watch, save, and share. It brings short-form video reels, Instagram carousel design, campaign visuals, and brand-focused creative direction into one focused service.",

    why: "Many businesses know they need to show up consistently on social media, but lack the time, creative direction, or in-house team to keep producing content that feels intentional. Cosmic was created to make high-quality social media support more accessible and collaborative.",

    how: "I shaped Cosmic as a focused agency experience that presents the services clearly, communicates a distinct creative point of view, and gives potential clients an easy path to understand how the agency can support their brand.",

    what: "A social media creative agency offering video reels, Instagram carousels, graphic design, and other digital assets tailored to a brand's voice, audience, and communication goals.",

    impact: "Cosmic turns my experience in design, frontend development, and digital storytelling into a practical creative service for businesses that want a stronger social media presence.",

    techStack: ["Social Media Strategy", "Video Reels", "Instagram Carousels", "Graphic Design", "Content Creation"],

    features: [
      "Short form video reels for social media campaigns",
      "Instagram carousel design for educational and promotional content",
      "Branded visual assets tailored to each client",
      "Creative direction for consistent social media communication",
      "Clear service presentation for potential clients",
      "Flexible content support for growing businesses"
    ],

    problem: "Businesses often struggle to maintain a consistent, recognizable, and engaging presence across social media while focusing on their core operations.",

    solution: "Cosmic provides a focused creative partner that helps plan and produce social media content without requiring businesses to build a full in-house creative team.",

    results: [
      { metric: "Project Type", value: "MVP" },
      { metric: "Creative Services", value: "5+" },
      { metric: "Primary Channel", value: "Social" },
      { metric: "Focus", value: "Brand Growth" }
    ],

    timeline: "MVP development",
    role: "Founder, Creative Director & Product Designer",

    challenges: [
      "Defining a clear agency offer without making the service feel generic",
      "Balancing creative personality with a professional client experience",
      "Designing a flexible content service that works across different industries"
    ],

    learnings: [
      "A strong creative service starts with a clear point of view",
      "Good social content needs both visual craft and strategic intent",
      "An MVP is useful when it makes the value easy to understand"
    ]
  },
  {
    id: "safe-route",
    title: "Safe Route",
    image: "/saferoute.webp",
    link: "https://github.com/icecoffie/safe-route",
    preview: "https://saferoutebymata.web.id",
    status: "Hackathon Project",
    tier: "S",
    tagline: "Real time safety map that routes you away from crime, riots, and danger",
    description: "Safe Route is a React Native mobile app that maps real time risk levels across streets and neighborhoods. It routes users away from muggers, riots, and criminal hotspots and fires an SOS via WhatsApp and Telegram the moment danger strikes.",

    why: "Street crime in Indonesian cities is unpredictable and underreported. Existing maps only care about speed, not safety. Our team at MATA wanted an app that actively protects people before something bad happens, not after.",

    how: "Built with React Native for cross platform mobile. Integrated crowd sourced incident reporting and real time risk scoring. The SOS button sends your live location and a distress message instantly to pre set emergency contacts via WhatsApp and Telegram APIs, with zero setup needed mid crisis.",

    what: "A safety navigation app that shows street level risk tiers in real time, suggests safer alternative routes, and lets you send an emergency SOS to trusted contacts with one tap all without needing to type anything when you're in danger.",

    impact: "Won 2nd Place at Hackathon 2026 (Innovating Beyond The Code). Judged against 50+ teams. Built and shipped end-to-end within the hackathon window by Team MATA.",

    techStack: ["React Native", "Node.js", "Google Maps API", "WhatsApp API", "Telegram Bot API", "Firebase"],

    features: [
      "Real time road risk level visualization on map",
      "Safer alternative route suggestions",
      "One tap SOS button no typing required",
      "Instant location sharing via WhatsApp & Telegram",
      "Crowd sourced incident reporting",
      "Emergency contact management",
      "Offline mode for last known risk data",
      "Night time safety alerts"
    ],

    problem: "People navigating unfamiliar or dangerous areas have no way to know if a street is currently risky until it is too late. Standard maps prioritize speed, not safety.",

    solution: "Built a mobile first safety layer on top of maps that aggregates real time incident data and gives users a one tap emergency broadcast when they feel threatened.",

    results: [
      { metric: "Hackathon Placement", value: "2nd Place" },
      { metric: "Teams Competed", value: "50+" },
      { metric: "SOS Response Time", value: "< 2s" },
      { metric: "Risk Zones Mapped", value: "Real-time" }
    ],

    timeline: "48 hours (Hackathon)",
    role: "Lead Developer & UI/UX Designer — Team MATA (Malika, Aisyah, Tohari, Ali)",

    challenges: [
      "Aggregating real time crime data with low latency",
      "Ensuring SOS delivery when internet is slow or spotty",
      "Designing a UI that works under stress with one thumb",
      "Shipping a full working app within 48 hours"
    ],

    learnings: [
      "Safety UX must be idiot proof complexity costs lives",
      "WhatsApp API is more reliable than SMS in Indonesian networks",
      "Hackathon pressure is the best product design accelerator",
      "Real problems motivate teams far more than fake ones"
    ]
  },
  {
    id: "skale-orbit",
    title: "Skale Orbit",
    image: "/skaleorbit.webp",
    link: "https://github.com/icecoffie/skaleorbit",
    preview: "https://skaleorbit.vercel.app",
    status: "Live Product",
    tier: "S",
    tagline: "real time learning platform with video calls and screen sharing",
    description: "A complete learning infrastructure built for Skale Academy. This platform handles live mentoring sessions without depending on third party tools.",
    
    why: "I run Skale Academy and needed a reliable WebRTC platform for 1 on 1 mentoring sessions. Existing tools had usage limits, were expensive, and didn't give us control over the learning experience. I wanted something private, unlimited, and easier for students to learn with so I built it myself.",
    
    how: "Built with WebRTC for peer to peer video connections, Socket.io for real time signaling, and React for the interface. The backend handles session scheduling, recording storage, and user management. Everything runs on our own infrastructure for complete privacy and no limits.",
    
    what: "A full featured video learning platform that powers all mentoring sessions at Skale Academy. Students and mentors can connect instantly, share screens, collaborate on code, and review past sessions all without third-party limitations.",
    
    impact: "Powers 100+ mentoring sessions monthly at Skale Academy. Reduced platform costs by 80% compared to third party solutions.",
    
    techStack: ["React", "WebRTC", "Node.js", "Socket.io", "PostgreSQL", "Redis"],
    
    features: [
      "real time video conferencing with screen sharing",
      "Session recording and playback",
      "Interactive whiteboard for live collaboration",
      "Automated session scheduling and reminders",
      "Built in code editor for technical mentoring",
      "Chat and file sharing during sessions"
    ],
    
    problem: "Skale Academy needed a reliable platform for online mentoring, but existing solutions were expensive and lacked the features we needed for technical education.",
    
    solution: "Built a custom WebRTC based platform that gives us full control over the learning experience while keeping costs low.",
    
    results: [
      { metric: "Monthly Sessions", value: "100+" },
      { metric: "Cost Reduction", value: "80%" },
      { metric: "Uptime", value: "99.8%" },
      { metric: "User Satisfaction", value: "4.8/5" }
    ],
    
    timeline: "3 months",
    role: "Fullstack Developer & Product Designer",
    
    challenges: [
      "Handling WebRTC connection failures and network issues",
      "Optimizing video quality for different bandwidth conditions",
      "Building a reliable session recording system",
      "Managing real time state across multiple users"
    ],
    
    learnings: [
      "WebRTC is powerful but requires careful error handling",
      "real time features need extensive testing across network conditions",
      "User experience matters more than technical complexity",
      "Building your own tools gives you control but requires maintenance"
    ]
  },
  {
    id: "matrix-sync-tech",
    title: "Matrix Sync Tech",
    image: "/msync.webp",
    link: "https://github.com/icecoffie/msync-tech",
    preview: "https://msync.web.id",
    status: "Live Product",
    tier: "S",
    tagline: "Official tech service company website",
    description: "The official website for Matrix Sync Tech showcases comprehensive technology services and solutions tailored for businesses.",
    
    why: "Every tech company needs a professional online presence that builds trust and clearly communicates their value. Generic templates don't cut it clients need to see expertise and professionalism from the first click.",
    
    how: "Built with Next.js for lightning-fast performance and SEO optimization, styled with Tailwind CSS for modern responsive design, and deployed on VPS for 99.9% uptime and global CDN delivery.",
    
    what: "A high performance company website that showcases Matrix Sync Tech's services, builds credibility, and converts visitors into clients through clear messaging and professional design.",
    
    impact: "Increased client inquiries by 200% in the first 3 months after launch.",
    
    techStack: ["Next.js", "Tailwind CSS", "Vercel", "TypeScript"],
    
    features: [
      "Responsive design for all devices",
      "SEO optimized pages",
      "Service showcase sections",
      "Client portfolio",
      "Contact form with validation",
      "Fast page loading with automatic image optimization"
    ],
    
    problem: "Matrix Sync Tech needed a professional website that would showcase their services and build trust with potential clients.",
    
    solution: "Built a custom Next.js website with modern design, SEO optimization, and fast performance.",
    
    results: [
      { metric: "Client Inquiries", value: "+400%" },
      { metric: "Page Load Time", value: "< 1s" },
      { metric: "SEO Score", value: "95/100" },
      { metric: "Mobile Traffic", value: "+150%" }
    ],
    
    timeline: "6 weeks",
    role: "Fullstack Developer & UI Designer",
    
    challenges: [
      "Balancing visual design with performance",
      "Optimizing for SEO while maintaining design flexibility",
      "Ensuring consistent design across all pages",
      "Making the site easily updatable for future changes"
    ],
    
    learnings: [
      "Performance is a feature, not an afterthought",
      "Good SEO drives organic traffic significantly",
      "Mobile first design is essential for modern users",
      "Clean, clear messaging converts better than complex designs"
    ]
  },
    {
    id: "skale-app",
    title: "Skale App",
    image: "/skaleapp.webp",
    link: "https://github.com/icecoffie/skale-academy",
    preview: "https://skale.web.id",
    status: "Live Product",
    tier: "S",
    tagline: "Learning platform offering courses for tech enthusiasts",
    description: "A comprehensive educational platform that provides structured courses and learning resources for technology enthusiasts at all skill levels.",
    
    why: "Quality tech education should be accessible to everyone, not just those who can afford expensive bootcamps. Learners need structured courses combined with hands on practice.",
    
    how: "Developed with Next.js for optimal performance, integrated Stripe for secure payments, PostgreSQL for course and user management, and built interactive coding environments for practical learning.",
    
    what: "An online learning platform offering comprehensive tech courses with practical projects, helping students develop real-world skills at an affordable price.",
    
    impact: "Helped 200+ students learn new skills and advance their careers.",
    
    techStack: ["Next.js", "React", "Node.js", "PostgreSQL", "Stripe"],
    
    features: [
      "Structured course curriculum",
      "Hands-on projects and assignments",
      "Progress tracking and completion certificates",
      "Secure payment integration",
      "User profiles and dashboards",
      "Discussion forums for learners"
    ],
    
    problem: "Tech enthusiasts needed affordable, structured learning resources that combined theory with practical projects.",
    
    solution: "Built a comprehensive learning platform with structured courses, practical projects, and payment integration.",
    
    results: [
      { metric: "Students Enrolled", value: "200+" },
      { metric: "Courses Completed", value: "500+" },
      { metric: "Satisfaction Rate", value: "4.6/5" },
      { metric: "Completion Rate", value: "75%" }
    ],
    
    timeline: "4 months",
    role: "Fullstack Developer, Product Designer & Founder",
    
    challenges: [
      "Creating engaging course content",
      "Building interactive coding environments",
      "Ensuring smooth payment processing",
      "Managing user progress and motivation"
    ],
    
    learnings: [
      "Education platforms need both content and community",
      "Students learn best with practical, project based work",
      "Motivation and accountability are key to completion",
      "Affordability doesn't mean sacrificing quality"
    ]
  },
  {
    id: "orbit-awards",
    title: "Orbit Awards",
    image: "/orbitawards.webp",
    link: "https://github.com/icecoffie/orbit-awards",
    preview: "https://orbitawards.matrixsync.app",
    status: "Live Product",
    tier: "S",
    tagline: "Platform to showcase and nominate tech projects and talents",
    description: "A comprehensive platform designed to recognize and celebrate outstanding projects and talented individuals within the technology industry.",
    
    why: "The tech community needed a dedicated platform to recognize and celebrate outstanding projects and talented individuals. Recognition drives motivation and helps great work get the visibility it deserves.",
    
    how: "Developed with React and Node.js for the full stack application, MongoDB for storing nominations and votes, and Tailwind CSS for a modern, responsive interface.",
    
    what: "A showcase platform where tech professionals can nominate and vote for the best projects and talents in the industry, fostering community recognition.",
    
    impact: "Helped 500+ projects get recognized and nominated.",
    
    techStack: ["React", "Node.js", "MongoDB", "Tailwind CSS"],
    
    features: [
      "Project nomination system",
      "Voting and rating functionality",
      "Profile management for participants",
      "Showcase gallery for top projects",
      "Nomination categories",
      "Leaderboards and statistics"
    ],
    
    problem: "The tech community didn't have a centralized platform to recognize and celebrate outstanding projects and talented individuals.",
    
    solution: "Created a nomination and voting platform that allows the community to showcase and celebrate great work.",
    
    results: [
      { metric: "Projects Nominated", value: "500+" },
      { metric: "Active Users", value: "1,000+" },
      { metric: "Votes Cast", value: "5,000+" },
      { metric: "Community Reach", value: "10,000+" }
    ],
    
    timeline: "3 months",
    role: "Fullstack Developer & Product Designer",
    
    challenges: [
      "Building a fair and transparent voting system",
      "Handling large numbers of concurrent users during voting periods",
      "Creating an intuitive nomination process",
      "Ensuring the platform scales with growth"
    ],
    
    learnings: [
      "Community driven platforms need clear guidelines",
      "Fairness is more important than complexity",
      "User engagement drives platform success",
      "Scaling considerations should be part of initial design"
    ]
  },
  {
    id: "worcket",
    title: "Worcket",
    image: "/worcket.webp",
    link: "https://github.com/icecoffie/worcket",
    preview: "https://worcket.vercel.app",
    status: "In Development",
    tier: "S",
    tagline: "Job platform with AI powered resume optimization",
    description: "A job aggregator that pulls opportunities from multiple sources, combined with an AI tool that helps candidates pass ATS screening systems.",
    
    why: "After mentoring dozens of students, I noticed the problem wasn't their skills but how they presented them. Job applications were getting rejected by automated systems before humans even saw them.",
    
    how: "Built a custom API that aggregates jobs from multiple sources, then added an AI layer using OpenAI to analyze resumes against job descriptions. The system identifies missing keywords, suggests improvements, and scores ATS compatibility.",
    
    what: "A two sided platform that helps job seekers find opportunities and optimize their applications. The AI analyzes resumes, suggests improvements, and shows exactly what ATS systems are looking for.",
    
    impact: "Aggregates 10,000+ tech jobs daily. Users who optimized their resumes saw 3x better callback rates.",
    
    techStack: ["Next.js", "Python", "FastAPI", "OpenAI API", "Redis", "PostgreSQL", "Tailwind CSS"],
    
    features: [
      "Multi source job aggregation with custom API",
      "AI powered resume analysis and optimization",
      "ATS compatibility scoring",
      "Keyword extraction and matching",
      "Application tracking dashboard",
      "Job alert notifications"
    ],
    
    problem: "Talented developers were getting rejected by automated screening systems before recruiters could see their applications.",
    
    solution: "Built a platform that aggregates jobs and uses AI to help candidates optimize their resumes for ATS systems.",
    
    results: [
      { metric: "Jobs Aggregated", value: "10,000+" },
      { metric: "Callback Rate Improvement", value: "3x" },
      { metric: "Active Users", value: "200+" },
      { metric: "Resume Optimizations", value: "500+" }
    ],
    
    timeline: "4 months (ongoing)",
    role: "Full stack Developer & Product Designer",
    
    challenges: [
      "Building reliable job aggregation across different APIs",
      "Training AI to understand ATS requirements",
      "Balancing automation with human readability",
      "Handling rate limits from job board APIs"
    ],
    
    learnings: [
      "ATS systems are more predictable than they seem",
      "Good data aggregation is harder than it looks",
      "Users need guidance, not just tools",
      "AI works best when combined with human judgment"
    ]
  },
];

