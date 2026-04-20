const fs = require("fs");
const path = require("path");

function writeFile(role, content) {
  const folder = role.replace(/\s+/g, "-").toLowerCase();
  const dir = path.join(process.cwd(), folder);

  if (!fs.existsSync(dir)) fs.mkdirSync(dir);

  fs.writeFileSync(path.join(dir, "index.html"), content);
}

module.exports = { writeFile };