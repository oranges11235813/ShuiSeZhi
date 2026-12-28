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
    },
    {
      id: 'qingshan',
      order: '07',
      frame: '第柒帧',
      group: 'dusk',
      groupName: '晚照',
      names: ['晴山蓝', '朱砂'],
      poster: 'assets/posters/07-qingshan-zhusha.webp',
      width: 1080,
      height: 1900,
      alt: '晴山蓝与朱砂的水彩海报，淡蓝群山之上悬着一轮朱砂红日',
      poem: '山色晴明，一轮朱砂正暖。',
      desc: '晴山蓝铺开远岫，朱砂只作一轮暖日，照见雨后初晴的山色。',
      story: '晴山蓝取自雨后远峰的清透，朱砂是日出时最亮的一笔。淡蓝的群山层层退远，留一轮朱砂悬在天际，像把清晨的凉意与暖意同时收进纸里。',
      tones: [
        { name: '晴山蓝', rgb: [143, 178, 201] },
        { name: '朱砂', rgb: [255, 70, 31] }
      ]
    },
    {
      id: 'tengluo',
      order: '08',
      frame: '第捌帧',
      group: 'flower',
      groupName: '花信',
      names: ['藤萝紫', '缃色'],
      poster: 'assets/posters/08-tengluo-xiangse.webp',
      width: 1080,
      height: 1900,
      alt: '藤萝紫与缃色的水彩海报，紫色藤花从上方垂落，右下方悬着一轮缃黄满月',
      poem: '藤花垂落，月色染成缃黄。',
      desc: '藤萝紫从上方垂成花瀑，一轮缃色满月在下方的留白里慢慢亮起。',
      story: '藤萝紫是暮春藤架下层层叠叠的影，缃色是初升满月温柔而不刺目的光。紫花自上而下垂落，金月自右下升起，两色隔着一段纸白相望。',
      tones: [
        { name: '藤萝紫', rgb: [128, 118, 163] },
        { name: '缃色', rgb: [240, 194, 57] }
      ]
    },
    {
      id: 'songhua',
      order: '09',
      frame: '第玖帧',
      group: 'flower',
      groupName: '花信',
      names: ['松花色', '胭脂红'],
      poster: 'assets/posters/09-songhua-yanzhi.webp',
      width: 1080,
      height: 1900,
      alt: '松花色与胭脂红的水彩海报，嫩绿春野之上斜出一枝胭脂红花',
      poem: '松间新绿，被一树胭脂唤醒。',
      desc: '松花色铺成春野，胭脂红沿斜枝点染，一绿一红都是初春的消息。',
      story: '松花色是松针初生时最嫩的一层绿，胭脂红是春花将开未开时最亮的一点红。斜枝从右上探入，红花与嫩叶相间，像把整个春天折成一枝。',
      tones: [
        { name: '松花色', rgb: [188, 230, 114] },
        { name: '胭脂红', rgb: [240, 63, 36] }
      ]
    },
    {
      id: 'zhuqing',
      order: '10',
      frame: '第拾帧',
      group: 'dusk',
      groupName: '晚照',
      names: ['竹青', '杏黄'],
      poster: 'assets/posters/10-zhuqing-xinghuang.webp',
      width: 1080,
      height: 1900,
      alt: '竹青与杏黄的水彩海报，青绿竹林之间透出一轮杏黄落日',
      poem: '竹影摇风，杏黄漫过晚晴。',
      desc: '竹青拔节成林，杏黄落日穿过竹影，把傍晚照得温暖而清朗。',
      story: '竹青是修竹经风不褪的沉静，杏黄是落日仍有余温的明亮。竹竿错落而上，竹叶在风里舒展，夕阳从竹影之间漏下，一半清凉，一半暖意。',
      tones: [
        { name: '竹青', rgb: [120, 146, 98] },
        { name: '杏黄', rgb: [242, 142, 22] }
      ]
    },
    {
      id: 'yuebai',
      order: '11',
      frame: '第拾壹帧',
      group: 'night',
      groupName: '夜话',
      names: ['月白', '青莲'],
      poster: 'assets/posters/11-yuebai-qinglian.webp',
      width: 1080,
      height: 1900,
      alt: '月白与青莲的水彩海报，淡青月色与水面之上挺出几枝青莲',
      poem: '月色如洗，青莲在水上初醒。',
      desc: '月白铺成一池清凉的水与月色，青莲从水面挺出，开成仲夏夜最静的一笔。',
      story: '月白不是纯白，而是月色浸过水汽后的微青与清透；青莲是莲瓣在夜气里最深的一抹紫。大片月白留给水与天，几枝青莲亭亭而立，让安静有了层次。',
      tones: [
        { name: '月白', rgb: [238, 247, 242] },
        { name: '青莲', rgb: [139, 38, 113] }
      ]
    },
    {
      id: 'qinghui',
      order: '12',
      frame: '第拾贰帧',
      group: 'night',
      groupName: '夜话',
      names: ['青灰', '鹅黄'],
      poster: 'assets/posters/12-qinghui-ehuang.webp',
      width: 1080,
      height: 1900,
      alt: '青灰与鹅黄的水彩海报，深蓝灰夜雨里悬着一盏鹅黄纸灯',
      poem: '夜雨落尽，一盏鹅黄照见归人。',
      desc: '青灰铺开一整夜的雨雾，鹅黄只留一盏灯，在深色里暖得格外分明。',
      story: '青灰是夜雨里屋檐、远树与天光混在一起的颜色，鹅黄是灯纸被烛火映透时最暖的一点光。整幅夜色几乎都退到后面，只让那一盏灯替晚归的人留着方向。',
      tones: [
        { name: '青灰', rgb: [43, 51, 62] },
        { name: '鹅黄', rgb: [255, 241, 67] }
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

  /* ---------- Render twenty-four-colour ribbon ---------- */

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
          <img class="poster-window__img" src="${palette.poster}" width="${palette.width}" height="${palette.height}" alt="${palette.alt}" loading="lazy" decoding="async">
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
  const countWords = { 2: '两', 4: '四', 6: '六', 12: '十二' };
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
    const openDialog = document.querySelector('dialog[open]');
    if (openDialog) {
      if (toast.parentElement !== openDialog) openDialog.appendChild(toast);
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
    /* A modal dialog makes the rest of the document inert; mount the fallback
       field inside the open dialog so execCommand can still copy from it. */
    const host = document.querySelector('dialog[open]') || document.body;
    host.appendChild(textarea);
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
    if (copied) {
      /* Shared with easter-egg.js: five successful copies in a row open 文房暗格. */
      window.dispatchEvent(new CustomEvent('shuise:copied', { detail: { text: String(text) } }));
    }
    return copied;
  }

  /* ---------- 四时流转 · Four seasons dynamic theme ---------- */

  const SEASON_STORAGE_KEY = 'shuise-season-v1';
  const SEASON_IDS = ['spring', 'summer', 'autumn', 'winter'];
  const SEASONS = {
    spring: {
      glyph: '春',
      alias: '花信',
      title: '春 · 花信',
      eyebrow: '东方水色手帖 · 春之卷',
      scroll: '循香入春',
      motto: '一纸春色，与花信同开。',
      themeColor: '#f8efe8'
    },
    summer: {
      glyph: '夏',
      alias: '荷风',
      title: '夏 · 荷风',
      eyebrow: '东方水色手帖 · 夏之卷',
      scroll: '逐光入夏',
      motto: '一池荷风，吹开夏日长。',
      themeColor: '#eff3e8'
    },
    autumn: {
      glyph: '秋',
      alias: '桂序',
      title: '秋 · 桂序',
      eyebrow: '东方水色手帖 · 秋之卷',
      scroll: '拾叶知秋',
      motto: '一叶知秋，万色归金。',
      themeColor: '#f6ecd8'
    },
    winter: {
      glyph: '冬',
      alias: '素雪',
      title: '冬 · 素雪',
      eyebrow: '东方水色手帖 · 冬之卷',
      scroll: '踏雪寻梅',
      motto: '一砚素雪，静候春来。',
      themeColor: '#eef1ee'
    }
  };

  function recommendedSeasonFor(date) {
    const month = date.getMonth() + 1;
    if (month >= 3 && month <= 5) return 'spring';
    if (month >= 6 && month <= 8) return 'summer';
    if (month >= 9 && month <= 11) return 'autumn';
    return 'winter';
  }

  function readSeasonMemory() {
    try {
      const saved = localStorage.getItem(SEASON_STORAGE_KEY);
      if (saved === null) return { value: 'auto', first: true };
      if (saved === 'auto' || SEASON_IDS.includes(saved)) return { value: saved, first: false };
      return { value: 'auto', first: true };
    } catch (error) {
      return { value: 'auto', first: true };
    }
  }

  function rememberSeason(value) {
    try { localStorage.setItem(SEASON_STORAGE_KEY, value); } catch (error) {}
  }

  const initialSeasonMemory = readSeasonMemory();
  const seasonState = {
    preference: initialSeasonMemory.value,
    recommended: recommendedSeasonFor(new Date()),
    current: 'winter'
  };
  seasonState.current = seasonState.preference === 'auto' ? seasonState.recommended : seasonState.preference;

  /* Canvas atmosphere: drifting petals, fireflies, ginkgo leaves and snow. */
  const seasonAtmosphere = (function createSeasonAtmosphere() {
    const canvas = $('#seasonCanvas');
    const layer = $('#seasonAtmosphere');
    if (!canvas || !layer) return { setTheme: function () {} };
    const ctx = canvas.getContext('2d');
    if (!ctx) return { setTheme: function () {} };

    const TAU = Math.PI * 2;
    let width = 0;
    let height = 0;
    let particles = [];
    let currentTheme = seasonState.current;
    let rafId = 0;
    let running = false;
    let lastTime = 0;
    let resizeTimer = 0;

    function rand(min, max) { return min + Math.random() * (max - min); }
    function rgba(color, alpha) {
      return 'rgba(' + color[0] + ',' + color[1] + ',' + color[2] + ',' + Math.max(0, Math.min(1, alpha)).toFixed(3) + ')';
    }
    function pick(list) { return list[Math.floor(Math.random() * list.length)]; }

    function makeParticle(type, initial) {
      const p = { phase: rand(0, TAU), alpha: rand(0.3, 0.65) };
      if (type === 'spring') {
        p.kind = 'petal';
        p.x = rand(-30, width + 30);
        p.y = initial ? rand(-20, height + 20) : rand(-90, -20);
        p.size = rand(3.6, 8.2);
        p.vx = rand(0.12, 0.5);
        p.vy = rand(0.24, 0.72);
        p.sway = rand(0.14, 0.52);
        p.phaseSpeed = rand(0.008, 0.018);
        p.rot = rand(0, TAU);
        p.spin = rand(-0.018, 0.018);
        p.alpha = rand(0.28, 0.58);
        p.color = pick([[235, 152, 170], [247, 180, 192], [244, 205, 202], [177, 207, 163], [255, 243, 235]]);
      } else if (type === 'summer') {
        p.kind = 'mote';
        p.x = rand(0, width);
        p.y = initial ? rand(0, height) : height + rand(10, 90);
        p.size = rand(1.1, 3.2);
        p.vx = rand(-0.18, 0.24);
        p.vy = rand(-0.39, -0.09);
        p.sway = rand(0.1, 0.32);
        p.phaseSpeed = rand(0.018, 0.046);
        p.glow = rand(6, 17);
        p.alpha = rand(0.32, 0.72);
        p.color = pick([[241, 198, 102], [246, 210, 128], [132, 211, 178], [224, 236, 167], [255, 232, 164]]);
      } else if (type === 'autumn') {
        p.kind = 'leaf';
        p.x = rand(-30, width + 30);
        p.y = initial ? rand(-30, height + 20) : rand(-110, -20);
        p.size = rand(5.2, 11.2);
        p.vx = rand(-0.64, -0.18);
        p.vy = rand(0.36, 0.9);
        p.sway = rand(0.15, 0.48);
        p.phaseSpeed = rand(0.011, 0.024);
        p.rot = rand(0, TAU);
        p.spin = rand(-0.026, 0.016);
        p.flip = rand(0.25, 0.85);
        p.alpha = rand(0.34, 0.68);
        p.color = pick([[215, 162, 69], [204, 132, 60], [184, 99, 59], [229, 188, 104], [168, 87, 50]]);
      } else {
        p.kind = Math.random() < 0.11 ? 'crystal' : 'snow';
        p.x = rand(-20, width + 20);
        p.y = initial ? rand(-20, height + 20) : rand(-110, -15);
        p.size = p.kind === 'crystal' ? rand(3.2, 5.8) : rand(0.8, 3.1);
        p.vx = rand(-0.12, 0.12);
        p.vy = p.kind === 'crystal' ? rand(0.24, 0.55) : rand(0.2, 0.78);
        p.sway = rand(0.08, 0.38);
        p.phaseSpeed = rand(0.008, 0.024);
        p.rot = rand(0, TAU);
        p.spin = rand(-0.015, 0.015);
        p.alpha = rand(0.25, 0.72);
        p.color = pick([[255, 255, 255], [221, 235, 244], [171, 203, 220], [145, 179, 199]]);
      }
      return p;
    }

    function seed() {
      const density = Math.max(0.68, Math.min(1.18, width / 1440));
      const totals = { spring: 38, summer: 38, autumn: 29, winter: 74 };
      const count = Math.round((totals[currentTheme] || 40) * density);
      particles = [];
      for (let i = 0; i < count; i += 1) particles.push(makeParticle(currentTheme, true));
    }

    function resizeCanvas() {
      width = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
      height = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawSpring(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(1, 0.62 + 0.28 * Math.abs(Math.sin(p.phase)));
      ctx.fillStyle = rgba(p.color, p.alpha);
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.34, p.size * 0.74, p.size * 0.56, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.74, p.size * 0.56, -p.size * 0.9, -p.size * 0.34, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    function drawSummer(p) {
      const pulse = 0.48 + 0.52 * (0.5 + 0.5 * Math.sin(p.phase));
      const radius = p.glow * (0.84 + 0.2 * pulse);
      const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
      gradient.addColorStop(0, rgba(p.color, p.alpha * pulse));
      gradient.addColorStop(0.22, rgba(p.color, p.alpha * 0.58 * pulse));
      gradient.addColorStop(1, rgba(p.color, 0));
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(p.x, p.y, radius, 0, TAU);
      ctx.fill();
      ctx.fillStyle = rgba([255, 249, 220], p.alpha * pulse * 0.9);
      ctx.beginPath();
      ctx.arc(p.x, p.y, Math.max(0.55, p.size * 0.46), 0, TAU);
      ctx.fill();
    }

    function drawAutumn(p) {
      const s = p.size;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.scale(0.52 + 0.48 * Math.abs(Math.sin(p.phase)), 1);
      ctx.fillStyle = rgba(p.color, p.alpha);
      ctx.beginPath();
      ctx.moveTo(0, s * 0.48);
      ctx.bezierCurveTo(-s * 0.34, s * 0.24, -s * 0.96, -s * 0.25, -s * 0.56, -s * 0.66);
      ctx.quadraticCurveTo(-s * 0.24, -s * 0.78, -s * 0.035, -s * 0.36);
      ctx.quadraticCurveTo(s * 0.2, -s * 0.8, s * 0.54, -s * 0.67);
      ctx.bezierCurveTo(s * 0.98, -s * 0.26, s * 0.34, s * 0.24, 0, s * 0.48);
      ctx.fill();
      ctx.strokeStyle = rgba(p.color, p.alpha * 0.72);
      ctx.lineWidth = Math.max(0.65, s * 0.075);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, s * 0.46);
      ctx.quadraticCurveTo(s * 0.05, s * 0.78, -s * 0.03, s * 1.03);
      ctx.stroke();
      ctx.restore();
    }

    function drawWinter(p) {
      if (p.kind === 'crystal') {
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.strokeStyle = rgba(p.color, p.alpha);
        ctx.lineWidth = 0.72;
        ctx.lineCap = 'round';
        for (let i = 0; i < 3; i += 1) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(-p.size, 0);
          ctx.lineTo(p.size, 0);
          ctx.moveTo(p.size * 0.55, 0);
          ctx.lineTo(p.size * 0.82, -p.size * 0.27);
          ctx.moveTo(p.size * 0.55, 0);
          ctx.lineTo(p.size * 0.82, p.size * 0.27);
          ctx.moveTo(-p.size * 0.55, 0);
          ctx.lineTo(-p.size * 0.82, -p.size * 0.27);
          ctx.moveTo(-p.size * 0.55, 0);
          ctx.lineTo(-p.size * 0.82, p.size * 0.27);
          ctx.stroke();
        }
        ctx.restore();
      } else {
        const radius = p.size * 1.9;
        const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, radius);
        gradient.addColorStop(0, rgba(p.color, p.alpha));
        gradient.addColorStop(0.48, rgba(p.color, p.alpha * 0.78));
        gradient.addColorStop(1, rgba(p.color, 0));
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(p.x, p.y, radius, 0, TAU);
        ctx.fill();
      }
    }

    function updateParticle(p, step) {
      p.phase += p.phaseSpeed * step;
      if (currentTheme === 'spring') {
        p.x += (p.vx + Math.sin(p.phase) * p.sway) * step;
        p.y += p.vy * step;
        p.rot += (p.spin + Math.cos(p.phase) * 0.004) * step;
        if (p.y > height + 24) { p.y = -24; p.x = rand(-30, width * 0.86); }
        if (p.x > width + 30) p.x = -24;
      } else if (currentTheme === 'summer') {
        p.x += (p.vx + Math.sin(p.phase) * p.sway) * step;
        p.y += p.vy * step;
        if (p.y < -24) { p.y = height + rand(12, 80); p.x = rand(0, width); }
        if (p.x < -30) p.x = width + 30;
        if (p.x > width + 30) p.x = -30;
      } else if (currentTheme === 'autumn') {
        p.x += (p.vx + Math.sin(p.phase) * p.sway) * step;
        p.y += p.vy * step;
        p.rot += (p.spin + Math.cos(p.phase) * 0.012) * step;
        if (p.y > height + 30) { p.y = -30; p.x = rand(-10, width + 30); }
        if (p.x < -35) p.x = width + rand(10, 60);
      } else {
        p.x += (p.vx + Math.sin(p.phase) * p.sway) * step;
        p.y += p.vy * step;
        p.rot += p.spin * step;
        if (p.y > height + 24) { p.y = -24; p.x = rand(-20, width + 20); }
        if (p.x < -25) p.x = width + 20;
        if (p.x > width + 25) p.x = -20;
      }
    }

    function draw() {
      if (!width || !height) return;
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i += 1) {
        const p = particles[i];
        if (currentTheme === 'spring') drawSpring(p);
        else if (currentTheme === 'summer') drawSummer(p);
        else if (currentTheme === 'autumn') drawAutumn(p);
        else drawWinter(p);
      }
    }

    function frame(now) {
      if (!running) return;
      const delta = lastTime ? Math.min((now - lastTime) / 16.667, 1.9) : 1;
      lastTime = now;
      for (let i = 0; i < particles.length; i += 1) updateParticle(particles[i], delta);
      draw();
      rafId = window.requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      window.cancelAnimationFrame(rafId);
    }

    function start() {
      if (running || prefersReducedMotion || document.hidden) return;
      running = true;
      lastTime = 0;
      rafId = window.requestAnimationFrame(frame);
    }

    function setTheme(theme) {
      stop();
      currentTheme = SEASON_IDS.includes(theme) ? theme : 'winter';
      layer.dataset.atmosphere = currentTheme;
      seed();
      draw();
      start();
    }

    window.addEventListener('resize', function () {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        stop();
        resizeCanvas();
        seed();
        draw();
        start();
      }, 140);
    }, { passive: true });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) stop();
      else start();
    });

    resizeCanvas();
    seed();
    if (prefersReducedMotion) draw(); else start();
    return { setTheme: setTheme };
  })();

  const seasonButtons = Array.from(document.querySelectorAll('.season-option'));
  const seasonAutoButton = $('#seasonAuto');
  const seasonStatus = $('#seasonStatus');
  const seasonThemeColor = $('#seasonThemeColor');
  const footerMotto = $('#footerMotto');
  const heroEyebrowSeason = $('[data-season-copy="eyebrow"]');
  const heroScrollSeason = $('.hero__scroll span');

  function paintSeason(season) {
    const info = SEASONS[season] || SEASONS.winter;
    document.documentElement.dataset.season = season;
    document.documentElement.dataset.seasonMode = seasonState.preference;

    seasonButtons.forEach(function (button) {
      const active = button.dataset.season === season;
      button.setAttribute('aria-pressed', String(active));
      button.dataset.recommended = String(button.dataset.season === seasonState.recommended);
    });
    if (seasonAutoButton) {
      seasonAutoButton.setAttribute('aria-pressed', String(seasonState.preference === 'auto'));
      seasonAutoButton.title = '当前时令推荐：' + SEASONS[seasonState.recommended].title;
    }
    if (seasonThemeColor) seasonThemeColor.setAttribute('content', info.themeColor);
    if (footerMotto) footerMotto.textContent = info.motto;
    if (heroEyebrowSeason) heroEyebrowSeason.textContent = info.eyebrow;
    if (heroScrollSeason) heroScrollSeason.textContent = info.scroll;
    if (seasonStatus) {
      seasonStatus.textContent = seasonState.preference === 'auto'
        ? '正在跟随令序，当前推荐' + info.title + '，已自动切换。'
        : '已切换至' + info.title + '，并记住你的选择。';
    }
    seasonAtmosphere.setTheme(season);
  }

  function chooseSeason(preference) {
    if (preference !== 'auto' && !SEASON_IDS.includes(preference)) return;
    seasonState.recommended = recommendedSeasonFor(new Date());
    const nextSeason = preference === 'auto' ? seasonState.recommended : preference;

    if (preference === seasonState.preference) {
      if (preference === 'auto') showToast('正随令而行 · 此刻是「' + SEASONS[nextSeason].title + '」');
      else showToast('此刻已在「' + SEASONS[nextSeason].title + '」里');
      return;
    }

    const commit = function () {
      seasonState.preference = preference;
      seasonState.current = nextSeason;
      rememberSeason(preference);
      paintSeason(nextSeason);
      showToast(preference === 'auto'
        ? '已交还给时令 · 当前推荐「' + SEASONS[nextSeason].title + '」'
        : '已为你翻开「' + SEASONS[nextSeason].title + '」，选择已珍藏');
    };

    if (typeof document.startViewTransition === 'function' && !prefersReducedMotion) {
      document.startViewTransition(commit);
    } else {
      commit();
    }
  }

  seasonButtons.forEach(function (button) {
    button.addEventListener('click', function () { chooseSeason(button.dataset.season); });
  });
  if (seasonAutoButton) seasonAutoButton.addEventListener('click', function () { chooseSeason('auto'); });

  paintSeason(seasonState.current);
  if (initialSeasonMemory.first) {
    window.setTimeout(function () {
      showToast('已按当前时令，为你翻开「' + SEASONS[seasonState.current].title + '」');
    }, 950);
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

  /* ---------- Idle poster prewarming ----------
     Only the poster on screen is decoded eagerly. While a frame is open in the
     dialog, the next (and, if there is time left, the previous) poster is warmed
     during idle time so switching frames feels instant without touching the
     first paint. */
  const warmedPosters = new Set();
  const requestIdle = typeof window.requestIdleCallback === 'function'
    ? window.requestIdleCallback.bind(window)
    : function (callback) {
        return window.setTimeout(function () {
          callback({ didTimeout: false, timeRemaining: function () { return 50; } });
        }, 180);
      };
  const cancelIdle = typeof window.cancelIdleCallback === 'function'
    ? window.cancelIdleCallback.bind(window)
    : function (handle) { window.clearTimeout(handle); };
  let warmHandle = 0;

  function warmPoster(palette) {
    if (!palette || warmedPosters.has(palette.poster)) return;
    warmedPosters.add(palette.poster);
    const image = new Image();
    image.decoding = 'async';
    image.src = palette.poster;
    if (typeof image.decode === 'function') image.decode().catch(function () {});
  }

  function cancelIdleWarm() {
    if (warmHandle) {
      cancelIdle(warmHandle);
      warmHandle = 0;
    }
  }

  function scheduleNeighbourWarm(index) {
    cancelIdleWarm();
    if (!dialog || !dialog.open) return;
    const next = PALETTES[(index + 1) % PALETTES.length];
    const previous = PALETTES[(index - 1 + PALETTES.length) % PALETTES.length];
    warmHandle = requestIdle(function (deadline) {
      warmHandle = 0;
      if (!dialog.open) return;
      warmPoster(next);
      const remaining = deadline && typeof deadline.timeRemaining === 'function' ? deadline.timeRemaining() : 50;
      if (remaining > 6 && previous.poster !== next.poster) warmPoster(previous);
    }, { timeout: 900 });
  }

  function renderDialog(index) {
    const palette = PALETTES[(index + PALETTES.length) % PALETTES.length];
    activeIndex = PALETTES.indexOf(palette);
    warmedPosters.add(palette.poster);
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
        <span class="dialog-tone__top"><span>${toneIndex === 0 ? '底' : '睛'}</span><span class="dialog-tone__copy">${icon.copy}复制</span></span>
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
      scheduleNeighbourWarm(activeIndex);
    } else {
      pulseDialog();
      scheduleNeighbourWarm(activeIndex);
    }
  }

  function stepDialog(direction) {
    renderDialog(activeIndex + direction);
    pulseDialog();
    scheduleNeighbourWarm(activeIndex);
  }

  if (dialog) {
    dialogClose.addEventListener('click', () => dialog.close());

    dialog.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });

    dialog.addEventListener('close', () => {
      cancelIdleWarm();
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

  /* Shared front-end helpers for sibling modules (colour archive, easter egg). */
  const PUBLIC_PALETTES = Object.freeze(PALETTES.map(function (palette) {
    return Object.freeze({
      id: palette.id,
      order: palette.order,
      frame: palette.frame,
      group: palette.group,
      groupName: palette.groupName,
      names: Object.freeze(palette.names.slice()),
      poem: palette.poem,
      tones: Object.freeze(palette.tones.map(function (tone) {
        return Object.freeze({ name: tone.name, rgb: Object.freeze(tone.rgb.slice()) });
      }))
    });
  }));

  window.ShuiSe = Object.freeze(Object.assign({}, window.ShuiSe || {}, {
    showToast: showToast,
    copyText: copyText,
    contrastText: contrastText,
    rgbToHex: rgbToHex,
    getSeason: function () { return seasonState.current; },
    palettes: PUBLIC_PALETTES
  }));
})();

