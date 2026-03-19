/* ══════════════════════════════════════════
   FAKE API – Lista de jogadores
══════════════════════════════════════════ */
const fakeAPI = {
  players: [
    {
      id: 1,
      name: "Dila",
      pos: "PG",
      pts: 22.4,
      reb: 3.1,
      ast: 7.8,
      stl: 2.1,
      blk: 0.3,
      gp: 18,
    },
    {
      id: 2,
      name: "Louis",
      pos: "SG",
      pts: 19.7,
      reb: 4.2,
      ast: 3.5,
      stl: 1.8,
      blk: 0.5,
      gp: 17,
    },
    {
      id: 3,
      name: "Jv",
      pos: "SF",
      pts: 17.3,
      reb: 6.8,
      ast: 2.9,
      stl: 1.2,
      blk: 0.7,
      gp: 16,
    },
    {
      id: 4,
      name: "Igor",
      pos: "PF",
      pts: 15.9,
      reb: 8.5,
      ast: 1.4,
      stl: 0.9,
      blk: 1.8,
      gp: 18,
    },
    {
      id: 5,
      name: "Chrystian",
      pos: "C",
      pts: 13.2,
      reb: 11.2,
      ast: 1.0,
      stl: 0.5,
      blk: 3.1,
      gp: 15,
    },
    {
      id: 6,
      name: "Cinzinha",
      pos: "SG",
      pts: 18.1,
      reb: 3.7,
      ast: 4.4,
      stl: 2.4,
      blk: 0.2,
      gp: 14,
    },
    {
      id: 7,
      name: "André",
      pos: "PG",
      pts: 16.5,
      reb: 2.9,
      ast: 8.1,
      stl: 1.9,
      blk: 0.1,
      gp: 17,
    },
    {
      id: 8,
      name: "Ed",
      pos: "PF",
      pts: 12.8,
      reb: 7.3,
      ast: 1.8,
      stl: 0.7,
      blk: 2.2,
      gp: 13,
    },
    {
      id: 9,
      name: "Juca",
      pos: "SF",
      pts: 20.3,
      reb: 5.5,
      ast: 3.1,
      stl: 1.5,
      blk: 0.9,
      gp: 18,
    },
    {
      id: 10,
      name: "Nogueira",
      pos: "C",
      pts: 10.4,
      reb: 9.8,
      ast: 0.7,
      stl: 0.3,
      blk: 2.8,
      gp: 12,
    },
    {
      id: 11,
      name: "Yashin",
      pos: "SG",
      pts: 21.0,
      reb: 4.0,
      ast: 5.2,
      stl: 2.0,
      blk: 0.4,
      gp: 16,
    },
    {
      id: 12,
      name: "Adriano",
      pos: "PG",
      pts: 14.6,
      reb: 2.5,
      ast: 9.3,
      stl: 2.6,
      blk: 0.0,
      gp: 15,
    },
  ],
  getAll() {
    return Promise.resolve(this.players);
  },
  getStats() {
    const p = this.players;
    return Promise.resolve({
      total: p.length,
      games: 18,
      avgPts: (p.reduce((a, b) => a + b.pts, 0) / p.length).toFixed(1),
    });
  },
};

/* ══════════════════════════════════════════
   CONSTANTS
══════════════════════════════════════════ */
const TEAM_COLORS = [
  { bg: "#8c52ff22", border: "#8c52ff", text: "#8c52ff" },
  { bg: "#cbe17022", border: "#cbe170", text: "#9aaa40" },
  { bg: "#ff8c5222", border: "#ff8c52", text: "#ff8c52" },
  { bg: "#52c8ff22", border: "#52c8ff", text: "#52c8ff" },
  { bg: "#ff525222", border: "#ff5252", text: "#ff5252" },
  { bg: "#52ff9022", border: "#52ff90", text: "#52ff90" },
  { bg: "#ffcd3222", border: "#ffcd32", text: "#ffcd32" },
  { bg: "#ff52c822", border: "#ff52c8", text: "#ff52c8" },
];

const POTE_STYLES = [
  {
    label: "POTE 1",
    bg: "#8c52ff",
    text: "#fff",
    chipBg: "rgba(140,82,255,0.18)",
    chipText: "#b48aff",
  },
  {
    label: "POTE 2",
    bg: "#cbe170",
    text: "#0a0a0a",
    chipBg: "rgba(203,225,112,0.15)",
    chipText: "#cbe170",
  },
  {
    label: "POTE 3",
    bg: "#ff8c52",
    text: "#0a0a0a",
    chipBg: "rgba(255,140,82,0.15)",
    chipText: "#ff8c52",
  },
  {
    label: "POTE 4",
    bg: "#52c8ff",
    text: "#0a0a0a",
    chipBg: "rgba(82,200,255,0.15)",
    chipText: "#52c8ff",
  },
  {
    label: "POTE 5",
    bg: "#ff5252",
    text: "#fff",
    chipBg: "rgba(255,82,82,0.15)",
    chipText: "#ff5252",
  },
];

const AVATAR_COLORS = [
  ["#8c52ff", "#fff"],
  ["#cbe170", "#0a0a0a"],
  ["#ff8c52", "#0a0a0a"],
  ["#52c8ff", "#0a0a0a"],
  ["#ff5252", "#fff"],
  ["#52ff90", "#0a0a0a"],
];

/* ══════════════════════════════════════════
   STATE
══════════════════════════════════════════ */
let allPlayers = [];
let currentSort = "pts";
let sortDir = -1;
let sorteadorPlayers = [];
let currentMode = 2;

// Potes: array of { id, players: [] }
let potes = [
  { id: 1, players: [] },
  { id: 2, players: [] },
  { id: 3, players: [] },
];
let poteIdCounter = 4;

/* ══════════════════════════════════════════
   INIT
══════════════════════════════════════════ */
async function init() {
  allPlayers = await fakeAPI.getAll();
  const stats = await fakeAPI.getStats();
  document.getElementById("hero-players").textContent = stats.total;
  document.getElementById("hero-games").textContent = stats.games;
  document.getElementById("hero-avg").textContent = stats.avgPts;
  renderTable();
  renderPotes();
}

/* ══════════════════════════════════════════
   TABS (main)
══════════════════════════════════════════ */
function showTab(name) {
  document
    .querySelectorAll(".tab-content")
    .forEach((t) => t.classList.remove("active"));
  document
    .querySelectorAll(".nav-btn")
    .forEach((b) => b.classList.remove("active"));
  document.getElementById("tab-" + name).classList.add("active");
  event.currentTarget.classList.add("active");
}

/* ══════════════════════════════════════════
   SORT SUB-TABS
══════════════════════════════════════════ */
function showSortTab(name, btn) {
  document
    .querySelectorAll(".sort-subtab")
    .forEach((t) => (t.style.display = "none"));
  document
    .querySelectorAll(".sort-tab")
    .forEach((b) => b.classList.remove("active"));
  document.getElementById("sort-" + name).style.display = "block";
  btn.classList.add("active");
}

/* ══════════════════════════════════════════
   STATS TABLE
══════════════════════════════════════════ */
function sortBy(col) {
  if (currentSort === col) sortDir *= -1;
  else {
    currentSort = col;
    sortDir = -1;
  }
  document.getElementById("sortSelect").value = col;
  document.querySelectorAll("th[data-col]").forEach((th) => {
    th.classList.remove("sorted");
    const arrow = th.querySelector(".sort-arrow");
    if (arrow) arrow.textContent = "";
  });
  const activeTh = document.querySelector(`th[data-col="${col}"]`);
  if (activeTh) {
    activeTh.classList.add("sorted");
    const arrow = activeTh.querySelector(".sort-arrow");
    if (arrow) arrow.textContent = sortDir === -1 ? "▼" : "▲";
  }
  renderTable();
}

function renderTable() {
  const q = document.getElementById("searchInput").value.toLowerCase();
  const col = document.getElementById("sortSelect").value;
  if (col !== currentSort) {
    currentSort = col;
    sortDir = -1;
  }

  let data = allPlayers.filter((p) => p.name.toLowerCase().includes(q));
  data.sort((a, b) => {
    if (col === "name") return a.name.localeCompare(b.name) * sortDir;
    return (b[col] - a[col]) * sortDir;
  });

  const tbody = document.getElementById("tableBody");
  if (!data.length) {
    tbody.innerHTML = `<tr><td colspan="9" class="empty-table">Nenhum jogador encontrado</td></tr>`;
    return;
  }

  tbody.innerHTML = data
    .map((p, i) => {
      const rank = i + 1;
      const rankClass =
        rank === 1
          ? "gold"
          : rank === 2
          ? "silver"
          : rank === 3
          ? "bronze"
          : "";
      const initials = p.name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("");
      const ac = AVATAR_COLORS[p.id % AVATAR_COLORS.length];
      return `
    <tr>
      <td><span class="rank-badge ${rankClass}">${rank}</span></td>
      <td>
        <div class="player-cell">
          <div class="player-avatar" style="background:${ac[0]};color:${
        ac[1]
      }">${initials}</div>
          <span class="player-name">${p.name}</span>
        </div>
      </td>
      <td><span class="player-pos pos-${p.pos}">${p.pos}</span></td>
      <td class="stat-cell stat-highlight">${p.pts.toFixed(1)}</td>
      <td class="stat-cell">${p.reb.toFixed(1)}</td>
      <td class="stat-cell">${p.ast.toFixed(1)}</td>
      <td class="stat-cell">${p.stl.toFixed(1)}</td>
      <td class="stat-cell">${p.blk.toFixed(1)}</td>
      <td class="stat-cell">${p.gp}</td>
    </tr>`;
    })
    .join("");
}

/* ══════════════════════════════════════════
   POTES SYSTEM
══════════════════════════════════════════ */
function renderPotes() {
  const wrapper = document.getElementById("potesWrapper");
  wrapper.innerHTML = potes
    .map((pote, pi) => {
      const style = POTE_STYLES[pi % POTE_STYLES.length];
      const chipsHtml = pote.players.length
        ? pote.players
            .map(
              (name, ni) => `
          <span class="pote-chip" style="background:${style.chipBg};color:${style.chipText}">
            ${name}
            <button onclick="removePotePlayer(${pote.id}, ${ni})" style="color:${style.chipText}" title="Remover">✕</button>
          </span>`
            )
            .join("")
        : `<span class="pote-empty">Nenhum jogador ainda...</span>`;

      const canDelete = potes.length > 1;

      return `
    <div class="pote-block" id="pote-block-${pote.id}">
      <div class="pote-header">
        <div class="pote-label">
          <span class="pote-badge" style="background:${style.bg};color:${
        style.text
      }">${style.label}</span>
          <span class="pote-count">${pote.players.length} jogador${
        pote.players.length !== 1 ? "es" : ""
      }</span>
        </div>
        <div class="pote-actions">
          <button class="btn btn-outline" onclick="importStatsIntoPote(${
            pote.id
          })" style="font-size:0.7rem;padding:4px 10px">📋 Importar</button>
          ${
            canDelete
              ? `<button class="btn btn-danger" onclick="deletePote(${pote.id})" style="font-size:0.7rem;padding:4px 10px">✕ Remover</button>`
              : ""
          }
        </div>
      </div>
      <div class="pote-add-row">
        <input type="text"
          id="pote-input-${pote.id}"
          placeholder="Adicionar jogador ao ${style.label}..."
          onkeydown="if(event.key==='Enter') addPotePlayer(${pote.id})">
        <button class="btn btn-lime" onclick="addPotePlayer(${
          pote.id
        })" style="padding:6px 14px;font-size:0.8rem">+</button>
      </div>
      <div class="pote-players">${chipsHtml}</div>
    </div>`;
    })
    .join("");
}

function addPote() {
  if (potes.length >= 5) {
    alert("Máximo de 5 potes!");
    return;
  }
  potes.push({ id: poteIdCounter++, players: [] });
  renderPotes();
}

function deletePote(id) {
  if (potes.length <= 1) return;
  potes = potes.filter((p) => p.id !== id);
  renderPotes();
}

function addPotePlayer(poteId) {
  const input = document.getElementById(`pote-input-${poteId}`);
  const name = input.value.trim();
  if (!name) return;
  const pote = potes.find((p) => p.id === poteId);
  if (!pote) return;
  // Check if name already exists in ANY pote
  const allInPotes = potes.flatMap((p) => p.players);
  if (allInPotes.includes(name)) {
    input.style.borderColor = "#ff5252";
    setTimeout(() => (input.style.borderColor = ""), 1000);
    input.select();
    return;
  }
  pote.players.push(name);
  input.value = "";
  renderPotes();
  // re-focus the input
  setTimeout(() => {
    const el = document.getElementById(`pote-input-${poteId}`);
    if (el) el.focus();
  }, 50);
}

function removePotePlayer(poteId, idx) {
  const pote = potes.find((p) => p.id === poteId);
  if (!pote) return;
  pote.players.splice(idx, 1);
  renderPotes();
}

function importStatsIntoPote(poteId) {
  const pote = potes.find((p) => p.id === poteId);
  if (!pote) return;
  const allInPotes = potes.flatMap((p) => p.players);
  let added = 0;
  allPlayers.forEach((p) => {
    if (!allInPotes.includes(p.name)) {
      pote.players.push(p.name);
      added++;
    }
  });
  renderPotes();
  if (added === 0) alert("Todos os jogadores da lista já estão em algum pote!");
}

/* ─── SORTEAR COM POTES ─── */
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function sortearComPotes() {
  // Validate: all potes must have at least 1 player
  const emptyPotes = potes.filter((p) => p.players.length === 0);
  if (emptyPotes.length > 0) {
    alert(`Adicione jogadores em todos os potes antes de sortear!`);
    return;
  }

  // Number of complete teams = min players across all potes
  const numTeams = Math.min(...potes.map((p) => p.players.length));

  // Shuffle each pote independently
  const shuffledPotes = potes.map((p) => ({
    ...p,
    players: shuffle(p.players),
  }));

  // Build teams: team[i] gets player[i] from each pote
  const teams = [];
  for (let i = 0; i < numTeams; i++) {
    const members = shuffledPotes.map((pote, pi) => ({
      name: pote.players[i],
      poteIdx: pi,
      poteLabel: POTE_STYLES[pi % POTE_STYLES.length].label,
      poteColor: POTE_STYLES[pi % POTE_STYLES.length].chipText,
      poteBg: POTE_STYLES[pi % POTE_STYLES.length].chipBg,
    }));
    teams.push(members);
  }

  // Leftovers: players beyond numTeams in each pote
  const leftovers = [];
  shuffledPotes.forEach((pote, pi) => {
    const extra = pote.players.slice(numTeams);
    extra.forEach((name) =>
      leftovers.push({
        name,
        label: POTE_STYLES[pi % POTE_STYLES.length].label,
      })
    );
  });

  // Render result
  const teamNames = [
    "Time A",
    "Time B",
    "Time C",
    "Time D",
    "Time E",
    "Time F",
    "Time G",
    "Time H",
  ];
  const html = teams
    .map((team, i) => {
      const c = TEAM_COLORS[i % TEAM_COLORS.length];
      const delay = i * 70;
      return `
    <div class="team-card" style="border-color:${
      c.border
    };border-left-width:3px;animation-delay:${delay}ms">
      <div class="team-header" style="background:${c.bg};color:${c.text}">
        <span>🏀 ${teamNames[i] || "Time " + (i + 1)}</span>
        <span style="font-family:'Barlow Condensed',sans-serif;font-size:0.75rem;letter-spacing:1.5px;opacity:0.7">${
          team.length
        } JOGADORES</span>
      </div>
      <div class="team-members">
        ${team
          .map(
            (m) => `
          <div class="team-member">
            <span class="team-member-pote" style="background:${m.poteBg};color:${m.poteColor}">${m.poteLabel}</span>
            <span style="color:${c.text}">${m.name}</span>
          </div>`
          )
          .join("")}
      </div>
    </div>`;
    })
    .join("");

  const leftoverHtml = leftovers.length
    ? `
    <div class="leftover-section">
      <div class="leftover-title">⚠️ Sem time — sobra dos potes (${
        leftovers.length
      })</div>
      <div class="leftover-names">${leftovers
        .map(
          (l) =>
            `${l.name} <span style="opacity:0.5;font-size:0.75rem">(${l.label})</span>`
        )
        .join(" · ")}</div>
    </div>`
    : "";

  document.getElementById("noResultPotes").style.display = "none";
  const result = document.getElementById("teamsResultPotes");
  result.style.display = "flex";
  result.innerHTML = html + leftoverHtml;
}

/* ══════════════════════════════════════════
   SORTEIO LIVRE
══════════════════════════════════════════ */
function setMode(el, mode) {
  document
    .querySelectorAll(".mode-btn")
    .forEach((b) => b.classList.remove("active"));
  el.classList.add("active");
  currentMode = mode;
}

function addPlayer() {
  const input = document.getElementById("nameInput");
  const name = input.value.trim();
  if (!name) return;
  if (sorteadorPlayers.includes(name)) {
    input.select();
    return;
  }
  sorteadorPlayers.push(name);
  input.value = "";
  renderSorteadorList();
  input.focus();
}

function removePlayer(i) {
  sorteadorPlayers.splice(i, 1);
  renderSorteadorList();
}

function clearPlayers() {
  sorteadorPlayers = [];
  renderSorteadorList();
  resetResult();
}

function addFromStatsLivre() {
  allPlayers.forEach((p) => {
    if (!sorteadorPlayers.includes(p.name)) sorteadorPlayers.push(p.name);
  });
  renderSorteadorList();
}

function renderSorteadorList() {
  const list = document.getElementById("playersList");
  const count = document.getElementById("playerCount");
  count.textContent = `${sorteadorPlayers.length} jogador${
    sorteadorPlayers.length !== 1 ? "es" : ""
  } na lista`;
  list.innerHTML = sorteadorPlayers
    .map(
      (name, i) => `
    <div class="player-tag">
      <span class="player-tag-name">${i + 1}. ${name}</span>
      <button onclick="removePlayer(${i})" title="Remover">✕</button>
    </div>
  `
    )
    .join("");
}

function resetResult() {
  document.getElementById("noResult").style.display = "flex";
  document.getElementById("teamsResult").style.display = "none";
  document.getElementById("teamsResult").innerHTML = "";
}

function sortearTimes() {
  if (sorteadorPlayers.length < 2) {
    alert("Adicione pelo menos 2 jogadores para sortear!");
    return;
  }
  const pool = shuffle(sorteadorPlayers);
  const teams = [];
  let idx = 0;
  while (idx + currentMode <= pool.length) {
    teams.push(pool.slice(idx, idx + currentMode));
    idx += currentMode;
  }
  const leftover = pool.slice(idx);

  const teamNames = [
    "Time A",
    "Time B",
    "Time C",
    "Time D",
    "Time E",
    "Time F",
    "Time G",
    "Time H",
  ];
  const html = teams
    .map((team, i) => {
      const c = TEAM_COLORS[i % TEAM_COLORS.length];
      return `
    <div class="team-card" style="border-color:${
      c.border
    };border-left-width:3px;animation-delay:${i * 60}ms">
      <div class="team-header" style="background:${c.bg};color:${c.text}">
        <span>🏀 ${teamNames[i] || "Time " + (i + 1)}</span>
        <span style="font-family:'Barlow Condensed',sans-serif;font-size:0.75rem;letter-spacing:1.5px;opacity:0.7">${
          team.length
        } JOGADORES</span>
      </div>
      <div class="team-members">
        ${team
          .map(
            (name) =>
              `<div class="team-member"><span style="color:${c.text}">▸ ${name}</span></div>`
          )
          .join("")}
      </div>
    </div>`;
    })
    .join("");

  const leftoverHtml = leftover.length
    ? `
    <div class="leftover-section">
      <div class="leftover-title">⚠️ Sem time (${leftover.length})</div>
      <div class="leftover-names">${leftover.join(" · ")}</div>
    </div>`
    : "";

  document.getElementById("noResult").style.display = "none";
  const result = document.getElementById("teamsResult");
  result.style.display = "flex";
  result.innerHTML = html + leftoverHtml;
}

/* ══════════════════════════════════════════
   START
══════════════════════════════════════════ */
init();
