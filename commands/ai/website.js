const { generatePortfolio } = require("../../core/ai-generator");
const { buildHTML } = require("../../core/html-builder");
const { writeFile } = require("../../core/file-writer");

const role = process.argv[4];

(async () => {
  if (!role) {
    console.log("❌ Provide role");
    return;
  }

  console.log("🤖 Generating website using AI...");

  const data = await generatePortfolio(role);

  const html = buildHTML(data);

  writeFile(role, html);

  console.log("🚀 AI website generated!");
})();