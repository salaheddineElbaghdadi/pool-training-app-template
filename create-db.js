const fs = require('fs');
const { execSync } = require('child_process');

const NOTION_KEY = fs.readFileSync(process.env.HOME + '/.config/notion/api_key', 'utf8').trim();
const PAGE_ID = '3002c9c8-030c-8112-b026-eabeca12fadb';

// Create database
const createDb = () => {
  const requestBody = JSON.stringify({
    parent: { type: "page_id", page_id: PAGE_ID },
    title: [{ type: "text", text: { content: "Kanban - Pool Training App" }}],
    properties: {
      Name: { title: {} },
      Status: {
        select: {
          options: [
            { name: "Todo", color: "gray" },
            { name: "In Progress", color: "blue" },
            { name: "Done", color: "green" }
          ]
        }
      }
    }
  });

  const response = execSync(
    `curl -s -X POST "https://api.notion.com/v1/databases" \
      -H "Authorization: Bearer ${NOTION_KEY}" \
      -H "Notion-Version: 2025-09-03" \
      -H "Content-Type: application/json" \
      -d '${requestBody}'`,
    { encoding: 'utf8' }
  );

  return JSON.parse(response);
};

console.log('Creating database...');
try {
  const result = createDb();
  console.log('✅ Database created!');
  console.log('ID:', result.id);
  console.log('URL:', result.url);
} catch (error) {
  console.log('❌ Error:', error.message);
}
