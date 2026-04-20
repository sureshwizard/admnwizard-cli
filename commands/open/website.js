const { exec } = require("child_process");
const path = require("path");
const os = require("os");
const fs = require("fs");

const rawRole = process.argv[4];

if (!rawRole) {
  console.log("❌ Provide role");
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

// Check existence
if (!fs.existsSync(filePath)) {
  console.log("❌ File not found");
  console.log(`📁 Expected at: ${filePath}`);
  process.exit(1);
}

console.log(`🌐 Opening: ${filePath}`);
console.log("🚀 Launching your website...");

// Cross-platform open
const command =
  process.platform === "win32"
    ? `start "" "${filePath}"`
    : process.platform === "darwin"
    ? `open "${filePath}"`
    : `xdg-open "${filePath}"`;

// ✅ FIX: shell + robust error handling
exec(command, { shell: true }, (err) => {
  if (err) {
    console.log("❌ Failed to open automatically.");
    console.log("👉 Try opening manually:");
    console.log(filePath);
  }
});