/* =========================================================
   水色志 · 彩蛋：文房暗格
   A tiny front-end state machine for a hidden drawer:
     · 连续成功复制 5 次色值
     · 键盘依次敲下 shuise
     · 连续轻点朱印 5 回
   Unlocks a xuan-paper folded slip holding a solar-term
   palette ticket with copyable CSS custom properties.
   ========================================================= */

(function () {
  'use strict';

  const dialog = document.getElementById('atticDialog');
  const shared = window.ShuiSe;
  if (!dialog || !shared || typeof shared.copyText !== 'function') return;
  const palettes = Array.isArray(shared.palettes) ? shared.palettes : [];
  if (!palettes.length) return;

  const UNLOCK_KEY = 'shuise-attic-unlocked-v1';
  const COPY_EVENT = 'shuise:copied';
  const COPY_TARGET = 5;
  const COPY_WINDOW = 20000;
  const SEAL_TARGET = 5;
  const SEAL_WINDOW = 2600;
  const CODE_WORD = 'shuise';
  const KEY_WINDOW = 3000;
  const RATIOS = [58, 62, 54, 60];

  /* ---------- 二十四节气配色签 ---------- */

  const TICKETS = [
    { term: '立春', pinyin: 'li chun', season: '春令', palette: 'dianqing', note: '东风解冻，草木萌芽；取一抹天青，等海棠先开。' },
    { term: '雨水', pinyin: 'yu shui', season: '春令', palette: 'lvshen', note: '好雨知时，山野初润；新绿与杜鹃，都是春雨的回声。' },
    { term: '惊蛰', pinyin: 'jing zhe', season: '春令', palette: 'songhua', note: '春雷一响，万物抬头；松花初绿，胭脂一点正好。' },
    { term: '春分', pinyin: 'chun fen', season: '春令', palette: 'tengluo', note: '昼夜平分，藤花垂落；月色被染成温柔的缃黄。' },
    { term: '清明', pinyin: 'qing ming', season: '春令', palette: 'qingshan', note: '雨霁山青，天色澄明；留一轮朱砂，照见远峰。' },
    { term: '谷雨', pinyin: 'gu yu', season: '春令', palette: 'zhuqing', note: '雨生百谷，竹影摇风；杏黄落日漫过晚晴。' },
    { term: '立夏', pinyin: 'li xia', season: '夏令', palette: 'zhuqing', note: '绿阴初合，夏日渐长；竹青之间漏下一轮杏黄。' },
    { term: '小满', pinyin: 'xiao man', season: '夏令', palette: 'songhua', note: '麦穗初盈，小得即安；嫩绿之上，点一笔胭脂。' },
    { term: '芒种', pinyin: 'mang zhong', season: '夏令', palette: 'qingshan', note: '时雨初晴，远山如洗；晴山蓝里悬一轮朱砂。' },
    { term: '夏至', pinyin: 'xia zhi', season: '夏令', palette: 'yuebai', note: '日长至，夜最短；月白铺水，青莲亭亭初醒。' },
    { term: '小暑', pinyin: 'xiao shu', season: '夏令', palette: 'xiangcheng', note: '晚霞入暑，橙紫相拥；把黄昏写成一首诗。' },
    { term: '大暑', pinyin: 'da shu', season: '夏令', palette: 'chenlu', note: '炉火正温，青烟慢起；冷色里藏一点暖光。' },
    { term: '立秋', pinyin: 'li qiu', season: '秋令', palette: 'qiujin', note: '秋光落笔，一半明亮一半沉香；金黄托住墨紫。' },
    { term: '处暑', pinyin: 'chu shu', season: '秋令', palette: 'qinghui', note: '暑气渐收，夜雨新凉；一盏鹅黄照见归人。' },
    { term: '白露', pinyin: 'bai lu', season: '秋令', palette: 'yuebai', note: '露白月明，水气微青；几枝青莲，让安静有了层次。' },
    { term: '秋分', pinyin: 'qiu fen', season: '秋令', palette: 'xiangcheng', note: '昼夜均分，晚霞成诗；香橙与暮紫在暮色里相拥。' },
    { term: '寒露', pinyin: 'han lu', season: '秋令', palette: 'yeqing', note: '夜凉如水，繁华将尽；最后一抹绯红迟迟不退。' },
    { term: '霜降', pinyin: 'shuang jiang', season: '秋令', palette: 'qingshan', note: '霜天澄澈，山色晴明；一轮朱砂正暖。' },
    { term: '立冬', pinyin: 'li dong', season: '冬令', palette: 'qinghui', note: '夜雨入冬，万籁渐静；留一盏鹅黄，替晚归的人照路。' },
    { term: '小雪', pinyin: 'xiao xue', season: '冬令', palette: 'yuebai', note: '小雪初霁，月白风清；青莲在水，开成仲冬最静的一笔。' },
    { term: '大雪', pinyin: 'da xue', season: '冬令', palette: 'chenlu', note: '雪落无声，炉火初温；沉炉青灰里，映着暖橘的光。' },
    { term: '冬至', pinyin: 'dong zhi', season: '冬令', palette: 'yeqing', note: '长夜将尽，一阳初生；子夜的青里，仍亮着一点柔绯。' },
    { term: '小寒', pinyin: 'xiao han', season: '冬令', palette: 'qiujin', note: '寒梅映金，墨影横斜；秋金明而不燥，墨紫深而不沉。' },
    { term: '大寒', pinyin: 'da han', season: '冬令', palette: 'dianqing', note: '岁暮天寒，春意先觉；靛青的远处，海棠已含苞。' }
  ];

  const paletteById = new Map(palettes.map(function (palette) { return [palette.id, palette]; }));

  /* ---------- DOM ---------- */

  const ticketHost = document.getElementById('atticTicket');
  const ticketNo = document.getElementById('atticTicketNo');
  const termEl = document.getElementById('atticTerm');
  const pinyinEl = document.getElementById('atticPinyin');
  const noteEl = document.getElementById('atticNote');
  const verseEl = document.getElementById('atticVerse');
  const swatchesEl = document.getElementById('atticSwatches');
  const cssEl = document.getElementById('atticCss');
  const copyBtn = document.getElementById('atticCopyCss');
  const redrawBtn = document.getElementById('atticRedraw');
  const entryBtn = document.getElementById('atticEntry');
  if (!ticketHost || !termEl || !swatchesEl || !cssEl) return;

  let currentIndex = -1;
  let currentCss = '';
  let flipTimer = 0;

  /* ---------- Unlock memory ---------- */

  let unlocked = false;
  try { unlocked = localStorage.getItem(UNLOCK_KEY) === '1'; } catch (error) { unlocked = false; }

  function rememberUnlocked() {
    try { localStorage.setItem(UNLOCK_KEY, '1'); } catch (error) {}
  }

  function reflectUnlocked() {
    if (entryBtn) entryBtn.hidden = !unlocked;
    document.documentElement.classList.toggle('attic-unlocked', unlocked);
  }

  reflectUnlocked();

  /* ---------- Ticket rendering ---------- */

  function pickTicketIndex() {
    if (TICKETS.length < 2) return 0;
    let index = Math.floor(Math.random() * TICKETS.length);
    if (index === currentIndex) {
      index = (currentIndex + 1 + Math.floor(Math.random() * (TICKETS.length - 1))) % TICKETS.length;
    }
    return index;
  }

  function swatchMarkup(tone, hex, role, share) {
    const ink = typeof shared.contrastText === 'function' ? shared.contrastText(tone.rgb) : '#211d16';
    const safeName = String(tone.name);
    return '<button class="attic-swatch" type="button" data-attic-hex="' + hex + '" data-attic-name="' + safeName + '" style="--c:' + hex + ';--c-ink:' + ink + '" title="点击复制 ' + safeName + ' ' + hex + '" aria-label="复制' + safeName + '色值 ' + hex + '">' +
        '<span class="attic-swatch__fill"><span class="attic-swatch__role">' + role + ' · ' + share + '%</span></span>' +
        '<span class="attic-swatch__meta"><strong>' + safeName + '</strong><code>' + hex + '</code></span>' +
      '</button>';
  }

  function renderTicket(index, animate) {
    const ticket = TICKETS[index];
    if (!ticket) return;
    currentIndex = index;
    const palette = paletteById.get(ticket.palette) || palettes[index % palettes.length];
    const base = palette.tones[0];
    const accent = palette.tones[1];
    const baseHex = shared.rgbToHex(base.rgb);
    const accentHex = shared.rgbToHex(accent.rgb);
    const ratio = RATIOS[index % RATIOS.length];
    const slug = ticket.pinyin.replace(/\s+/g, '-');

    currentCss = [
      ':root {',
      '  --' + slug + '-a: ' + baseHex + '; /* ' + base.name + ' · 底 */',
      '  --' + slug + '-b: ' + accentHex + '; /* ' + accent.name + ' · 睛 */',
      '  --' + slug + '-ratio: ' + ratio + '%;',
      '}'
    ].join('\n');

    if (ticketNo) ticketNo.textContent = '第 ' + String(index + 1).padStart(2, '0') + ' 签 · ' + ticket.season;
    termEl.textContent = ticket.term;
    if (pinyinEl) pinyinEl.textContent = ticket.pinyin;
    if (noteEl) noteEl.textContent = ticket.note;
    if (verseEl) verseEl.textContent = '「' + palette.names.join(' × ') + '」—— ' + palette.poem;
    swatchesEl.innerHTML = swatchMarkup(base, baseHex, '底', ratio) + swatchMarkup(accent, accentHex, '睛', 100 - ratio);
    cssEl.textContent = currentCss;

    dialog.style.setProperty('--attic-wash-a', baseHex + '2e');
    dialog.style.setProperty('--attic-wash-b', accentHex + '24');

    if (animate) {
      ticketHost.classList.remove('is-drawn');
      void ticketHost.offsetWidth;
      ticketHost.classList.add('is-drawn');
      window.clearTimeout(flipTimer);
      flipTimer = window.setTimeout(function () { ticketHost.classList.remove('is-drawn'); }, 620);
    }
  }

  function redraw() {
    renderTicket(pickTicketIndex(), true);
  }

  /* ---------- Open / close ---------- */

  let busy = false;
  let lastFocus = null;

  function closeOtherDialogs() {
    const others = Array.from(document.querySelectorAll('dialog[open]')).filter(function (item) { return item !== dialog; });
    if (!others.length) return Promise.resolve();
    return new Promise(function (resolve) {
      let pending = others.length;
      const settle = function () {
        pending -= 1;
        if (pending <= 0) resolve();
      };
      others.forEach(function (item) {
        item.addEventListener('close', settle, { once: true });
        try { item.close(); } catch (error) { settle(); }
      });
      window.setTimeout(resolve, 180);
    });
  }

  function openAttic(options) {
    const settings = options || {};
    if (dialog.open) return Promise.resolve();
    if (busy) return Promise.resolve();
    busy = true;
    if (!lastFocus) lastFocus = document.activeElement && document.activeElement.focus ? document.activeElement : null;

    return closeOtherDialogs()
      .then(function () {
        return new Promise(function (resolve) { window.setTimeout(resolve, 50); });
      })
      .then(function () {
        busy = false;
        if (dialog.open) return;
        renderTicket(pickTicketIndex(), false);
        dialog.showModal();
        document.body.classList.add('dialog-open');
        if (typeof shared.showToast === 'function') {
          shared.showToast(settings.message || '文房暗格已启 · 赠你一签节气配色');
        }
      })
      .catch(function () { busy = false; });
  }

  function closeAttic() {
    if (dialog.open) dialog.close();
  }

  function unlock(reason, trigger) {
    if (dialog.open || busy) return;
    const firstTime = !unlocked;
    unlocked = true;
    rememberUnlocked();
    reflectUnlocked();
    if (trigger && trigger.focus) lastFocus = trigger;
    openAttic({
      reason: reason,
      message: firstTime ? '文房暗格已启 · 赠你一签节气配色' : '暗格再现 · 为你重抽一签'
    });
  }

  dialog.addEventListener('close', function () {
    window.clearTimeout(flipTimer);
    ticketHost.classList.remove('is-drawn');
    if (!document.querySelector('dialog[open]')) document.body.classList.remove('dialog-open');
    const toast = document.getElementById('toast');
    if (toast && toast.parentElement === dialog) document.body.appendChild(toast);
    const visibleFocus = lastFocus && lastFocus.isConnected && lastFocus.getClientRects().length > 0 ? lastFocus : null;
    const fallback = entryBtn && !entryBtn.hidden ? entryBtn : null;
    const target = visibleFocus || fallback;
    if (target) target.focus({ preventScroll: true });
    lastFocus = null;
    document.dispatchEvent(new CustomEvent('shuise:attic-closed'));
  });

  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) {
      closeAttic();
      return;
    }
    const closer = event.target.closest('[data-attic-close]');
    if (closer) {
      closeAttic();
      return;
    }
    if (event.target.closest('[data-attic-redraw]')) {
      redraw();
      return;
    }
    const swatch = event.target.closest('[data-attic-hex]');
    if (swatch) {
      const hex = swatch.dataset.atticHex;
      const name = swatch.dataset.atticName || '色值';
      shared.copyText(hex, '已复制 ' + name + ' ' + hex);
    }
  });

  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      if (!currentCss || !TICKETS[currentIndex]) return;
      shared.copyText(currentCss, '已复制「' + TICKETS[currentIndex].term + '」节气配色变量');
    });
  }

  if (redrawBtn) redrawBtn.addEventListener('click', redraw);

  if (entryBtn) {
    entryBtn.addEventListener('click', function () {
      openAttic({ reason: 'entry', message: '页脚暗门已启 · 再赠你一签节气配色' });
    });
  }

  /* ---------- Trigger 1 · five successful copies in a row ---------- */

  const copyMachine = { count: 0, last: 0, timer: 0 };

  window.addEventListener(COPY_EVENT, function () {
    if (dialog.open) return;
    const now = performance.now();
    if (copyMachine.count > 0 && now - copyMachine.last > COPY_WINDOW) copyMachine.count = 0;
    copyMachine.count += 1;
    copyMachine.last = now;
    window.clearTimeout(copyMachine.timer);
    copyMachine.timer = window.setTimeout(function () { copyMachine.count = 0; }, COPY_WINDOW);
    if (copyMachine.count >= COPY_TARGET) {
      copyMachine.count = 0;
      window.clearTimeout(copyMachine.timer);
      unlock('copy');
    }
  });

  /* ---------- Trigger 2 · type shuise on the keyboard ---------- */

  let keyBuffer = '';
  let keyTimer = 0;

  document.addEventListener('keydown', function (event) {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey || dialog.open) return;
    if (typeof event.key !== 'string' || event.key.length !== 1) return;
    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return;
    keyBuffer = (keyBuffer + event.key.toLowerCase()).slice(-CODE_WORD.length);
    window.clearTimeout(keyTimer);
    keyTimer = window.setTimeout(function () { keyBuffer = ''; }, KEY_WINDOW);
    if (keyBuffer === CODE_WORD) {
      keyBuffer = '';
      window.clearTimeout(keyTimer);
      unlock('keys');
    }
  });

  /* ---------- Trigger 3 · tap the cinnabar seal five times in a row ---------- */

  const sealMachine = { count: 0, last: 0, timer: 0 };

  document.addEventListener('click', function (event) {
    const seal = event.target && event.target.closest ? event.target.closest('.brand__seal') : null;
    if (!seal || dialog.open) return;
    if (typeof event.button === 'number' && event.button !== 0) return;
    const now = performance.now();
    if (sealMachine.count > 0 && now - sealMachine.last > SEAL_WINDOW) sealMachine.count = 0;
    sealMachine.count += 1;
    sealMachine.last = now;

    seal.classList.remove('is-tapped');
    void seal.offsetWidth;
    seal.classList.add('is-tapped');
    window.clearTimeout(seal._atticTapTimer);
    seal._atticTapTimer = window.setTimeout(function () { seal.classList.remove('is-tapped'); }, 360);

    window.clearTimeout(sealMachine.timer);
    sealMachine.timer = window.setTimeout(function () { sealMachine.count = 0; }, SEAL_WINDOW);

    if (sealMachine.count >= SEAL_TARGET) {
      /* Fifth tap: swallow the anchor jump and open the drawer instead. */
      event.preventDefault();
      event.stopPropagation();
      sealMachine.count = 0;
      window.clearTimeout(sealMachine.timer);
      unlock('seal', seal.closest('a') || seal);
    }
  }, true);

  /* ---------- Small QA / sibling API ---------- */

  window.ShuseAttic = Object.freeze({
    isUnlocked: function () { return unlocked; },
    isOpen: function () { return dialog.open; },
    ticketCount: TICKETS.length,
    open: function () {
      if (!unlocked) { unlocked = true; rememberUnlocked(); reflectUnlocked(); }
      return openAttic({ reason: 'entry' });
    }
  });
})();