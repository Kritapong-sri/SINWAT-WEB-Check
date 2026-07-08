/* ==========================================================================
   Sakura Pixel Theme - Logic
   ========================================================================== */

// Google Sheets API Web App URL
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbzTr7plqOrH3Kx4zGTKAPxG1cDbnUsagk6g2BEP8Tfluw1pniwSyBAY3fPxNX1aMjZ8/exec";

/// Keep track of application state
const state = {
  currentStep: 1,
  nickname: "",
  selectedAvatar: "pig_curly",
  score: 50,
  selectedMood: "ok",
  soundEnabled: true,
  history: []
};

// SVG Avatars Mapping to quickly render in review and card
const AVATAR_SVGS = {
  pig_curly: `<svg viewBox="0 0 16 16" width="64" height="64"><path d="M2,1 h2 v1 h-2 z M1,2 h1 v2 h-1 z M4,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M2,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M2,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M12,1 h2 v1 h-2 z M11,2 h1 v2 h-1 z M14,2 h1 v2 h-1 z M12,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M12,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M13,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M4,3 h8 v1 h-8 z M3,4 h10 v1 h-10 z M2,5 h12 v7 h-12 z M3,12 h10 v1 h-10 z M4,13 h8 v1 h-8 z" fill="#3C2F2F"/><path d="M4,4 h8 v1 h-8 z M3,5 h10 v7 h-10 z M4,12 h8 v1 h-8 z" fill="#FFD2DC"/><rect x="4" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="10" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="3" y="9" width="2" height="1" fill="#FF7B97"/><rect x="11" y="9" width="2" height="1" fill="#FF7B97"/><path d="M6,8 h4 v1 h-4 z M5,9 h1 v2 h-1 z M10,9 h1 v2 h-1 z M6,11 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M6,9 h4 v2 h-4 z" fill="#FF8FA3" /><path d="M6,10 h1 v1 h-1 z M9,10 h1 v1 h-1 z" fill="#3C2F2F" /><path d="M5,3 h6 v1 h-6 z M4,2 h2 v1 h-2 z M7,2 h2 v1 h-2 z M10,2 h2 v1 h-2 z M5,1 h1 v1 h-1 z M10,1 h1 v1 h-1 z M8,0 h1 v2 h-1 z" fill="#3C2F2F" /><path d="M5,2 h6 v1 h-6 z M8,1 h1 v1 h-1 z" fill="#F4B251" /><rect x="6" y="2" width="1" height="1" fill="#FAD074" /><rect x="9" y="2" width="1" height="1" fill="#FAD074" /><rect x="8" y="1" width="1" height="1" fill="#FAD074" /><path d="M3,6 h4 v1 h-4 z M3,8 h4 v1 h-4 z M3,6 h1 v3 h-1 z M6,6 h1 v3 h-1 z" fill="#3C2F2F" /><path d="M9,6 h4 v1 h-4 z M9,8 h4 v1 h-4 z M9,6 h1 v3 h-1 z M12,6 h1 v3 h-1 z" fill="#3C2F2F" /><path d="M7,7 h2 v1 h-2 z" fill="#3C2F2F" /></svg>`,
  pig_brown_long: `<svg viewBox="0 0 16 16" width="64" height="64"><path d="M2,1 h2 v1 h-2 z M1,2 h1 v2 h-1 z M4,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M2,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M2,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M12,1 h2 v1 h-2 z M11,2 h1 v2 h-1 z M14,2 h1 v2 h-1 z M12,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M12,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M13,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M4,3 h8 v1 h-8 z M3,4 h10 v1 h-10 z M2,5 h12 v7 h-12 z M3,12 h10 v1 h-10 z M4,13 h8 v1 h-8 z" fill="#3C2F2F"/><path d="M4,4 h8 v1 h-8 z M3,5 h10 v7 h-10 z M4,12 h8 v1 h-8 z" fill="#FFD2DC"/><rect x="4" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="10" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="3" y="9" width="2" height="1" fill="#FF7B97"/><rect x="11" y="9" width="2" height="1" fill="#FF7B97"/><path d="M6,8 h4 v1 h-4 z M5,9 h1 v2 h-1 z M10,9 h1 v2 h-1 z M6,11 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M6,9 h4 v2 h-4 z" fill="#FF8FA3" /><path d="M6,10 h1 v1 h-1 z M9,10 h1 v1 h-1 z" fill="#3C2F2F" /><path d="M4,1 h3 v1 h-3 z M9,1 h3 v1 h-3 z M3,2 h1 v2 h-1 z M12,2 h1 v2 h-1 z M1,4 h2 v1 h-2 z M13,4 h2 v1 h-2 z M0,5 h2 v8 h-2 z M14,5 h2 v8 h-2 z M2,13 h2 v1 h-2 z M12,13 h2 v1 h-2 z" fill="#3C2F2F"/><path d="M4,2 h3 v2 h-3 z M9,2 h3 v2 h-3 z M2,4 h1 v9 h-1 z M13,4 h1 v9 h-1 z M1,5 h1 v8 h-1 z M14,5 h1 v8 h-1 z" fill="#F4B251"/><path d="M4,2 h3 v1 h-3 z M9,2 h3 v1 h-3 z M2,4 h1 v1 h-1 z M13,4 h1 v1 h-1 z" fill="#FAD074"/></svg>`,
  pig_black_straight: `<svg viewBox="0 0 16 16" width="64" height="64"><path d="M2,1 h2 v1 h-2 z M1,2 h1 v2 h-1 z M4,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M2,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M2,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M12,1 h2 v1 h-2 z M11,2 h1 v2 h-1 z M14,2 h1 v2 h-1 z M12,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M12,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M13,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M4,3 h8 v1 h-8 z M3,4 h10 v1 h-10 z M2,5 h12 v7 h-12 z M3,12 h10 v1 h-10 z M4,13 h8 v1 h-8 z" fill="#3C2F2F"/><path d="M4,4 h8 v1 h-8 z M3,5 h10 v7 h-10 z M4,12 h8 v1 h-8 z" fill="#FFD2DC"/><rect x="4" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="10" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="3" y="9" width="2" height="1" fill="#FF7B97"/><rect x="11" y="9" width="2" height="1" fill="#FF7B97"/><path d="M6,8 h4 v1 h-4 z M5,9 h1 v2 h-1 z M10,9 h1 v2 h-1 z M6,11 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M6,9 h4 v2 h-4 z" fill="#FF8FA3" /><path d="M6,10 h1 v1 h-1 z M9,10 h1 v1 h-1 z" fill="#3C2F2F" /><path d="M4,1 h3 v1 h-3 z M9,1 h3 v1 h-3 z M3,2 h1 v2 h-1 z M12,2 h1 v2 h-1 z M1,4 h2 v1 h-2 z M13,4 h2 v1 h-2 z M0,5 h2 v8 h-2 z M14,5 h2 v8 h-2 z M2,13 h2 v1 h-2 z M12,13 h2 v1 h-2 z" fill="#3C2F2F"/><path d="M4,2 h3 v2 h-3 z M9,2 h3 v2 h-3 z M2,4 h1 v9 h-1 z M13,4 h1 v9 h-1 z M1,5 h1 v8 h-1 z M14,5 h1 v8 h-1 z" fill="#211B1B"/><path d="M4,2 h3 v1 h-3 z M9,2 h3 v1 h-3 z M2,4 h1 v1 h-1 z M13,4 h1 v1 h-1 z" fill="#3D3333"/></svg>`,
  pig_black_long: `<svg viewBox="0 0 16 16" width="64" height="64"><path d="M2,1 h2 v1 h-2 z M1,2 h1 v2 h-1 z M4,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M2,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M2,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M12,1 h2 v1 h-2 z M11,2 h1 v2 h-1 z M14,2 h1 v2 h-1 z M12,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M12,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M13,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M4,3 h8 v1 h-8 z M3,4 h10 v1 h-10 z M2,5 h12 v7 h-12 z M3,12 h10 v1 h-10 z M4,13 h8 v1 h-8 z" fill="#3C2F2F"/><path d="M4,4 h8 v1 h-8 z M3,5 h10 v7 h-10 z M4,12 h8 v1 h-8 z" fill="#FFD2DC"/><rect x="4" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="10" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="3" y="9" width="2" height="1" fill="#FF7B97"/><rect x="11" y="9" width="2" height="1" fill="#FF7B97"/><path d="M6,8 h4 v1 h-4 z M5,9 h1 v2 h-1 z M10,9 h1 v2 h-1 z M6,11 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M6,9 h4 v2 h-4 z" fill="#FF8FA3" /><path d="M6,10 h1 v1 h-1 z M9,10 h1 v1 h-1 z" fill="#3C2F2F"/><path d="M4,1 h8 v1 h-8 z M3,2 h1 v2 h-1 z M12,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z M12,4 h2 v1 h-2 z M3,5 h10 v1 h-10 z" fill="#3C2F2F" /><path d="M4,2 h8 v2 h-8 z M3,4 h10 v1 h-10 z" fill="#211B1B" /><path d="M4,2 h8 v1 h-8 z" fill="#3D3333"/></svg>`,
  pig_black_parted: `<svg viewBox="0 0 16 16" width="64" height="64"><path d="M2,1 h2 v1 h-2 z M1,2 h1 v2 h-1 z M4,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M2,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M2,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M12,1 h2 v1 h-2 z M11,2 h1 v2 h-1 z M14,2 h1 v2 h-1 z M12,4 h2 v1 h-2 z" fill="#3C2F2F" /><path d="M12,2 h2 v2 h-2 z" fill="#FFD2DC" /><path d="M13,2 h1 v2 h-1 z" fill="#FF8FA3" /><path d="M4,3 h8 v1 h-8 z M3,4 h10 v1 h-10 z M2,5 h12 v7 h-12 z M3,12 h10 v1 h-10 z M4,13 h8 v1 h-8 z" fill="#3C2F2F"/><path d="M4,4 h8 v1 h-8 z M3,5 h10 v7 h-10 z M4,12 h8 v1 h-8 z" fill="#FFD2DC"/><rect x="4" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="10" y="7" width="2" height="2" fill="#3C2F2F"/><rect x="3" y="9" width="2" height="1" fill="#FF7B97"/><rect x="11" y="9" width="2" height="1" fill="#FF7B97"/><path d="M6,8 h4 v1 h-4 z M5,9 h1 v2 h-1 z M10,9 h1 v2 h-1 z M6,11 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M6,9 h4 v2 h-4 z" fill="#FF8FA3" /><path d="M6,10 h1 v1 h-1 z M9,10 h1 v1 h-1 z" fill="#3C2F2F" /><path d="M4,1 h8 v1 h-8 z M3,2 h1 v2 h-1 z M12,2 h1 v2 h-1 z M2,4 h2 v1 h-2 z M12,4 h2 v1 h-2 z M3,5 h10 v1 h-10 z" fill="#3C2F2F" /><path d="M4,2 h8 v2 h-8 z M3,4 h10 v1 h-10 z" fill="#211B1B" /><path d="M4,2 h8 v1 h-8 z" fill="#3D3333"/><path d="M3,7 h3 v2 h-3 z M10,7 h3 v2 h-3 z M6,7 h4 v1 h-4 z" fill="#3C2F2F" /><rect x="4" y="7" width="1" height="1" fill="#FFFFFF" /><rect x="11" y="7" width="1" height="1" fill="#FFFFFF" /></svg>`
};

const AVATAR_NAMES = {
  pig_curly: "หมูใส่แว่นตา",
  pig_brown_long: "หมูผมทองสุดเท่",
  pig_black_straight: "หมูผมดำยาว",
  pig_black_long: "หมูผมสั้นดำ",
  pig_black_parted: "หมูแว่นดำสุดคูล"
};

const MOOD_TEXTS = {
  cry: "ไม่ไหวแล้ว (X_X)",
  tired: "เหนื่อยล้า (i_i)",
  ok: "โอเคอยู่ (^-^)",
  good: "สบายดี (o^^o)",
  strong: "ไหวสบายมาก! (*v*)"
};

// Heart Status Descriptions mapping based on score
function getScoreDescription(score) {
  if (score <= 20) {
    return "มีไรให้นี่ช่วยได้น้าา กอดๆ นะเตงงงง (X_X)";
  } else if (score <= 40) {
    return "วายโซเหนื่อยละหนู พักผ่อนบ้างนะคราฟอ้วน (i_i)";
  } else if (score <= 60) {
    return "อยู่ในเกณฑ์ปานกลาง นี่ว่าแกไหว สู้ๆ นะ! [v]";
  } else if (score <= 80) {
    return "เก่งมากกก มีไรก็บอก สู้ๆ ไอพวกหมู !! (*^-^*)";
  } else {
    return "พลังใจเต็มเปี่ยม! ไปทำงานต่อกัน (*o*)";
  }
}

const STATUS_PIXEL_SVGS = {
  level1: `<svg viewBox="0 0 16 16" width="24" height="24" class="status-svg"><path d="M3,2 h3 v1 h-3 z M10,2 h3 v1 h-3 z M2,3 h1 v2 h-1 z M6,3 h1 v2 h-1 z M9,3 h1 v2 h-1 z M13,3 h1 v2 h-1 z M1,5 h1 v3 h-1 z M14,5 h1 v3 h-1 z M2,8 h1 v1 h-1 z M13,8 h1 v1 h-1 z M3,9 h2 v1 h-2 z M11,9 h2 v1 h-2 z M5,10 h2 v1 h-2 z M9,10 h2 v1 h-2 z M7,11 h2 v2 h-2 z" fill="#3C2F2F" /><path d="M3,3 h3 v1 h-3 z M10,3 h3 v1 h-3 z M2,5 h12 v3 h-12 z M3,8 h10 v1 h-10 z M5,9 h6 v1 h-6 z M7,10 h2 v1 h-2 z" fill="#FF8FA3" /><path d="M5,6 h2 v2 h-2 z M7,7 h2 v2 h-2 z" fill="#FFFFFF" /><path d="M6,7 h1 v1 h-1 z" fill="#FAF6EE" /></svg>`,
  level2: `<svg viewBox="0 0 16 16" width="24" height="24" class="status-svg"><path d="M7,1 h2 v1 h-2 z M6,2 h1 v2 h-1 z M9,2 h1 v2 h-1 z M5,4 h1 v2 h-1 z M10,4 h1 v2 h-1 z M4,6 h1 v4 h-1 z M11,6 h1 v4 h-1 z M5,10 h1 v2 h-1 z M10,10 h1 v2 h-1 z M6,12 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M7,2 h2 v2 h-2 z M6,4 h4 v2 h-4 z M5,6 h6 v4 h-6 z M6,10 h4 v2 h-4 z" fill="#4FC3F7" /><path d="M7,5 h1 v5 h-1 z M6,6 h1 v2 h-1 z" fill="#FFFFFF" /></svg>`,
  level3: `<svg viewBox="0 0 16 16" width="24" height="24" class="status-svg"><path d="M5,4 h2 v1 h-2 z M7,2 h2 v2 h-2 z M9,1 h2 v1 h-2 z M11,2 h1 v2 h-1 z M10,4 h1 v2 h-1 z M8,6 h2 v1 h-2 z M7,7 h1 v5 h-1 z M4,7 h3 v1 h-3 z M3,8 h1 v2 h-1 z M4,10 h2 v1 h-2 z M6,12 h3 v1 h-3 z" fill="#3C2F2F" /><path d="M7,8 h1 v4 h-1 z" fill="#8B5A2B" /><path d="M4,8 h3 v1 h-3 z M4,9 h2 v1 h-2 z" fill="#9BD6A3" /><path d="M5,8 h1 v1 h-1 z" fill="#68A873" /><path d="M8,3 h2 v1 h-2 z M9,4 h2 v1 h-2 z M8,5 h2 v1 h-2 z" fill="#9BD6A3" /><path d="M9,3 h1 v2 h-1 z" fill="#68A873" /></svg>`,
  level4: `<svg viewBox="0 0 16 16" width="24" height="24" class="status-svg"><path d="M6,1 h4 v1 h-4 z M5,2 h1 v1 h-1 z M10,2 h1 v1 h-1 z M3,3 h2 v1 h-2 z M11,3 h2 v1 h-2 z M2,4 h1 v2 h-1 z M13,4 h1 v2 h-1 z M1,6 h1 v4 h-1 z M14,6 h1 v4 h-1 z M2,10 h1 v2 h-1 z M13,10 h1 v2 h-1 z M3,12 h2 v1 h-2 z M11,12 h2 v1 h-2 z M5,13 h1 v1 h-1 z M10,13 h1 v1 h-1 z M6,14 h4 v1 h-4 z" fill="#3C2F2F" /><path d="M6,2 h4 v1 h-4 z M5,3 h6 v1 h-6 z M3,4 h10 v2 h-10 z M2,6 h12 v4 h-12 z M3,10 h10 v2 h-10 z M5,12 h6 v1 h-6 z M6,13 h4 v1 h-4 z" fill="#FFB7C5" /><rect x="7" y="7" width="2" height="2" fill="#FAD074" /><path d="M6,3 h4 v1 h-4 z M3,5 h2 v1 h-2 z M11,5 h2 v1 h-2 z M2,7 h2 v1 h-2 z M12,7 h2 v1 h-2 z M3,11 h2 v1 h-2 z M11,11 h2 v1 h-2 z M6,12 h4 v1 h-4 z" fill="#FF8FA3" /></svg>`,
  level5: `<svg viewBox="0 0 16 16" width="24" height="24" class="status-svg"><path d="M7,1 h2 v2 h-2 z M6,3 h1 v1 h-1 z M9,3 h1 v1 h-1 z M5,4 h1 v2 h-1 z M10,4 h1 v2 h-1 z M2,6 h3 v1 h-3 z M11,6 h3 v1 h-3 z M1,7 h1 v2 h-1 z M14,7 h1 v2 h-1 z M2,9 h3 v1 h-3 z M11,9 h3 v1 h-3 z M5,10 h1 v2 h-1 z M10,10 h1 v2 h-1 z M6,12 h1 v1 h-1 z M9,12 h1 v1 h-1 z M7,13 h2 v2 h-2 z" fill="#3C2F2F" /><path d="M7,3 h2 v1 h-2 z M6,4 h4 v2 h-4 z M5,6 h6 v4 h-6 z M6,10 h4 v2 h-4 z M7,12 h2 v1 h-2 z" fill="#FFD54F" /><path d="M8,4 h1 v8 h-1 z M7,5 h1 v6 h-1 z" fill="#FFF" /><path d="M6,7 h1 v2 h-1 z M9,7 h1 v2 h-1 z" fill="#F5B041" /></svg>`
};

function getScoreLevelKey(score) {
  if (score <= 20) return 'level1';
  if (score <= 40) return 'level2';
  if (score <= 60) return 'level3';
  if (score <= 80) return 'level4';
  return 'level5';
}

// Pixel Heart SVG used in grid
const HEART_SVG = `
<svg viewBox="0 0 16 16">
  <path class="heart-border" d="M3,2 h3 v1 h-3 z M10,2 h3 v1 h-3 z M2,3 h1 v2 h-1 z M6,3 h1 v2 h-1 z M9,3 h1 v2 h-1 z M13,3 h1 v2 h-1 z M1,5 h1 v3 h-1 z M14,5 h1 v3 h-1 z M2,8 h1 v1 h-1 z M13,8 h1 v1 h-1 z M3,9 h2 v1 h-2 z M11,9 h2 v1 h-2 z M5,10 h2 v1 h-2 z M9,10 h2 v1 h-2 z M7,11 h2 v2 h-2 z" fill="#3C2F2F" />
  <path class="heart-fill" d="M3,3 h3 v1 h-3 z M10,3 h3 v1 h-3 z M2,5 h12 v3 h-12 z M3,8 h10 v1 h-10 z M5,9 h6 v1 h-6 z M7,10 h2 v1 h-2 z" fill="currentColor" />
</svg>`;

// ==========================================================================
// 1. Audio System (Chiptune Synthesizer)
// ==========================================================================
let audioCtx = null;

function initAudio() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

// Sound playing functions
const sounds = {
  // Navigation / Click sound (short double blip)
  click() {
    if (!state.soundEnabled) return;
    initAudio();
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'triangle';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.setValueAtTime(450, now + 0.05);

    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.12);

    osc.start(now);
    osc.stop(now + 0.12);
  },

  // Soft hover sound with pitch shifting based on index (1-100)
  hover(index) {
    if (!state.soundEnabled) return;
    initAudio();
    const now = audioCtx.currentTime;

    // Scale frequency from 150Hz to 600Hz
    const freq = 180 + (index * 4);

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.03, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    osc.start(now);
    osc.stop(now + 0.06);
  },

  // Heart score locked sound
  lock() {
    if (!state.soundEnabled) return;
    initAudio();
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    osc.type = 'square';
    osc.frequency.setValueAtTime(400, now);
    osc.frequency.setValueAtTime(600, now + 0.08);

    gain.gain.setValueAtTime(0.05, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.start(now);
    osc.stop(now + 0.2);
  },

  // Level Up / Quest Victory Melody
  victory() {
    if (!state.soundEnabled) return;
    initAudio();
    const now = audioCtx.currentTime;

    // Victory chord progression
    const notes = [
      { f: 523.25, t: 0 },     // C5
      { f: 659.25, t: 0.08 },  // E5
      { f: 783.99, t: 0.16 },  // G5
      { f: 1046.50, t: 0.24 }, // C6
      { f: 1318.51, t: 0.36 }  // E6 (sustained)
    ];

    notes.forEach(note => {
      const startTime = now + note.t;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(note.f, startTime);

      const duration = (note.f === 1318.51) ? 0.6 : 0.3;
      gain.gain.setValueAtTime(0.05, startTime);
      gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

      osc.start(startTime);
      osc.stop(startTime + duration);
    });
  }
};

// ==========================================================================
// 2. Sakura Petal Canvas Animation
// ==========================================================================
const canvas = document.getElementById('sakura-canvas');
const ctx = canvas.getContext('2d');

let petals = [];
const maxPetals = 45;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Initialise petals
for (let i = 0; i < maxPetals; i++) {
  petals.push(createPetal(true));
}

function createPetal(randomY = false) {
  return {
    x: Math.random() * canvas.width,
    y: randomY ? Math.random() * canvas.height : -10,
    size: Math.random() * 6 + 4, // 4px to 10px pixel size
    speedY: Math.random() * 1.2 + 0.6,
    speedX: Math.random() * 0.8 - 0.2,
    wiggle: Math.random() * 2,
    wiggleSpeed: Math.random() * 0.02 + 0.01,
    color: Math.random() > 0.4 ? '#FFB7C5' : '#FF8FA3' // Random soft or dark pink
  };
}

function animateSakura() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < petals.length; i++) {
    const p = petals[i];

    // Draw pixelated square petal
    ctx.fillStyle = p.color;
    ctx.fillRect(Math.floor(p.x), Math.floor(p.y), p.size, p.size);

    // Fall and float logic
    p.y += p.speedY;
    p.wiggle += p.wiggleSpeed;
    p.x += p.speedX + Math.sin(p.wiggle) * 0.5;

    // Recycle if out of bounds
    if (p.y > canvas.height || p.x > canvas.width || p.x < -10) {
      petals[i] = createPetal(false);
    }
  }

  requestAnimationFrame(animateSakura);
}

// Start animation
animateSakura();

// ==========================================================================
// 3. Heart Grid (100 Hearts) rating logic
// ==========================================================================
const heartGrid = document.getElementById('heart-grid');
const heartScoreText = document.getElementById('heart-score');
const scoreStatusDesc = document.getElementById('score-status-desc');

let isMouseDown = false;

// Generate 100 hearts
function buildHeartGrid() {
  heartGrid.innerHTML = '';
  for (let i = 1; i <= 100; i++) {
    const heart = document.createElement('div');
    heart.className = 'pixel-heart empty';
    heart.dataset.index = i;
    heart.innerHTML = HEART_SVG;

    // Events
    heart.addEventListener('mouseenter', () => handleHeartHover(i));
    heart.addEventListener('mousedown', (e) => {
      e.preventDefault();
      isMouseDown = true;
      selectScore(i);
    });

    // Support Touch Screens (Mobile)
    heart.addEventListener('touchstart', (e) => {
      e.preventDefault();
      isMouseDown = true;
      selectScore(i);
    });

    heartGrid.appendChild(heart);
  }
  updateHeartsVisual(state.score);
}

// Handle Hover
function handleHeartHover(index) {
  if (isMouseDown) {
    selectScore(index);
  } else {
    updateHeartsVisual(index, true); // temporary highlight
    sounds.hover(index);
  }
}

// Mouse Leave Grid restores locked score visual state
heartGrid.addEventListener('mouseleave', () => {
  if (!isMouseDown) {
    updateHeartsVisual(state.score);
  }
});

// Window-wide mouseup to end drag state
window.addEventListener('mouseup', () => {
  if (isMouseDown) {
    isMouseDown = false;
    sounds.lock();
  }
});
window.addEventListener('touchend', () => {
  if (isMouseDown) {
    isMouseDown = false;
    sounds.lock();
  }
});

// Drag handle for touch screens
heartGrid.addEventListener('touchmove', (e) => {
  if (!isMouseDown) return;
  const touch = e.touches[0];
  const element = document.elementFromPoint(touch.clientX, touch.clientY);
  if (element) {
    const heart = element.closest('.pixel-heart');
    if (heart) {
      const index = parseInt(heart.dataset.index);
      if (index && index !== state.score) {
        selectScore(index);
      }
    }
  }
});

// Set score state
function selectScore(index) {
  state.score = index;
  heartScoreText.textContent = index;
  const levelKey = getScoreLevelKey(index);
  const iconSvg = STATUS_PIXEL_SVGS[levelKey];
  scoreStatusDesc.innerHTML = `${iconSvg} <span>${getScoreDescription(index)}</span>`;
  updateHeartsVisual(index);
  if (isMouseDown) {
    sounds.hover(index);
  }
}

// Update DOM elements visual state
function updateHeartsVisual(limit, temp = false) {
  const hearts = heartGrid.querySelectorAll('.pixel-heart');
  hearts.forEach(h => {
    const idx = parseInt(h.dataset.index);
    if (idx <= limit) {
      h.classList.remove('empty');
      h.classList.add('filled');
    } else {
      h.classList.remove('filled');
      h.classList.add('empty');
    }
  });
}

// ==========================================================================
// 4. Form Actions & Step Navigation
// ==========================================================================

// Step controllers
function updateStep(step) {
  state.currentStep = step;

  // Hide all sections
  document.querySelectorAll('.step-section').forEach(s => s.classList.remove('active'));

  // Show target section
  const targetSection = document.getElementById(`step-${step}`);
  if (targetSection) {
    targetSection.classList.add('active');
  }

  // Update progress bar
  const progressText = document.getElementById('progress-text');
  const progressBarInner = document.getElementById('progress-bar-inner');
  const percentage = step * 25;

  progressText.textContent = `ขั้นตอนที่ ${step}/4`;
  progressBarInner.style.width = `${percentage}%`;

  // Play navigation chime
  sounds.click();
}

// Validate inputs based on current step
function validateAndProceed(nextStep) {
  if (state.currentStep === 1) {
    const nicknameInput = document.getElementById('input-nickname');
    const val = nicknameInput.value.trim();
    if (!val) {
      nicknameInput.focus();
      // Flash input border red
      nicknameInput.style.borderColor = '#ff7b7b';
      setTimeout(() => nicknameInput.style.borderColor = 'var(--color-border)', 500);
      return;
    }
    state.nickname = val;
  }

  if (state.currentStep === 3) {
    const q1 = document.getElementById('textarea-future');
    const q2 = document.getElementById('textarea-needs');

    let valid = true;
    if (!q1.value.trim()) {
      q1.style.borderColor = '#ff7b7b';
      setTimeout(() => q1.style.borderColor = 'var(--color-border)', 500);
      valid = false;
    }
    if (!q2.value.trim()) {
      q2.style.borderColor = '#ff7b7b';
      setTimeout(() => q2.style.borderColor = 'var(--color-border)', 500);
      valid = false;
    }
    if (!valid) return;
  }

  if (nextStep === 4) {
    populateReviewScreen();
  }

  updateStep(nextStep);
}

// Compile reviews inside step 4
function populateReviewScreen() {
  document.getElementById('review-avatar-display').innerHTML = AVATAR_SVGS[state.selectedAvatar];
  document.getElementById('review-name').textContent = state.nickname;
  document.getElementById('review-score').textContent = `${state.score}/100`;
  document.getElementById('review-mood').textContent = MOOD_TEXTS[state.selectedMood];

  document.getElementById('review-q1').textContent = document.getElementById('textarea-future').value.trim();
  document.getElementById('review-q2').textContent = document.getElementById('textarea-needs').value.trim();

  const detail = document.getElementById('textarea-mood-detail').value.trim();
  document.getElementById('review-q3').textContent = detail || "ไม่มีข้อมูลเพิ่มเติม";
}

// Setup Event Listeners
document.getElementById('btn-go-to-step-2').addEventListener('click', () => validateAndProceed(2));
document.getElementById('btn-go-to-step-3').addEventListener('click', () => validateAndProceed(3));
document.getElementById('btn-go-to-step-4').addEventListener('click', () => validateAndProceed(4));

// Apply back step selectors
document.querySelectorAll('.btn-prev').forEach(btn => {
  btn.addEventListener('click', () => {
    if (state.currentStep > 1) {
      updateStep(state.currentStep - 1);
    }
  });
});

// Populate avatar SVGs in the selector dynamically from AVATAR_SVGS mapping
document.querySelectorAll('.avatar-option').forEach(opt => {
  const avatarKey = opt.dataset.avatar;
  const wrapper = opt.querySelector('.avatar-img-wrapper');
  if (wrapper && AVATAR_SVGS[avatarKey]) {
    wrapper.innerHTML = AVATAR_SVGS[avatarKey];
    const svgEl = wrapper.querySelector('svg');
    if (svgEl) {
      svgEl.classList.add('avatar-svg');
    }
  }
});

// Avatar selection click
document.querySelectorAll('.avatar-option').forEach(opt => {
  opt.addEventListener('click', () => {
    document.querySelectorAll('.avatar-option').forEach(o => o.classList.remove('selected'));
    opt.classList.add('selected');
    state.selectedAvatar = opt.dataset.avatar;
    sounds.click();
  });
});

// Mood selection click
document.querySelectorAll('.mood-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.mood-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    state.selectedMood = btn.dataset.mood;
    sounds.click();
  });
});

// Audio Toggle button
document.getElementById('btn-audio-toggle').addEventListener('click', () => {
  state.soundEnabled = !state.soundEnabled;
  const icon = document.getElementById('audio-icon');
  const btn = document.getElementById('btn-audio-toggle');

  if (state.soundEnabled) {
    btn.innerHTML = `<span id="audio-icon">🔊</span> เสียง: เปิด`;
    sounds.click();
  } else {
    btn.innerHTML = `<span id="audio-icon">🔇</span> เสียง: ปิด`;
  }
});

// ==========================================================================
// 5. Submit, Export Certificate and Storage
// ==========================================================================

const modalSuccess = document.getElementById('modal-success');
const btnSubmit = document.getElementById('btn-submit-quest');

btnSubmit.addEventListener('click', submitQuestForm);

function submitQuestForm() {
  sounds.victory();

  // Format dates
  const today = new Date();
  const dateStr = `${today.getDate().toString().padStart(2, '0')}/${(today.getMonth() + 1).toString().padStart(2, '0')}/${today.getFullYear()}`;

  // Load variables into card template
  document.getElementById('card-date-display').textContent = dateStr;
  document.getElementById('card-name-display').textContent = state.nickname;
  document.getElementById('card-avatar-placeholder').innerHTML = AVATAR_SVGS[state.selectedAvatar];

  // HP Bar & text
  const hpBar = document.getElementById('card-hp-bar');
  hpBar.style.width = `${state.score}%`;
  document.getElementById('card-hp-value').textContent = `${state.score}/100`;

  // Map score description inside card status
  const levelKey = getScoreLevelKey(state.score);
  const iconSvg = STATUS_PIXEL_SVGS[levelKey];
  document.getElementById('card-status-val').innerHTML = `${iconSvg} <span>${getScoreDescription(state.score)}</span>`;

  // Set Quest textual responses
  const q1Text = document.getElementById('textarea-future').value.trim();
  const q2Text = document.getElementById('textarea-needs').value.trim();
  document.getElementById('card-q1-display').textContent = q1Text;
  document.getElementById('card-q2-display').textContent = q2Text;

  // Save log entry to LocalStorage
  const record = {
    id: Date.now(),
    date: dateStr,
    nickname: state.nickname,
    avatar: state.selectedAvatar,
    score: state.score,
    mood: state.selectedMood,
    q1: q1Text,
    q2: q2Text,
    q3: document.getElementById('textarea-mood-detail').value.trim()
  };

  saveRecordToHistory(record);

  // Disable submit button and show loading indicator
  btnSubmit.disabled = true;
  const originalBtnText = btnSubmit.innerHTML;
  btnSubmit.innerHTML = "⌛ กำลังส่งข้อมูล...";

  // Post data to Google Sheets Apps Script API
  fetch(GOOGLE_SHEET_URL, {
    method: "POST",
    mode: "no-cors", // Bypasses CORS redirect blockages, highly reliable for writing data
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(record)
  })
  .then(() => {
    // Display Success Modal
    modalSuccess.classList.add('active');
  })
  .catch(err => {
    console.error("Error sending data to Google Sheet:", err);
    // Display Success Modal anyway so UX isn't broken
    modalSuccess.classList.add('active');
  })
  .finally(() => {
    // Restore button state
    btnSubmit.disabled = false;
    btnSubmit.innerHTML = originalBtnText;
  });
}

// LocalStorage helpers
function saveRecordToHistory(record) {
  let list = [];
  try {
    const raw = localStorage.getItem('sinwat_health_history');
    if (raw) list = JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }

  list.unshift(record); // Prepend so newest is first
  localStorage.setItem('sinwat_health_history', JSON.stringify(list));
}

// Download canvas PNG
document.getElementById('btn-download-card').addEventListener('click', () => {
  const cardElement = document.getElementById('health-card');
  sounds.click();

  // Show downloading indicator
  const btn = document.getElementById('btn-download-card');
  const origText = btn.textContent;
  btn.textContent = "⌛ กำลังดาวน์โหลด...";
  btn.disabled = true;

  html2canvas(cardElement, {
    scale: 2, // Double size for high resolution pixel fonts
    backgroundColor: null,
    logging: false
  }).then(canvas => {
    const link = document.createElement('a');
    link.download = `sinwat-health-card-${state.nickname}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    btn.textContent = origText;
    btn.disabled = false;
  }).catch(err => {
    console.error("Canvas export failed:", err);
    alert("เกิดข้อผิดพลาดในการดาวน์โหลดภาพ กรุณาลองใหม่อีกครั้ง");
    btn.textContent = origText;
    btn.disabled = false;
  });
});

// Copy formatted summary for Line/Slack messaging
document.getElementById('btn-copy-summary').addEventListener('click', () => {
  sounds.click();
  const q1Text = document.getElementById('textarea-future').value.trim();
  const q2Text = document.getElementById('textarea-needs').value.trim();
  const q3Text = document.getElementById('textarea-mood-detail').value.trim() || "ไม่มีข้อมูลเพิ่มเติม";

  const text = `* SINWAT HEALTH QUEST SUMMARY *
ผู้กล้า: ${state.nickname} (${AVATAR_NAMES[state.selectedAvatar]})
พลังชีวิตใจ (HP): ${state.score}/100 [HP]
สถานะ: ${getScoreDescription(state.score)}
ระดับความไหว: ${MOOD_TEXTS[state.selectedMood]}
---------------------------------
[QUEST 01] เป้าหมาย 1 ปี:
"${q1Text}"

[QUEST 02] สิ่งที่อยากได้รับการสนับสนุน:
"${q2Text}"

[NOTE] รายละเอียดเพิ่มเติม:
"${q3Text}"
---------------------------------
* "ทะนุถนอมหัวใจ ก้าวไปด้วยกันทีละพิกเซล" *`;

  navigator.clipboard.writeText(text).then(() => {
    const btn = document.getElementById('btn-copy-summary');
    const origText = btn.textContent;
    btn.textContent = "✓ คัดลอกสำเร็จ!";
    setTimeout(() => {
      btn.textContent = origText;
    }, 2000);
  }).catch(err => {
    console.error("Failed to copy text:", err);
    alert("ไม่สามารถคัดลอกได้อัตโนมัติ กรุณาลองคัดลอกด้วยตนเอง");
  });
});

// Close modal success
document.getElementById('btn-close-modal').addEventListener('click', () => {
  modalSuccess.classList.remove('active');
  sounds.click();
  // Reset form steps to step 1
  resetForm();
});

function resetForm() {
  document.getElementById('input-nickname').value = '';
  document.getElementById('textarea-future').value = '';
  document.getElementById('textarea-needs').value = '';
  document.getElementById('textarea-mood-detail').value = '';

  // Reset states
  state.score = 50;
  state.selectedMood = 'ok';

  // Rebuild grid visual
  updateHeartsVisual(50);
  heartScoreText.textContent = '50';
  const initialLevelKey = getScoreLevelKey(50);
  const initialIconSvg = STATUS_PIXEL_SVGS[initialLevelKey];
  scoreStatusDesc.innerHTML = `${initialIconSvg} <span>${getScoreDescription(50)}</span>`;

  // Reset mood buttons
  document.querySelectorAll('.mood-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.mood === 'ok') btn.classList.add('active');
  });

  updateStep(1);
}

// ==========================================================================
// 6. History Logs Dialog Logic
// ==========================================================================
const modalHistory = document.getElementById('modal-history');
const historyList = document.getElementById('history-log-list');

document.getElementById('btn-show-history').addEventListener('click', () => {
  sounds.click();
  renderHistoryList();
  modalHistory.classList.add('active');
});

document.getElementById('btn-close-history').addEventListener('click', () => {
  sounds.click();
  modalHistory.classList.remove('active');
});

document.getElementById('btn-close-history-footer').addEventListener('click', () => {
  sounds.click();
  modalHistory.classList.remove('active');
});

document.getElementById('btn-clear-history').addEventListener('click', () => {
  sounds.click();
  if (confirm("คุณแน่ใจหรือไม่ว่าต้องการลบประวัติการประเมินทั้งหมด? การกระทำนี้ไม่สามารถย้อนกลับได้")) {
    localStorage.removeItem('sinwat_health_history');
    renderHistoryList();
  }
});

function renderHistoryList() {
  let list = [];
  try {
    const raw = localStorage.getItem('sinwat_health_history');
    if (raw) list = JSON.parse(raw);
  } catch (e) {
    console.error(e);
  }

  if (list.length === 0) {
    historyList.innerHTML = `<div class="no-history-msg">ยังไม่มีการบันทึกประวัติความสุขใจในขณะนี้ ลองทำแบบประเมินครั้งแรกดูสิ!</div>`;
    return;
  }

  historyList.innerHTML = '';
  list.forEach(item => {
    const row = document.createElement('div');
    row.className = 'history-item';

    const moodStr = MOOD_TEXTS[item.mood] || item.mood;

    row.innerHTML = `
      <div class="history-info">
        <span class="history-date">[DATE] ${item.date}</span>
        <span class="history-name">${item.nickname} [${AVATAR_NAMES[item.avatar] || item.avatar}]</span>
        <span class="history-date">ไหวมั้ย: ${moodStr}</span>
      </div>
      <div class="history-details">
        <span class="history-rating">HP ${item.score}/100</span>
      </div>
    `;
    historyList.appendChild(row);
  });
}

// Initialise Application
buildHeartGrid();
selectScore(50);
