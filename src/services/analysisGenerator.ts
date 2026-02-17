/**
 * Analysis Generator Service
 * Generates checklists, plans, and questions based on extracted skills
 */

import { ExtractedSkills } from './skillExtraction'

export interface ChecklistItem {
  text: string
  checked: boolean
}

export interface RoundChecklist {
  round: string
  items: ChecklistItem[]
}

export interface DayPlan {
  day: number
  title: string
  tasks: string[]
}

export interface AnalysisOutput {
  checklists: RoundChecklist[]
  plan: DayPlan[]
  questions: string[]
}

export function generateChecklists(skills: ExtractedSkills): RoundChecklist[] {
  const hasDSA = skills.coreCS.some(s => s.toLowerCase().includes('dsa') || s.toLowerCase().includes('data structure'))
  const hasWeb = skills.web.length > 0
  const hasData = skills.data.length > 0
  const hasCloud = skills.cloud.length > 0
  const hasTesting = skills.testing.length > 0
  const hasOther = skills.other.length > 0

  const checklists: RoundChecklist[] = [
    {
      round: 'Round 1: Aptitude / Basics',
      items: [
        { text: 'Review basic mathematics and logical reasoning', checked: false },
        { text: 'Practice quantitative aptitude problems', checked: false },
        { text: 'Prepare for verbal reasoning questions', checked: false },
        { text: 'Review company background and values', checked: false },
        { text: 'Practice time management for aptitude tests', checked: false },
        { text: 'Review basic computer science fundamentals', checked: false },
        { text: hasOther ? 'Practice communication clarity (concise explanations)' : 'Prepare for general knowledge questions', checked: false },
        { text: 'Practice mock aptitude tests', checked: false },
      ],
    },
    {
      round: 'Round 2: DSA + Core CS',
      items: [
        { text: hasDSA ? 'Practice DSA problems (Arrays, Strings, Linked Lists)' : 'Learn basic DSA concepts', checked: false },
        { text: hasDSA ? 'Solve problems on Trees, Graphs, Dynamic Programming' : 'Practice problem-solving patterns', checked: false },
        { text: 'Review OOP concepts and design patterns', checked: false },
        { text: 'Prepare for DBMS questions (ACID, Normalization, Indexing)', checked: false },
        { text: 'Review OS concepts (Processes, Threads, Memory Management)', checked: false },
        { text: 'Study Computer Networks fundamentals', checked: false },
        { text: hasDSA ? 'Practice coding on platforms (LeetCode, HackerRank)' : 'Practice basic coding problems', checked: false },
        { text: 'Prepare for time and space complexity questions', checked: false },
      ],
    },
    {
      round: 'Round 3: Tech Interview (Projects + Stack)',
      items: [
        { text: hasWeb ? 'Prepare React/Next.js project explanations' : 'Prepare project deep-dive explanations', checked: false },
        { text: hasWeb ? 'Review REST API and GraphQL concepts' : 'Review API design principles', checked: false },
        { text: hasData ? 'Prepare database design and query optimization answers' : 'Review database fundamentals', checked: false },
        { text: hasCloud ? 'Prepare AWS/Azure/GCP architecture explanations' : 'Review system design basics', checked: false },
        { text: hasTesting ? 'Prepare testing strategy and framework explanations' : 'Review testing fundamentals', checked: false },
        { text: 'Prepare for system design questions (scalability, performance)', checked: false },
        { text: 'Review version control (Git) and collaboration workflows', checked: false },
        { text: 'Prepare for debugging and problem-solving scenarios', checked: false },
      ],
    },
    {
      round: 'Round 4: Managerial / HR',
      items: [
        { text: 'Prepare "Tell me about yourself" answer', checked: false },
        { text: 'Prepare STAR method examples for behavioral questions', checked: false },
        { text: 'Research company culture and recent news', checked: false },
        { text: 'Prepare questions to ask the interviewer', checked: false },
        { text: 'Review your resume and be ready to explain any point', checked: false },
        { text: 'Prepare for salary negotiation (if applicable)', checked: false },
        { text: 'Practice explaining your career goals and aspirations', checked: false },
        { text: 'Prepare for "Why should we hire you?" question', checked: false },
      ],
    },
  ]

  return checklists
}

export function generatePlan(skills: ExtractedSkills): DayPlan[] {
  const hasDSA = skills.coreCS.some(s => s.toLowerCase().includes('dsa') || s.toLowerCase().includes('data structure'))
  const hasWeb = skills.web.length > 0
  const hasData = skills.data.length > 0
  const hasCloud = skills.cloud.length > 0
  const hasOther = skills.other.length > 0

  const plan: DayPlan[] = [
    {
      day: 1,
      title: 'Basics + Core CS',
      tasks: [
        'Review OOP concepts and principles',
        'Study DBMS fundamentals (ACID, Normalization)',
        'Review OS concepts (Processes, Memory Management)',
        'Practice basic Computer Networks concepts',
        hasWeb ? 'Review web fundamentals (HTTP, REST basics)' : 'Review software engineering basics',
      ],
    },
    {
      day: 2,
      title: 'Core CS Deep Dive',
      tasks: [
        'Deep dive into DBMS (Indexing, Query Optimization)',
        'Study OS advanced topics (Scheduling, Deadlocks)',
        'Review Network protocols (TCP/IP, HTTP/HTTPS)',
        'Practice system design basics',
        'Review data structures fundamentals',
      ],
    },
    {
      day: 3,
      title: 'DSA + Coding Practice',
      tasks: [
        hasDSA ? 'Solve Arrays and Strings problems' : 'Learn basic array and string operations',
        hasDSA ? 'Practice Linked Lists and Trees' : 'Practice basic data structures',
        hasDSA ? 'Work on Dynamic Programming problems' : 'Learn problem-solving patterns',
        'Practice coding on LeetCode/HackerRank',
        'Review time and space complexity analysis',
      ],
    },
    {
      day: 4,
      title: 'Advanced DSA + Problem Solving',
      tasks: [
        hasDSA ? 'Solve Graph algorithms problems' : 'Practice more coding problems',
        hasDSA ? 'Work on Greedy and Backtracking problems' : 'Learn advanced problem-solving',
        'Practice mock coding interviews',
        'Review common coding patterns',
        'Time yourself solving problems',
      ],
    },
    {
      day: 5,
      title: 'Project + Resume Alignment',
      tasks: [
        hasWeb ? 'Review React/Next.js projects and prepare explanations' : 'Review your projects and prepare explanations',
        hasData ? 'Prepare database design explanations' : 'Prepare project architecture explanations',
        hasCloud ? 'Review cloud deployment and architecture' : 'Review deployment strategies',
        'Align resume points with job requirements',
        'Prepare project deep-dive presentations',
      ],
    },
    {
      day: 6,
      title: 'Mock Interview Questions',
      tasks: [
        'Practice common interview questions',
        hasWeb ? 'Prepare React/JavaScript specific questions' : 'Prepare technology-specific questions',
        hasData ? 'Practice SQL query optimization questions' : 'Practice database questions',
        'Practice system design scenarios',
        hasOther ? 'Practice communication: explain solutions in 2–3 minutes' : 'Review behavioral interview questions',
      ],
    },
    {
      day: 7,
      title: 'Revision + Weak Areas',
      tasks: [
        'Revise all core CS concepts',
        'Review weak areas identified during practice',
        'Practice mock interviews',
        'Revise project explanations',
        'Final preparation and confidence building',
      ],
    },
  ]

  return plan
}

export function generateQuestions(skills: ExtractedSkills): string[] {
  const questions: string[] = []
  const hasDSA = skills.coreCS.some(s => s.toLowerCase().includes('dsa') || s.toLowerCase().includes('data structure'))
  const hasWeb = skills.web.length > 0
  const hasData = skills.data.length > 0
  const hasCloud = skills.cloud.length > 0
  const hasTesting = skills.testing.length > 0
  const hasOther = skills.other.length > 0

  // DSA Questions
  if (hasDSA) {
    questions.push('How would you optimize search in sorted data? Explain time complexity.')
    questions.push('Explain the difference between BFS and DFS. When would you use each?')
    questions.push('How would you implement a hash table? What are collision resolution strategies?')
  } else {
    questions.push('Explain time and space complexity. Give examples of O(n) and O(n²) algorithms.')
    questions.push('What are the basic data structures? Explain arrays vs linked lists.')
  }

  // Database Questions
  if (hasData) {
    questions.push('Explain indexing in databases. When does it help and when might it hurt performance?')
    questions.push('What is normalization? Explain 1NF, 2NF, and 3NF with examples.')
    questions.push('How would you optimize a slow SQL query?')
  } else {
    questions.push('Explain ACID properties in database transactions.')
    questions.push('What is the difference between SQL and NoSQL databases?')
  }

  // Web Questions
  if (hasWeb) {
    const hasReact = skills.web.some(s => s.toLowerCase().includes('react'))
    if (hasReact) {
      questions.push('Explain React state management options. When would you use Context vs Redux?')
      questions.push('What is the Virtual DOM? How does React optimize re-renders?')
    }
    questions.push('Explain REST API principles. What makes an API RESTful?')
    questions.push('What is the difference between HTTP and HTTPS? How does SSL/TLS work?')
  }

  // Cloud/DevOps Questions
  if (hasCloud) {
    questions.push('Explain microservices architecture. What are the benefits and challenges?')
    questions.push('How would you design a scalable system to handle millions of requests?')
    questions.push('Explain containerization. What is the difference between Docker and Kubernetes?')
  }

  // Testing Questions
  if (hasTesting) {
    questions.push('Explain different types of testing (unit, integration, e2e). When would you use each?')
    questions.push('How would you test a REST API? What tools would you use?')
  }

  // OOP Questions
  questions.push('Explain OOP principles (Encapsulation, Inheritance, Polymorphism, Abstraction).')
  questions.push('What is the difference between abstract classes and interfaces?')

  // System Design
  questions.push('How would you design a URL shortener like bit.ly?')

  if (hasOther) {
    questions.push('Walk me through one of your projects: what you built, your decisions, and what you would improve.')
    questions.push('Explain a complex concept you know in simple terms. How do you ensure clarity?')
  }

  // Ensure we have exactly 10 questions
  return questions.slice(0, 10)
}

export function generateAnalysis(skills: ExtractedSkills): AnalysisOutput {
  return {
    checklists: generateChecklists(skills),
    plan: generatePlan(skills),
    questions: generateQuestions(skills),
  }
}
