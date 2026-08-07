const fs = require('fs');
const path = require('path');

const messagesDir = 'C:\\Users\\harsh\\.gemini\\antigravity\\brain\\12f49b39-9d6e-4976-b4af-b3dd246e3cb0\\.system_generated\\messages';

function scanMessages() {
  if (!fs.existsSync(messagesDir)) {
    console.error("Messages directory not found");
    return;
  }

  const files = fs.readdirSync(messagesDir);
  console.log("Scanning files:", files);

  files.forEach(file => {
    if (!file.endsWith('.json')) return;
    const filePath = path.join(messagesDir, file);
    const content = fs.readFileSync(filePath, 'utf8');
    
    if (content.toLowerCase().includes('sprint 11') || content.toLowerCase().includes('sprint 12')) {
      console.log(`==================== File: ${file} ====================`);
      try {
        const parsed = JSON.parse(content);
        console.log(JSON.stringify(parsed, null, 2).substring(0, 3000));
      } catch (err) {
        console.log(content.substring(0, 3000));
      }
      console.log("======================================================\n");
    }
  });
}

scanMessages();
