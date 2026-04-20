const fs = require("fs");
const path = require("path");
const os = require("os");

// ✅ FIX: store config in stable location
const CONFIG_FILE = path.join(
  os.homedir(),
  "Desktop",
  "admnwizard",
  ".admnwizard.json"
);

function saveConfig(data) {
  const dir = path.dirname(CONFIG_FILE);

  // Ensure folder exists
  fs.mkdirSync(dir, { recursive: true });

  fs.writeFileSync(CONFIG_FILE, JSON.stringify(data, null, 2));
}

function loadConfig() {
  if (!fs.existsSync(CONFIG_FILE)) return null;
  return JSON.parse(fs.readFileSync(CONFIG_FILE, "utf-8"));
}

module.exports = { saveConfig, loadConfig };