#!/usr/bin/env node

const path = require("path");
const fs = require("fs");

const action = process.argv[2];
const category = process.argv[3];

console.log("Command:", action);
console.log("Subcommand:", category);

const commandPath = path.resolve(
  __dirname,
  "..",
  "commands",
  action,
  `${category}.js`
);

console.log("🔍 Looking for:", commandPath);

if (!fs.existsSync(commandPath)) {
  console.log("❌ File NOT found at:", commandPath);
  process.exit(1);
}

require(commandPath);