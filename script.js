// ==== CONFIGURATION ====
const CONFIG = {
  // Dòng chữ trên lớp phủ intro (click để vào)
  INTRO_TEXT: "I miss you in a way that makes every song sound like your name and every quiet moment feel too loud.",

  // Ảnh avatar — đặt file avatar.jpg cạnh index.html (hoặc đổi đường dẫn)
  AVATAR_PATH: "yueavt.png",

  DISCORD_USER_IDS: [
    "1396310329956503622", // <-- Discord user ID thật
    "1318868087734403074"
  ],
  LINKS: [
    {
      url: "https://discord.gg/heartwarmers",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.07.07 0 0 0-.079.034c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.07.07 0 0 0-.079-.034A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.08.08 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.08.08 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.08.08 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/></svg>`
    },
    {
      url: "https://www.facebook.com/yuestellaa",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22.675 0h-21.35C.595 0 0 .592 0 1.326v21.348C0 23.408.595 24 1.325 24H12.82v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.797.143v3.24l-1.918.001c-1.504 0-1.797.715-1.797 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116C23.406 24 24 23.408 24 22.674V1.326C24 .592 23.406 0 22.675 0"/></svg>`
    },
    {
      url: "https://www.instagram.com/jan18_th/",
      icon: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"/></svg>`
    }
  ],
  MUSIC_PATH: "music/music.mp3"
};
// ==== END CONFIGURATION ====

// ========== MATRIX ==========
(function initMatrix() {
  const canvas = document.getElementById('matrix-bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const CHARSET =
    'ｱｲｳｴｵｶｷｸｹｺｻｼｽｾｿﾀﾁﾂﾃﾄﾅﾆﾇﾈﾉﾊﾋﾌﾍﾎﾏﾐﾑﾒﾓﾔﾕﾖﾗﾘﾙﾚﾛﾜﾝ' +
    '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ@#$%&*<>';

  let w, h, fontSize, columns, drops;

  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = w;
    canvas.height = h;
    fontSize = Math.max(14, Math.floor(w / 80));
    columns = Math.ceil(w / fontSize);
    drops = [];
    for (let i = 0; i < columns; i++) {
      // seed across the screen so rain is visible immediately
      drops[i] = Math.random() * (h / fontSize);
    }
  }

  function draw() {
    ctx.fillStyle = 'rgba(0, 0, 0, 0.06)';
    ctx.fillRect(0, 0, w, h);

    ctx.font = fontSize + 'px monospace';
    ctx.textBaseline = 'top';

    for (let i = 0; i < columns; i++) {
      const text = CHARSET.charAt((Math.random() * CHARSET.length) | 0);
      const x = i * fontSize;
      const y = drops[i] * fontSize;

      ctx.fillStyle = '#b8ffc8';
      ctx.fillText(text, x, y);

      ctx.fillStyle = '#00ff41';
      if (drops[i] > 1) {
        ctx.fillText(
          CHARSET.charAt((Math.random() * CHARSET.length) | 0),
          x,
          y - fontSize
        );
      }

      drops[i]++;

      if (y > h && Math.random() > 0.975) {
        drops[i] = Math.random() * -20;
      }
    }

    requestAnimationFrame(draw);
  }

  resize();
  window.addEventListener('resize', resize);
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, w, h);
  requestAnimationFrame(draw);
})();

// ========== INTRO ==========
const introOverlay = document.getElementById('intro-overlay');
const introTextEl = document.getElementById('intro-text');
const profileMain = document.getElementById('profile-main');
const musicBtn = document.getElementById('music-btn');
const musicZone = document.getElementById('music-zone');

if (CONFIG.INTRO_TEXT && introTextEl) {
  introTextEl.textContent = CONFIG.INTRO_TEXT;
}

function enterSite() {
  if (!introOverlay) return;
  introOverlay.classList.add('is-gone');
  if (profileMain) profileMain.hidden = false;
  if (musicZone) musicZone.hidden = false;
  setTimeout(() => {
    introOverlay.style.display = 'none';
    // Tự động phát nhạc khi vào web
    const audio = document.getElementById('music-audio');
    if (audio && audio.paused) {
      audio.play().catch(() => {});
    }
  }, 550);
}

if (introOverlay) {
  introOverlay.tabIndex = 0;
  introOverlay.addEventListener('click', enterSite);
  introOverlay.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      enterSite();
    }
  });
}

// ========== 3D TILT (rất nhẹ, chỉ khi hover card) ==========
(function initTilt() {
  const tiltWrap = document.getElementById('profile-tilt');
  const card = document.getElementById('profile-card');
  if (!tiltWrap || !card) return;

  const shine = card.querySelector('.liquid-shine');
  // Góc rất nhẹ để card không trông lệch khỏi giữa
  const maxTilt = 3.5;
  const hoverScale = 1.008;
  const lerp = 0.08;

  let currentX = 0;
  let currentY = 0;
  let targetX = 0;
  let targetY = 0;
  let rafId = null;
  let hovering = false;

  function setIdleTransform() {
    currentX = 0;
    currentY = 0;
    targetX = 0;
    targetY = 0;
    tiltWrap.style.transform = 'none';
    if (shine) {
      shine.style.background = '';
    }
  }

  function applyTransform() {
    currentX += (targetX - currentX) * lerp;
    currentY += (targetY - currentY) * lerp;

    const done =
      Math.abs(currentX) < 0.02 &&
      Math.abs(currentY) < 0.02 &&
      Math.abs(targetX) < 0.01 &&
      Math.abs(targetY) < 0.01;

    if (done) {
      rafId = null;
      setIdleTransform();
      return;
    }

    tiltWrap.style.transform =
      'rotateX(' + currentX.toFixed(2) + 'deg) rotateY(' + currentY.toFixed(2) + 'deg) scale3d(' +
      hoverScale + ',' + hoverScale + ',' + hoverScale + ')';

    if (shine) {
      const sx = 50 + (currentY / maxTilt) * 18;
      const sy = 35 + (-currentX / maxTilt) * 14;
      shine.style.background =
        'radial-gradient(circle at ' + sx + '% ' + sy + '%, rgba(255,255,255,0.4) 0%, rgba(255,255,255,0.08) 22%, transparent 48%)';
    }

    rafId = requestAnimationFrame(applyTransform);
  }

  function startLoop() {
    if (rafId == null) rafId = requestAnimationFrame(applyTransform);
  }

  function handleMove(e) {
    if (profileMain && profileMain.hidden) return;
    if (!hovering) return;

    const rect = tiltWrap.getBoundingClientRect();
    if (rect.width < 10) return;

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    let px = (e.clientX - cx) / (rect.width / 2);
    let py = (e.clientY - cy) / (rect.height / 2);
    px = Math.max(-1, Math.min(1, px));
    py = Math.max(-1, Math.min(1, py));

    targetY = px * maxTilt;
    targetX = -py * maxTilt;
    startLoop();
  }

  function handleEnter() {
    hovering = true;
  }

  function handleLeave() {
    hovering = false;
    targetX = 0;
    targetY = 0;
    startLoop();
  }

  // Chỉ gắn vào card — không theo chuột toàn trang (tránh lệch 1 bên)
  tiltWrap.addEventListener('mouseenter', handleEnter);
  tiltWrap.addEventListener('mousemove', handleMove);
  tiltWrap.addEventListener('mouseleave', handleLeave);

  tiltWrap.addEventListener('touchstart', () => { hovering = true; }, { passive: true });
  tiltWrap.addEventListener('touchmove', (e) => {
    if (!e.touches[0]) return;
    handleMove(e.touches[0]);
  }, { passive: true });
  tiltWrap.addEventListener('touchend', handleLeave, { passive: true });

  // Mặc định thẳng, chính giữa
  setIdleTransform();
})();


// Avatar
(function () {
  const img = document.getElementById('avatar');
  if (img && CONFIG.AVATAR_PATH) {
    img.src = CONFIG.AVATAR_PATH;
  }
})();

// ========== LINKS ==========
function renderLinks() {
  const row = document.getElementById('links');
  if (!row) return;
  row.innerHTML = '';
  CONFIG.LINKS.forEach((link) => {
    const a = document.createElement('a');
    a.href = link.url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.innerHTML = link.icon;
    row.appendChild(a);
  });
}
renderLinks();

// ========== MUSIC ==========
(function initMusic() {
  const btn = document.getElementById('music-btn');
  const audio = document.getElementById('music-audio');
  const icon = document.getElementById('music-icon');
  if (!btn || !audio || !icon) return;

  audio.src = CONFIG.MUSIC_PATH;

  btn.addEventListener('click', () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
  });
  audio.addEventListener('play', () => {
    btn.classList.add('playing');
    icon.textContent = '❚❚';
  });
  audio.addEventListener('pause', () => {
    btn.classList.remove('playing');
    icon.textContent = '▶';
  });
})();

// ========== DISCORD (Lanyard) ==========
// Lưu ý: account Discord PHẢI join server Lanyard để hiện status:
// https://discord.gg/lanyard
const statusMap = {
  online: { cls: 'online', label: 'Online' },
  idle: { cls: 'idle', label: 'Idle' },
  dnd: { cls: 'dnd', label: 'DND' },
  offline: { cls: 'offline', label: 'Offline' }
};

function setStatusLabel(el, key) {
  const label = el.querySelector('.discord-status-label');
  if (!label) return;
  const info = statusMap[key] || statusMap.offline;
  label.textContent = info.label;
  label.className = 'discord-status-label is-' + info.cls;
}

function formatActivity(activities) {
  if (!activities || !activities.length) return '';
  // Prefer Playing > Competing > Watching > Listening (skip custom status type 4)
  const order = [0, 5, 3, 2];
  for (const t of order) {
    const a = activities.find((x) => x.type === t && x.name);
    if (a) {
      const labels = { 0: 'Playing', 2: 'Listening to', 3: 'Watching', 5: 'Competing in' };
      const detail = a.details ? ' — ' + a.details : '';
      return labels[t] + ': ' + a.name + detail;
    }
  }
  // fallback any non-custom
  const other = activities.find((x) => x.name && x.type !== 4);
  if (other) return other.name;
  return '';
}


function discordAvatarUrl(user) {
  if (!user || !user.id) return '';
  const id = user.id;
  if (user.avatar) {
    const ext = user.avatar.startsWith('a_') ? 'gif' : 'png';
    return 'https://cdn.discordapp.com/avatars/' + id + '/' + user.avatar + '.' + ext + '?size=64';
  }
  // default avatar (new username system)
  let idx = 0;
  try {
    idx = Number((BigInt(id) >> 22n) % 6n);
  } catch (e) {
    idx = 0;
  }
  return 'https://cdn.discordapp.com/embed/avatars/' + idx + '.png';
}

function setDiscordAvatar(el, user) {
  const img = el.querySelector('.discord-avatar');
  if (!img) return;
  const url = discordAvatarUrl(user);
  if (!url) {
    img.removeAttribute('src');
    return;
  }
  if (img.getAttribute('src') === url) return;
  img.onerror = function () {
    img.removeAttribute('src');
  };
  img.src = url;
  img.alt = (user && (user.global_name || user.username)) || '';
}

function updateDiscordStatus(idx, data) {
  const el = document.getElementById('discord-status-' + (idx + 1));
  if (!el) return;
  const dot = el.querySelector('.status-dot');
  const uname = el.querySelector('.discord-username');
  const act = el.querySelector('.discord-activity');
  const userId = CONFIG.DISCORD_USER_IDS[idx];

  if (userId && userId !== 'DISCORD_USER_ID_1' && userId !== 'DISCORD_USER_ID_2') {
    el.href = 'https://discord.com/users/' + userId;
    el.target = '_blank';
    el.rel = 'noopener noreferrer';
  } else {
    el.href = '#';
    el.removeAttribute('target');
  }

  // Not monitored / error
  if (!data || data.success === false || !data.data) {
    const err = data && data.error && data.error.code;
    dot.className = 'status-dot offline';
    setStatusLabel(el, 'offline');
    // fallback avatar by id (default Discord avatar)
    if (userId) setDiscordAvatar(el, { id: userId });
    if (err === 'user_not_monitored') {
      uname.textContent = 'Not monitored';
      act.textContent = 'Join discord.gg/lanyard';
    } else {
      uname.textContent = 'Offline';
      act.textContent = '';
    }
    return;
  }

  const d = data.data;
  let status = d.discord_status || 'offline';
  if (!statusMap[status]) status = 'offline';

  dot.className = 'status-dot ' + statusMap[status].cls;
  setStatusLabel(el, status);

  const user = d.discord_user || {};
  setDiscordAvatar(el, user);

  const display =
    user.global_name ||
    user.username ||
    'Unknown';
  // show username under global name style: "Name" or "Name (@user)"
  if (user.global_name && user.username && user.global_name !== user.username) {
    uname.textContent = user.global_name;
    // keep compact: only global name on main line
  } else {
    uname.textContent = display + (user.discriminator && user.discriminator !== '0' ? '#' + user.discriminator : '');
  }

  act.textContent = formatActivity(d.activities);
}

function fetchDiscordStatus(idx, userId) {
  fetch('https://api.lanyard.rest/v1/users/' + userId)
    .then((r) => r.json())
    .then((data) => updateDiscordStatus(idx, data))
    .catch(() => updateDiscordStatus(idx, null));
}

function connectLanyardWS(idx, userId) {
  let ws, wsTimeout, heartbeat;
  function connect() {
    if (ws) {
      try { ws.close(); } catch (e) {}
    }
    ws = new WebSocket('wss://api.lanyard.rest/socket');

    ws.onopen = () => {
      ws.send(JSON.stringify({ op: 2, d: { subscribe_to_id: userId } }));
    };

    ws.onmessage = (e) => {
      let msg;
      try { msg = JSON.parse(e.data); } catch (err) { return; }

      // Hello → start heartbeat
      if (msg.op === 1 && msg.d && msg.d.heartbeat_interval) {
        clearInterval(heartbeat);
        heartbeat = setInterval(() => {
          if (ws && ws.readyState === 1) ws.send(JSON.stringify({ op: 3 }));
        }, msg.d.heartbeat_interval);
      }

      if (msg.t === 'INIT_STATE' || msg.t === 'PRESENCE_UPDATE') {
        // INIT_STATE may be a map when subscribed to multiple; single id = object
        const payload = msg.d;
        if (payload && payload.discord_user) {
          updateDiscordStatus(idx, { success: true, data: payload });
        } else if (payload && payload[userId]) {
          updateDiscordStatus(idx, { success: true, data: payload[userId] });
        }
      }
    };

    ws.onerror = () => {};
    ws.onclose = () => {
      clearInterval(heartbeat);
      ws = null;
      clearTimeout(wsTimeout);
      wsTimeout = setTimeout(() => {
        fetchDiscordStatus(idx, userId);
        connect();
      }, 15000);
    };
  }
  connect();
  fetchDiscordStatus(idx, userId);
}

CONFIG.DISCORD_USER_IDS.forEach((id, idx) => {
  if (id && id !== 'DISCORD_USER_ID_1' && id !== 'DISCORD_USER_ID_2') {
    connectLanyardWS(idx, id);
  } else {
    updateDiscordStatus(idx, null);
  }
});
