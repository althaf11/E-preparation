export const statsData = {
  totalTests: 284,
  totalAttempts: 18_430,
  activeUsers: 3_712,
  mostAttemptedTest: "GATE CSE Mock 2024",
};

export const attemptsByCollege = [
  { college: "IIT Delhi", attempts: 2840 },
  { college: "NIT Trichy", attempts: 2310 },
  { college: "BITS Pilani", attempts: 1980 },
  { college: "VIT Vellore", attempts: 1750 },
  { college: "SRM Chennai", attempts: 1540 },
  { college: "IIIT Hyd", attempts: 1320 },
  { college: "Amrita", attempts: 1100 },
  { college: "Manipal", attempts: 980 },
];

export const attemptsByBranch = [
  { name: "CSE", value: 7200, color: "#3366ff" },
  { name: "ECE", value: 4100, color: "#a78bfa" },
  { name: "ME", value: 2800, color: "#34d399" },
  { name: "EEE", value: 1930, color: "#fb923c" },
  { name: "Civil", value: 1400, color: "#f472b6" },
  { name: "Other", value: 1000, color: "#60a5fa" },
];

export const attemptsOverTime = [
  { month: "Jan", attempts: 1200 },
  { month: "Feb", attempts: 1800 },
  { month: "Mar", attempts: 2400 },
  { month: "Apr", attempts: 2100 },
  { month: "May", attempts: 3200 },
  { month: "Jun", attempts: 2800 },
  { month: "Jul", attempts: 3600 },
  { month: "Aug", attempts: 4100 },
  { month: "Sep", attempts: 3900 },
  { month: "Oct", attempts: 4800 },
  { month: "Nov", attempts: 5200 },
  { month: "Dec", attempts: 4900 },
];

export const testsData = [
  { id: 1, name: "GATE CSE Mock 2024", sector: "Engineering", subject: "Computer Science", topic: "Algorithms", difficulty: "Hard", attempts: 4200 },
  { id: 2, name: "UPSC Prelims GS1", sector: "Civil Services", subject: "History", topic: "Modern India", difficulty: "Medium", attempts: 3100 },
  { id: 3, name: "JEE Advanced Physics", sector: "Engineering", subject: "Physics", topic: "Mechanics", difficulty: "Hard", attempts: 2800 },
  { id: 4, name: "SSC CGL Reasoning", sector: "Banking & SSC", subject: "Reasoning", topic: "Logical", difficulty: "Medium", attempts: 2500 },
  { id: 5, name: "IBPS PO Quant", sector: "Banking & SSC", subject: "Mathematics", topic: "Arithmetic", difficulty: "Easy", attempts: 2100 },
  { id: 6, name: "CAT DILR Set A", sector: "MBA", subject: "Data Interpretation", topic: "Tables", difficulty: "Hard", attempts: 1900 },
  { id: 7, name: "NEET Biology Mock", sector: "Medical", subject: "Biology", topic: "Genetics", difficulty: "Medium", attempts: 1700 },
  { id: 8, name: "RRB NTPC General", sector: "Railways", subject: "General Awareness", topic: "Current Affairs", difficulty: "Easy", attempts: 1500 },
  { id: 9, name: "SBI PO English", sector: "Banking & SSC", subject: "English", topic: "Reading Comprehension", difficulty: "Medium", attempts: 1300 },
  { id: 10, name: "GATE ECE Signals", sector: "Engineering", subject: "Electronics", topic: "Signal Processing", difficulty: "Hard", attempts: 1100 },
  { id: 11, name: "CLAT Legal Reasoning", sector: "Law", subject: "Legal Aptitude", topic: "Constitutional Law", difficulty: "Medium", attempts: 900 },
  { id: 12, name: "XAT Decision Making", sector: "MBA", subject: "Decision Making", topic: "Case Analysis", difficulty: "Hard", attempts: 750 },
];

export const analyticsData = {
  mostAttempted: [
    { name: "GATE CSE Mock 2024", attempts: 4200, avgScore: 72, completionRate: 88 },
    { name: "UPSC Prelims GS1", attempts: 3100, avgScore: 65, completionRate: 79 },
    { name: "JEE Advanced Physics", attempts: 2800, avgScore: 58, completionRate: 83 },
    { name: "SSC CGL Reasoning", attempts: 2500, avgScore: 76, completionRate: 91 },
    { name: "IBPS PO Quant", attempts: 2100, avgScore: 69, completionRate: 85 },
  ],
  completionRates: [
    { month: "Aug", rate: 78 },
    { month: "Sep", rate: 81 },
    { month: "Oct", rate: 83 },
    { month: "Nov", rate: 86 },
    { month: "Dec", rate: 84 },
    { month: "Jan", rate: 88 },
  ],
  avgScores: [
    { month: "Aug", score: 62 },
    { month: "Sep", score: 65 },
    { month: "Oct", score: 67 },
    { month: "Nov", score: 70 },
    { month: "Dec", score: 68 },
    { month: "Jan", score: 72 },
  ],
  collegeWise: [
    { college: "IIT Delhi", attempts: 2840, avgScore: 79 },
    { college: "NIT Trichy", attempts: 2310, avgScore: 74 },
    { college: "BITS Pilani", attempts: 1980, avgScore: 76 },
    { college: "VIT Vellore", attempts: 1750, avgScore: 68 },
    { college: "SRM Chennai", attempts: 1540, avgScore: 65 },
  ],
};

export const sectors = ["Engineering", "Civil Services", "Banking & SSC", "MBA", "Medical", "Railways", "Law"];
export const subjects = ["Computer Science", "Physics", "Mathematics", "Chemistry", "Biology", "History", "Geography", "Reasoning", "English", "Economics", "Data Interpretation", "Legal Aptitude", "Electronics", "General Awareness", "Decision Making"];
export const difficulties = ["Easy", "Medium", "Hard"];
export const categories = ["Mock Test", "Sectional Test", "Previous Year", "Topic-wise", "Speed Test", "Custom"];
