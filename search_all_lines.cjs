const fs = require('fs');
const readline = require('readline');

const logFilePath = 'C:\\Users\\harsh\\.gemini\\antigravity\\brain\\12f49b39-9d6e-4976-b4af-b3dd246e3cb0\\.system_generated\\logs\\transcript.jsonl';

async function searchAllLines() {
  if (!fs.existsSync(logFilePath)) {
    console.error("Log file not found at:", logFilePath);
    return;
  }

  const fileStream = fs.createReadStream(logFilePath);
  const rl = readline.createInterface({
    input: fileStream,
    crlfDelay: Infinity
  });

  let lineNumber = 0;
  for await (const line of rl) {
    lineNumber++;
    const lowerLine = line.toLowerCase();
    if (lowerLine.includes('sprint 11') || lowerLine.includes('sprint 12')) {
      // Find where 'sprint 11' or 'sprint 12' is, and print surrounding context (up to 1000 chars)
      console.log(`--- Line ${lineNumber} ---`);
      try {
        const parsed = JSON.parse(line);
        const text = parsed.content || JSON.stringify(parsed.tool_calls) || "";
        const idx = text.toLowerCase().indexOf('sprint 11');
        if (idx !== -1) {
          console.log("Context around Sprint 11:");
          console.log(text.substring(Math.max(0, idx - 200), Math.min(text.length, idx + 800)));
        } else {
          const idx12 = text.toLowerCase().indexOf('sprint 12');
          if (idx12 !== -1) {
            console.log("Context around Sprint 12:");
            console.log(text.substring(Math.max(0, idx12 - 200), Math.min(text.length, idx12 + 800)));
          } else {
            console.log(text.substring(0, 1000));
          }
        }
      } catch (err) {
        console.log("Raw slice:", line.substring(0, 1000));
      }
      console.log('--------------------------------------------------\n');
    }
  }
}

searchAllLines();
