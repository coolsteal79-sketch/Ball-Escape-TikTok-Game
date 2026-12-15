<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
<title>Шарики под бит</title>
<style>
  :root { --glass: rgba(16,16,28,0.72); --line: rgba(255,255,255,0.12); }
  * { box-sizing: border-box; -webkit-tap-highlight-color: transparent; }
  html, body { margin: 0; height: 100%; background: #05050a; color: #fff; font-family: system-ui, sans-serif; overflow: hidden; }
  body { display: grid; place-items: center; }
  canvas { display: block; width: min(100vw, 56.25vh); height: min(100vh, 177.7778vw); touch-action: manipulation; }
  #ui { position: fixed; top: 0; left: 50%; transform: translateX(-50%); z-index: 10; width: min(96vw, 560px); padding: 10px 8px 0; display: flex; flex-direction: column; gap: 8px; pointer-events: none; }
  #ui > * { pointer-events: auto; }
  .nav, .bar { display: flex; gap: 6px; flex-wrap: wrap; justify-content: center; align-items: center; }
  .nav { background: var(--glass); backdrop-filter: blur(16px); border: 1px solid var(--line); padding: 4px; border-radius: 22px; }
  button, label, .st, select, .field input {
    background: rgba(255,255,255,0.1); border: none; color: #fff; font-weight: 700;
    padding: 8px 12px; border-radius: 18px; font-size: 13px; cursor: pointer;
  }
  .nav button { background: transparent; padding: 8px 14px; }
  .nav button.on { background: linear-gradient(135deg, #00e5ff, #ff2d92); }
  .go { background: linear-gradient(135deg, #00f0ff, #ff007f); }
  .photo-btn { background: linear-gradient(135deg, #7928ca, #ff0080); }
  #rec { background: linear-gradient(135deg, #ff385c, #c90052); }
  #rec.armed { background: linear-gradient(135deg, #ff153d, #870027); box-shadow: 0 0 14px #ff153d; }
  select { background-color: #242433; max-width: 120px; }
  input[type=file] { display: none; }
  .st { background: rgba(0,0,0,0.35); }
  #sheet {
    position: fixed; inset: 0; z-index: 30; display: none; place-items: end center;
    background: rgba(0,0,0,0.55); padding: 16px;
  }
  #sheet.show { display: grid; }
  .card {
    width: min(100%, 440px); background: #12121c; border: 1px solid var(--line);
    border-radius: 24px 24px 18px 18px; padding: 18px 18px 22px; margin-bottom: 8px;
  }
  .card h3 { margin: 0 0 14px; font-size: 18px; }
  .field { display: flex; flex-direction: column; gap: 6px; margin-bottom: 12px; background: none; padding: 0; cursor: default; font-size: 12px; letter-spacing: .04em; text-transform: uppercase; color: #b8b8c8; }
  .field input, .field select { font-size: 15px; text-transform: none; letter-spacing: 0; font-weight: 600; width: 100%; max-width: none; background: #1d1d2c; }
  .row { display: flex; gap: 8px; }
  .row .field { flex: 1; }
  .hint { margin: 0; color: #8b8b9c; font-size: 12px; line-height: 1.4; }
  @media (max-width: 640px) {
    button, label, .st, select { padding: 7px 9px; font-size: 11px; }
    .nav button { padding: 7px 10px; }
  }
</style>
</head>
<body>
<div id="ui">
  <div class="nav">
    <button class="on" data-tab="dance">Под бит</button>
    <button data-tab="escape">Другие игры</button>
    <button data-tab="opt">Настройки</button>
  </div>
  <div class="bar" id="bar-dance">
    <label class="photo-btn">🎵 Музыка<input type="file" id="f" accept="audio/*"></label>
    <label class="photo-btn">🖼 Фото<input type="file" id="photo" accept="image/*"></label>
    <button class="go" id="s">▶ Старт</button>
    <button id="rec">● Запись</button>
    <button id="r">↻ Сброс</button>
    <div class="st" id="st">Шариков: 1</div>
  </div>
  <div class="bar" id="bar-escape" style="display:none">
    <button class="go" id="s2">▶ Старт</button>
    <button id="rec2">● Запись</button>
    <button id="r2">↻ Сброс</button>
    <div class="st" id="st2">Колец: 12</div>
  </div>
</div>
<div id="sheet">
  <div class="card">
    <h3>Настройки</h3>
    <label class="field">Имя на финале
      <input type="text" id="uname" placeholder="Твой ник" maxlength="24" autocomplete="off">
    </label>
    <label class="field photo-btn" style="text-transform:none;letter-spacing:0;font-size:14px;padding:10px;align-items:center">🖼 Загрузить фото
      <input type="file" id="photo2" accept="image/*">
    </label>
    <div class="row">
      <label class="field">Шариков
        <select id="mult">
          <option value="1">x1</option>
          <option value="2" selected>x2</option>
          <option value="3">x3</option>
          <option value="4">x4</option>
        </select>
      </label>
      <label class="field">Линий / колец
        <select id="nlines">
          <option>8</option>
          <option selected>12</option>
          <option>16</option>
          <option>20</option>
          <option>24</option>
        </select>
      </label>
    </div>
    <label class="field">Качество видео
      <select id="quality">
        <option value="4000000">720p</option>
        <option value="8000000" selected>Высокое</option>
        <option value="14000000">Максимум</option>
      </select>
    </label>
    <p class="hint">Запись стартует сразу и пишет картинку со звуком. Взрыв — только когда трек закончится. В «Побеге из сферы» нажми на экран, чтобы сменить направление колец.</p>
    <div class="bar" style="margin-top:8px"><button class="go" id="close-opt">Готово</button></div>
  </div>
</div>
<canvas id="c"></canvas>
<script>
{
  const c = document.getElementById('c'), ctx = c.getContext('2d', { alpha: false });
  const sBtn = document.getElementById('s'), recBtn = document.getElementById('rec');
  const s2Btn = document.getElementById('s2'), rec2Btn = document.getElementById('rec2');
  const qualityEl = document.getElementById('quality'), stEl = document.getElementById('st'), st2 = document.getElementById('st2');
  const sheet = document.getElementById('sheet'), unameEl = document.getElementById('uname');
  const multEl = document.getElementById('mult'), nlinesEl = document.getElementById('nlines');

  let W = 1080, H = 1920, CX = 540, CY = 800, R = 320;
  let tab = 'dance', actx, aud, audSource, recordDest, recorder, recordChunks = [], recArmed = false;
  let keepGain, custom = false, play = false, bTimes = [], bIdx = 0, sT = 0, danceStart = 0;
  let pulse = 0, flash = 0, hue = 190, balls = [], sparks = [], kick, photo = null;
  let finale = 0, finaleAge = 0, wellBits = [], endA = 0, recStopAt = 0;
  const RIFF = [329.63, 392, 440, 392, 329.63, 392, 493.88, 440, 293.66, 369.99, 440, 369.99, 293.66, 369.99, 493.88, 440], STEP = 60 / 124;
  const SYNTH_LEN = 26;

  const sprites = Array.from({ length: 36 }, (_, i) => {
    const sc = document.createElement('canvas'), x = sc.getContext('2d'), g = x.createRadialGradient(18, 18, 2, 18, 18, 17);
    sc.width = sc.height = 36;
    g.addColorStop(0, '#fff'); g.addColorStop(0.35, `hsl(${i * 10},100%,65%)`); g.addColorStop(0.65, `hsla(${i * 10},100%,55%,0.35)`); g.addColorStop(1, 'transparent');
    x.fillStyle = g; x.fillRect(0, 0, 36, 36); return sc;
  });

  const resize = () => { c.width = W = 1080; c.height = H = 1920; CX = W / 2; CY = 800; R = 320; };
  addEventListener('resize', resize);

  function userName() { return (unameEl.value || '').trim(); }
  function ballMult() { return Math.max(1, Number(multEl.value) || 2); }
  function ringCount() { return Math.max(6, Number(nlinesEl.value) || 12); }

  function loadPhoto(file) {
    if (!file) return;
    const img = new Image();
    img.onload = () => { photo = img; };
    img.src = URL.createObjectURL(file);
  }
  document.getElementById('photo').onchange = e => loadPhoto(e.target.files[0]);
  document.getElementById('photo2').onchange = e => loadPhoto(e.target.files[0]);

  document.querySelectorAll('.nav button').forEach(btn => {
    btn.onclick = () => {
      const id = btn.dataset.tab;
      if (id === 'opt') { sheet.classList.add('show'); return; }
      if (id === tab) return;
      stopRec(true);
      if (play) pauseDance();
      escapePlay = false;
      tab = id;
      document.querySelectorAll('.nav button').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
      document.getElementById('bar-dance').style.display = tab === 'dance' ? 'flex' : 'none';
      document.getElementById('bar-escape').style.display = tab === 'escape' ? 'flex' : 'none';
      if (tab === 'escape') resetEscape();
      else resetDance();
    };
  });
  document.getElementById('close-opt').onclick = () => sheet.classList.remove('show');
  sheet.onclick = e => { if (e.target === sheet) sheet.classList.remove('show'); };

  function initAudio() {
    if (!actx) {
      actx = new (window.AudioContext || window.webkitAudioContext)();
      recordDest = actx.createMediaStreamDestination();
      keepGain = actx.createGain(); keepGain.gain.value = 0.0004;
      const osc = actx.createOscillator(); osc.frequency.value = 28; osc.connect(keepGain); keepGain.connect(recordDest); osc.start();
      const sr = actx.sampleRate, len = sr * 0.22 | 0;
      kick = actx.createBuffer(1, len, sr);
      for (let i = 0, d = kick.getChannelData(0); i < len; i++) { const t = i / sr; d[i] = Math.sin(6.283 * (140 * Math.exp(-t * 18) + 38) * t) * Math.exp(-t * 14) * 0.8; }
    }
    if (actx.state === 'suspended') actx.resume();
  }

  function synth(t, i) {
    const s = actx.createBufferSource(), o = actx.createOscillator(), g = actx.createGain();
    s.buffer = kick; s.connect(actx.destination); s.connect(recordDest); s.start(t);
    o.type = 'triangle'; o.frequency.setValueAtTime(RIFF[i % 16], t);
    g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + STEP * 0.75);
    o.connect(g); g.connect(actx.destination); g.connect(recordDest); o.start(t); o.stop(t + STEP * 0.8);
  }

  function blip(freq, dur, vol) {
    if (!actx) return;
    const t = actx.currentTime, o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine'; o.frequency.setValueAtTime(freq, t); o.frequency.exponentialRampToValueAtTime(freq * 0.45, t + dur);
    g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g); g.connect(actx.destination); g.connect(recordDest); o.start(t); o.stop(t + dur + 0.02);
  }

  async function scan(buf) {
    stEl.textContent = 'Сканирую...';
    const ab = await actx.decodeAudioData(buf), off = new OfflineAudioContext(1, ab.length, ab.sampleRate), src = off.createBufferSource(), lp = off.createBiquadFilter();
    src.buffer = ab; lp.type = 'lowpass'; lp.frequency.value = 130; src.connect(lp); lp.connect(off.destination); src.start(0);
    const ch = (await off.startRendering()).getChannelData(0), sr = ab.sampleRate, win = sr * 0.02 | 0, en = [];
    for (let i = 0; i < ch.length; i += win) { let s = 0; for (let j = 0; j < win && i + j < ch.length; j++) s += ch[i + j] ** 2; en.push(Math.sqrt(s / win)); }
    const out = [];
    for (let i = 20, last = -1; i < en.length - 5; i++) {
      let avg = 0; for (let k = i - 20; k < i + 5; k++) avg += en[k];
      const t = i * win / sr;
      if (en[i] > avg / 25 * 1.45 && en[i] > 0.04 && en[i] >= en[i - 1] && en[i] >= en[i + 1] && t - last > 0.24) { out.push(t); last = t; }
    }
    return out.length > 4 ? out : [];
  }

  document.getElementById('f').onchange = async e => {
    const file = e.target.files[0]; if (!file) return;
    initAudio(); if (aud) { aud.pause(); aud.src = ''; }
    if (audSource) { try { audSource.disconnect(); } catch (err) {} audSource = null; }
    play = false; finale = 0;
    const buf = await file.arrayBuffer(); bTimes = await scan(buf.slice(0));
    aud = new Audio(); aud.crossOrigin = 'anonymous'; aud.playsInline = true; aud.loop = false;
    aud.src = URL.createObjectURL(new Blob([buf]));
    audSource = actx.createMediaElementSource(aud);
    audSource.connect(actx.destination); audSource.connect(recordDest);
    custom = true; resetDance(); sBtn.textContent = '▶ Старт'; stEl.textContent = 'Готово. Старт или Запись';
  };

  class Ball {
    constructor(x, y, a, h, t0, t1) { this.x = x; this.y = y; this.h = h % 360; this.tr = []; this.vx = 0; this.vy = 0; this.life = 1; this.plan(a, t0, t1); }
    plan(a, t0, t1) { this.sx = this.x; this.sy = this.y; this.tx = CX + Math.cos(a) * (R - 9); this.ty = CY + Math.sin(a) * (R - 9); this.t0 = t0; this.dur = Math.max(0.15, t1 - t0); }
    upd(now) {
      const p = Math.min(1, Math.max(0, (now - this.t0) / this.dur));
      this.x = this.sx + (this.tx - this.sx) * p; this.y = this.sy + (this.ty - this.sy) * p;
      this.tr.push(this.x, this.y); if (this.tr.length > 10) this.tr.splice(0, 2);
    }
    fly() {
      this.x += this.vx; this.y += this.vy; this.vy += 0.38; this.vx *= 0.995; this.life *= 0.985;
      this.tr.push(this.x, this.y); if (this.tr.length > 10) this.tr.splice(0, 2);
    }
    draw() {
      ctx.globalAlpha = Math.max(0, this.life);
      if (this.tr.length >= 4 && balls.length < 350) {
        ctx.beginPath(); ctx.moveTo(this.tr[0], this.tr[1]);
        for (let i = 2; i < this.tr.length; i += 2) ctx.lineTo(this.tr[i], this.tr[i + 1]);
        ctx.lineWidth = 3.5; ctx.strokeStyle = `hsla(${this.h},100%,60%,0.35)`; ctx.stroke();
      }
      ctx.drawImage(sprites[(this.h / 10) | 0], this.x - 18, this.y - 18);
      ctx.globalAlpha = 1;
    }
  }

  function resetDance() {
    resize(); bIdx = 0; sparks = []; finale = 0; finaleAge = 0; endA = 0; wellBits = []; flash = 0; pulse = 0;
    balls = [new Ball(CX, CY, -0.78, 190, 0, custom && bTimes.length ? bTimes[0] : STEP)];
    stEl.textContent = 'Шариков: 1';
  }

  function recButtons(text, armed) {
    recBtn.textContent = rec2Btn.textContent = text;
    recBtn.classList.toggle('armed', armed); rec2Btn.classList.toggle('armed', armed);
  }

  function mixStream() {
    const vs = c.captureStream(120);
    const mixed = new MediaStream();
    vs.getVideoTracks().forEach(t => mixed.addTrack(t));
    const seen = new Set();
    const add = tracks => tracks.forEach(t => { if (t && !seen.has(t.id)) { seen.add(t.id); mixed.addTrack(t); } });
    if (recordDest) add(recordDest.stream.getAudioTracks());
    if (aud && typeof aud.captureStream === 'function' && !aud.paused) {
      try { add(aud.captureStream().getAudioTracks()); } catch (err) {}
    }
    return mixed;
  }

  function startRecording() {
    if (!c.captureStream || !window.MediaRecorder) {
      recArmed = false; recButtons('● Запись', false); stEl.textContent = 'Запись не поддерживается'; return;
    }
    initAudio();
    const stream = mixStream();
    const types = ['video/webm;codecs=vp9,opus', 'video/webm;codecs=vp8,opus', 'video/webm;codecs=vp9', 'video/webm', 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', 'video/mp4'];
    const mimeType = types.find(type => MediaRecorder.isTypeSupported(type));
    try {
      recorder = new MediaRecorder(stream, {
        ...(mimeType ? { mimeType } : {}),
        videoBitsPerSecond: Number(qualityEl.value),
        audioBitsPerSecond: 192000
      });
    } catch (err) {
      recArmed = false; recButtons('● Запись', false); stEl.textContent = 'Не удалось начать запись'; return;
    }
    recordChunks = []; recStopAt = 0;
    recorder.ondataavailable = e => { if (e.data && e.data.size) recordChunks.push(e.data); };
    recorder.onstop = () => {
      const type = (recorder && recorder.mimeType) || 'video/webm', ext = type.includes('mp4') ? 'mp4' : 'webm';
      const url = URL.createObjectURL(new Blob(recordChunks, { type })), link = document.createElement('a');
      link.href = url; link.download = `beat-video.${ext}`; link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
      stream.getTracks().forEach(t => { if (t.kind === 'video') t.stop(); });
      recorder = null; recordChunks = []; recArmed = false; recStopAt = 0;
      recButtons('● Запись', false);
      if (tab === 'dance') stEl.textContent = 'Видео сохранено'; else st2.textContent = 'Видео сохранено';
    };
    recorder.start(100);
    recArmed = false;
    recButtons('■ Стоп', true);
    if (tab === 'dance') stEl.textContent = 'Идёт запись со звуком...'; else st2.textContent = 'Идёт запись...';
  }

  function stopRec(silent) {
    recStopAt = 0;
    if (recorder && recorder.state !== 'inactive') {
      try { recorder.stop(); } catch (err) {}
    } else if (!silent) recButtons('● Запись', false);
  }

  function startFinale() {
    if (finale) return;
    finale = 1; finaleAge = 0; endA = 0; play = false; flash = 1; pulse = 70;
    sBtn.textContent = '▶ Старт';
    if (aud && !aud.paused) aud.pause();
    for (const b of balls) {
      const a = Math.atan2(b.y - CY, b.x - CX) + (Math.random() - 0.5) * 0.7;
      const v = 10 + Math.random() * 16;
      b.vx = Math.cos(a) * v; b.vy = Math.sin(a) * v - 6; b.life = 1;
    }
    wellBits = [];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * 6.283, v = 9 + Math.random() * 10;
      wellBits.push({ x: CX + Math.cos(a) * R, y: CY + Math.sin(a) * R, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 5, rot: a, vr: (Math.random() - 0.5) * 0.25, a: 1, h: hue });
    }
    for (let i = 0; i < 50; i++) {
      const a = Math.random() * 6.283, v = 4 + Math.random() * 16;
      sparks.push({ x: CX, y: CY, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.6, c: `hsl(${(hue + i * 7) % 360},100%,70%)` });
    }
    stEl.textContent = '💥 Финал';
    if (recorder && recorder.state === 'recording') recStopAt = performance.now() + 4200;
  }

  function hit(t0, t1) {
    if (finale) return;
    bIdx++; pulse = 15; hue = (hue + 28) % 360;
    const len = balls.length, cap = 720;
    const even = bIdx % 2 === 0;
    const targetCount = even ? Math.min(cap, Math.floor(len * (1 + ballMult()))) : len;
    let clonesLeft = Math.max(0, targetCount - len);
    const next = [], spCnt = len < 25 ? 4 : len < 80 ? 1 : 0;
    for (let i = 0; i < len; i++) {
      const b = balls[i];
      b.x = b.tx; b.y = b.ty;
      for (let j = 0; j < spCnt && sparks.length < 180; j++) {
        const a = Math.random() * 6.283, v = 2 + Math.random() * 3.5;
        sparks.push({ x: b.x, y: b.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1, c: `hsl(${b.h},100%,75%)` });
      }
      const opp = Math.atan2(b.y - CY, b.x - CX) + Math.PI;
      if (clonesLeft > 0 && next.length < cap) {
        clonesLeft--;
        const d = 0.42 + Math.random() * 0.35;
        b.plan(opp - d, t0, t1); b.h = (b.h + 20) % 360; next.push(b);
        next.push(new Ball(b.x, b.y, opp + d, (b.h + 110) % 360, t0, t1));
      } else {
        b.plan(opp + (bIdx % 4 === 1 ? 0.68 : -0.68) + (Math.random() - 0.5) * 0.25, t0, t1);
        b.h = (b.h + 10) % 360; next.push(b);
      }
    }
    balls = next;
    stEl.textContent = 'Шариков: ' + balls.length;
  }

  function coverPhoto(dx, dy, dw, dh) {
    const scale = Math.max(dw / photo.width, dh / photo.height), sw = dw / scale, sh = dh / scale;
    ctx.drawImage(photo, (photo.width - sw) / 2, (photo.height - sh) / 2, sw, sh, dx, dy, dw, dh);
  }

  function drawEndCard(a) {
    if (a <= 0.01) return;
    ctx.save(); ctx.globalAlpha = a;
    ctx.fillStyle = 'rgba(5,5,12,0.62)'; ctx.fillRect(0, 0, W, H);
    const cy = photo || userName() ? 700 : 820;
    if (photo) {
      const pr = 210 + Math.sin(performance.now() / 420) * 6;
      ctx.save();
      ctx.shadowColor = `hsl(${hue},100%,60%)`; ctx.shadowBlur = 48;
      ctx.beginPath(); ctx.arc(CX, cy, pr + 10, 0, 6.283); ctx.fillStyle = `hsla(${hue},100%,60%,0.55)`; ctx.fill();
      ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.arc(CX, cy, pr, 0, 6.283); ctx.clip();
      coverPhoto(CX - pr, cy - pr, pr * 2, pr * 2);
      ctx.restore();
      ctx.beginPath(); ctx.arc(CX, cy, pr, 0, 6.283);
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 8; ctx.stroke();
    }
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = `hsl(${hue},100%,60%)`; ctx.shadowBlur = 28;
    let y = photo ? 1000 : 640;
    if (userName()) {
      ctx.fillStyle = '#fff'; ctx.font = '800 64px system-ui, sans-serif';
      ctx.fillText(userName(), CX, y); y += 110;
    } else if (!photo) y = 760;
    ctx.fillStyle = '#fff'; ctx.font = '900 72px system-ui, sans-serif';
    ctx.fillText('ПОДПИШИСЬ', CX, y);
    ctx.fillStyle = `hsl(${hue},100%,70%)`; ctx.font = '900 78px system-ui, sans-serif';
    ctx.fillText('И ЛАЙКНИ', CX, y + 90);
    ctx.shadowBlur = 12; ctx.fillStyle = 'rgba(255,255,255,0.85)'; ctx.font = '700 34px system-ui, sans-serif';
    ctx.fillText('Subscribe & Like', CX, y + 165);
    ctx.restore();
  }

  function drawDanceText() {
    if (photo) {
      ctx.save(); ctx.globalAlpha = 0.22; coverPhoto(0, 0, W, H); ctx.restore();
      ctx.fillStyle = 'rgba(5,5,10,0.4)'; ctx.fillRect(0, 0, W, H);
    }
    const glow = 0.75 + Math.sin(performance.now() / 180) * 0.12 + pulse / 150;
    ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.shadowColor = `hsl(${hue},100%,60%)`; ctx.shadowBlur = 32 * glow;
    ctx.fillStyle = '#fff'; ctx.font = '900 70px system-ui, sans-serif';
    ctx.fillText('ШАРИКИ ТАНЦУЮТ', CX, 1388);
    ctx.fillStyle = `hsl(${hue},100%,72%)`; ctx.font = '900 92px system-ui, sans-serif';
    ctx.fillText('ПОД БИТ', CX, 1496);
    ctx.restore();
  }

  function musicNow() { return custom && aud ? aud.currentTime : (actx ? actx.currentTime : 0); }
  function musicEnded() {
    if (custom) return !aud || aud.ended || (aud.duration && isFinite(aud.duration) && aud.currentTime >= aud.duration - 0.08);
    return actx && danceStart && (actx.currentTime - danceStart >= SYNTH_LEN);
  }

  function startDance() {
    initAudio();
    finale = 0; endA = 0; wellBits = [];
    play = true; sBtn.textContent = '⏸ Пауза';
    if (custom && aud) {
      if (aud.ended || aud.currentTime < 0.05) { aud.currentTime = 0; resetDance(); }
      aud.play();
    } else {
      sT = actx.currentTime; danceStart = sT; resetDance();
      balls[0].plan(-0.78, sT, sT + STEP); sT += STEP;
    }
  }
  function pauseDance() {
    play = false; sBtn.textContent = '▶ Старт';
    if (custom && aud) aud.pause();
  }

  sBtn.onclick = () => {
    initAudio();
    if (finale === 2) { if (custom && aud) aud.currentTime = 0; resetDance(); }
    if (!play) startDance(); else pauseDance();
    if (play && recArmed) startRecording();
    else if (!play && recorder && recorder.state === 'recording') { try { recorder.pause(); } catch (err) {} }
    else if (play && recorder && recorder.state === 'paused') { try { recorder.resume(); } catch (err) {} }
  };

  document.getElementById('r').onclick = () => {
    stopRec(true);
    if (custom && aud) { aud.currentTime = 0; aud.pause(); }
    play = false; sBtn.textContent = '▶ Старт'; resetDance();
  };

  async function onRecClick() {
    if (recorder && recorder.state !== 'inactive') { stopRec(); return; }
    initAudio();
    if (actx.state === 'suspended') await actx.resume();
    if (tab === 'dance') {
      if (finale) { if (custom && aud) aud.currentTime = 0; resetDance(); }
      if (!play) startDance();
    } else {
      if (!escapePlay) startEscape();
    }
    startRecording();
  }
  recBtn.onclick = onRecClick; rec2Btn.onclick = onRecClick;

  let rings = [], eBall, eSparks = [], escapePlay = false, camY = 0, dirSign = 1, cageA = 1, cageRot = 0, escaped = false, eFinale = 0;

  function resetEscape() {
    const n = ringCount();
    rings = []; eSparks = []; dirSign = 1; cageA = 1; cageRot = 0; escaped = false; eFinale = 0; endA = 0; flash = 0;
    const reverseAt = new Set();
    const picks = n >= 4 ? 4 : Math.max(1, n >> 1);
    while (reverseAt.size < picks) reverseAt.add((Math.random() * n) | 0);
    for (let i = 0; i < n; i++) {
      const reverse = reverseAt.has(i);
      rings.push({
        y: 220 + i * 155, rot: Math.random() * 6.283, gap: 0.72 + Math.random() * 0.32,
        spd: (reverse ? -1 : 1) * (0.010 + i * 0.00055), hue: (190 + i * 18) % 360, dead: 0
      });
    }
    eBall = { y: 40, vy: 0, ang: Math.PI / 2 };
    camY = eBall.y - 80;
    st2.textContent = 'Колец: ' + rings.filter(r => !r.dead).length;
  }

  function startEscape() {
    initAudio();
    if (escaped || !rings.length) resetEscape();
    escapePlay = true; s2Btn.textContent = '⏸ Пауза';
  }
  s2Btn.onclick = () => {
    if (escaped) resetEscape();
    if (!escapePlay) startEscape(); else { escapePlay = false; s2Btn.textContent = '▶ Старт'; }
    if (escapePlay && recArmed) startRecording();
  };
  document.getElementById('r2').onclick = () => { stopRec(true); escapePlay = false; s2Btn.textContent = '▶ Старт'; resetEscape(); };

  function inGap(ring) {
    let d = (eBall.ang - ring.rot) % 6.283; if (d < 0) d += 6.283;
    return d < ring.gap - 0.08;
  }
  function proj(y) {
    const rel = y - camY;
    const depth = 560 + rel;
    const s = 820 / Math.max(160, depth);
    return { cx: CX, cy: 780 + rel * 0.46, rx: 268 * s * 2.05, ry: 64 * s * 2.05, s, a: Math.max(0, Math.min(1, 1.2 - rel / 1500)) };
  }
  function shatterRing(ring) {
    ring.dead = 1; blip(420 + Math.random() * 180, 0.16, 0.09); pulse = 18; flash = Math.max(flash, 0.35);
    const p = proj(ring.y);
    for (let i = 0; i < 28; i++) {
      const a = ring.rot + ring.gap + (6.283 - ring.gap) * (i / 28);
      eSparks.push({ x: p.cx + Math.cos(a) * p.rx, y: p.cy + Math.sin(a) * p.ry, vx: Math.cos(a) * (3 + Math.random() * 6), vy: Math.sin(a) * (2 + Math.random() * 4) - 2, l: 1.2, c: `hsl(${ring.hue},100%,70%)` });
    }
    st2.textContent = 'Колец: ' + rings.filter(r => !r.dead).length;
  }
  function escapeWin() {
    if (escaped) return;
    escaped = true; eFinale = 1; flash = 1; cageA = 1; blip(220, 0.45, 0.14); blip(480, 0.5, 0.1);
    const p = proj(eBall.y);
    for (let i = 0; i < 70; i++) {
      const a = Math.random() * 6.283, v = 4 + Math.random() * 14;
      eSparks.push({ x: p.cx, y: p.cy + p.ry, vx: Math.cos(a) * v, vy: Math.sin(a) * v, l: 1.7, c: `hsl(${(180 + i * 5) % 360},100%,70%)` });
    }
    st2.textContent = 'Свобода!';
    if (recorder && recorder.state === 'recording') recStopAt = performance.now() + 4200;
  }

  function stepEscape() {
    if (!eBall) return;
    camY += (eBall.y - 90 - camY) * 0.1;
    cageRot += 0.004 * dirSign;
    if (escapePlay && !escaped) {
      eBall.vy += 0.42; eBall.y += eBall.vy;
      for (const ring of rings) {
        if (ring.dead) continue;
        ring.rot += ring.spd * dirSign;
        const top = ring.y - 18;
        if (eBall.vy > 0 && eBall.y >= top && eBall.y < ring.y + 36) {
          if (inGap(ring)) shatterRing(ring);
          else { eBall.y = top; eBall.vy = 0; }
        }
      }
      if (rings.every(r => r.dead) && eBall.y > rings[rings.length - 1].y + 70) escapeWin();
    } else if (!escaped) {
      for (const ring of rings) if (!ring.dead) ring.rot += ring.spd * dirSign * 0.25;
    } else {
      eBall.vy += 0.15; eBall.y += eBall.vy; cageA *= 0.96; eFinale += 0.016; endA = Math.min(1, endA + 0.02);
    }
    for (let i = eSparks.length - 1; i >= 0; i--) {
      const s = eSparks[i]; s.x += s.vx; s.y += s.vy; s.vy += 0.12; s.l -= 0.02;
      if (s.l <= 0) { eSparks[i] = eSparks[eSparks.length - 1]; eSparks.pop(); }
    }
  }

  function drawMeridian(cx, cy, rx, ry, rot, a) {
    ctx.beginPath();
    for (let i = 0; i <= 48; i++) {
      const t = (i / 48) * 6.283, x = Math.cos(t) * rx, y = Math.sin(t) * ry;
      const x2 = cx + x * Math.cos(rot), y2 = cy + y;
      if (i) ctx.lineTo(x2, y2); else ctx.moveTo(x2, y2);
    }
    ctx.strokeStyle = `hsla(195,100%,70%,${0.18 * a})`; ctx.lineWidth = 3; ctx.stroke();
  }

  function drawEscape() {
    const bg = ctx.createRadialGradient(CX, 820, 40, CX, 900, 1100);
    bg.addColorStop(0, '#10122a'); bg.addColorStop(0.55, '#070814'); bg.addColorStop(1, '#05050a');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
    if (photo) { ctx.save(); ctx.globalAlpha = 0.14; coverPhoto(0, 0, W, H); ctx.restore(); }
    if (flash > 0.01) { ctx.fillStyle = `rgba(255,255,255,${flash * 0.3})`; ctx.fillRect(0, 0, W, H); }

    const alive = rings.filter(r => !r.dead);
    const sphere = proj(eBall.y + 40);
    ctx.save(); ctx.globalAlpha = cageA;
    ctx.beginPath(); ctx.ellipse(sphere.cx, sphere.cy, sphere.rx * 1.18, sphere.ry * 4.2, 0, 0, 6.283);
    ctx.strokeStyle = `hsla(${hue},90%,65%,0.22)`; ctx.lineWidth = 10; ctx.stroke();
    drawMeridian(sphere.cx, sphere.cy, sphere.rx * 1.18, sphere.ry * 4.2, cageRot, cageA);
    drawMeridian(sphere.cx, sphere.cy, sphere.rx * 1.18, sphere.ry * 4.2, cageRot + 0.9, cageA);
    ctx.restore();

    const drawRing = ring => {
      const p = proj(ring.y); if (p.a < 0.04 || p.cy > H + 80 || p.cy < -80) return;
      const a0 = ring.rot + ring.gap, a1 = ring.rot + 6.283, step = 0.07;
      ctx.save(); ctx.globalAlpha = p.a;
      ctx.shadowColor = `hsl(${ring.hue},100%,60%)`; ctx.shadowBlur = 18;
      ctx.beginPath();
      ctx.moveTo(p.cx + Math.cos(a0) * p.rx, p.cy + Math.sin(a0) * p.ry);
      for (let a = a0; a <= a1; a += step) ctx.lineTo(p.cx + Math.cos(a) * p.rx, p.cy + Math.sin(a) * p.ry);
      ctx.strokeStyle = `hsl(${ring.hue},100%,62%)`; ctx.lineWidth = Math.max(8, 22 * p.s); ctx.lineCap = 'round'; ctx.stroke();
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.moveTo(p.cx + Math.cos(a0) * (p.rx - 14), p.cy + Math.sin(a0) * (p.ry - 8));
      for (let a = a0; a <= a1; a += step) ctx.lineTo(p.cx + Math.cos(a) * (p.rx - 14), p.cy + Math.sin(a) * (p.ry - 8));
      ctx.strokeStyle = `hsla(${ring.hue},100%,80%,0.35)`; ctx.lineWidth = 4; ctx.stroke();
      ctx.restore();
    };
    for (let i = rings.length - 1; i >= 0; i--) if (!rings[i].dead) drawRing(rings[i]);

    for (const s of eSparks) {
      ctx.globalAlpha = Math.max(0, s.l); ctx.fillStyle = s.c; ctx.fillRect(s.x - 2.5, s.y - 2.5, 5, 5);
    }
    ctx.globalAlpha = 1;

    const bp = proj(eBall.y);
    const bx = bp.cx + Math.cos(eBall.ang) * bp.rx * 0.02;
    const by = bp.cy + Math.sin(eBall.ang) * bp.ry * 0.92;
    const br = 22 + pulse * 0.15;
    ctx.save();
    ctx.shadowColor = '#7df'; ctx.shadowBlur = 28;
    const grd = ctx.createRadialGradient(bx - 6, by - 8, 3, bx, by, br);
    grd.addColorStop(0, '#fff'); grd.addColorStop(0.35, '#7cf6ff'); grd.addColorStop(1, '#125577');
    ctx.fillStyle = grd; ctx.beginPath(); ctx.arc(bx, by, br, 0, 6.283); ctx.fill();
    ctx.restore();

    if (!escaped) {
      ctx.save(); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.shadowColor = '#5ef'; ctx.shadowBlur = 18;
      ctx.fillStyle = '#fff'; ctx.font = '900 56px system-ui, sans-serif';
      ctx.fillText('ПОБЕГ ИЗ СФЕРЫ', CX, 160);
      ctx.shadowBlur = 0; ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.font = '700 24px system-ui, sans-serif';
      ctx.fillText('Нажми, чтобы сменить вращение', CX, 218);
      ctx.restore();
    }
    if (eFinale > 0.6) drawEndCard(endA);
  }

  c.addEventListener('pointerdown', () => {
    if (tab !== 'escape' || escaped) return;
    dirSign *= -1; pulse = 12;
  });

  function loop() {
    if (recStopAt && performance.now() >= recStopAt) stopRec();
    pulse *= 0.88; flash *= 0.88;

    if (tab === 'escape') {
      stepEscape(); drawEscape();
      requestAnimationFrame(loop); return;
    }

    ctx.fillStyle = 'rgba(5,5,10,0.45)'; ctx.fillRect(0, 0, W, H);
    if (flash > 0.01) { ctx.fillStyle = `rgba(255,255,255,${flash * 0.35})`; ctx.fillRect(0, 0, W, H); }

    if (play && actx && !finale) {
      const t = musicNow();
      if (!custom) {
        if (t >= sT) { synth(sT, bIdx); hit(sT, sT + STEP); sT += STEP; }
      } else if (bIdx < bTimes.length && t >= bTimes[bIdx]) {
        hit(bTimes[bIdx], bTimes[bIdx + 1] || bTimes[bIdx] + STEP);
      } else if (!bTimes.length && t >= sT) { hit(sT, sT + STEP); sT += STEP; }
      for (let i = 0; i < balls.length; i++) balls[i].upd(t);
      if (musicEnded()) startFinale();
    }

    if (finale === 1) {
      finaleAge += 1;
      for (const b of balls) b.fly();
      for (const w of wellBits) { w.x += w.vx; w.y += w.vy; w.vy += 0.32; w.rot += w.vr; w.a *= 0.978; }
      if (finaleAge > 70) { finale = 2; endA = 0; }
    } else if (finale === 2) endA = Math.min(1, endA + 0.03);

    if (finale !== 2) {
      const r = R + pulse * 0.3;
      if (!finale) {
        ctx.beginPath(); ctx.arc(CX, CY, r, 0, 6.283); ctx.lineWidth = 10 + pulse * 0.3; ctx.strokeStyle = `hsla(${hue},100%,55%,0.22)`; ctx.stroke();
        ctx.beginPath(); ctx.arc(CX, CY, r, 0, 6.283); ctx.lineWidth = 3; ctx.strokeStyle = `hsl(${hue},100%,68%)`; ctx.stroke();
      } else {
        for (const w of wellBits) {
          ctx.globalAlpha = Math.max(0, w.a);
          ctx.strokeStyle = `hsl(${w.h},100%,65%)`; ctx.lineWidth = 8; ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(w.x - Math.cos(w.rot) * 36, w.y - Math.sin(w.rot) * 36);
          ctx.lineTo(w.x + Math.cos(w.rot) * 36, w.y + Math.sin(w.rot) * 36);
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
      }
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]; s.x += s.vx; s.y += s.vy; s.vx *= 0.94; s.vy *= 0.94; s.l -= 0.035;
        if (s.l <= 0) { sparks[i] = sparks[sparks.length - 1]; sparks.pop(); continue; }
        ctx.globalAlpha = Math.min(1, s.l); ctx.fillStyle = s.c; ctx.fillRect(s.x - 2, s.y - 2, 4, 4);
      }
      ctx.globalAlpha = 1; for (let i = 0; i < balls.length; i++) balls[i].draw();
      if (!finale) drawDanceText();
    }
    if (finale) drawEndCard(finale === 2 ? endA : Math.max(0, (finaleAge - 40) / 40));
    requestAnimationFrame(loop);
  }

  nlinesEl.onchange = () => { if (tab === 'escape' && !escapePlay) resetEscape(); };
  resetDance(); resetEscape(); requestAnimationFrame(loop);
}
</script>
</body>
</html>
