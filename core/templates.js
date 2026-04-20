const fs = require("fs");
const path = require("path");

function getTemplate(role) {
  const fileName = role.replace(/\s+/g, "-").toLowerCase() + ".json";

  const filePath = path.join(__dirname, "..", "templates", fileName);

  console.log("🔍 Looking for template:", filePath); // debug

  if (!fs.existsSync(filePath)) {
    console.log("❌ Template file not found:", fileName);
    return null;
  }

  try {
    const data = fs.readFileSync(filePath, "utf-8"); // ✅ FIX HERE
    return JSON.parse(data);
  } catch (err) {
    console.log("❌ Error reading template:", err.message);
    return null;
  }
}

module.exports = { getTemplate };