const tournaments = [
  { id: "ff1", game: "Free Fire Max", title: "Bermuda Squad Rush", entry: 30, prize: 800, room: "FF-9042 / 771" },
  { id: "bg1", game: "BGMI", title: "Erangel Solo Showdown", entry: 50, prize: 1200, room: "BG-4410 / 990" },
  { id: "cd1", game: "CODM", title: "Hardpoint 5v5 Cup", entry: 40, prize: 950, room: "CD-2218 / 310" },
  { id: "ld1", game: "Ludo King", title: "Fast 1v1 Table", entry: 20, prize: 35, room: "LD-8812 / 104" },
  { id: "vl1", game: "Valorant", title: "Spike Rush Night", entry: 60, prize: 1500, room: "VL-5501 / 808" }
];

let balance = Number(localStorage.getItem("jz_balance") ?? 250);
let joined = JSON.parse(localStorage.getItem("jz_joined") || "[]");
let activeGame = "ALL";

const balanceEl = document.getElementById("balance");
const listEl = document.getElementById("tournamentList");

function saveState() {
  localStorage.setItem("jz_balance", String(balance));
  localStorage.setItem("jz_joined", JSON.stringify(joined));
}

function render() {
  balanceEl.textContent = balance;
  const visible = activeGame === "ALL"
    ? tournaments
    : tournaments.filter(t => t.game === activeGame);

  listEl.innerHTML = visible.map(t => {
    const isJoined = joined.includes(t.id);
    return `
      <article class="card">
        <div class="meta"><span>${t.game}</span><span>Entry: ₹${t.entry}</span></div>
        <h3>${t.title}</h3>
        <div class="prize">Prize Pool: ₹${t.prize}</div>
        <div class="meta"><span>Room: ${isJoined ? t.room : "Join ke baad dikhega"}</span></div>
        <button class="btn" ${isJoined ? "disabled" : ""} onclick="joinMatch('${t.id}')">
          ${isJoined ? "Joined ✓" : `Join (₹${t.entry})`}
        </button>
      </article>
    `;
  }).join("");
}

window.joinMatch = function(id) {
  const match = tournaments.find(t => t.id === id);
  if (!match || joined.includes(id)) return;
  if (balance < match.entry) {
    alert("Wallet balance kam hai!");
    return;
  }
  balance -= match.entry;
  joined.push(id);
  saveState();
  render();
};

document.getElementById("gameFilters").addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
  btn.classList.add("active");
  activeGame = btn.dataset.game;
  render();
});

render();
