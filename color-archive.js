/* =========================================================
   水色志 · 模块 02：中国传统色数据库
   Static data loading, search, filter, sort, random, detail,
   clipboard and ID-only favourites. No framework, no backend.
   ========================================================= */

(function () {
  'use strict';

  const FAVORITES_KEY = 'shuise-archive-favorites-v1';
  const DATA_URL = 'data/traditional-colors.json';
  const shared = window.ShuiSe || {};

  const $ = function (selector, scope) { return (scope || document).querySelector(selector); };
  const $$ = function (selector, scope) { return Array.from((scope || document).querySelectorAll(selector)); };

  function fallbackContrast(rgb) {
    const channels = [rgb.r, rgb.g, rgb.b].map(function (v) {
      const n = v / 255;
      return n <= 0.03928 ? n / 12.92 : Math.pow((n + 0.055) / 1.055, 2.4);
    });
    const lum = channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
    return lum > 0.209 ? '#211d16' : '#fffaf0';
  }

  function textOn(color) {
    if (typeof shared.contrastText === 'function') return shared.contrastText([color.rgb.r, color.rgb.g, color.rgb.b]);
    return fallbackContrast(color.rgb);
  }

  function notify(message) {
    if (typeof shared.showToast === 'function') shared.showToast(message);
  }

  function copy(text, message) {
    if (typeof shared.copyText === 'function') return shared.copyText(text, message);
    return Promise.resolve(false);
  }

  function normalize(value) {
    return String(value || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[\s#]+/g, '');
  }

  async function readDatabase() {
    /* No cache: 'no-store' here — browsers and the GitHub Pages CDN may cache this JSON. */
    const response = await fetch(DATA_URL);
    if (!response.ok) throw new Error('HTTP ' + response.status);
    return response.json();
  }

  const grid = $('#archiveGrid');
  if (!grid) return;
  const archiveSection = $('#archive');

  let archivePromise = null;
  let archiveInitialized = false;

  /* The archive JSON (55 colours with long-form detail copy) is fetched only once
     the archive section approaches the viewport, or when the visitor explicitly
     asks for it through “/” or a link to #archive. */
  function ensureLoaded() {
    if (!archivePromise) {
      grid.setAttribute('aria-busy', 'true');
      archivePromise = readDatabase().then(function (data) {
        initArchive(data);
      }).catch(function () {
        grid.setAttribute('aria-busy', 'false');
        grid.innerHTML = '<p class="noscript">传统色数据库暂时无法载入，请稍后刷新重试。</p>';
      });
    }
    return archivePromise;
  }

  function initArchive(data) {
    const colors = Array.isArray(data.colors) ? data.colors : [];
    const categories = Array.isArray(data.categories) ? data.categories : [];
    if (!colors.length) throw new Error('传统色数据库为空');

    const byId = new Map(colors.map(function (color) { return [color.id, color]; }));
    const categoryLabel = new Map(categories.map(function (item) { return [item.id, item.label]; }));

    function readFavorites() {
      try {
        const raw = JSON.parse(localStorage.getItem(FAVORITES_KEY) || '[]');
        if (!Array.isArray(raw)) return new Set();
        return new Set(raw.filter(function (id, index) {
          return typeof id === 'string' && byId.has(id) && raw.indexOf(id) === index;
        }));
      } catch (error) {
        return new Set();
      }
    }

    let favorites = readFavorites();
    const state = {
      query: '',
      category: 'all',
      sort: 'default',
      favoritesOnly: false
    };
    let activeColor = null;
    let detailTrigger = null;
    let pulseTimer = 0;

    const searchInput = $('#archiveSearch');
    const clearSearch = $('#archiveClearSearch');
    const categoryHost = $('#archiveCategories');
    const sortSelect = $('#archiveSort');
    const favoriteFilter = $('#archiveFavFilter');
    const favoriteCount = $('#archiveFavCount');
    const randomButton = $('#archiveRandom');
    const countEl = $('#archiveCount');
    const empty = $('#archiveEmpty');
    const emptyTitle = $('#archiveEmptyTitle');
    const emptyText = $('#archiveEmptyText');
    const resetButton = $('#archiveReset');
    const detailDialog = $('#archiveDialog');
    const detailClose = $('#archiveDialogClose');
    const detailPlate = $('#archiveDetailPlate');
    const detailInfo = $('#archiveDetailInfo');
    const detailFav = $('#archiveDetailFav');

    const collator = new Intl.Collator('zh-Hans-CN', { usage: 'sort', sensitivity: 'base' });

    function persistFavorites() {
      try { localStorage.setItem(FAVORITES_KEY, JSON.stringify(Array.from(favorites))); } catch (error) {}
    }

    function categoryCount(id) {
      if (id === 'all') return colors.length;
      return colors.filter(function (color) { return color.category === id; }).length;
    }

    function renderCategories() {
      if (!categoryHost) return;
      categoryHost.innerHTML = categories.map(function (category) {
        const active = category.id === state.category;
        return '<button class="archive-category' + (active ? ' is-active' : '') + '" type="button" data-archive-category="' + category.id + '" aria-pressed="' + active + '">' +
          '<span>' + category.label + '</span><sup>' + categoryCount(category.id) + '</sup></button>';
      }).join('');
    }

    function matchesQuery(color, query) {
      if (!query) return true;
      const haystack = [
        color.name,
        color.pinyin,
        color.hex,
        color.hex.replace('#', ''),
        color.category,
        categoryLabel.get(color.category) || '',
        color.tags.join(' ')
      ].map(normalize).join('|');
      return haystack.indexOf(query) !== -1;
    }

    function filteredColors() {
      const query = normalize(state.query);
      const result = colors.filter(function (color) {
        if (state.category !== 'all' && color.category !== state.category) return false;
        if (state.favoritesOnly && !favorites.has(color.id)) return false;
        return matchesQuery(color, query);
      });

      if (state.sort === 'name') {
        result.sort(function (a, b) { return collator.compare(a.name, b.name) || a.order - b.order; });
      } else if (state.sort === 'hue') {
        result.sort(function (a, b) { return a.hsl.h - b.hsl.h || a.hsl.s - b.hsl.s || a.order - b.order; });
      } else if (state.sort === 'lightness') {
        result.sort(function (a, b) { return a.hsl.l - b.hsl.l || a.hsl.h - b.hsl.h || a.order - b.order; });
      } else {
        result.sort(function (a, b) { return a.order - b.order; });
      }
      return result;
    }

    function statusText(count) {
      const untouched = !state.query && state.category === 'all' && !state.favoritesOnly;
      if (untouched) return '正在陈列 · 全库 ' + count + ' 色';
      return '筛得 ' + count + ' 色 · 共 ' + colors.length + ' 色';
    }

    function cardMarkup(color, index) {
      const fav = favorites.has(color.id);
      const category = categoryLabel.get(color.category) || '传统色';
      const delay = Math.min(index, 15) * 22;
      return '<article class="archive-card' + (fav ? ' is-favorite' : '') + '" style="--swatch:' + color.hex + ';--swatch-ink:' + textOn(color) + ';--i:' + delay + 'ms" data-color-id="' + color.id + '">' +
        '<button class="archive-card__open" type="button" data-open-color="' + color.id + '" aria-label="查看' + color.name + '详情">' +
          '<span class="archive-card__plate">' +
            '<span class="archive-card__no">NO. ' + String(color.order).padStart(3, '0') + '</span>' +
            '<span class="archive-card__initial" aria-hidden="true">' + color.name.charAt(0) + '</span>' +
            '<span class="archive-card__category">' + category + '</span>' +
          '</span>' +
          '<span class="archive-card__body">' +
            '<span class="archive-card__title"><strong>' + color.name + '</strong><small>' + color.pinyin + '</small></span>' +
            '<span class="archive-card__meta"><code>' + color.hex + '</code><span>细赏 <i aria-hidden="true">↗</i></span></span>' +
          '</span>' +
        '</button>' +
        '<button class="archive-card__fav" type="button" data-favorite-id="' + color.id + '" aria-pressed="' + fav + '" aria-label="' + (fav ? '取消收藏' : '收藏') + color.name + '" title="' + (fav ? '取消收藏' : '收藏') + '">' +
          '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 20.2S4.8 16 4.8 10.2A4.2 4.2 0 0112 7.4a4.2 4.2 0 017.2 2.8C19.2 16 12 20.2 12 20.2z"/></svg>' +
        '</button>' +
      '</article>';
    }

    function renderArchive() {
      const list = filteredColors();
      grid.innerHTML = list.map(cardMarkup).join('');
      if (countEl) countEl.textContent = statusText(list.length);
      if (empty) empty.hidden = list.length !== 0;

      if (!list.length) {
        if (state.favoritesOnly && favorites.size === 0) {
          if (emptyTitle) emptyTitle.textContent = '尚未收藏任何颜色';
          if (emptyText) emptyText.textContent = '在色笺右上角轻点爱心，喜欢的颜色便会收进这里，刷新后也不会丢失。';
        } else if (state.favoritesOnly) {
          if (emptyTitle) emptyTitle.textContent = '收藏里没有这抹颜色';
          if (emptyText) emptyText.textContent = '「我的收藏」与当前搜索、色系筛选同时生效，可以换个词或回到全部颜色看看。';
        } else {
          if (emptyTitle) emptyTitle.textContent = '暂时没有找到这抹颜色';
          if (emptyText) emptyText.textContent = '换一个色名、拼音、HEX 或标签，也可以放宽色系条件再试一次。';
        }
      }
      syncFavoriteUI();
    }

    function syncFavoriteUI() {
      if (favoriteCount) favoriteCount.textContent = String(favorites.size);
      $$('[data-favorite-id]').forEach(function (button) {
        const color = byId.get(button.dataset.favoriteId);
        if (!color) return;
        const active = favorites.has(color.id);
        button.setAttribute('aria-pressed', String(active));
        button.classList.toggle('is-favorite', active);
        const isDetail = button === detailFav;
        button.setAttribute('aria-label', (active ? '取消收藏' : '收藏') + color.name);
        button.title = active ? '取消收藏' : '收藏';
        if (isDetail) {
          const label = $('span', button);
          if (label) label.textContent = active ? '已收藏' : '收藏';
        }
        const card = button.closest('.archive-card');
        if (card) card.classList.toggle('is-favorite', active);
      });
    }

    function toggleFavorite(id, refocus) {
      if (!byId.has(id)) return;
      if (favorites.has(id)) favorites.delete(id); else favorites.add(id);
      persistFavorites();
      const removingFromFavoritesView = state.favoritesOnly && !favorites.has(id);
      if (removingFromFavoritesView) renderArchive(); else syncFavoriteUI();
      const color = byId.get(id);
      notify((favorites.has(id) ? '已收藏 ' : '已取消收藏 ') + color.name);
      if (refocus) {
        window.requestAnimationFrame(function () {
          const next = document.querySelector('[data-favorite-id="' + id + '"]');
          if (next) next.focus({ preventScroll: true });
          else if (favoriteFilter) favoriteFilter.focus({ preventScroll: true });
        });
      }
    }

    function cssVariableName(color) {
      return 'color-' + color.id.replace(/^traditional-/, '');
    }

    function cssVariableText(color) {
      return ':root {\n  --' + cssVariableName(color) + ': ' + color.hex + ';\n}';
    }

    function rgbText(color) {
      return 'rgb(' + color.rgb.r + ', ' + color.rgb.g + ', ' + color.rgb.b + ')';
    }

    function hslText(color) {
      return 'hsl(' + color.hsl.h + ', ' + color.hsl.s + '%, ' + color.hsl.l + '%)';
    }

    function renderDetail(color) {
      activeColor = color;
      if (!detailDialog) return;
      detailPlate.style.setProperty('--detail-color', color.hex);
      detailPlate.style.setProperty('--detail-ink', textOn(color));
      $('#archiveDetailNo').textContent = 'NO. ' + String(color.order).padStart(3, '0');
      $('#archiveDetailCategory').textContent = categoryLabel.get(color.category) || '传统色';
      $('#archiveDetailGlyph').textContent = color.name.charAt(0);
      $('#archiveDetailPinyin').textContent = color.pinyin;
      $('#archiveColorName').textContent = color.name;
      $('#archiveDetailPinyinText').textContent = color.pinyin;
      $('#archiveDetailDescription').textContent = color.description;
      $('#archiveDetailOrigin').textContent = color.origin;
      $('#archiveDetailPoetry').textContent = color.poetry;
      $('#archiveDetailHex').textContent = color.hex;
      $('#archiveDetailRgb').textContent = color.rgb.r + ', ' + color.rgb.g + ', ' + color.rgb.b;
      $('#archiveDetailHsl').textContent = color.hsl.h + '°, ' + color.hsl.s + '%, ' + color.hsl.l + '%';
      $('#archiveDetailCss').textContent = ':root { --' + cssVariableName(color) + ': ' + color.hex + '; }';
      $('#archiveDetailCss').dataset.copyValue = cssVariableText(color);
      $('#archiveDetailSourceShort').textContent = color.source.title;
      $('#archiveSourceTitle').textContent = color.source.title;
      $('#archiveSourceEdition').textContent = color.source.edition;
      $('#archiveSourceLink').href = color.source.url;
      $('#archiveDetailSourceNote').textContent = color.source.note;

      if (detailFav) detailFav.dataset.favoriteId = color.id;
      const relatedHost = $('#archiveRelated');
      if (relatedHost) {
        relatedHost.innerHTML = color.recommendedColors.map(function (id) {
          const rel = byId.get(id);
          if (!rel) return '';
          return '<button class="archive-related__item" type="button" data-open-color="' + rel.id + '" style="--swatch:' + rel.hex + ';--swatch-ink:' + textOn(rel) + '" aria-label="查看推荐搭配色' + rel.name + '">' +
            '<i aria-hidden="true"></i><span><b>' + rel.name + '</b><small>' + rel.hex + '</small></span><em aria-hidden="true">↗</em></button>';
        }).join('');
      }
      syncFavoriteUI();
    }

    function pulseDetail() {
      if (!detailDialog || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
      detailDialog.classList.remove('is-refreshing');
      void detailDialog.offsetWidth;
      detailDialog.classList.add('is-refreshing');
      window.clearTimeout(pulseTimer);
      pulseTimer = window.setTimeout(function () { detailDialog.classList.remove('is-refreshing'); }, 620);
    }

    function openDetail(id, trigger) {
      if (!detailDialog || !byId.has(id)) return;
      if (!detailDialog.open) detailTrigger = trigger || null;
      renderDetail(byId.get(id));
      if (!detailDialog.open) {
        detailDialog.showModal();
        document.body.classList.add('dialog-open');
      } else {
        pulseDetail();
        if (detailInfo) detailInfo.scrollTop = 0;
      }
    }

    function updateQuery(value) {
      state.query = value;
      if (clearSearch) clearSearch.hidden = !value;
      renderArchive();
    }

    function resetAll() {
      state.query = '';
      state.category = 'all';
      state.sort = 'default';
      state.favoritesOnly = false;
      if (searchInput) searchInput.value = '';
      if (clearSearch) clearSearch.hidden = true;
      if (sortSelect) sortSelect.value = 'default';
      if (favoriteFilter) favoriteFilter.setAttribute('aria-pressed', 'false');
      renderCategories();
      renderArchive();
      if (searchInput) searchInput.focus({ preventScroll: true });
    }

    /* ---------- Events: archive controls ---------- */

    if (searchInput) {
      searchInput.addEventListener('input', function () { updateQuery(searchInput.value); });
      searchInput.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && searchInput.value) {
          event.preventDefault();
          searchInput.value = '';
          updateQuery('');
        }
      });
    }
    if (clearSearch) {
      clearSearch.addEventListener('click', function () {
        if (searchInput) {
          searchInput.value = '';
          searchInput.focus({ preventScroll: true });
        }
        updateQuery('');
      });
    }

    if (categoryHost) {
      categoryHost.addEventListener('click', function (event) {
        const button = event.target.closest('[data-archive-category]');
        if (!button) return;
        state.category = button.dataset.archiveCategory;
        renderCategories();
        renderArchive();
      });
    }

    if (sortSelect) {
      sortSelect.addEventListener('change', function () {
        state.sort = sortSelect.value;
        renderArchive();
      });
    }

    if (favoriteFilter) {
      favoriteFilter.addEventListener('click', function () {
        state.favoritesOnly = !state.favoritesOnly;
        favoriteFilter.setAttribute('aria-pressed', String(state.favoritesOnly));
        renderArchive();
      });
    }

    if (randomButton) {
      randomButton.addEventListener('click', function () {
        let pick = colors[Math.floor(Math.random() * colors.length)];
        if (colors.length > 1 && activeColor && pick.id === activeColor.id) {
          pick = colors[(pick.order - 1 + 1 + Math.floor(Math.random() * (colors.length - 1))) % colors.length];
        }
        openDetail(pick.id, randomButton);
      });
    }

    if (resetButton) resetButton.addEventListener('click', resetAll);

    /* ---------- Events: delegated card, favourite and detail actions ---------- */

    document.addEventListener('click', function (event) {
      const favoriteButton = event.target.closest('[data-favorite-id]');
      if (favoriteButton && favoriteButton.closest('#archive, #archiveDialog')) {
        event.preventDefault();
        toggleFavorite(favoriteButton.dataset.favoriteId, true);
        return;
      }

      const openButton = event.target.closest('[data-open-color]');
      if (openButton && openButton.closest('#archive, #archiveDialog')) {
        event.preventDefault();
        openDetail(openButton.dataset.openColor, openButton.closest('#archive') ? openButton : null);
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return;
      if (document.querySelector('dialog[open]')) return;
      if (searchInput) {
        event.preventDefault();
        searchInput.focus();
        searchInput.select();
      }
    });

    if (detailDialog) {
      if (detailClose) detailClose.addEventListener('click', function () { detailDialog.close(); });
      detailDialog.addEventListener('click', function (event) {
        if (event.target === detailDialog) detailDialog.close();
      });
      detailDialog.addEventListener('close', function () {
        document.body.classList.remove('dialog-open');
        detailDialog.classList.remove('is-refreshing');
        const toast = $('#toast');
        if (toast && toast.parentElement === detailDialog) document.body.appendChild(toast);
        if (detailTrigger && detailTrigger.isConnected) detailTrigger.focus({ preventScroll: true });
      });

      detailDialog.addEventListener('click', function (event) {
        const valueButton = event.target.closest('[data-archive-copy]');
        if (valueButton && activeColor) {
          const kind = valueButton.dataset.archiveCopy;
          if (kind === 'hex') copy(activeColor.hex, '已复制 ' + activeColor.name + ' HEX ' + activeColor.hex);
          else if (kind === 'rgb') copy(rgbText(activeColor), '已复制 ' + activeColor.name + ' ' + rgbText(activeColor));
          else if (kind === 'hsl') copy(hslText(activeColor), '已复制 ' + activeColor.name + ' ' + hslText(activeColor));
          return;
        }
        const cssButton = event.target.closest('#archiveCopyCss');
        if (cssButton && activeColor) {
          copy(cssVariableText(activeColor), '已复制 ' + activeColor.name + ' CSS 变量');
        }
      });
    }

    /* ---------- First render ---------- */

    renderCategories();
    renderArchive();
    archiveInitialized = true;
    grid.setAttribute('aria-busy', 'false');

    /* A tiny read-only API for QA and future sibling modules. */
    window.ShuseArchive = Object.freeze({
      total: colors.length,
      isLoaded: function () { return archiveInitialized; },
      ensureLoaded: ensureLoaded,
      getState: function () { return Object.assign({}, state, { favorites: Array.from(favorites) }); },
      open: function (id) { openDetail(id, null); }
    });
  }

  /* A loader stub is available before the JSON arrives, so “/” and deep links
     can wake the archive without waiting for the intersection observer. */
  window.ShuseArchive = Object.freeze({
    total: 0,
    isLoaded: function () { return archiveInitialized; },
    ensureLoaded: ensureLoaded,
    getState: function () { return null; },
    open: function () { return ensureLoaded(); }
  });

  if ('IntersectionObserver' in window && archiveSection) {
    const archiveObserver = new IntersectionObserver(function (entries, observer) {
      if (!entries.some(function (entry) { return entry.isIntersecting; })) return;
      observer.disconnect();
      ensureLoaded();
    }, { rootMargin: '720px 0px 0px 0px' });
    archiveObserver.observe(archiveSection);
  } else {
    ensureLoaded();
  }

  /* Keyboard: “/” jumps to the archive search — load the data first if needed. */
  document.addEventListener('keydown', function (event) {
    if (archiveInitialized) return;
    if (event.key !== '/' || event.ctrlKey || event.metaKey || event.altKey || event.defaultPrevented) return;
    const target = event.target;
    const tag = target && target.tagName ? target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (target && target.isContentEditable)) return;
    if (document.querySelector('dialog[open]')) return;
    event.preventDefault();
    ensureLoaded().then(function () {
      const input = $('#archiveSearch');
      if (input && !document.querySelector('dialog[open]')) {
        input.focus();
        input.select();
      }
    });
  });

  /* Clicking any in-page link to #archive is an explicit request: fetch now. */
  document.addEventListener('click', function (event) {
    const link = event.target && event.target.closest ? event.target.closest('a[href="#archive"]') : null;
    if (link) ensureLoaded();
  });
})();

