import { Question, Internship } from '../types';

export const questionBank: Question[] = [
  // Product Strategy Questions
  { id: 1, question: "What is the primary goal of product-market fit?", options: ["Maximize revenue", "Satisfy market demand with the right product", "Increase marketing spend", "Reduce development costs"], correctAnswer: 1, difficulty: 'intermediate', skill: 'product-strategy' },
  { id: 2, question: "Which framework is commonly used for prioritizing features?", options: ["SWOT Analysis", "MoSCoW Method", "5 Forces Model", "BCG Matrix"], correctAnswer: 1, difficulty: 'beginner', skill: 'product-strategy' },
  { id: 3, question: "What does MVP stand for in product management?", options: ["Most Valuable Player", "Minimum Viable Product", "Maximum Value Proposition", "Market Validation Process"], correctAnswer: 1, difficulty: 'beginner', skill: 'product-strategy' },
  { id: 4, question: "What is the main purpose of user personas?", options: ["Increase sales", "Understand target users", "Reduce costs", "Speed up development"], correctAnswer: 1, difficulty: 'intermediate', skill: 'user-research' },
  { id: 5, question: "Which metric best measures user engagement?", options: ["Revenue", "Daily Active Users", "Number of features", "Development speed"], correctAnswer: 1, difficulty: 'intermediate', skill: 'analytics' },

  // Data Analysis Questions
  { id: 6, question: "What is A/B testing used for?", options: ["Bug fixing", "Comparing two versions", "Database optimization", "Code review"], correctAnswer: 1, difficulty: 'intermediate', skill: 'analytics' },
  { id: 7, question: "What does CTR stand for?", options: ["Customer Total Revenue", "Click Through Rate", "Cost To Retain", "Customer Turnover Ratio"], correctAnswer: 1, difficulty: 'beginner', skill: 'analytics' },
  { id: 8, question: "Which is a key metric for SaaS products?", options: ["Page views", "Monthly Recurring Revenue", "Code commits", "Server uptime"], correctAnswer: 1, difficulty: 'intermediate', skill: 'analytics' },
  { id: 9, question: "What is cohort analysis used for?", options: ["Code analysis", "User behavior over time", "Server performance", "Budget planning"], correctAnswer: 1, difficulty: 'expert', skill: 'analytics' },
  { id: 10, question: "What does CAC represent?", options: ["Customer Acquisition Cost", "Customer Annual Contract", "Content Access Control", "Customer Account Creation"], correctAnswer: 0, difficulty: 'intermediate', skill: 'analytics' },

  // User Experience Questions
  { id: 11, question: "What is the primary goal of UX design?", options: ["Make it look pretty", "Improve user satisfaction", "Reduce development time", "Increase revenue"], correctAnswer: 1, difficulty: 'beginner', skill: 'ux-design' },
  { id: 12, question: "What is a user journey map?", options: ["App navigation", "Visual representation of user experience", "Database schema", "API documentation"], correctAnswer: 1, difficulty: 'intermediate', skill: 'ux-design' },
  { id: 13, question: "What does Information Architecture refer to?", options: ["Server setup", "Organizing content and features", "Database design", "Code structure"], correctAnswer: 1, difficulty: 'intermediate', skill: 'ux-design' },
  { id: 14, question: "What is the purpose of wireframing?", options: ["Final design", "Layout structure planning", "Database design", "Testing"], correctAnswer: 1, difficulty: 'beginner', skill: 'ux-design' },
  { id: 15, question: "What is usability testing?", options: ["Code testing", "Testing with real users", "Performance testing", "Security testing"], correctAnswer: 1, difficulty: 'intermediate', skill: 'ux-design' },

  // Market Research Questions
  { id: 16, question: "What is market segmentation?", options: ["Dividing code into modules", "Dividing market into groups", "Pricing strategy", "Sales process"], correctAnswer: 1, difficulty: 'beginner', skill: 'market-research' },
  { id: 17, question: "What is a competitive analysis?", options: ["Code review", "Studying competitors", "Financial analysis", "User testing"], correctAnswer: 1, difficulty: 'beginner', skill: 'market-research' },
  { id: 18, question: "What does TAM stand for?", options: ["Technical Account Manager", "Total Addressable Market", "Time to Market", "Target Audience Metric"], correctAnswer: 1, difficulty: 'intermediate', skill: 'market-research' },
  { id: 19, question: "What is customer validation?", options: ["Code validation", "Confirming customer needs", "Data validation", "Security check"], correctAnswer: 1, difficulty: 'intermediate', skill: 'market-research' },
  { id: 20, question: "What is the purpose of SWOT analysis?", options: ["Code analysis", "Strategic planning", "Database design", "User testing"], correctAnswer: 1, difficulty: 'intermediate', skill: 'market-research' },

  // Project Management Questions
  { id: 21, question: "What is Agile methodology?", options: ["Database approach", "Iterative development approach", "Testing method", "Design process"], correctAnswer: 1, difficulty: 'beginner', skill: 'project-management' },
  { id: 22, question: "What is a product backlog?", options: ["Bug list", "List of features to develop", "User complaints", "Technical debt"], correctAnswer: 1, difficulty: 'intermediate', skill: 'project-management' },
  { id: 23, question: "What is the role of a Scrum Master?", options: ["Code reviewer", "Facilitate Agile processes", "Database admin", "UI designer"], correctAnswer: 1, difficulty: 'intermediate', skill: 'project-management' },
  { id: 24, question: "What is a sprint in Agile?", options: ["Fast coding", "Time-boxed iteration", "Quick meeting", "Rapid testing"], correctAnswer: 1, difficulty: 'beginner', skill: 'project-management' },
  { id: 25, question: "What is technical debt?", options: ["Money owed", "Code quality issues", "Server costs", "User complaints"], correctAnswer: 1, difficulty: 'expert', skill: 'project-management' },

  // Communication Questions
  { id: 26, question: "What is stakeholder management?", options: ["Stock management", "Managing project stakeholders", "Database management", "Code management"], correctAnswer: 1, difficulty: 'intermediate', skill: 'communication' },
  { id: 27, question: "What is the purpose of a product roadmap?", options: ["Code structure", "Strategic product direction", "Database schema", "Test plan"], correctAnswer: 1, difficulty: 'intermediate', skill: 'communication' },
  { id: 28, question: "What is cross-functional collaboration?", options: ["Database joins", "Working across departments", "Code sharing", "Server clustering"], correctAnswer: 1, difficulty: 'beginner', skill: 'communication' },
  { id: 29, question: "What is user story mapping?", options: ["Location tracking", "Visualizing user journey", "Database mapping", "Code documentation"], correctAnswer: 1, difficulty: 'intermediate', skill: 'communication' },
  { id: 30, question: "What is the purpose of product documentation?", options: ["Legal requirement", "Knowledge sharing", "Code comments", "Database backup"], correctAnswer: 1, difficulty: 'beginner', skill: 'communication' },

  // Business Strategy Questions
  { id: 31, question: "What is product positioning?", options: ["Physical location", "How product is perceived", "Database position", "Code placement"], correctAnswer: 1, difficulty: 'intermediate', skill: 'business-strategy' },
  { id: 32, question: "What is customer lifetime value?", options: ["Product lifespan", "Total customer worth", "Support time", "Development time"], correctAnswer: 1, difficulty: 'intermediate', skill: 'business-strategy' },
  { id: 33, question: "What is market penetration?", options: ["Security breach", "Market share capture", "Database access", "Code injection"], correctAnswer: 1, difficulty: 'intermediate', skill: 'business-strategy' },
  { id: 34, question: "What is product differentiation?", options: ["Code branching", "Making product unique", "Database separation", "User segmentation"], correctAnswer: 1, difficulty: 'intermediate', skill: 'business-strategy' },
  { id: 35, question: "What is go-to-market strategy?", options: ["Shopping process", "Product launch plan", "Database migration", "Code deployment"], correctAnswer: 1, difficulty: 'expert', skill: 'business-strategy' },

  // Technology Questions
  { id: 36, question: "What is an API?", options: ["Application Programming Interface", "Advanced Product Integration", "Automated Process Implementation", "Application Performance Indicator"], correctAnswer: 0, difficulty: 'beginner', skill: 'technology' },
  { id: 37, question: "What is cloud computing?", options: ["Weather prediction", "Internet-based computing", "Data visualization", "Mobile development"], correctAnswer: 1, difficulty: 'beginner', skill: 'technology' },
  { id: 38, question: "What is machine learning?", options: ["Hardware learning", "AI that improves with data", "Online education", "Computer repair"], correctAnswer: 1, difficulty: 'intermediate', skill: 'technology' },
  { id: 39, question: "What is DevOps?", options: ["Development Operations", "Device Operations", "Data Operations", "Design Operations"], correctAnswer: 0, difficulty: 'intermediate', skill: 'technology' },
  { id: 40, question: "What is microservices architecture?", options: ["Small websites", "Distributed system design", "Mobile apps", "Database design"], correctAnswer: 1, difficulty: 'expert', skill: 'technology' },

  // Leadership Questions
  { id: 41, question: "What is servant leadership?", options: ["Following orders", "Leading by serving others", "Technical leadership", "Sales leadership"], correctAnswer: 1, difficulty: 'intermediate', skill: 'leadership' },
  { id: 42, question: "What is change management?", options: ["Code changes", "Managing organizational change", "Database updates", "Version control"], correctAnswer: 1, difficulty: 'intermediate', skill: 'leadership' },
  { id: 43, question: "What is team building?", options: ["Hiring process", "Developing team effectiveness", "Office construction", "Software building"], correctAnswer: 1, difficulty: 'beginner', skill: 'leadership' },
  { id: 44, question: "What is conflict resolution?", options: ["Bug fixing", "Resolving disagreements", "Code merging", "System recovery"], correctAnswer: 1, difficulty: 'intermediate', skill: 'leadership' },
  { id: 45, question: "What is emotional intelligence?", options: ["AI emotions", "Understanding emotions", "Technical skills", "Programming logic"], correctAnswer: 1, difficulty: 'intermediate', skill: 'leadership' },

  // Innovation Questions
  { id: 46, question: "What is design thinking?", options: ["UI design", "Problem-solving approach", "Graphic design", "System design"], correctAnswer: 1, difficulty: 'intermediate', skill: 'innovation' },
  { id: 47, question: "What is brainstorming?", options: ["Weather prediction", "Idea generation technique", "Code review", "Database optimization"], correctAnswer: 1, difficulty: 'beginner', skill: 'innovation' },
  { id: 48, question: "What is rapid prototyping?", options: ["Fast coding", "Quick model creation", "Speed testing", "Rapid deployment"], correctAnswer: 1, difficulty: 'intermediate', skill: 'innovation' },
  { id: 49, question: "What is lean startup methodology?", options: ["Minimal staff", "Build-measure-learn cycle", "Low budget", "Simple design"], correctAnswer: 1, difficulty: 'expert', skill: 'innovation' },
  { id: 50, question: "What is disruptive innovation?", options: ["System crash", "Market-changing innovation", "Code disruption", "Network interruption"], correctAnswer: 1, difficulty: 'expert', skill: 'innovation' },

  // Customer Success Questions
  { id: 51, question: "What is customer success?", options: ["Sales achievement", "Ensuring customer value", "Support tickets", "Revenue growth"], correctAnswer: 1, difficulty: 'intermediate', skill: 'customer-success' },
  { id: 52, question: "What is Net Promoter Score?", options: ["Network speed", "Customer loyalty metric", "Sales target", "Product score"], correctAnswer: 1, difficulty: 'intermediate', skill: 'customer-success' },
  { id: 53, question: "What is customer onboarding?", options: ["Hiring customers", "Introducing product to users", "Customer support", "Sales process"], correctAnswer: 1, difficulty: 'beginner', skill: 'customer-success' },
  { id: 54, question: "What is churn rate?", options: ["Production rate", "Customer loss rate", "Error rate", "Growth rate"], correctAnswer: 1, difficulty: 'intermediate', skill: 'customer-success' },
  { id: 55, question: "What is customer feedback loop?", options: ["Support circle", "Continuous improvement cycle", "Sales funnel", "Marketing campaign"], correctAnswer: 1, difficulty: 'intermediate', skill: 'customer-success' },

  // Additional Strategic Questions
  { id: 56, question: "What is product vision?", options: ["Eyesight test", "Long-term product direction", "Visual design", "User interface"], correctAnswer: 1, difficulty: 'intermediate', skill: 'product-strategy' },
  { id: 57, question: "What is feature creep?", options: ["Slow performance", "Uncontrolled feature additions", "Bug spreading", "Cost increase"], correctAnswer: 1, difficulty: 'expert', skill: 'product-strategy' },
  { id: 58, question: "What is technical feasibility?", options: ["Technical skills", "Possibility of implementation", "Code quality", "System performance"], correctAnswer: 1, difficulty: 'intermediate', skill: 'technology' },
  { id: 59, question: "What is product-led growth?", options: ["Sales-driven growth", "Product drives user acquisition", "Marketing campaigns", "Price reduction"], correctAnswer: 1, difficulty: 'expert', skill: 'business-strategy' },
  { id: 60, question: "What is OKR framework?", options: ["Object-Oriented Requirements", "Objectives and Key Results", "Operational Knowledge Repository", "Organizational Key Resources"], correctAnswer: 1, difficulty: 'expert', skill: 'project-management' }
];

export const mockInternships: Internship[] = [
  {
    id: '1',
    companyName: 'TechCorp Solutions',
    title: 'Product Management Intern',
    location: 'Bangalore, India',
    locationType: 'Hybrid',
    careerPath: 'Associate Product Manager → Senior PM → Head of Product',
    duration: '6 months',
    extraSkills: ['Jira', 'Figma', 'SQL', 'Python'],
    description: 'Work on consumer-facing products with mentorship from senior PMs'
  },
  {
    id: '2',
    companyName: 'InnovateX Labs',
    title: 'Junior Product Analyst',
    location: 'Mumbai, India',
    locationType: 'On-site',
    careerPath: 'Product Analyst → Product Manager → Senior PM → VP Product',
    duration: '4 months',
    extraSkills: ['Tableau', 'Google Analytics', 'A/B Testing', 'Market Research'],
    description: 'Focus on data-driven product decisions and user research'
  },
  {
    id: '3',
    companyName: 'StartupHub India',
    title: 'Product Strategy Intern',
    location: 'Delhi NCR, India',
    locationType: 'Remote',
    careerPath: 'Strategy Intern → Product Manager → Strategic PM → Chief Product Officer',
    duration: '5 months',
    extraSkills: ['Competitive Analysis', 'Business Strategy', 'Stakeholder Management', 'Roadmapping'],
    description: 'Shape product strategy for early-stage startup products'
  }
];

export const skillOptions = [
  'Product Strategy',
  'User Research',
  'Data Analysis',
  'UX/UI Design',
  'Project Management',
  'Market Research',
  'Communication',
  'Leadership',
  'Technical Understanding',
  'Business Strategy',
  'Customer Success',
  'Analytics',
  'Innovation',
  'Agile Methodology',
  'Stakeholder Management'
];

export const educationLevels = [
  'High School',
  'Undergraduate',
  'Graduate',
  'Post Graduate'
];

export const sectors = [
  'Technology',
  'Healthcare',
  'Finance',
  'E-commerce',
  'Education',
  'Gaming',
  'Social Media',
  'SaaS',
  'Mobile Apps',
  'Enterprise Software'
];

export const locationTypes = [
  'On-site',
  'Remote',
  'Hybrid'
];