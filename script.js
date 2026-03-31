const UPI_ID = "patidar-aman10@ptaxis",
  PAYEE_NAME = "Aman Patidar",
  WHATSAPP_NUMBER = "919982325319";

function showToast(msg, type = 'info', duration = 3500) {
  const c = document.getElementById('toastContainer'), t = document.createElement('div');
  const icons = { success: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle', whatsapp: 'fa-whatsapp fab' };
  t.className = 'toast ' + type; t.innerHTML = `<i class="fas ${icons[type] || icons.info}"></i><span>${msg}</span>`;
  c.appendChild(t); setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 300) },
    duration);
}

/* Nav scroll effect */
const topNav = document.getElementById('topNav');
let lastScroll = 0;
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  topNav.classList.toggle('scrolled', s > 20);
  lastScroll = s;
},
  { passive: true });

/* Scroll active nav item into view */
function scrollNavIntoView(btn) {
  const scroll = document.getElementById('navScroll');
  const sl = scroll.scrollLeft, sr = sl + scroll.clientWidth;
  const bl = btn.offsetLeft, br = bl + btn.offsetWidth;
  if (bl < sl + 20) scroll.scrollTo({ left: bl - 20, behavior: 'smooth' });
  else if (br > sr - 20) scroll.scrollTo({ left: br - sr + 20, behavior: 'smooth' });
}

(function () {
  const cv = document.getElementById('particleCanvas'), cx = cv.getContext('2d'); let ps = []; const N = 50;
  function rs() { cv.width = innerWidth; cv.height = innerHeight } rs(); addEventListener('resize', rs);
  for (let i = 0; i < N; i++)ps.push({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.5 + .3, dx: (Math.random() - .5) * .3, dy: (Math.random() - .5) * .3, a: Math.random() * .4 + .1, p: Math.random() * Math.PI * 2 });
  !function d() { cx.clearRect(0, 0, cv.width, cv.height); ps.forEach(p => { p.x += p.dx; p.y += p.dy; p.p += .01; if (p.x < 0) p.x = cv.width; if (p.x > cv.width) p.x = 0; if (p.y < 0) p.y = cv.height; if (p.y > cv.height) p.y = 0; cx.beginPath(); cx.arc(p.x, p.y, p.r, 0, Math.PI * 2); cx.fillStyle = `rgba(255,215,0,${p.a * (.6 + Math.sin(p.p) * .4)})`; cx.fill() }); for (let i = 0; i < ps.length; i++)for (let j = i + 1; j < ps.length; j++) { const dx = ps[i].x - ps[j].x, dy = ps[i].y - ps[j].y, dist = Math.sqrt(dx * dx + dy * dy); if (dist < 120) { cx.beginPath(); cx.moveTo(ps[i].x, ps[i].y); cx.lineTo(ps[j].x, ps[j].y); cx.strokeStyle = `rgba(255,215,0,${.04 * (1 - dist / 120)})`; cx.lineWidth = .5; cx.stroke() } } requestAnimationFrame(d) }();
})();

function fruitImg(n) { return "Image/" + n.replace(/ /g, "_") + "_Fruit.webp" }
function gpImg(f) { return "Image/" + f }

const fruits = [
  { n: "Rocket", r: "Common", t: "Natural", p: "5K", rp: "49", v: "5K", d: 1 },
  { n: "Spin", r: "Common", t: "Natural", p: "7.5K", rp: "69", v: "7.5K", d: 1 },
  { n: "Blade", r: "Common", t: "Natural", p: "30K", rp: "79", v: "50K", d: 1 },
  { n: "Spring", r: "Common", t: "Natural", p: "60K", rp: "109", v: "60K", d: 1 },
  { n: "Bomb", r: "Common", t: "Natural", p: "80K", rp: "139", v: "80K", d: 1 },
  { n: "Smoke", r: "Common", t: "Elemental", p: "100K", rp: "189", v: "100K", d: 1 },
  { n: "Spike", r: "Common", t: "Natural", p: "180K", rp: "229", v: "180K", d: 1 },

  { n: "Flame", r: "Uncommon", t: "Elemental", p: "250K", rp: "299", v: "250K", d: 1 },
  { n: "Ice", r: "Uncommon", t: "Elemental", p: "350K", rp: "499", v: "550K", d: 2 },
  { n: "Sand", r: "Uncommon", t: "Elemental", p: "420K", rp: "549", v: "420K", d: 1 },
  { n: "Dark", r: "Uncommon", t: "Elemental", p: "500K", rp: "559", v: "400K", d: 1 },
  { n: "Eagle", r: "Uncommon", t: "Beast", p: "550K", rp: "569", v: "800K", d: 2 },
  { n: "Diamond", r: "Uncommon", t: "Natural", p: "600K", rp: "569", v: "1M", d: 1 },

  { n: "Light", r: "Rare", t: "Elemental", p: "650K", rp: "649", v: "800K", d: 4 },
  { n: "Rubber", r: "Rare", t: "Natural", p: "750K", rp: "599", v: "700K", d: 1 },
  { n: "Ghost", r: "Rare", t: "Natural", p: "940K", rp: "699", v: "800K", d: 1 },
  { n: "Magma", r: "Rare", t: "Elemental", p: "960K", rp: "799", v: "1.15M", d: 8 },

  { n: "Quake", r: "Legendary", t: "Natural", p: "1M", rp: "819", v: "1M", d: 2 },
  { n: "Buddha", r: "Legendary", t: "Beast", p: "1.2M", rp: "1199", v: "10M", d: 10 },
  { n: "Love", r: "Legendary", t: "Natural", p: "1.3M", rp: "989", v: "1.5M", d: 3 },
  { n: "Creation", r: "Legendary", t: "Natural", p: "1.4M", rp: "999", v: "3.5M", d: 3 },
  { n: "Spider", r: "Legendary", t: "Natural", p: "1.5M", rp: "1029", v: "1.5M", d: 2 },
  { n: "Sound", r: "Legendary", t: "Natural", p: "1.7M", rp: "1049", v: "2.5M", d: 4 },
  { n: "Phoenix", r: "Legendary", t: "Beast", p: "1.8M", rp: "1149", v: "2.75M", d: 3 },
  { n: "Portal", r: "Legendary", t: "Natural", p: "1.9M", rp: "1249", v: "10M", d: 10 },
  { n: "Lightning", r: "Legendary", t: "Elemental", p: "2.1M", rp: "1369", v: "100M", d: 10 },
  { n: "Pain", r: "Legendary", t: "Natural", p: "2.3M", rp: "1449", v: "10M", d: 10 },
  { n: "Blizzard", r: "Legendary", t: "Elemental", p: "2.4M", rp: "1199", v: "5M", d: 5 },

  { n: "Gravity", r: "Mythical", t: "Natural", p: "2.5M", rp: "1329", v: "10M", d: 4 },
  { n: "Mammoth", r: "Mythical", t: "Beast", p: "2.7M", rp: "1189", v: "10M", d: 5 },
  { n: "T-Rex", r: "Mythical", t: "Beast", p: "2.7M", rp: "1199", v: "20M", d: 8 },
  { n: "Dough", r: "Mythical", t: "Elemental", p: "2.8M", rp: "1549", v: "30M", d: 10 },
  { n: "Shadow", r: "Mythical", t: "Natural", p: "2.9M", rp: "1399", v: "6.5M", d: 5 },
  { n: "Venom", r: "Mythical", t: "Natural", p: "3M", rp: "1449", v: "20M", d: 10 },
  { n: "Gas", r: "Mythical", t: "Elemental", p: "3.2M", rp: "1649", v: "60M", d: 8 },
  { n: "Spirit", r: "Mythical", t: "Natural", p: "3.4M", rp: "1599", v: "10M", d: 6 },
  { n: "Tiger", r: "Mythical", t: "Beast", p: "5M", rp: "1799", v: "150M", d: 10 },
  { n: "Yeti", r: "Mythical", t: "Beast", p: "5M", rp: "1899", v: "140M", d: 10 },
  { n: "Kitsune", r: "Mythical", t: "Beast", p: "8M", rp: "1999", v: "490M", d: 10 },
  { n: "Control", r: "Mythical", t: "Natural", p: "9M", rp: "1799", v: "120M", d: 10 },
  { n: "Dragon", r: "Mythical", t: "Beast", p: "15M", rp: "2499", v: "3.2B", d: 10 }
];
const gamepasses = [
  { n: "Fast Boats", p: "229", v: "300M", d: 5, rarity: "Rare", desc: "Sail faster across all seas", icon: "fa-ship", imgFile: "BadgeBoats.webp" },
  { n: "2x Boss Drops", p: "229", v: "300M", d: 7, rarity: "Legendary", desc: "Double boss rewards instantly", icon: "fa-skull", imgFile: "BadgeBossDrops.webp" },
  { n: "2x Money", p: "279", v: "390M", d: 9, rarity: "Legendary", desc: "Double all Beli earnings", icon: "fa-coins", imgFile: "BadgeMoneyx2.webp" },
  { n: "2x Mastery", p: "279", v: "390M", d: 9, rarity: "Legendary", desc: "Faster mastery progression", icon: "fa-chart-line", imgFile: "BadgeMasteryx2.webp" },
  { n: "+1 Fruit Storage", p: "269", v: "330M", d: 10, rarity: "Legendary", desc: "Store one extra fruit safely", icon: "fa-box", imgFile: "BadgeFruitStorage.webp" },
  { n: "Dark Blade", p: "859", v: "980M", d: 9, rarity: "Mythical", desc: "Wield the legendary dark sword", icon: "fa-gem", imgFile: "BadgeDarkBlade.webp" },
  { n: "Fruit Notifier", p: "1699", v: "4.55B", d: 10, rarity: "Mythical", desc: "Detects spawned fruits on map", icon: "fa-bell", imgFile: "BadgeFruitNotifier.webp" }
];
const products = [
  { n: "Respawn Bosses", p: "49", v: "200K", d: 2, rarity: "Product", desc: "Instantly respawn all bosses", icon: "fa-sync-alt", imgFile: "RespawnBosses.webp" },
  { n: "Stat Reset", p: "79", v: "350K", d: 3, rarity: "Product", desc: "Reset all stat points freely", icon: "fa-redo-alt", imgFile: "StatReset.webp" },
  { n: "Change Race", p: "66", v: "500K", d: 4, rarity: "Product", desc: "Reroll your character race", icon: "fa-user-friends", imgFile: "ChangeRace.webp" },
  { n: "5x Legendary Scrolls", p: "799", v: "5M", d: 7, rarity: "Product", desc: "Premium crafting materials", icon: "fa-scroll", imgFile: "BadgeLegendaryScrollx5.webp" },
  { n: "3x Mythical Scrolls", p: "1399", v: "12M", d: 9, rarity: "Product", desc: "Ultra rare crafting materials", icon: "fa-magic", imgFile: "BadgeMythicalScrollx3.webp" }
];

const rarityColor = {
  Common: "#9A9A9A",
  Uncommon: "#14b8a6",
  Rare: "#6366f1",
  Legendary: "#a855f7",
  Mythical: "#ff2d2d",
  Product: "#3B82F6"
};
const rarityGlow = {
  Common: "none",
  Uncommon: "0 0 12px rgba(20,184,166,.2)",
  Rare: "0 0 12px rgba(99,102,241,.2)",
  Legendary: "0 0 16px rgba(168,85,247,.25)",
  Mythical: "0 0 20px rgba(255,45,45,.3)"
};
const rarityIcons = {
  Common: "fa-circle",
  Uncommon: "fa-leaf",
  Rare: "fa-gem",
  Legendary: "fa-crown",
  Mythical: "fa-fire"
};
const typeIcons = {
  All: "fa-layer-group",
  Beast: "fa-paw",
  Elemental: "fa-bolt",
  Natural: "fa-seedling"
};

function parseVal(v) {
  if (typeof v === 'number') return v;
  const s = String(v), u = s.slice(-1).toUpperCase(), n = parseFloat(s.replace(/[KMB,]/gi, ''));
  if (u === 'K') return n * 1e3;
  if (u === 'M') return n * 1e6;
  if (u === 'B') return n * 1e9;
  return n || 0
}
function fmtShort(n) {
  if (n >= 1e9) return (n / 1e9).toFixed(1).replace(/\.0$/, '') + 'B';
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString()
}
function esc(s) {
  return s.replace(/'/g, "\\'").replace(/"/g, '&quot;')
}

const allTradeItems = [...fruits.map(f => ({ ...f, itemType: 'fruit', displayName: f.n })), ...gamepasses.map(g => ({ ...g, r: g.rarity, itemType: 'gamepass', displayName: g.n })), ...products.map(p => ({ ...p, r: 'Product', itemType: 'product', displayName: p.n }))];

let currentUser = localStorage.getItem('bfk_username') || '';
function initUsername() {
  if (currentUser) {
    document.getElementById('usernameModal').classList.add('hidden');
    showWelcome()
  }
}
function changeUsername() {
  currentUser = '';
  localStorage.removeItem('bfk_username');
  document.getElementById('welcomeBadge').style.display = 'none';
  document.getElementById('usernameInput').value = '';
  document.getElementById('usernameError').textContent = '';
  document.getElementById('usernameModal').classList.remove('hidden')
}
document.getElementById('usernameForm').addEventListener('submit', function (e) {
  e.preventDefault(); const v = document.getElementById('usernameInput').value.trim();
  if (!v) {
    document.getElementById('usernameError').textContent = 'Please enter your Roblox username';
    return
  }
  if (v.length < 3) {
    document.getElementById('usernameError').textContent = 'Username must be at least 3 characters';
    return
  }
  if (v.length > 20) {
    document.getElementById('usernameError').textContent = 'Username must be under 20 characters'; return
  }
  currentUser = v;
  localStorage.setItem('bfk_username', v);
  document.getElementById('usernameModal').classList.add('hidden');
  showWelcome();
  showToast('Welcome, ' + v + '!', 'success')
});
function showWelcome() {
  if (currentUser) {
    document.getElementById('welcomeBadge').style.display = 'inline-flex';
    document.getElementById('welcomeName').textContent = 'Welcome, ' + currentUser
  }
}

/* Update history badge */
function updateHistoryBadge() {
  const h = getHistory(); const pending = h.filter(i => i.status === 'pending').length;
  const navItem = document.getElementById('historyNavItem');
  const old = navItem.querySelector('.nav-badge');
  if (old) old.remove();
  if (pending > 0) {
    const b = document.createElement('span');
    b.className = 'nav-badge';
    b.textContent = pending;
    navItem.appendChild(b);
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));
  const el = document.getElementById(tabId + 'Tab'); if (el) el.classList.add('active');
  document.querySelectorAll('.nav-item').forEach(b => {
    const isActive = b.dataset.tab === tabId;
    b.classList.toggle('active', isActive);
    if (isActive) scrollNavIntoView(b);
  });
  if (tabId === 'trade') renderTrade();
  if (tabId === 'history') {
    renderHistory();
    updateHistoryBadge();
  }
  const scroller = document.querySelector('[style*="flex:1;overflow:auto"]') || document.documentElement;
  scroller.scrollTo({ top: 0, behavior: 'smooth' });
}
document.querySelectorAll('.nav-item').forEach(btn => btn.addEventListener('click', () => switchTab(btn.dataset.tab)));

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem('bfk_history') || '[]')
  }
  catch (e) {
    return []
  }
}
function saveHistory(h) {
  localStorage.setItem('bfk_history', JSON.stringify(h))
}
function addHistoryEntry(name, price, type) {
  const h = getHistory(); h.unshift({
    id: Date.now(), name, price, itemType: type, status: 'pending', date: new Date().toLocaleString('en-IN', {
      day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit'
    })
  });
  if (h.length > 200) h.splice(200);
  saveHistory(h);
  updateHistoryBadge();
  return h[0].id
}
function updateHistoryStatus(id, status) {
  const h = getHistory();
  const i = h.find(x => x.id === id);
  if (i) {
    i.status = status;
    saveHistory(h);
    renderHistory();
    updateHistoryBadge()
  }
}
function markCompleted(id) {
  updateHistoryStatus(id, 'completed');
  showToast('Marked as completed', 'success')
}
function deleteHistoryItem(id) {
  const h = getHistory();
  const idx = h.findIndex(i => i.id === id);
  if (idx > -1) {
    h.splice(idx, 1);
    saveHistory(h);
    renderHistory();
    updateHistoryBadge();
    showToast('Item removed', 'info')
  }
}
function clearHistory() {
  if (!getHistory().length) {
    showToast('History is already empty', 'info');
    return
  }
  saveHistory([]);
  renderHistory();
  updateHistoryBadge();
  showToast('History cleared', 'success')
}
function renderHistory() {
  const list = document.getElementById('historyList'), statsEl = document.getElementById('historyStats'), h = getHistory();
  const total = h.length, completed = h.filter(i => i.status === 'completed').length, pending = h.filter(i => i.status === 'pending').length;
  if (total > 0) statsEl.innerHTML = `<div class="history-stats"><div class="history-stat-card"><div class="history-stat-label">Total</div><div class="history-stat-val white">${total}</div></div><div class="history-stat-card"><div class="history-stat-label">Completed</div><div class="history-stat-val green">${completed}</div></div><div class="history-stat-card"><div class="history-stat-label">Pending</div><div class="history-stat-val yellow">${pending}</div></div></div>`;
  else statsEl.innerHTML = '';
  if (!h.length) {
    list.innerHTML = '<div class="history-empty"><i class="fas fa-shopping-bag"></i><p>No purchase history yet.<br>Buy items to see them here.</p></div>';
    return
  }
  const im = {
    fruit: 'fa-apple-alt', gamepass: 'fa-ticket-alt', product: 'fa-box'
  },
    lm = {
      fruit: 'Fruit', gamepass: 'GamePass', product: 'Product'
    },
    bs = {
      fruit: 'background:rgba(168,85,247,.1);color:#c084fc;border:1px solid rgba(168,85,247,.2);', gamepass: 'background:rgba(255,215,0,.06);color:#fde047;border:1px solid rgba(255,215,0,.15);', product: 'background:rgba(59,130,246,.1);color:#60a5fa;border:1px solid rgba(59,130,246,.2);'
    };
  list.innerHTML = '<div class="history-list">' + h.map(i => {
    const d = i.status === 'completed';
    return `<div class="history-item status-${i.status}"><div class="hi-icon"><i class="fas ${im[i.itemType] || 'fa-shopping-bag'}"></i></div><div class="hi-body"><div class="hi-name">${i.name}</div><div class="hi-meta"><span class="hi-type-badge" style="${bs[i.itemType] || bs.product}">${lm[i.itemType] || i.itemType}</span><span class="hi-date"><i class="fas fa-clock" style="font-size:.5rem;margin-right:3px;"></i>${i.date}</span></div></div><div class="hi-status-badge ${i.status}"><i class="fas ${d ? 'fa-check-circle' : 'fa-clock'}"></i>${d ? 'Done' : 'Pending'}</div><div class="hi-price">${i.price}</div><div class="hi-actions">${!d ? `<button class="hi-complete-btn" onclick="markCompleted(${i.id})" title="Mark Completed"><i class="fas fa-check"></i></button>` : `<button class="hi-complete-btn" disabled><i class="fas fa-check-double"></i></button>`}<button class="hi-delete-btn" onclick="deleteHistoryItem(${i.id})" title="Delete"><i class="fas fa-times"></i></button></div></div>`
  }).join('') + '</div>';
}

let fruitRarity = 'All', fruitType = 'All';
const rarities = ['All', 'Common', 'Uncommon', 'Rare', 'Legendary', 'Mythical'];
const typeList = ['All', 'Beast', 'Elemental', 'Natural'];
function countBy(key, val) {
  if (val === 'All')
    return fruits.length;
  return fruits.filter(f => f[key] === val).length
}
function clearSearch() {
  document.getElementById('fruitSearch').value = '';
  renderFruits()
}

function buildPills() {
  document.getElementById('rarityPills').innerHTML = rarities.map(r => {
    const a = fruitRarity === r, c = countBy('r', r), col = r === 'All' ? 'var(--gold)' : rarityColor[r], ico = r === 'All' ? 'fa-layer-group' : rarityIcons[r]; return `<button class="chip ${a ? 'active' : ''}" onclick="setRarity('${r}')"><div class="chip-inner"><span class="chip-stripe" style="background:${col};color:${col};"></span><i class="fas ${ico} chip-icon"></i><span class="chip-label">${r}</span><span class="chip-count">${c}</span></div></button>`
  }).join('');
  document.getElementById('typePills').innerHTML = typeList.map(t => {
    const a = fruitType === t, c = countBy('t', t), ico = typeIcons[t] || 'fa-shapes'; return `<button class="chip ${a ? 'active' : ''}" onclick="setType('${t}')"><div class="chip-inner"><span class="chip-stripe" style="background:var(--gold);color:var(--gold);"></span><i class="fas ${ico} chip-icon"></i><span class="chip-label">${t}</span><span class="chip-count">${c}</span></div></button>`
  }).join('');
  updateActiveTags();
  checkScrollOverflow();
}
function updateActiveTags() {
  const el = document.getElementById('activeTags');
  let html = '';
  if (fruitRarity !== 'All') {
    const c = rarityColor[fruitRarity];
    html += `<span class="active-tag" style="background:${c}0d;color:${c};border:1px solid ${c}25;"><span style="position:absolute;left:0;top:0;bottom:0;width:3px;background:${c};border-radius:8px 0 0 8px;"></span><i class="fas ${rarityIcons[fruitRarity]}" style="font-size:.5rem;margin-right:3px;"></i>${fruitRarity}<span class="tag-x" style="background:${c}20;color:${c};" onclick="setRarity('All')"><i class="fas fa-times"></i></span></span>`
  } if (fruitType !== 'All') {
    html += `<span class="active-tag" style="background:rgba(20,184,166,.08);color:#14b8a6;border:1px solid rgba(20,184,166,.2);"><span style="position:absolute;left:0;top:0;bottom:0;width:3px;background:#14b8a6;border-radius:8px 0 0 8px;"></span><i class="fas ${typeIcons[fruitType]}" style="font-size:.5rem;margin-right:3px;"></i>${fruitType}<span class="tag-x" style="background:rgba(20,184,166,.15);color:#14b8a6;" onclick="setType('All')"><i class="fas fa-times"></i></span></span>`
  } el.innerHTML = html
}
function checkScrollOverflow() { ['rarityScrollWrap', 'typeScrollWrap'].forEach(id => { const w = document.getElementById(id), r = w.querySelector('.chip-row'); w.classList.toggle('scrolled', r.scrollWidth > r.clientWidth + 10) }) }
function setRarity(r) { fruitRarity = r; buildPills(); renderFruits() }
function setType(t) { fruitType = t; buildPills(); renderFruits() }
function updateSearchCount(count) { const el = document.getElementById('searchCount'), cb = document.getElementById('searchClear'); el.textContent = count; el.classList.toggle('filtered', count < fruits.length && count > 0); cb.classList.toggle('visible', (document.getElementById('fruitSearch')?.value || '').trim().length > 0) }

function renderFruits() {
  const search = (document.getElementById('fruitSearch')?.value || '').toLowerCase();
  const filtered = fruits.filter(f => f.n.toLowerCase().includes(search) && (fruitRarity === 'All' || f.r === fruitRarity) && (fruitType === 'All' || f.t === fruitType));
  updateSearchCount(filtered.length);
  document.getElementById('rarityTotal').textContent = filtered.length + ' fruit' + (filtered.length !== 1 ? 's' : '');
  document.getElementById('typeTotal').textContent = new Set(filtered.map(f => f.t)).size + ' type' + (new Set(filtered.map(f => f.t)).size !== 1 ? 's' : '');
  const grid = document.getElementById('fruitGrid');
  if (!filtered.length) { grid.innerHTML = '<div class="no-results" style="grid-column:1/-1;"><i class="fas fa-search" style="display:block;font-size:2.5rem;color:#1a1a1e;margin-bottom:12px;"></i><div style="font-size:.9rem;font-weight:600;color:var(--text-sub);margin-bottom:4px;">No fruits found</div><div style="font-size:.75rem;color:var(--text-muted);">Try different filters or search terms</div></div>'; return }
  const col = rarityColor;
  grid.innerHTML = filtered.map((f, i) => {
    const c = col[f.r] || '#A1A1AA', glow = rarityGlow[f.r] || 'none';
    let hotBadge = '';
    if (f.d >= 10) hotBadge = `<div class="fruit-hot-badge tier-s"><i class="fas fa-fire"></i> S-Tier</div>`;
    else if (f.d >= 7) hotBadge = `<div class="fruit-hot-badge tier-a"><i class="fas fa-star"></i> High</div>`;
    else if (f.d >= 4) hotBadge = `<div class="fruit-hot-badge tier-b"><i class="fas fa-arrow-up"></i> Mid</div>`;
    else if (f.d >= 1) hotBadge = `<div class="fruit-hot-badge tier-c"><i class="fas fa-arrow-down"></i> Low</div>`;
    let dots = '';
    for (let d = 1; d <= 10; d++) {
      const fl = d <= f.d;
      dots += `<span class="demand-dot ${fl ? 'filled' : ''}" style="background:${fl ? c : 'rgba(255,255,255,.04)'};${fl ? 'color:' + c : ''}"></span>`
    }
    const dl = f.d >= 10 ? 'Insane' : f.d >= 8 ? 'Very High' : f.d >= 5 ? 'High' : f.d >= 3 ? 'Medium' : 'Low';
    return `<div class="fruit-card anim-in" data-rarity="${f.r}" style="animation-delay:${Math.min(i * 30, 300)}ms" onclick="openBuy('${esc(f.n)}','₹${f.rp}','fruit')"><div class="fruit-card-img">${hotBadge}<img src="${fruitImg(f.n)}" alt="${f.n}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';"><span class="fallback-letter">${f.n[0]}</span></div><div class="fruit-card-body"><div class="fname">${f.n}</div><div class="demand-dots">${dots}<span class="demand-label" style="color:${f.d >= 7 ? c : 'var(--text-muted)'}">${dl}</span></div><div class="fprice-row"><span class="fprice-val">${f.v}</span><span class="fprice-inr">₹${f.rp}</span></div><span class="rarity-badge" style="color:${c};border:1px solid ${c}35;background:${c}0d;box-shadow:${glow};"><i class="fas ${rarityIcons[f.r] || 'fa-circle'}"></i>${f.r}</span><div class="ftype-text"><i class="fas ${typeIcons[f.t] || 'fa-tag'}"></i>${f.t}</div></div></div>`
  }).join('');
}
document.getElementById('fruitSearch')?.addEventListener('input', renderFruits);
window.addEventListener('resize', checkScrollOverflow);

function renderShops() {
  document.getElementById('gpGrid').innerHTML = gamepasses.map(g => {
    const c = rarityColor[g.rarity] || '#a855f7', glow = rarityGlow[g.rarity] || 'none', accent = g.rarity === 'Mythical' ? 'rgba(255,45,45,.3)' : g.rarity === 'Legendary' ? 'rgba(168,85,247,.25)' : 'rgba(99,102,241,.2)';
    return `<div class="shop-card" data-rarity="${g.rarity}" style="--card-accent:${accent};" onclick="openBuy('${esc(g.n)}','₹${g.p}','gamepass')"><div class="shop-card-top"><div class="shop-icon"><img src="${gpImg(g.imgFile)}" alt="${g.n}" onerror="this.style.display='none';this.parentElement.innerHTML='<i class=\\'fas ${g.icon}\\' style=\\'font-size:2rem;color:${c};\\'></i>';"></div></div><div class="shop-card-body"><h4>${g.n}</h4><div class="shop-desc">${g.desc}</div><div class="shop-meta"><span class="shop-rarity-tag" style="color:${c};background:${c}10;border:1px solid ${c}25;box-shadow:${glow};"><i class="fas ${rarityIcons[g.rarity] || 'fa-circle'}"></i>${g.rarity}</span><span class="shop-value-tag"><i class="fas fa-chart-bar"></i>${g.v}</span></div><div class="shop-price-bar"><span class="shop-price-label">Price</span><span class="shop-price-val">₹${g.p}</span></div><div class="shop-buy-hint"><i class="fas fa-shopping-cart"></i> Tap to purchase</div></div></div>`
  }).join('');
  document.getElementById('prodGrid').innerHTML = products.map(p => {
    const c = '#60a5fa', accent = 'rgba(59,130,246,.2)';
    return `<div class="shop-card" data-rarity="Product" style="--card-accent:${accent};" onclick="openBuy('${esc(p.n)}','₹${p.p}','product')"><div class="shop-card-top"><div class="shop-icon"><img src="${gpImg(p.imgFile)}" alt="${p.n}" onerror="this.style.display='none';this.parentElement.innerHTML='<i class=\\'fas ${p.icon}\\' style=\\'font-size:2rem;color:${c};\\'></i>';"></div></div><div class="shop-card-body"><h4>${p.n}</h4><div class="shop-desc">${p.desc}</div><div class="shop-meta"><span class="shop-rarity-tag" style="color:${c};background:rgba(59,130,246,.08);border:1px solid rgba(59,130,246,.2);"><i class="fas fa-box"></i>Product</span><span class="shop-value-tag"><i class="fas fa-chart-bar"></i>${p.v}</span></div><div class="shop-price-bar"><span class="shop-price-label">Price</span><span class="shop-price-val">₹${p.p}</span></div><div class="shop-buy-hint"><i class="fas fa-shopping-cart"></i> Tap to purchase</div></div></div>`
  }).join('');
}

let buyData = null, currentHistoryId = null;
function getItemImgSrc(name, type) {
  if (type === 'fruit')
    return fruitImg(name);
  const item = [...gamepasses, ...products].find(i => i.n === name);
  return item ? gpImg(item.imgFile) : ''
}
function openBuy(name, price, type) {
  buyData = { name, price, type };
  const imgSrc = getItemImgSrc(name, type);
  const w = document.getElementById('buyAvatarWrap');
  if (imgSrc) w.innerHTML = `<img src="${imgSrc}" alt="${name}" onerror="this.parentElement.innerHTML='<span style=\\'font-family:Anton;font-size:2rem;color:rgba(255,255,255,.15);\\'>${name[0]}</span>';">`;
  else w.innerHTML = `<span style="font-family:Anton;font-size:2rem;color:rgba(255,255,255,.15);">${name[0]}</span>`;
  document.getElementById('buyName').textContent = name;
  document.getElementById('buyPrice').textContent = price;
  document.getElementById('buyDialog').classList.add('open')
}
function closeBuyDialog() {
  document.getElementById('buyDialog').classList.remove('open');
  buyData = null
}
let lastPurchase = null;
function confirmBuy() {
  if (!buyData) return;
  lastPurchase = { ...buyData };
  closeBuyDialog();
  currentHistoryId = addHistoryEntry(lastPurchase.name, lastPurchase.price, lastPurchase.type);
  showToast('Added to history — Payment: Pending', 'info', 2500);
  showQrDialog(lastPurchase.name, lastPurchase.price)
}
function showQrDialog(name, price) {
  const amt = price.replace(/[^0-9.]/g, '');
  const u = `upi://pay?pa=${UPI_ID}&pn=${encodeURIComponent(PAYEE_NAME)}&am=${amt}&cu=INR&tn=${encodeURIComponent('Blox Fruit - ' + name)}`;
  document.getElementById('qrSubtitle').textContent = 'Paying for: ' + name; document.getElementById('qrImg').src = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&margin=10&data=${encodeURIComponent(u)}`;
  document.getElementById('qrBadge').textContent = 'Total: ' + price;
  document.getElementById('qrDialog').classList.add('open')
}
function showPaymentConfirmation() {
  document.getElementById('qrDialog').classList.remove('open');
  document.getElementById('confirmDialog').classList.add('open')
}
function closeConfirmDialog() {
  document.getElementById('confirmDialog').classList.remove('open');
  document.getElementById('qrDialog').classList.add('open')
}
function paymentComplete() {
  document.getElementById('confirmDialog').classList.remove('open');
  if (lastPurchase && currentHistoryId) {
    updateHistoryStatus(currentHistoryId, 'completed');
    const msg = `*BLOX FRUIT KNIGHT - Payment Complete*%0A%0A*Roblox User:* ${currentUser || 'Unknown'}%0A*Item:* ${lastPurchase.name}%0A*Price:* ${lastPurchase.price}%0A*Payment Status:* ✅ Completed%0A*Date:* ${new Date().toLocaleString('en-IN')}%0A%0APayment completed via UPI.`;
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, '_blank');
    showToast('Payment completed! WhatsApp opened', 'whatsapp', 4000);
    lastPurchase = null;
    currentHistoryId = null
  }
}
function paymentNo() {
  document.getElementById('qrDialog').classList.remove('open');
  showToast('Payment cancelled — Status: Pending', 'error', 3000);
  lastPurchase = null;
  currentHistoryId = null
}
function copyUPI() {
  navigator.clipboard.writeText(UPI_ID).then(() => showToast('UPI ID copied!', 'success')).catch(() => showToast('Copy failed', 'error'))
}

let yourItems = [null, null, null, null], theirItems = [null, null, null, null], pickerSide = null, pickerIdx = null;
function buildStats(items) {
  const raw = items.reduce((s, it) => s + (it ? parseVal(it.v) : 0), 0);
  const cnt = items.filter(Boolean).length;
  const avg = cnt ? Math.round(items.reduce((s, it) => s + (it ? it.d : 0), 0) / cnt * 10) / 10 : 0;
  return {
    raw, display: fmtShort(raw), avg
  }
}

function getTradeItemImg(item) {
  if (item.itemType === 'fruit')
    return fruitImg(item.displayName);
  return item.imgFile ? gpImg(item.imgFile) : ''
}
function renderTrade() {
  const del = document.getElementById('deleteModeToggle')?.checked || false;
  const you = buildStats(yourItems), them = buildStats(theirItems);
  document.getElementById('yourValue').textContent = you.display;
  document.getElementById('yourDemand').textContent = you.avg + '/10';
  document.getElementById('theirValue').textContent = them.display;
  document.getElementById('theirDemand').textContent = them.avg + '/10';
  function rs(cid, items, side) {
    const el = document.getElementById(cid);
    el.innerHTML = items.map((item, idx) => {
      if (item) {
        const col = rarityColor[item.r] || '#a855f7';
        const imgSrc = getTradeItemImg(item);
        const ih = imgSrc ? `<img src="${imgSrc}" alt="${item.displayName}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';"><span class="slot-letter" style="color:${col};display:none;">${item.displayName}</span>` : `<span class="slot-letter" style="color:${col};">${item.displayName}</span>`; return `<div class="slot filled ${del ? 'delete-mode' : ''}" onclick="handleSlotClick('${side}',${idx})" style="border-color:${col}50;">${del ? '<i class="fas fa-trash-alt del-icon"></i>' : ''}${ih}<span class="slot-name-tag">${item.displayName}</span></div>`
      } return `<div class="slot" onclick="handleSlotClick('${side}',${idx})"><i class="fas fa-plus-circle add-icon"></i><span class="add-text">Add</span></div>`
    }).join('')
  }
  rs('yourSlots', yourItems, 'your');
  rs('theirSlots', theirItems, 'their');
  const diff = you.raw - them.raw;
  let verdict = 'FAIR TRADE', color = 'var(--warning)', icon = 'fa-coins';
  if (diff > 500000) {
    verdict = 'YOUR WIN';
    color = 'var(--success)';
    icon = 'fa-trophy'
  } else if (diff < -500000) {
    verdict = 'THEIR WIN';
    color = 'var(--danger)';
    icon = 'fa-exclamation-triangle'
  }
  document.getElementById('tradeResult').innerHTML = `<div class="verdict-row"><i class="fas ${icon} verdict-icon" style="color:${color};"></i><div class="verdict-text" style="color:${color};">${verdict}</div></div><div class="value-diff">Difference: ${fmtShort(Math.abs(diff))}</div>`;
}
window.handleSlotClick = function (side, idx) {
  const del = document.getElementById('deleteModeToggle')?.checked || false;
  if (del) {
    if (side === 'your') yourItems[idx] = null;
    else theirItems[idx] = null;
    renderTrade()
  } else {
    pickerSide = side;
    pickerIdx = idx;
    pickerCat = 'all';
    document.getElementById('pickerSearch').value = '';
    buildPickerCats();
    renderPickerItems();
    document.getElementById('pickerModal').classList.add('open')
  }
};
let pickerCat = 'all';
const pickerCatsData = [{ id: 'all', label: 'All' },
{ id: 'fruit', label: 'Fruits' },
{ id: 'gamepass', label: 'Passes' },
{ id: 'product', label: 'Products' }];
function buildPickerCats() {
  document.getElementById('pickerCats').innerHTML = pickerCatsData.map(c => `<button class="picker-cat-btn ${pickerCat === c.id ? 'active' : ''}" onclick="setPickerCat('${c.id}')">${c.label}</button>`).join('')
}
window.setPickerCat = function (id) {
  pickerCat = id;
  buildPickerCats();
  renderPickerItems()
};
function renderPickerItems() {
  const search = (document.getElementById('pickerSearch')?.value || '').toLowerCase(); let filtered = allTradeItems.filter(it => (pickerCat === 'all' || it.itemType === pickerCat) && it.displayName.toLowerCase().includes(search)); const container = document.getElementById('pickerItems'); if (!filtered.length) { container.innerHTML = '<div class="no-results">No items found</div>'; return } const bc = {
    fruit: { c: '#c084fc', bg: 'rgba(168,85,247,.1)' },
    gamepass: { c: '#fde047', bg: 'rgba(255,215,0,.06)' },
    product: { c: '#60a5fa', bg: 'rgba(59,130,246,.1)' }
  }; const bl = { fruit: 'Fruit', gamepass: 'GP', product: 'Item' }; container.innerHTML = filtered.map(it => { const b = bc[it.itemType] || bc.product; let imgSrc = (it.itemType === 'fruit') ? fruitImg(it.displayName) : (it.imgFile ? gpImg(it.imgFile) : ''); const ih = imgSrc ? `<img src="${imgSrc}" alt="${it.displayName}" onerror="this.style.display='none';this.nextElementSibling.style.display='block';"><div class="pi-letter" style="color:${rarityColor[it.r] || '#A1A1AA'};display:none;">${it.displayName}</div>` : `<div class="pi-letter" style="color:${rarityColor[it.r] || '#A1A1AA'};">${it.displayName}</div>`; return `<div class="picker-item" onclick="selectPickerItem('${esc(it.displayName)}','${it.itemType}')">${ih}<div class="pi-name">${it.displayName}</div><div class="pi-value">${it.v}</div><span class="pi-badge" style="color:${b.c};background:${b.bg};">${bl[it.itemType] || 'Item'}</span></div>` }).join('')
}
window.selectPickerItem = function (name, type) { const found = allTradeItems.find(i => i.displayName === name && i.itemType === type); if (found && pickerSide !== null && pickerIdx !== null) { if (pickerSide === 'your') yourItems[pickerIdx] = { ...found }; else theirItems[pickerIdx] = { ...found }; closePicker(); renderTrade(); showToast(found.displayName + ' added', 'success', 1500) } };
function closePicker() { document.getElementById('pickerModal').classList.remove('open'); pickerSide = null }

document.addEventListener('DOMContentLoaded', function () {
  initUsername();
  buildPills();
  renderFruits();
  renderShops();
  renderTrade();
  renderHistory();
  updateHistoryBadge();
  document.getElementById('deleteModeToggle')?.addEventListener('change', renderTrade);
  document.getElementById('resetTradeBtn')?.addEventListener('click', () => {
    yourItems = [null, null, null, null];
    theirItems = [null, null, null, null];
    renderTrade();
    showToast('Trade reset', 'info')
  });
  document.getElementById('pickerSearch')?.addEventListener('input', renderPickerItems);
  document.getElementById('buyDialog').addEventListener('click', e => {
    if (e.target.id === 'buyDialog') closeBuyDialog()
  });
  document.getElementById('qrDialog').addEventListener('click', e => {
    if (e.target.id === 'qrDialog') paymentNo()
  });
  document.getElementById('confirmDialog').addEventListener('click', e => {
    if (e.target.id === 'confirmDialog') closeConfirmDialog()
  });
  document.getElementById('pickerModal').addEventListener('click', e => {
    if (e.target.id === 'pickerModal') closePicker()
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      if (document.getElementById('confirmDialog').classList.contains('open')) closeConfirmDialog(); else if (document.getElementById('qrDialog').classList.contains('open')) paymentNo(); else if (document.getElementById('buyDialog').classList.contains('open')) closeBuyDialog(); else if (document.getElementById('pickerModal').classList.contains('open')) closePicker()
    }
  });
});
