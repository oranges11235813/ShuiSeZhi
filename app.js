/* =========================================================
   水色志 · SHUISE JOURNAL
   Palette data, gallery rendering, dialog and colour lab.
   ========================================================= */

(function () {
  'use strict';

  const PALETTES = [
    {
      id: 'dianqing',
      order: '01',
      frame: '第壹帧',
      group: 'flower',
      groupName: '花信',
      names: ['靛青', '海棠'],
      poster: 'assets/posters/01-dianqing-haitang.webp',
      width: 1080,
      height: 1901,
      alt: '靛青与海棠的水彩海报，沉静的蓝与柔粉在纸面斜向相接',
      poem: '雨停在海棠花上，天青了。',
      desc: '雨霁天青，海棠初醒。蓝与粉在纸上轻轻相认。',
      story: '靛青取雨天远山的沉静，海棠取花将开未开的明丽。蓝与粉在纸的中央相接，像春水初生时，天光与花影的一次照面。',
      tones: [
        { name: '靛青', rgb: [61, 107, 155] },
        { name: '海棠', rgb: [223, 119, 138] }
      ]
    },
    {
      id: 'lvshen',
      order: '02',
      frame: '第贰帧',
      group: 'flower',
      groupName: '花信',
      names: ['绿沈', '踯躅'],
      poster: 'assets/posters/02-lvshen-zhizhu.webp',
      width: 1080,
      height: 1922,
      alt: '绿沈与踯躅的水彩海报，新绿与杜鹃粉在纸上晕开',
      poem: '山色新绿，花事正浓。',
      desc: '新绿漫过山坡，杜鹃把春天点成一簇簇明艳。',
      story: '绿沈是雨后山野的底色，踯躅是杜鹃开得最盛时的那一捧红。一个向远处铺开，一个在近处跳跃，恰是春山行旅里的动静相宜。',
      tones: [
        { name: '绿沈', rgb: [123, 155, 94] },
        { name: '踯躅', rgb: [236, 104, 127] }
      ]
    },
    {
      id: 'qiujin',
      order: '03',
      frame: '第叁帧',
      group: 'dusk',
      groupName: '晚照',
      names: ['秋金', '墨紫'],
      poster: 'assets/posters/03-qiujin-mozi.webp',
      width: 1080,
      height: 1960,
      alt: '秋金与墨紫的水彩海报，淡金与深紫在纸面中央交汇',
      poem: '秋光落笔，一半明亮，一半沉香。',
      desc: '秋光淌过庭院，金色与浓紫一明一暗，彼此托衬。',
      story: '秋金明而不燥，墨紫深而不沉。像午后三点的日光落在熟透的果实上，又被一道树影收住了锋芒，于是热烈里多了几分稳静。',
      tones: [
        { name: '秋金', rgb: [228, 181, 8] },
        { name: '墨紫', rgb: [76, 53, 77] }
      ]
    },
    {
      id: 'chenlu',
      order: '04',
      frame: '第肆帧',
      group: 'night',
      groupName: '夜话',
      names: ['沉炉', '黛冶'],
      poster: 'assets/posters/04-chenlu-daiye.webp',
      width: 1080,
      height: 1900,
      alt: '沉炉与黛冶的水彩海报，松石青与暖橘色在纸上相映',
      poem: '炉火初温，青烟慢起。',
      desc: '炉火初温，青烟慢起；冷色的静里有暖色的光。',
      story: '沉炉是炉膛边经年累月的青灰，黛冶是火舌轻舔陶坯时的暖橘。两色相望，一冷一暖，像冬夜里推门而入时，衣袖上的霜遇见了屋里的灯。',
      tones: [
        { name: '沉炉', rgb: [81, 122, 114] },
        { name: '黛冶', rgb: [229, 119, 63] }
      ]
    },
    {
      id: 'xiangcheng',
      order: '05',
      frame: '第伍帧',
      group: 'dusk',
      groupName: '晚照',
      names: ['香橙', '暮紫'],
      poster: 'assets/posters/05-xiangcheng-muzi.webp',
      width: 1080,
      height: 1892,
      alt: '香橙与暮紫的水彩海报，金橙与暮紫在纸面中央相接',
      poem: '晚霞把黄昏，写成了诗。',
      desc: '晚霞把黄昏写成诗，橙与紫在暮色里相拥。',
      story: '香橙是落日仍在燃烧的余温，暮紫是夜色将要合拢的帷幔。它们沿着一道斜斜的水痕交融，把白昼最后的几分钟拉得很长。',
      tones: [
        { name: '香橙', rgb: [220, 143, 32] },
        { name: '暮紫', rgb: [95, 78, 144] }
      ]
    },
    {
      id: 'yeqing',
      order: '06',
      frame: '第陆帧',
      group: 'night',
      groupName: '夜话',
      names: ['夜青', '褪绯'],
      poster: 'assets/posters/06-yeqing-tuifei.webp',
      width: 1080,
      height: 1924,
      alt: '夜青与褪绯的水彩海报，深蓝夜色与灰粉绯红在纸面相遇',
      poem: '夜深了，绯红还没有退场。',
      desc: '夜色沉入远山，最后一抹绯红迟迟不肯退场。',
      story: '夜青是子时的天与海，褪绯是繁华将尽时留在天边的一抹余红。夜越深，那一点柔粉越显得珍贵；像万籁俱寂时，心里仍亮着的一盏小灯。',
      tones: [
        { name: '夜青', rgb: [34, 54, 83] },
        { name: '褪绯', rgb: [192, 148, 151] }
      ]
    }
  ];

  const INK = [32, 39, 34];
  const LIGHT_INK = '#fffaf0';
  const DARK_INK = '#211d16';
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const $ = (selector, scope) => (scope || document).querySelector(selector);

  function rgbToHex(rgb) {
    return '#' + rgb.map((value) => Math.max(0, Math.min(255, value)).toString(16).padStart(2, '0')).join('').toUpperCase();
  }

  function rgbToCss(rgb) {
    return rgb.join(', ');
  }

  function relativeLuminance(rgb) {
    const channels = rgb.map((value) => {
      const normalized = value / 255;
      return normalized <= 0.03928 ? normalized / 12.92 : Math.pow((normalized + 0.055) / 1.055, 2.4);
    });
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  }

  function contrastText(rgb) {
    const luminance = relativeLuminance(rgb);
    const againstWhite = 1.05 / (luminance + 0.05);
    const darkLuminance = relativeLuminance([32, 29, 22]);
    const againstDark = (luminance + 0.05) / (darkLuminance + 0.05);
    return againstDark >= againstWhite ? DARK_INK : LIGHT_INK;
  }

  function deepenForPaper(rgb) {
    let result = rgb.slice();
    let factor = 0.96;
    while (relativeLuminance(result) > 0.155 && factor > 0.38) {
      result = rgb.map((value) => Math.round(value * factor));
      factor -= 0.035;
    }
    return result;
  }

  function setSwatchVars(element, rgb) {
    element.style.setProperty('--swatch', rgbToHex(rgb));
    element.style.setProperty('--swatch-ink', contrastText(rgb));
  }

  /* ---------- Small utilities ---------- */

  const icon = {
    open: '<svg aria-hidden="true" viewBox="0 0 20 20"><path d="M5 15L15 5M7 5h8v8"/></svg>',
    copy: '<svg aria-hidden="true" viewBox="0 0 20 20"><rect x="7" y="7" width="9" height="9" rx="1.5"/><path d="M13 7V5.5A1.5 1.5 0 0011.5 4h-6A1.5 1.5 0 004 5.5v6A1.5 1.5 0 005.5 13H7"/></svg>'
  };

  const yearEl = $('#year');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  /* ---------- Header, mobile menu ---------- */

  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');

  function onHeaderScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 18);
  }

  onHeaderScroll();
  window.addEventListener('scroll', onHeaderScroll, { passive: true });

  function setMobileMenu(open, returnFocus) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    if (open) {
      const firstLink = $('a', mobileMenu);
      if (firstLink) firstLink.focus({ preventScroll: true });
    } else if (returnFocus) {
      menuToggle.focus({ preventScroll: true });
    }
  }

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', () => {
      setMobileMenu(menuToggle.getAttribute('aria-expanded') !== 'true', false);
    });

    mobileMenu.addEventListener('click', (event) => {
      if (event.target.closest('a')) setMobileMenu(false, false);
    });

    document.addEventListener('click', (event) => {
      if (mobileMenu.hidden) return;
      if (!mobileMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        setMobileMenu(false, false);
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !mobileMenu.hidden) setMobileMenu(false, true);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 900 && !mobileMenu.hidden) setMobileMenu(false, false);
    });
  }

  /* ---------- Render twelve-colour ribbon ---------- */

  const strip = $('#chromaticStrip');
  if (strip) {
    strip.innerHTML = PALETTES.map((palette) => palette.tones.map((tone) => {
      const hex = rgbToHex(tone.rgb);
      return `<button class="strip-tone" type="button" data-open="${palette.id}" style="--swatch:${hex};--swatch-ink:${contrastText(tone.rgb)}" title="细赏「${palette.names.join(' × ')}」" aria-label="查看${tone.name}，${hex}，属于${palette.names.join('与')}配色">
        <span class="strip-tone__name">${tone.name}</span>
        <span class="strip-tone__hex">${hex}</span>
      </button>`;
    }).join('')).join('');
  }

  /* ---------- Render collection ---------- */

  const paletteGrid = $('#paletteGrid');
  if (paletteGrid) {
    paletteGrid.innerHTML = PALETTES.map((palette) => {
      const [first, second] = palette.tones;
      const hexFirst = rgbToHex(first.rgb);
      const hexSecond = rgbToHex(second.rgb);
      const names = palette.names.join('');
      return `<article class="palette-card reveal" data-id="${palette.id}" data-group="${palette.group}" style="--tone-a:${hexFirst};--tone-b:${hexSecond}">
        <button class="poster-window" type="button" data-open="${palette.id}" aria-label="细赏${palette.frame}：${names}">
          <img class="poster-window__img" src="${palette.poster}" width="${palette.width}" height="${palette.height}" alt="${palette.alt}">
          <span class="poster-window__veil" aria-hidden="true"></span>
          <span class="poster-window__open">${icon.open}<span>细赏此帧</span></span>
        </button>
        <div class="palette-card__body">
          <p class="palette-card__meta"><span class="frame">${palette.frame}</span><i aria-hidden="true"></i><span>${palette.groupName}</span></p>
          <h3 class="palette-card__title"><button type="button" data-open="${palette.id}" aria-label="打开${palette.frame}配色详情">${palette.names[0]}<i>×</i>${palette.names[1]}</button></h3>
          <p class="palette-card__desc">${palette.desc}</p>
          <div class="mini-tones" aria-label="${names}色值，点击复制 HEX">
            <button class="mini-tone" type="button" data-copy-hex="${hexFirst}" data-copy-label="${first.name}" style="--swatch:${hexFirst};--swatch-ink:${contrastText(first.rgb)}" title="点击复制 ${first.name} ${hexFirst}" aria-label="复制${first.name}色值 ${hexFirst}">
              <strong>${first.name}</strong><small>${hexFirst}</small>
            </button>
            <button class="mini-tone" type="button" data-copy-hex="${hexSecond}" data-copy-label="${second.name}" style="--swatch:${hexSecond};--swatch-ink:${contrastText(second.rgb)}" title="点击复制 ${second.name} ${hexSecond}" aria-label="复制${second.name}色值 ${hexSecond}">
              <strong>${second.name}</strong><small>${hexSecond}</small>
            </button>
          </div>
        </div>
      </article>`;
    }).join('');
  }

  /* ---------- Reveal on scroll ---------- */

  const revealElements = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
    revealElements.forEach((element) => revealObserver.observe(element));
  } else {
    revealElements.forEach((element) => element.classList.add('is-visible'));
  }

  /* ---------- Collection filters ---------- */

  const filterButtons = Array.from(document.querySelectorAll('.filter'));
  const countEl = $('#collectionCount');
  const cards = Array.from(document.querySelectorAll('.palette-card'));
  const countWords = { 2: '两', 6: '六' };
  let activeFilter = 'all';

  function cardMatches(card, filter) {
    return filter === 'all' || card.dataset.group === filter;
  }

  function applyFilter(filter) {
    if (!['all', 'flower', 'dusk', 'night'].includes(filter)) return;
    activeFilter = filter;
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    cards.forEach((card) => {
      const matches = cardMatches(card, filter);
      window.clearTimeout(card._hideTimer);
      if (matches) {
        card.hidden = false;
        card.classList.add('is-visible');
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => card.classList.remove('is-filtered-out'));
        });
      } else if (!card.hidden) {
        card.classList.add('is-filtered-out');
        card._hideTimer = window.setTimeout(() => {
          if (!cardMatches(card, activeFilter)) {
            card.hidden = true;
            card.classList.remove('is-filtered-out');
          }
        }, 235);
      }
    });

    const visibleCount = cards.filter((card) => cardMatches(card, filter)).length;
    if (countEl) countEl.textContent = `此刻展出 · ${countWords[visibleCount] || visibleCount}帧`;
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => applyFilter(button.dataset.filter));
  });

  /* ---------- Toast + clipboard ---------- */

  const toast = $('#toast');
  const toastText = $('#toastText');
  let toastTimer = null;

  function showToast(message) {
    if (!toast || !toastText) return;
    toastText.textContent = message;
    const dialog = $('#paletteDialog');
    if (dialog && dialog.open) {
      if (toast.parentElement !== dialog) dialog.appendChild(toast);
    } else if (toast.parentElement !== document.body) {
      document.body.appendChild(toast);
    }
    toast.classList.remove('is-visible');
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  }

  function legacyCopy(text) {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.cssText = 'position:fixed;top:0;left:-9999px;opacity:0;pointer-events:none;';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    let copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    textarea.remove();
    return copied;
  }

  async function copyText(text, successMessage) {
    let copied = false;
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        copied = true;
      } else {
        copied = legacyCopy(text);
      }
    } catch (error) {
      copied = legacyCopy(text);
    }
    showToast(copied ? successMessage : '复制未成功，请手动选择色值');
    return copied;
  }

  /* ---------- Palette detail dialog ---------- */

  const dialog = $('#paletteDialog');
  const dialogClose = $('#dialogClose');
  const dialogVisual = $('#dialogVisual');
  const dialogPoster = $('#dialogPoster');
  const dialogFrame = $('#dialogFrame');
  const dialogNo = $('#dialogNo');
  const dialogGroup = $('#dialogGroup');
  const dialogTitle = $('#dialogTitle');
  const dialogPoem = $('#dialogPoem');
  const dialogStory = $('#dialogStory');
  const dialogTones = $('#dialogTones');
  const prevPalette = $('#prevPalette');
  const nextPalette = $('#nextPalette');
  const copySet = $('#copySet');
  let activeIndex = PALETTES.findIndex((palette) => palette.id === 'xiangcheng');
  let refreshTimer = null;

  function renderDialog(index) {
    const palette = PALETTES[(index + PALETTES.length) % PALETTES.length];
    activeIndex = PALETTES.indexOf(palette);
    const [first, second] = palette.tones;
    const hexFirst = rgbToHex(first.rgb);
    const hexSecond = rgbToHex(second.rgb);

    dialogVisual.style.setProperty('--v1', rgbToCss(first.rgb));
    dialogVisual.style.setProperty('--v2', rgbToCss(second.rgb));
    dialogPoster.src = palette.poster;
    dialogPoster.alt = palette.alt;
    dialogPoster.width = palette.width;
    dialogPoster.height = palette.height;
    dialogFrame.textContent = palette.frame;
    dialogNo.textContent = `NO. ${palette.order}`;
    dialogGroup.textContent = palette.groupName;
    dialogTitle.innerHTML = `${first.name} <i>×</i> ${second.name}`;
    dialogPoem.textContent = palette.poem;
    dialogStory.textContent = palette.story;
    dialogTones.innerHTML = palette.tones.map((tone, toneIndex) => {
      const hex = rgbToHex(tone.rgb);
      return `<button class="dialog-tone" type="button" data-copy-hex="${hex}" data-copy-label="${tone.name}" style="--tone:${hex};--tone-ink:${contrastText(tone.rgb)}" aria-label="复制${tone.name}色值 ${hex}" title="点击复制 ${hex}">
        <span class="dialog-tone__top"><span>色${toneIndex === 0 ? '一' : '二'}</span><span class="dialog-tone__copy">${icon.copy}复制</span></span>
        <span class="dialog-tone__name">${tone.name}</span>
        <span class="dialog-tone__hex">${hex}</span>
        <span class="dialog-tone__rgb">RGB ${tone.rgb.join(', ')}</span>
      </button>`;
    }).join('');

    const previous = PALETTES[(activeIndex - 1 + PALETTES.length) % PALETTES.length];
    const next = PALETTES[(activeIndex + 1) % PALETTES.length];
    prevPalette.setAttribute('aria-label', `上一帧：${previous.names.join('与')}`);
    nextPalette.setAttribute('aria-label', `下一帧：${next.names.join('与')}`);
  }

  function pulseDialog() {
    if (!dialog || prefersReducedMotion) return;
    dialog.classList.remove('is-refreshing');
    void dialog.offsetWidth;
    dialog.classList.add('is-refreshing');
    window.clearTimeout(refreshTimer);
    refreshTimer = window.setTimeout(() => dialog.classList.remove('is-refreshing'), 760);
  }

  function openPalette(id) {
    if (!dialog) return;
    const index = PALETTES.findIndex((palette) => palette.id === id);
    if (index < 0) return;
    if (mobileMenu && !mobileMenu.hidden) setMobileMenu(false, false);
    renderDialog(index);
    if (!dialog.open) {
      dialog.showModal();
      document.body.classList.add('dialog-open');
    } else {
      pulseDialog();
    }
  }

  function stepDialog(direction) {
    renderDialog(activeIndex + direction);
    pulseDialog();
  }

  if (dialog) {
    dialogClose.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      dialog.classList.remove('is-refreshing');
      if (toast && toast.parentElement !== document.body) document.body.appendChild(toast);
    });

    prevPalette.addEventListener('click', () => stepDialog(-1));
    nextPalette.addEventListener('click', () => stepDialog(1));

    dialog.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepDialog(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepDialog(1);
      }
    });

    copySet.addEventListener('click', () => {
      const palette = PALETTES[activeIndex];
      const lines = [
        `${palette.names.join(' × ')}｜${palette.groupName} · ${palette.frame}`,
        ...palette.tones.map((tone) => `${tone.name}　${rgbToHex(tone.rgb)}　RGB ${tone.rgb.join(', ')}`),
        '—— 水色志 · SHUISE JOURNAL'
      ];
      copyText(lines.join('\n'), `已复制「${palette.names.join(' × ')}」整组色卡`);
    });

    renderDialog(activeIndex);
  }

  /* ---------- Colour playground ---------- */

  const labStage = $('#labStage');
  const labPalettes = $('#labPalettes');
  const labSelectedLabel = $('#labSelectedLabel');
  const ratioRange = $('#ratioRange');
  const ratioOutput = $('#ratioOutput');
  const ratioDotA = $('#ratioDotA');
  const ratioDotB = $('#ratioDotB');
  const ratioNameA = $('#ratioNameA');
  const ratioNameB = $('#ratioNameB');
  const ratioValA = $('#ratioValA');
  const ratioValB = $('#ratioValB');
  const labPaper = $('#labPaper');
  const labPaperNo = $('#labPaperNo');
  const labPaperMeta = $('#labPaperMeta');
  const labPoem = $('#labPoem');
  const labChips = $('#labChips');
  const labFooterNames = $('#labFooterNames');
  const cssPreview = $('#cssPreview');
  const copyCss = $('#copyCss');
  const randomPalette = $('#randomPalette');

  const labState = {
    id: 'xiangcheng',
    ratio: 58
  };
  let labTimer = null;

  function currentLabPalette() {
    return PALETTES.find((palette) => palette.id === labState.id) || PALETTES[0];
  }

  function getCssText(palette, ratio) {
    const first = palette.tones[0];
    const second = palette.tones[1];
    return [
      ':root {',
      `  --color-a: ${rgbToHex(first.rgb)}; /* ${first.name} */`,
      `  --color-b: ${rgbToHex(second.rgb)}; /* ${second.name} */`,
      `  --ratio-a: ${ratio}%;`,
      '}'
    ].join('\n');
  }

  function updateCssPreview(palette, ratio) {
    if (!cssPreview) return;
    const first = palette.tones[0];
    const second = palette.tones[1];
    cssPreview.innerHTML = `<span class="tok-prop">:root</span> {
  <span class="tok-prop">--color-a</span>: <span class="tok-val">${rgbToHex(first.rgb)}</span>; <span class="tok-comment">/* ${first.name} */</span>
  <span class="tok-prop">--color-b</span>: <span class="tok-val">${rgbToHex(second.rgb)}</span>; <span class="tok-comment">/* ${second.name} */</span>
  <span class="tok-prop">--ratio-a</span>: <span class="tok-val">${ratio}%</span>;
}`;
  }

  function updateRatio(value) {
    if (!labStage || !ratioRange) return;
    const ratio = Math.max(20, Math.min(80, Number(value)));
    const complement = 100 - ratio;
    const palette = currentLabPalette();
    const first = palette.tones[0];
    const second = palette.tones[1];
    labState.ratio = ratio;

    ratioRange.value = String(ratio);
    ratioRange.setAttribute('aria-valuetext', `${first.name} ${ratio}%，${second.name} ${complement}%`);
    ratioOutput.textContent = `${ratio} : ${complement}`;
    ratioValA.textContent = `${ratio}%`;
    ratioValB.textContent = `${complement}%`;

    labStage.style.setProperty('--wash-a-size', `${Math.round(52 + ratio * 0.53)}%`);
    labStage.style.setProperty('--wash-b-size', `${Math.round(52 + complement * 0.53)}%`);
    labStage.style.setProperty('--split', `${ratio}%`);
    updateCssPreview(palette, ratio);
  }

  function renderLab(animate) {
    if (!labStage) return;
    const palette = currentLabPalette();
    const [first, second] = palette.tones;
    const hexFirst = rgbToHex(first.rgb);
    const hexSecond = rgbToHex(second.rgb);
    const darker = relativeLuminance(first.rgb) <= relativeLuminance(second.rgb) ? first.rgb : second.rgb;
    const deepRgb = deepenForPaper(darker);

    labStage.style.setProperty('--a', hexFirst);
    labStage.style.setProperty('--b', hexSecond);
    labStage.style.setProperty('--a-rgb', rgbToCss(first.rgb));
    labStage.style.setProperty('--b-rgb', rgbToCss(second.rgb));
    labStage.style.setProperty('--deep', rgbToHex(deepRgb));
    labStage.style.setProperty('--on-deep', contrastText(deepRgb));

    ratioRange.style.setProperty('--a', hexFirst);
    ratioRange.style.setProperty('--b', hexSecond);
    ratioDotA.style.setProperty('--dot', hexFirst);
    ratioDotB.style.setProperty('--dot', hexSecond);
    ratioNameA.textContent = first.name;
    ratioNameB.textContent = second.name;

    if (labPalettes) {
      Array.from(labPalettes.querySelectorAll('.lab-pick')).forEach((button) => {
        button.setAttribute('aria-pressed', String(button.dataset.palette === palette.id));
      });
    }

    if (labSelectedLabel) labSelectedLabel.textContent = palette.frame;
    if (labPaperNo) labPaperNo.textContent = `NO. ${palette.order}`;
    if (labPaperMeta) labPaperMeta.textContent = `${palette.groupName} · ${palette.frame}`;
    if (labPoem) labPoem.textContent = palette.poem;
    if (labFooterNames) labFooterNames.textContent = palette.names.join(' × ');
    if (labChips) {
      labChips.innerHTML = palette.tones.map((tone) => {
        const hex = rgbToHex(tone.rgb);
        return `<span style="--chip:${hex};--chip-ink:${contrastText(tone.rgb)}"><b>${tone.name}</b><small>${hex}</small></span>`;
      }).join('');
    }

    updateRatio(labState.ratio);

    if (animate && !prefersReducedMotion) {
      labStage.classList.remove('is-changing');
      void labStage.offsetWidth;
      labStage.classList.add('is-changing');
      window.clearTimeout(labTimer);
      labTimer = window.setTimeout(() => labStage.classList.remove('is-changing'), 860);
    }
  }

  if (labPalettes) {
    labPalettes.innerHTML = PALETTES.map((palette) => {
      const [first, second] = palette.tones;
      return `<button class="lab-pick" type="button" data-palette="${palette.id}" aria-pressed="false" style="--a:${rgbToHex(first.rgb)};--b:${rgbToHex(second.rgb)}" aria-label="试色：${palette.names.join('与')}">
        <span class="lab-pick__dots" aria-hidden="true"><i></i><i></i></span>
        <span class="lab-pick__text"><b>${palette.names.join(' × ')}</b><small>${palette.groupName} · ${palette.frame}</small></span>
      </button>`;
    }).join('');

    labPalettes.addEventListener('click', (event) => {
      const button = event.target.closest('.lab-pick');
      if (!button || button.dataset.palette === labState.id) return;
      labState.id = button.dataset.palette;
      renderLab(true);
    });
  }

  if (ratioRange) {
    ratioRange.addEventListener('input', (event) => updateRatio(event.target.value));
  }

  if (randomPalette) {
    randomPalette.addEventListener('click', () => {
      const alternatives = PALETTES.filter((palette) => palette.id !== labState.id);
      const next = alternatives[Math.floor(Math.random() * alternatives.length)];
      labState.id = next.id;
      renderLab(true);
      showToast(`换到了「${next.names.join(' × ')}」`);
    });
  }

  if (copyCss) {
    copyCss.addEventListener('click', () => {
      const palette = currentLabPalette();
      copyText(getCssText(palette, labState.ratio), `已复制「${palette.names.join(' × ')}」配色变量`);
    });
  }

  renderLab(false);

  /* ---------- Global delegated clicks ---------- */

  document.addEventListener('click', (event) => {
    const copyTrigger = event.target.closest('[data-copy-hex]');
    if (copyTrigger) {
      const hex = copyTrigger.dataset.copyHex;
      const label = copyTrigger.dataset.copyLabel || '色值';
      copyText(hex, `已复制 ${label} ${hex}`);
      return;
    }

    const openTrigger = event.target.closest('[data-open]');
    if (openTrigger) openPalette(openTrigger.dataset.open);
  });
})();

