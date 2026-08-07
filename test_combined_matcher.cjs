const aboutData = require('./src/knowledge/about.json');
const projectsData = require('./src/knowledge/projects.json');
const skillsData = require('./src/knowledge/skills.json');
const experienceData = require('./src/knowledge/experience.json');
const educationData = require('./src/knowledge/education.json');
const certificatesData = require('./src/knowledge/certificates.json');

const getKnowledgeReply = (query) => {
  const q = query.toLowerCase();
  
  const scores = {
    about: 0,
    skills: 0,
    projects: 0,
    experience: 0,
    certificates: 0,
    education: 0,
    contact: 0,
    resume: 0,
  };

  const scoreCategory = (category, keywords, weight) => {
    keywords.forEach(word => {
      if (q.includes(word)) {
        scores[category] += weight;
      }
    });
  };

  // Define refined keyword matchers
  scoreCategory('about', ['who is', 'who are', 'profile', 'biography', 'bio', 'yourself', 'introduce', 'summary', 'personal background', 'objective', 'goals', 'target', 'ayush', 'trivedi'], 1);
  scoreCategory('skills', ['skill', 'stack', 'tool', 'languages', 'tech', 'arsenal', 'framework', 'database', 'java', 'python', 'javascript', 'react', 'oracle', 'git', 'github', 'vs code', 'coding', 'programming'], 3);
  scoreCategory('projects', ['project', 'creation', 'work', 'game', 'website', 'portfolio', 'flappy', 'bird', 'explainable', 'ai', 'xai', 'machine learning', 'ml', 'demo', 'youtube', 'video'], 3);
  scoreCategory('experience', ['intern', 'experience', 'job', 'work', 'aicte', 'technologies', 'employment', 'career', 'history', 'professional', 'responsibilities'], 3);
  scoreCategory('certificates', ['certif', 'credential', 'badge', 'license', 'infosys', 'springboard', 'bootstrap'], 3);
  scoreCategory('education', ['educat', 'school', 'college', 'b.tech', 'study', 'studies', 'niet', 'grade', 'kv', 'raebareli', 'university', 'academic', 'intermediate', 'schooling', 'class 12'], 3);
  scoreCategory('contact', ['contact', 'email', 'phone', 'linkedin', 'hire', 'reach', 'message', 'write to', 'call', 'mail', 'address', 'mobile', 'number'], 3);
  scoreCategory('resume', ['resume', 'cv', 'curriculum', 'vitae', 'pdf', 'download'], 3);

  // Find all categories with scores above 0
  const matchedCategories = Object.keys(scores).filter(cat => scores[cat] > 0);
  
  if (matchedCategories.length === 0) {
    return "I can answer specific questions about Ayush's **skills**, **projects**, **internship**, **education**, **certifications**, **resume**, or **contact details** directly from his official records. Feel free to click one of the suggested buttons or type your own query!";
  }

  // Find the highest score
  const maxScore = Math.max(...matchedCategories.map(cat => scores[cat]));
  
  // Get all categories that achieved the maximum score (to handle ties/combinations)
  const topCategories = matchedCategories.filter(cat => scores[cat] === maxScore);

  // Map categories to their formatted text blocks
  const responses = {
    about: `Ayush Trivedi is a **${aboutData.title}** specializing in Java, React, and AI. He is currently pursuing a B.Tech in Computer Science & Engineering (Expected 2028, NIET Gr. Noida). \n\n**Objective**: ${aboutData.objective}`,
    
    skills: `**Technical Skills**:\n* **Languages**: ${skillsData.languages.join(', ')}\n* **Frontend**: ${skillsData.frontend.join(', ')}\n* **Databases**: ${skillsData.databases.join(', ')}\n* **Developer Tools**: ${skillsData.tools.join(', ')}`,
    
    projects: `**Featured Projects**:\n${projectsData.map((p, idx) => `${idx + 1}. **${p.title}** (${p.type}): ${p.description}`).join('\n\n')}`,
    
    experience: `**Work Experience**:\nAyush worked as a **${experienceData[0].role}** at **${experienceData[0].company}** (${experienceData[0].duration}). His accomplishments include:\n${experienceData[0].responsibilities.map(r => `* ${r}`).join('\n')}`,
    
    certificates: `**Certifications & Badges**:\n${certificatesData.map(c => `* **${c.name}** issued by ${c.issuer} (${c.date})`).join('\n')}`,
    
    education: `**Academic Profile**:\n${educationData.map(e => `* **${e.degree}** at ${e.school} (${e.timeline})`).join('\n')}`,
    
    contact: `**Contact Channels**:\n* **Email**: [${aboutData.email}](mailto:${aboutData.email})\n* **Phone**: ${aboutData.phone}\n* **LinkedIn**: [linkedin.com](https://linkedin.com)\n* **GitHub**: [github.com](https://github.com)`,
    
    resume: `**Resume / CV**:\n* You can view and download Ayush's official resume here: [**Download Resume (PDF)**](https://drive.google.com/file/d/15KgGe7jzHerJKjki1_ZnF3erP7soDc5O/view?usp=drive_link)`
  };

  // If there's a single top category, return its response
  if (topCategories.length === 1) {
    return responses[topCategories[0]];
  }

  // If there are multiple top categories (e.g. "skills and projects"), combine them beautifully!
  const combinedBlocks = topCategories.map(cat => responses[cat]);
  return `Here is the information you requested about Ayush:\n\n${combinedBlocks.join('\n\n---\n\n')}`;
};

console.log("TEST 1: Single Topic");
console.log(getKnowledgeReply("Tell me about his education"));
console.log("\n==================================================\n");

console.log("TEST 2: Multiple Topics (Tie)");
console.log(getKnowledgeReply("Show me his skills and projects"));
console.log("\n==================================================\n");

console.log("TEST 3: Resume Topic");
console.log(getKnowledgeReply("Can I download his resume CV?"));
console.log("\n==================================================\n");

console.log("TEST 4: Default");
console.log(getKnowledgeReply("tell me something random"));
