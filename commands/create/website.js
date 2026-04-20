const inquirer = require("inquirer");
const { getTemplate } = require("../../core/templates");
const { buildHTML } = require("../../core/html-builder");
const { saveConfig } = require("../../core/config");
const fs = require("fs");
const path = require("path");
const os = require("os");
const { exec } = require("child_process");

// Get args
const rawRole = process.argv[4];
let themeArg = process.argv[5];

if (!rawRole) {
  console.log("❌ Provide role");
  process.exit(1);
}

// Normalize role (supports "data engineer")
const role = rawRole.toLowerCase().trim().replace(/\s+/g, "-");

const themes = [
  "modern-dark",
  "light-clean",
  "blue-professional",
  "green-minimal",
  "purple-premium",
  "orange-creative"
];

(async () => {
  let theme;

  if (themeArg) {
    theme = themeArg;
  } else {
    const answer = await inquirer.prompt([
      {
        type: "list",
        name: "theme",
        message: "🎨 Select a theme:",
        choices: themes
      }
    ]);
    theme = answer.theme;
  }

  console.log(`⚡ Generating ${theme} website...`);

  const data = getTemplate(role, theme);

  if (!data) {
    console.log(`❌ Template not found for role: ${role}`);
    return;
  }

  const html = buildHTML(data);

  // ✅ SAFE OUTPUT DIRECTORY (Desktop)
  const outputDir = path.join(os.homedir(), "Desktop", "admnwizard", role);
  fs.mkdirSync(outputDir, { recursive: true });

  const filePath = path.join(outputDir, "index.html");

  fs.writeFileSync(filePath, html);

  console.log("✅ Website generated!");
  console.log(`📁 File created at: ${filePath}`);

  // ✅ Save config (CRITICAL FIX)
  saveConfig({
    role,
    theme,
    createdAt: new Date().toISOString()
  });

  // ✅ Auto open browser (FIXED for Windows)
  setTimeout(() => {
    const command =
      process.platform === "win32"
        ? `start "" "${filePath}"`
        : process.platform === "darwin"
        ? `open "${filePath}"`
        : `xdg-open "${filePath}"`;

    exec(command, { shell: true }, (err) => {
      if (err) {
        console.log("❌ Failed to open automatically.");
        console.log("👉 Please open manually:");
        console.log(filePath);
      }
    });
  }, 500);

})();