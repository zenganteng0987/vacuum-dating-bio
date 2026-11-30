import { mkdirSync, writeFileSync } from "node:fs";

const bio =
  // One-line dating bio, written by the robot vacuum about itself.
  "I suck at small talk, but I am great at crumbs. Lost a sock once, found my dock every night. Swipe right for a clean freak who always comes home.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", bio, "utf8");
