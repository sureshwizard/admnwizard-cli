const { exec } = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");

// ✅ FIX: use consistent argument position
const rawRole = process.argv[4];

if (!rawRole) {
  console.log("❌ Provide role to edit");
  process.exit(1);
}

// Normalize role
const role = rawRole.toLowerCase().trim().replace(/\s+/g, "-");

// File path (same as create)
const filePath = path.join(
  os.homedir(),
  "Desktop",
  "admnwizard",
  role,
  "index.html"
);

console.log("✏️ Opening website for editing...");
console.log(`📁 File: ${filePath}`);

// Check if file exists
if (!fs.existsSync(filePath)) {
  console.log("❌ File not found. Please generate website first.");
  console.log(`📁 Expected at: ${filePath}`);
  process.exit(1);
}

// Try opening in VS Code
exec(`code "${filePath}"`, (err) => {
  if (err) {
    console.log("⚠️ VS Code not found. Opening in browser instead...");

    const openCommand =
      process.platform === "win32"
        ? `start "" "${filePath}"`
        : process.platform === "darwin"
        ? `open "${filePath}"`
        : `xdg-open "${filePath}"`;

    // ✅ FIX: add shell:true for Windows reliability
    exec(openCommand, { shell: true }, (error) => {
      if (error) {
        console.log("❌ Failed to open file automatically.");
        console.log("👉 Please open manually:");
        console.log(filePath);
      }
    });
  }
});