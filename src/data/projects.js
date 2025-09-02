export const projects = [
  {
    slug: 'disai',
    title: 'DISAI',
    client: 'Qualcomm/Aramco',
    description: 'Excel automation with AI + voice commands',
    features: ['Voice Command Interface', 'Excel Integration', 'AI Processing'],
    tech: ['Node.js', 'Python', 'LLM']
  },
  {
    slug: 'lenovo-poc',
    title: 'Lenovo POC',
    client: 'Lenovo',
    description: 'Hybrid cloud-edge AI system, 95% automation accuracy',
    features: ['Cloud-Edge Architecture', '95% Accuracy', 'Scalable Design'],
  tech: ['Edge TPU', 'Kubernetes', 'PyTorch'],
  image: '/img/lenovo.jpeg'
  },
  {
    slug: 'samx-excel-agent',
    title: 'SamX Excel Agent',
    client: 'Internal',
    description: 'Natural language to Excel automations',
    features: ['NLP', 'Excel Automation', 'Dashboard Generation'],
    tech: ['Python', 'Pandas', 'OpenAI']
  },
  {
    slug: 'sam-desktop-agent',
    title: 'SAM Desktop Agent',
    client: 'Internal',
    description: 'Windows automation agent reducing manual input by 60%',
    features: ['Windows Automation', 'Efficiency Gains', 'UI Interaction'],
    tech: ['C#', 'Win32', 'AutoHotkey']
  },
  {
    slug: 'sam-browser-agent',
    title: 'SAM Browser Agent',
    client: 'Internal',
    description: 'AI-driven browser automation with intent classification & DOM-level actions',
    features: ['Intent Classification', 'DOM Manipulation', 'Browser Automation'],
  tech: ['TypeScript', 'Puppeteer', 'LLM'],
  image: '/img/placeholder-project.jpg'
  },
  {
    slug: 'dummy-ai-research',
    title: 'Dummy AI Research Project',
    client: 'Research/Personal',
    description: 'Experimental multimodal agent exploring vision+language planning',
    features: ['Multimodal Perception', 'Planning & Execution', 'Simulated Outcomes'],
  tech: ['PyTorch', 'Transformers', 'OpenCV'],
  image: '/img/aramco.jpg'
  }
];

export const getProjectBySlug = (slug) => projects.find((p) => p.slug === slug);
