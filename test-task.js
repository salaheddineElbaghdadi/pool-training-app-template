const fs = require('fs');
const { execSync } = require('child_process');

const NOTION_KEY = fs.readFileSync(process.env.HOME + '/.config/notion/api_key', 'utf8').trim();
const DATABASE_ID = 'eafed13b-a318-4647-9090-085d9fbc3139';

const testTask = {
  name: "Create 15 sample drills across all 6 categories"
};

const requestBody = JSON.stringify({
  parent: { database_id: DATABASE_ID },
  properties: {
    Name: { title: [{ text: { content: testTask.name } }] },
    Status: { select: { name: "Todo" } }
  }
});

const tempFile = `/tmp/notion_test.json`;
fs.writeFileSync(tempFile, requestBody);

try {
  const response = execSync(
    `curl -s -X POST "https://api.notion.com/v1/pages" \
      -H "Authorization: Bearer ${NOTION_KEY}" \
      -H "Notion-Version: 2025-09-03" \
      -H "Content-Type: application/json" \
      -d @${tempFile}`,
    { encoding: 'utf8' }
  );

  const result = JSON.parse(response);
  if (result.id) {
    console.log('✅ Test task created successfully!');
    console.log('Page ID:', result.id);
    console.log('URL:', result.url);
  } else {
    console.log('❌ Failed:', JSON.stringify(result, null, 2));
  }
} catch (error) {
  console.log('❌ Error:', error.message);
} finally {
  fs.unlinkSync(tempFile);
}
