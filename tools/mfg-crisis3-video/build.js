const fs = require("fs");
let h = fs.readFileSync("demo.tpl.html", "utf8");
h = h.replace("/*ICONS*/", fs.readFileSync("icons.json", "utf8")).replace("/*DUR*/", fs.readFileSync("durations.json", "utf8")).replace("/*WORDS*/", fs.readFileSync("words.json", "utf8")).replace("/*CLIPS*/", JSON.stringify(JSON.parse(fs.readFileSync("clips.json", "utf8")).clips));
fs.writeFileSync("demo.html", h);
console.log("built", h.length);
