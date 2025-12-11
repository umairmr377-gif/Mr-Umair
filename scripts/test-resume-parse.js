const fs = require("fs");
const path = require("path");
const { PDFParse } = require("pdf-parse");

const resumePath = path.join(process.cwd(), "public", "assets", "Resume.pdf");

function normalizeLine(line) {
  const tokens = line.trim().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return "";
  const resultTokens = [];
  let buffer = "";
  const flush = () => {
    if (buffer) {
      resultTokens.push(buffer);
      buffer = "";
    }
  };
  for (const token of tokens) {
    if (token.length === 1 && /[A-Za-z0-9–—-]/.test(token)) {
      buffer += token;
    } else {
      flush();
      resultTokens.push(token);
    }
  }
  flush();
  const converted = resultTokens
    .map((token) => {
      const match = token.match(/^([A-Za-z]{3,})(\d{4})([–—-]?)$/);
      if (match) {
        const monthRaw = match[1];
        const year = match[2];
        const dash = match[3];
        const proper = monthRaw.charAt(0).toUpperCase() + monthRaw.slice(1).toLowerCase();
        return (proper + " " + year + (dash ? " –" : "")).trim();
      }
      return token;
    })
    .join(" ");
  return converted.replace(/\s+/g, " ").trim();
}

function isNoise(line) {
  const lower = line.toLowerCase();
  if (!line) return true;
  const noiseKeywords = [
    "about me",
    "education",
    "skills",
    "language",
    "frontend developer",
    "portfolio",
    "personal info",
    "ai-related skills",
    "ai-powered excel",
    "cursor ai",
    "chatgpt",
    "prompt engineering",
    "familiarity with ai tools",
    "reference",
    "references will be provided",
    "-- 1 of 2 --",
    "-- 2 of 2 --",
  ];
  if (noiseKeywords.some((keyword) => lower.includes(keyword))) return true;
  if (/^english$/i.test(line) || /^urdu$/i.test(line) || /^arabic$/i.test(line)) return true;
  if (/^sales strategies$/i.test(line) || /^negotiation skills$/i.test(line)) return true;
  if (/^problem-solving$/i.test(line) || /^time management$/i.test(line) || /^team collaboration$/i.test(line) || /^presentation skills$/i.test(line)) return true;
  if (/^bachelor of /i.test(line) || /^intermediate in /i.test(line)) return true;
  if (/^2021 - 2023$/.test(line) || /^2019 - 2021$/.test(line)) return true;
  if (/^\+?\d/.test(line) && line.includes("@")) return true;
  if (line.toLowerCase().includes("muhammad umair")) return true;
  if (line.toLowerCase().includes("umair-website")) return true;
  return false;
}

function isCompany(line) {
  if (!line) return false;
  if (line.includes(",") || line.includes(" –") || line.includes(" - ")) return true;
  return false;
}

function looksLikeTitle(line) {
  if (!line) return false;
  if (line.length > 120) return false;
  if (/\d/.test(line)) return false;
  if (line.includes("@") || line.includes("http")) return false;
  if (isCompany(line)) return false;
  if (line.toLowerCase().includes("portfolio")) return false;
  return /^[A-Z]/.test(line);
}

(async () => {
  const parser = new PDFParse({ data: fs.readFileSync(resumePath) });
  const { text } = await parser.getText();
  await parser.destroy?.();
  const rawLines = text.replace(/\r+/g, "").split("\n");
  const normalizedLines = rawLines.map(normalizeLine).map((l) => l.trim()).filter(Boolean);

  const startIdx = normalizedLines.findIndex((line) => line === "PROFESSIONAL EXPERIENCE");
  if (startIdx === -1) throw new Error("Section not found");
  const relevant = normalizedLines.slice(startIdx + 1);

  const experiences = [];
  const startLineIndices = new Set();
  const endLineIndices = new Set();

  for (let idx = 0; idx < relevant.length; idx++) {
    const line = relevant[idx];
    if (!line) continue;
    const startMatch = line.match(/(Jan|Feb|Mar|Apr|May|Jun|Jul|July|Aug|Sep|Sept|Oct|Nov|Dec|June)\s+\d{4}\s*[–-]$/i);
    if (startMatch) {
      const startDate = startMatch[0].replace(/[–-]/g, "").trim();
      const prefix = line.slice(0, line.length - startMatch[0].length).trim();
      const endIdx = idx + 1;
      const endLine = relevant[endIdx] || "";
      const endMatch = endLine && endLine.match(/^(Jan|Feb|Mar|Apr|May|Jun|Jul|July|Aug|Sep|Sept|Oct|Nov|Dec|June)\s+\d{4}|Present$/i);
      if (!endMatch) continue;
      const endDate = endMatch[0].trim();
      const experience = {
        startDate,
        endDate,
        startIndex: idx,
        endIndex: endIdx,
        titleParts: [],
        companyParts: [],
        bullets: [],
        prefix,
      };
      if (prefix && !/ai-related skills/i.test(prefix)) {
        experience.titleParts.push(prefix);
      }
      experiences.push(experience);
      startLineIndices.add(idx);
      endLineIndices.add(endIdx);
      idx = endIdx;
    }
  }

  const bulletBuffer = [];
  const flushBullet = (currentIndex) => {
    if (bulletBuffer.length === 0) return;
    const sentence = bulletBuffer.join(" ").replace(/\s+/g, " ").trim();
    bulletBuffer.length = 0;
    if (!sentence) return;
    const lowerSentence = sentence.toLowerCase();

    let bestExp = null;
    let bestScore = -1;
    experiences.forEach((exp) => {
      if (exp.startIndex > currentIndex) return;
      const keywords = exp.titleParts
        .concat(exp.companyParts)
        .join(" ")
        .toLowerCase()
        .replace(/[^a-z0-9\s]/g, " ")
        .split(/\s+/)
        .filter((word) => word.length > 3);
      const uniqueKeywords = Array.from(new Set(keywords));
      let score = 0;
      uniqueKeywords.forEach((word) => {
        if (lowerSentence.includes(word)) score += 2;
      });
      if (lowerSentence.includes("customer") && exp.titleParts.join(" ").toLowerCase().includes("customer")) score += 1;
      if (lowerSentence.includes("warehouse") && exp.titleParts.join(" ").toLowerCase().includes("warehouse")) score += 1;
      if (lowerSentence.includes("visa") && exp.titleParts.join(" ").toLowerCase().includes("visa")) score += 1;
      if (lowerSentence.includes("hajj") && exp.titleParts.join(" ").toLowerCase().includes("hajj")) score += 1;
      if (lowerSentence.includes("quality") && exp.titleParts.join(" ").toLowerCase().includes("quality")) score += 1;
      if (lowerSentence.includes("insurance") && exp.titleParts.join(" ").toLowerCase().includes("insurance")) score += 1;
      if (score === 0) {
        const fallbackScore = currentIndex - exp.startIndex;
        score = fallbackScore > 0 ? 1 : 0;
      }
      if (score > bestScore) {
        bestScore = score;
        bestExp = exp;
      }
    });
    if (bestExp) {
      if (!bestExp.bullets.includes(sentence)) {
        bestExp.bullets.push(sentence);
      }
    }
  };

  for (let idx = 0; idx < relevant.length; idx++) {
    const line = relevant[idx];
    if (!line || isNoise(line)) continue;
    if (startLineIndices.has(idx) || endLineIndices.has(idx)) continue;

    if (looksLikeTitle(line)) {
      const targetExp = experiences.find((exp) => exp.startIndex < idx && exp.titleParts.length === 0);
      if (targetExp) {
        targetExp.titleParts.push(line);
        continue;
      }
      const continuationExp = experiences.find(
        (exp) => exp.startIndex < idx && exp.titleParts.length > 0 && exp.companyParts.length === 0 && exp.titleParts.join(" ").length < 120,
      );
      if (continuationExp && !isCompany(line)) {
        continuationExp.titleParts.push(line);
        continue;
      }
    }

    if (isCompany(line)) {
      const targetExp = experiences.find((exp) => exp.startIndex < idx && exp.companyParts.length === 0 && exp.titleParts.length > 0);
      if (targetExp) {
        targetExp.companyParts.push(line);
        continue;
      }
    }

    bulletBuffer.push(line);
    if (/[.!?]$/.test(line)) {
      flushBullet(idx);
    }
  }

  flushBullet(relevant.length + 1);

  const finalExperiences = experiences
    .map((exp) => {
      const title = exp.titleParts.join(" ").replace(/\s+/g, " ").trim();
      const company = exp.companyParts.join(" ").replace(/\s+/g, " ").trim();
      let bullets = exp.bullets.map((sentence) => sentence.replace(/\s+/g, " ").trim());
      if (bullets.length > 3) bullets = bullets.slice(0, 3);
      return {
        startDate: exp.startDate,
        endDate: exp.endDate,
        title,
        company,
        bullets,
      };
    })
    .filter((exp) => exp.title && exp.company);

  console.log(JSON.stringify(finalExperiences, null, 2));
})();

