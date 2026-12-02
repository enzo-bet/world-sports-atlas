/* World Sports Atlas: drawings for entries with no free photo, picked from the sport they belong to. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    football: h => `<circle cx="110" cy="74" r="44" fill="#fff" stroke="#222" stroke-width="3"/><path d="M110 52l18 13-7 21h-22l-7-21z" fill="#222"/><path d="M110 52V32M128 65l18-6M121 86l12 16M99 86l-12 16M92 65l-18-6" stroke="#222" stroke-width="3"/>`,
    basketball: h => `<circle cx="110" cy="74" r="44" fill="#e87a2a" stroke="#6b3410" stroke-width="3"/><path d="M66 74h88M110 30v88M78 44q20 30 0 60M142 44q-20 30 0 60" fill="none" stroke="#6b3410" stroke-width="3"/>`,
    tennis: h => `<ellipse cx="96" cy="60" rx="30" ry="38" fill="none" stroke="hsl(${h} 60% 45%)" stroke-width="7" transform="rotate(-30 96 60)"/><path d="M80 52l32 16M84 40l26 34M92 32l12 46" stroke="#ddd" stroke-width="1.5" transform="rotate(-30 96 60)"/><path d="M114 92l26 34" stroke="#3b2a1a" stroke-width="9" stroke-linecap="round"/><circle cx="150" cy="54" r="15" fill="#d4e94a"/><path d="M137 48q13 6 26 0M137 60q13-6 26 0" fill="none" stroke="#fff" stroke-width="2"/>`,
    baseball: h => `<circle cx="110" cy="74" r="40" fill="#fbfaf4" stroke="#bbb" stroke-width="2"/><path d="M84 44q14 30 0 60M136 44q-14 30 0 60" fill="none" stroke="#d6354a" stroke-width="3" stroke-dasharray="4 4"/><path d="M40 126L150 30" stroke="#a0703a" stroke-width="9" stroke-linecap="round" opacity=".85"/>`,
    hockey: h => `<path d="M70 26l26 86h44" fill="none" stroke="#8a5a2b" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="150" cy="118" rx="18" ry="6" fill="#111"/><rect x="132" y="112" width="36" height="6" fill="#111"/>`,
    amfootball: h => `<ellipse cx="110" cy="74" rx="52" ry="30" fill="#8a4a20" stroke="#4a2410" stroke-width="3" transform="rotate(-25 110 74)"/><path d="M92 74h36M98 68v12M106 68v12M114 68v12M122 68v12" stroke="#fff" stroke-width="3" transform="rotate(-25 110 74)"/>`,
    rugby: h => `<ellipse cx="110" cy="74" rx="50" ry="32" fill="#f2efe4" stroke="#7a7a6a" stroke-width="3" transform="rotate(-25 110 74)"/><path d="M70 74h80" stroke="hsl(${h} 60% 40%)" stroke-width="8" transform="rotate(-25 110 74)"/>`,
    golf: h => `<path d="M60 120q50-14 100 0" fill="#5aa84a"/><path d="M118 118V34" stroke="#ddd" stroke-width="3"/><path d="M118 34l30 10-30 10z" fill="#d6354a"/><circle cx="82" cy="104" r="8" fill="#fff" stroke="#bbb"/><ellipse cx="118" cy="118" rx="7" ry="2.5" fill="#222"/>`,
    bike: h => `<circle cx="72" cy="96" r="26" fill="none" stroke="#333" stroke-width="5"/><circle cx="148" cy="96" r="26" fill="none" stroke="#333" stroke-width="5"/><path d="M72 96l28-40h40l8 40M100 56l20 40h28M120 96l-8-48h-12M136 48h12" fill="none" stroke="hsl(${h} 70% 45%)" stroke-width="5" stroke-linejoin="round"/>`,
    swim: h => `<circle cx="96" cy="56" r="10" fill="#f1c9a5"/><path d="M60 72q20-14 40 0t40 0" fill="none" stroke="#f1c9a5" stroke-width="8" stroke-linecap="round"/>${[88, 104, 120].map((y, i) => `<path d="M40 ${y}q15-10 30 0t30 0t30 0t30 0t30 0" fill="none" stroke="hsl(${200 + i * 8} 70% ${55 - i * 6}%)" stroke-width="6"/>`).join("")}`,
    track: h => `${[0, 1, 2, 3].map(i => `<path d="M${40 + i * 8} 120q0-${70 - i * 8} 70-${70 - i * 8}t70 ${70 - i * 8}" fill="none" stroke="${i % 2 ? "#fff" : "#c8553d"}" stroke-width="7" opacity=".9"/>`).join("")}<circle cx="110" cy="44" r="8" fill="#222"/><path d="M110 52l-6 22 12 10M104 74l-14 10M108 60l14-6" stroke="#222" stroke-width="5" stroke-linecap="round"/>`,
    glove: h => `<path d="M70 70q0-34 36-34h20q26 0 26 30v24q0 16-16 22l-4 18H94l-4-14q-20-6-20-46z" fill="#c62828" stroke="#6e1212" stroke-width="3"/><path d="M118 58q-2 20 12 26" fill="none" stroke="#6e1212" stroke-width="3"/><rect x="90" y="118" width="46" height="12" rx="3" fill="#f2efe4"/>`,
    trophy: h => `<path d="M80 30h60v20q0 34-30 38q-30-4-30-38z" fill="#e8c25a" stroke="#9c7a20" stroke-width="3"/><path d="M80 40H62q0 24 22 26M140 40h18q0 24-22 26" fill="none" stroke="#9c7a20" stroke-width="5"/><rect x="102" y="88" width="16" height="16" fill="#c9a23a"/><rect x="84" y="104" width="52" height="14" rx="2" fill="#5b4a2a"/>`,
    medal: h => `<path d="M88 24l22 40 22-40" fill="none" stroke="hsl(${h} 60% 45%)" stroke-width="14"/><circle cx="110" cy="88" r="28" fill="#e8c25a" stroke="#9c7a20" stroke-width="4"/><path d="M110 74l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#9c7a20"/>`,
    crest: h => `<path d="M64 30h92v40q0 36-46 54q-46-18-46-54z" fill="hsl(${h} 65% 40%)" stroke="hsl(${h} 65% 22%)" stroke-width="4"/><path d="M64 58h92" stroke="hsl(${(h + 180) % 360} 60% 60%)" stroke-width="10"/><circle cx="110" cy="84" r="14" fill="#fff"/><path d="M110 74l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="hsl(${h} 65% 40%)"/>`,
    whistle: h => `<rect x="70" y="50" width="54" height="40" rx="20" fill="#c9ced6" stroke="#6b737e" stroke-width="3"/><rect x="118" y="56" width="40" height="18" rx="4" fill="#c9ced6" stroke="#6b737e" stroke-width="3"/><circle cx="92" cy="70" r="8" fill="#6b737e"/><path d="M70 64q-20-10-26-30" fill="none" stroke="hsl(${h} 60% 45%)" stroke-width="4"/>`,
    columns: h => `<path d="M48 54L110 26l62 28z" fill="#d9dee6"/><rect x="50" y="54" width="120" height="8" fill="#c3c9d2"/>${[60, 84, 108, 132, 156].map(x => `<rect x="${x - 5}" y="62" width="10" height="50" fill="#eef1f5"/>`).join("")}<rect x="44" y="112" width="132" height="10" fill="#c3c9d2"/>`
  };
  function sportOf(t) {
    if (/basketball|nba\b|euroleague/.test(t)) return "basketball";
    if (/tennis|wimbledon|roland|davis cup|atp\b|wta\b/.test(t)) return "tennis";
    if (/baseball|mlb\b|softball/.test(t)) return "baseball";
    if (/ice hockey|nhl\b|hockey/.test(t)) return "hockey";
    if (/american football|nfl\b|super bowl|gridiron/.test(t)) return "amfootball";
    if (/rugby/.test(t)) return "rugby";
    if (/golf|pga|masters tournament|ryder/.test(t)) return "golf";
    if (/cycl|tour de france|giro|vuelta|bicycle/.test(t)) return "bike";
    if (/swim|diving|water polo|aquatic/.test(t)) return "swim";
    if (/athletics|marathon|sprint|running|track and field|decathlon|biathlon|row/.test(t)) return "track";
    if (/box|martial|judo|karate|taekwondo|wrestl|kickbox|mma|ufc|fencing|kung fu|sumo/.test(t)) return "glove";
    if (/football|soccer|fifa|uefa|premier league|la liga|bundesliga|serie a|futsal/.test(t)) return "football";
    return "";
  }
  function pick(k, x) {
    const t = (String(x[0] || "") + " " + String(x[9] || "") + " " + String(x[10] || "")).toLowerCase(), s = sportOf(t);
    if (k === "sport") return s || "medal";
    if (k === "event" || k === "award" || k === "league") return s && k !== "award" ? s : "trophy";
    if (k === "club" || k === "team" || k === "national") return "crest";
    if (k === "body") return "columns";
    if (k === "footballer") return "football";
    if (k === "teamstar") return s || "medal";
    if (k === "racket") return /golf/.test(t) ? "golf" : "tennis";
    if (k === "athlete") return s || "track";
    if (k === "fighter") return "glove";
    if (k === "coach") return "whistle";
    return "medal";
  }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 45% 35%)" opacity=".3"/>${E[pick(k, x)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#eef4ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.SportsArt = { draw, E, sportOf };
})();
