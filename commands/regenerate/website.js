const { getTemplate } = require("../../core/templates");
const { buildHTML } = require("../../core/html-builder");
const { loadConfig } = require("../../core/config");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { exec } = require("child_process");

const config = loadConfig();

if (!config) {
  console.log("❌ No project config found. Run create first.");
  process.exit(1);
}

const role = config.role;
const theme = config.theme;

console.log(`🔄 Regenerating website for: ${role}`);
console.log(`🎨 Using theme: ${theme}`);

const data = getTemplate(role, theme);

if (!data) {
  console.log(`❌ Template not found for role: ${role}`);
  process.exit(1);
}

const html = buildHTML(data);

// ✅ SAFE DIRECTORY (same as create)
const outputDir = path.join(os.homedir(), "Desktop", "admnwizard", role);
fs.mkdirSync(outputDir, { recursive: true });

const filePath = path.join(outputDir, "index.html");

// Write file
fs.writeFileSync(filePath, html);

console.log("✅ Website regenerated!");
console.log(`📁 File updated at: ${filePath}`);
console.log("🚀 Opening in browser...");

// ✅ Cross-platform open command
const openCommand =
  process.platform === "win32"
    ? `start "" "${filePath}"`
    : process.platform === "darwin"
    ? `open "${filePath}"`
    : `xdg-open "${filePath}"`;

// ✅ FIX: shell:true + error handling
exec(openCommand, { shell: true }, (err) => {
  if (err) {
    console.log("❌ Failed to open automatically.");
    console.log("👉 Please open manually:");
    console.log(filePath);
  }
});