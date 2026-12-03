(() => {
  "use strict";

  const { games, categories, items, rarities } = window.PIXELDEX_DATA;
  const gameById = new Map(games.map((game) => [game.id, game]));
  const categoryById = new Map(categories.map((category) => [category.id, category]));
  const itemById = new Map(items.map((item) => [item.id, item]));
  const main = document.getElementById("main");
  const searchInput = document.getElementById("search-input");
  const announcement = document.getElementById("announcement");
  const backupFile = document.getElementById("collection-backup-file");
  const backupDialog = document.getElementById("backup-dialog");
  const backupSummary = document.getElementById("backup-summary");
  const backupError = document.getElementById("backup-error");
  const applyBackupButton = document.getElementById("apply-backup");
  const catalogueName = "달순 수집픽셀도감";
  const legacyCollectionKey = "pixel-codex:collected:v1";
  const itemStatePrefix = "pixel-codex:item-state:v1:";
  const restoredCollectionKey = "pixel-codex:collection-restore:v1";
  const restoredStatePrefix = "pixel-codex:restored-item-state:v1:";
  const backupFormat = "pixel-codex-collection";
  const backupVersion = 1;
  const missingItemArt = "assets/sprites/no-image-256.png";
  const collectionStateLabels = { uncollected: "미수집", collected: "수집 완료", abandoned: "포기", unavailable: "수집 불가" };
  const gameStatusLabels = { playing: "진행", completed: "완료", stopped: "중단" };
  let storageAvailable = true;
  let collection = readCollection();
  let previousPath;
  let pendingBackup;
  let backupSelection = 0;
  let applyingBackup = false;
  let backupFeedback = "";

  const checkIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="m3.5 8.3 2.8 2.8 6.2-6.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const plusIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 3.5v9m-4.5-4.5h9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const minusIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8h9" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>';
  const unavailableIcon = '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><circle cx="8" cy="8" r="5.5" stroke="currentColor" stroke-width="1.6"/><path d="m4.2 11.8 7.6-7.6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

  function escape(value) {
    return String(value).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[character]);
  }

  function isCollectionState(value) {
    return typeof value === "string" && Object.hasOwn(collectionStateLabels, value);
  }

  function readRestoreSnapshot() {
    try {
      const snapshot = JSON.parse(localStorage.getItem(restoredCollectionKey));
      if (typeof snapshot?.id === "string" && snapshot.states && typeof snapshot.states === "object") {
        return snapshot;
      }
      return null;
    } catch (error) {
      if (error instanceof SyntaxError) return null;
      throw error;
    }
  }

  function itemStateKey(id, snapshot) {
    return snapshot ? `${restoredStatePrefix}${snapshot.id}:${id}` : `${itemStatePrefix}${id}`;
  }

  function readCollection() {
    try {
      const snapshot = readRestoreSnapshot();
      if (snapshot) {
        return new Map(items.map(({ id, defaultCollectionState }) => {
          const saved = localStorage.getItem(itemStateKey(id, snapshot));
          const restored = snapshot.states[id];
          const fallback = isCollectionState(restored) ? restored : defaultCollectionState ?? "uncollected";
          return [id, isCollectionState(saved) ? saved : fallback];
        }));
      }
      let legacy;
      try {
        legacy = JSON.parse(localStorage.getItem(legacyCollectionKey) ?? "[]");
      } catch (error) {
        if (!(error instanceof SyntaxError)) throw error;
      }
      const previouslyCollected = new Set(Array.isArray(legacy) ? legacy : []);
      return new Map(items.map(({ id, defaultCollectionState }) => {
        const saved = localStorage.getItem(itemStateKey(id, null));
        const fallback = previouslyCollected.has(id) ? "collected" : defaultCollectionState ?? "uncollected";
        return [id, isCollectionState(saved) ? saved : fallback];
      }));
    } catch {
      storageAvailable = false;
      return new Map(items.filter((item) => item.defaultCollectionState).map((item) => [item.id, item.defaultCollectionState]));
    }
  }

  function refreshCollection() {
    if (!storageAvailable) return;
    const latest = readCollection();
    if (storageAvailable) collection = latest;
  }

  async function withCollectionLock(update) {
    if (!storageAvailable || !navigator.locks) return update();
    let started = false;
    try {
      return await navigator.locks.request(restoredCollectionKey, () => {
        started = true;
        return update();
      });
    } catch (error) {
      if (!started && error.name === "SecurityError") return update();
      throw error;
    }
  }

  function reportBackup(message) {
    backupFeedback = message;
    const feedback = document.getElementById("backup-feedback");
    if (feedback) feedback.textContent = message;
    announcement.textContent = message;
  }

  function downloadBackup() {
    refreshCollection();
    const now = new Date();
    const records = items.map(({ id }) => [id, collection.get(id) ?? "uncollected"]);
    const backup = { format: backupFormat, version: backupVersion, exportedAt: now.toISOString(), records };
    const file = new Blob([JSON.stringify(backup, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = `dalsun-collection-${now.toLocaleDateString("sv-SE")}.json`;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    reportBackup("수집 기록 백업 다운로드를 시작했어요.");
  }

  function parseBackup(text) {
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("JSON 파일을 읽을 수 없어요. 내려받은 백업 파일을 선택해 주세요.");
    }
    if (data?.format !== backupFormat || data.version !== backupVersion || !Array.isArray(data.records)) {
      throw new Error("지원하는 달순 수집픽셀도감 백업 파일을 선택해 주세요.");
    }

    const seen = new Set();
    const states = new Map();
    for (const record of data.records) {
      if (!Array.isArray(record) || record.length !== 2) {
        throw new Error("백업에 읽을 수 없는 수집 기록이 있어요.");
      }
      const [id, state] = record;
      if (typeof id !== "string" || !id || !isCollectionState(state) || seen.has(id)) {
        throw new Error("백업에 잘못되거나 중복된 수집 기록이 있어요.");
      }
      seen.add(id);
      if (itemById.has(id)) states.set(id, state);
    }
    if (!states.size) throw new Error("현재 도감과 일치하는 아이템이 없어요.");
    return { states, unknown: seen.size - states.size };
  }

  function backupChanges() {
    return [...pendingBackup.states].filter(([id, state]) => (collection.get(id) ?? "uncollected") !== state);
  }

  function updateBackupSummary() {
    if (!pendingBackup) return;
    const changes = backupChanges().length;
    const skipped = pendingBackup.unknown
      ? ` 현재 도감에 없는 ${pendingBackup.unknown}개는 건너뛰어요.`
      : "";
    backupSummary.textContent = changes
      ? `아이템 ${changes}개의 상태가 백업 파일의 기록으로 바뀌어요.${skipped}`
      : `이 파일을 적용해도 바뀌는 수집 기록이 없어요.${skipped}`;
    applyBackupButton.disabled = applyingBackup || !changes;
  }

  const gameRoute = (game) => `#/games/${game.id}`;
  const categoryRoute = (category) => `#/games/${category.gameId}/${category.id}`;

  function subdividedRoute(category, subcategory, showCollected = false) {
    const params = new URLSearchParams();
    if (subcategory) params.set("sub", subcategory);
    if (showCollected) params.set("showCollected", "1");
    const query = params.toString();
    return `${categoryRoute(category)}${query ? `?${query}` : ""}`;
  }

  function categoryTrail(category) {
    const trail = [];
    for (let entry = category; entry && !trail.includes(entry); entry = categoryById.get(entry.parentId)) {
      trail.unshift(entry);
    }
    return trail;
  }

  function isCollectionTracked(item) {
    if (item.gameId !== "cyberpunk-2077" || item.rarity !== "common") return true;
    return !categoryTrail(categoryById.get(item.categoryId)).some((category) =>
      category.id === "cyber-firearms" || category.id === "cyber-melee",
    );
  }

  function progress(group) {
    const tracked = group.filter(isCollectionTracked);
    const count = tracked.filter((item) => collection.get(item.id) === "collected").length;
    return { count, total: tracked.length, percent: tracked.length ? Math.round(count / tracked.length * 100) : 0 };
  }

  function progressBar({ count, total, percent }, label) {
    return `<div class="progress" role="progressbar" aria-label="${escape(label)}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${percent}" aria-valuetext="${total}개 중 ${count}개 수집"><span style="--progress:${percent}%"></span></div>`;
  }

  function breadcrumb(entries) {
    return `<nav class="breadcrumb" aria-label="현재 위치"><ol>${entries.map(([name, href]) => `<li>${href ? `<a href="${escape(href)}">${escape(name)}</a>` : `<span aria-current="page">${escape(name)}</span>`}</li>`).join("")}</ol></nav>`;
  }

  function pixelImageSettings(width, palette) {
    if (!width) return "";
    const colors = palette ? ` data-pixel-palette="${escape(palette.join(","))}"` : "";
    return ` data-pixel-width="${escape(width)}"${colors}`;
  }

  function coverImage(game, priority = "auto") {
    const pixelClass = game.coverIsPixelArt ? ' class="pixel-cover"' : "";
    return `<img${pixelClass} src="${escape(game.cover)}" alt="" fetchpriority="${priority}"${pixelImageSettings(game.coverPixelWidth, game.coverPixelPalette)}>`;
  }

  function itemImage(item, size, alt = "") {
    if (!item.art) return largeItemImage(item.detailArt || missingItemArt, alt);
    const gridSize = item.artGridSize;
    const width = gridSize ? Math.round(size / gridSize) * gridSize : 0;
    const compactWidth = gridSize ? Math.round(128 / gridSize) * gridSize : 0;
    const widths = width && compactWidth ? ` style="--art-width:${width}px;--compact-art-width:${compactWidth}px"` : "";
    return `<img class="pixel-sprite" data-item-art src="${escape(item.art)}" alt="${escape(alt)}" width="${size}" height="${size}"${widths}${pixelImageSettings(item.artPixelWidth, item.artPixelPalette)}>`;
  }

  function largeItemImage(art, alt = "") {
    const imageLabel = art === missingItemArt ? "이미지 없음" : alt;
    return `<img class="large-item-art" data-item-art src="${escape(art)}" alt="${escape(imageLabel)}" width="256" height="256">`;
  }

  function nearestCoverColor(palette, red, green, blue) {
    let closest = palette[0];
    let closestDistance = Infinity;
    for (const shade of palette) {
      const distance = 2 * (red - shade[0]) ** 2 + 3 * (green - shade[1]) ** 2 + (blue - shade[2]) ** 2;
      if (distance < closestDistance) {
        closest = shade;
        closestDistance = distance;
      }
    }
    return closest;
  }

  function flattenCoverTexture(source, width, height) {
    const flattened = new Uint8ClampedArray(source.length);
    const radius = 3;
    const colorLimit = 57 ** 2;

    // Average nearby, similar colors so material texture merges into broader shades.
    for (let row = 0; row < height; row++) {
      for (let column = 0; column < width; column++) {
        const pixel = (row * width + column) * 4;
        if (!source[pixel + 3]) continue;
        let red = 0;
        let green = 0;
        let blue = 0;
        let totalWeight = 0;
        for (let y = Math.max(0, row - radius); y <= Math.min(height - 1, row + radius); y++) {
          for (let x = Math.max(0, column - radius); x <= Math.min(width - 1, column + radius); x++) {
            const neighbor = (y * width + x) * 4;
            const opacity = source[neighbor + 3] / 255;
            if (!opacity) continue;
            const distance = (source[neighbor] - source[pixel]) ** 2
              + (source[neighbor + 1] - source[pixel + 1]) ** 2
              + (source[neighbor + 2] - source[pixel + 2]) ** 2;
            if (distance >= colorLimit) continue;

            const weight = opacity * (1 - distance / colorLimit) / (1 + Math.abs(row - y) + Math.abs(column - x));
            red += source[neighbor] * weight;
            green += source[neighbor + 1] * weight;
            blue += source[neighbor + 2] * weight;
            totalWeight += weight;
          }
        }
        flattened[pixel] = red / totalWeight;
        flattened[pixel + 1] = green / totalWeight;
        flattened[pixel + 2] = blue / totalWeight;
      }
    }
    return flattened;
  }

  function shadePixelCover(context, width, height, hexColors) {
    const palette = hexColors.map((hex) => {
      const color = Number.parseInt(hex.slice(1), 16);
      return [color >> 16, (color >> 8) & 255, color & 255];
    });
    const frame = context.getImageData(0, 0, width, height);
    const { data } = frame;
    const flat = flattenCoverTexture(data, width, height);
    const luminance = new Float32Array(width * height);
    for (let cell = 0; cell < luminance.length; cell++) {
      const pixel = cell * 4;
      luminance[cell] = 0.2126 * data[pixel] + 0.7152 * data[pixel + 1] + 0.0722 * data[pixel + 2];
    }

    for (let cell = 0; cell < luminance.length; cell++) {
      const pixel = cell * 4;
      if (!data[pixel + 3]) continue;
      const light = luminance[cell];
      const column = cell % width;
      const brighter = Math.max(
        column > 0 ? luminance[cell - 1] : light,
        column < width - 1 ? luminance[cell + 1] : light,
        luminance[cell - width] ?? light,
        luminance[cell + width] ?? light,
      );
      // Ink the darker side of a strong edge to keep bright accents and lettering intact.
      const shade = light < 144 && brighter - light > 72
        ? palette[0]
        : nearestCoverColor(palette, flat[pixel], flat[pixel + 1], flat[pixel + 2]);
      data.set(shade, pixel);
    }
    context.putImageData(frame, 0, 0);
  }

  function renderPixelImage(image) {
    const { naturalWidth, naturalHeight } = image;
    const pixelWidth = Number(image.dataset.pixelWidth);
    if (!naturalWidth || !naturalHeight || !pixelWidth) return;

    const sample = document.createElement("canvas");
    sample.width = Math.min(naturalWidth, pixelWidth);
    sample.height = Math.max(1, Math.round(naturalHeight * sample.width / naturalWidth));
    const sampleContext = sample.getContext("2d");
    const cover = document.createElement("canvas");
    cover.width = naturalWidth;
    cover.height = naturalHeight;
    const coverContext = cover.getContext("2d");
    if (!sampleContext || !coverContext) return;

    sampleContext.imageSmoothingQuality = "high";
    sampleContext.drawImage(image, 0, 0, sample.width, sample.height);
    const palette = image.dataset.pixelPalette;
    if (palette) shadePixelCover(sampleContext, sample.width, sample.height, palette.split(","));
    coverContext.imageSmoothingEnabled = false;
    coverContext.drawImage(sample, 0, 0, cover.width, cover.height);
    cover.className = image.className || "pixel-cover";
    if (image.alt) {
      cover.setAttribute("role", "img");
      cover.setAttribute("aria-label", image.alt);
    } else {
      cover.setAttribute("aria-hidden", "true");
    }
    image.replaceWith(cover);
  }

  function gameCard(game) {
    const tally = progress(items.filter((item) => item.gameId === game.id));
    return `<article class="game-card theme-${escape(game.theme)}">
      <a href="${gameRoute(game)}" class="card-link" aria-label="${escape(game.name)}" aria-describedby="game-status-${escape(game.id)}">
        <div class="game-cover">
          ${coverImage(game)}
          <span class="game-status status-${escape(game.status)}" id="game-status-${escape(game.id)}"><span class="sr-only">게임 상태 </span>${escape(gameStatusLabels[game.status])}</span>
        </div>
        <div class="game-copy">
          <h3>${escape(game.name)}</h3>
          ${tally.total ? `<div class="game-progress"><span>수집 진척도</span><strong>${tally.count}<span> / ${tally.total}</span></strong></div>${progressBar(tally, `${game.name} 수집 진척도`)}` : '<p class="game-progress game-progress-empty">등록된 아이템 없음</p>'}
        </div>
      </a>
    </article>`;
  }

  function home() {
    const tally = progress(items);
    return `<section class="hero" aria-labelledby="page-title">
      <img class="hero-art" src="assets/hero.webp" alt="" fetchpriority="high">
      <div class="hero-content">
        <h1 id="page-title">${escape(catalogueName)}</h1>
        <p>게임 속 아이템을 발견하고<br class="mobile-break"> 나만의 컬렉션을 채워보세요.</p>
        <div class="hero-progress"><div><span>전체 수집 진척도</span><strong>${tally.count} <span>/ ${tally.total}</span></strong></div>${progressBar(tally, "전체 수집 진척도")}</div>
      </div>
    </section>
    <section class="catalogue" aria-labelledby="games-title">
      <div class="section-heading"><h2 id="games-title">게임 목록</h2><span class="result-count">${games.length}개 게임</span></div>
      <div class="tile-grid game-grid">${games.map(gameCard).join("")}</div>
    </section>`;
  }

  function categoryCard(category, game) {
    const tally = progress(items.filter((item) => item.gameId === game.id && categoryTrail(categoryById.get(item.categoryId)).includes(category)));
    return `<article class="sprite-card theme-${escape(game.theme)}">
      <a class="card-link" href="${categoryRoute(category)}" aria-label="${escape(category.name)}">
        <div class="sprite-stage"><img class="pixel-sprite" src="${escape(category.art)}" alt="" width="128" height="128"></div>
        <div class="sprite-copy">
          <p class="tile-meta">${escape(game.name)}</p><h3>${escape(category.name)}</h3>
          <p class="tile-description">${escape(category.description)}</p>
          <div class="game-progress"><span>수집 진척도</span><strong>${tally.count}<span> / ${tally.total}</span></strong></div>
          ${progressBar(tally, `${category.name} 수집 진척도`)}
        </div>
      </a>
    </article>`;
  }

  function categorySection(game, group, title) {
    return `<section class="catalogue" aria-labelledby="categories-title">
      <div class="section-heading"><h2 id="categories-title">${title}</h2><span class="result-count">${group.length}개 카테고리</span></div>
      ${group.length ? `<div class="tile-grid">${group.map((category) => categoryCard(category, game)).join("")}</div>` : emptyState("아직 등록된 카테고리가 없어요", "카테고리와 아이템을 추가하면 여기에 표시됩니다.")}
    </section>`;
  }

  function gameCategories(game) {
    const rootCategories = categories.filter((category) => category.gameId === game.id && !category.parentId);
    return `${breadcrumb([["게임 목록", "#/"], [game.name]])}
    <section class="game-banner theme-${escape(game.theme)}">
      ${coverImage(game, "high")}
      <div><p class="banner-meta" lang="en">${escape(game.englishName)}</p><h1 id="page-title">${escape(game.name)}</h1>${game.description ? `<p class="banner-description">${escape(game.description)}</p>` : ""}</div>
    </section>
    ${categorySection(game, rootCategories, "카테고리")}`;
  }

  function rarityChip(rarity) {
    return `<span class="rarity rarity-${escape(rarity)}"><i aria-hidden="true"></i>${escape(rarities[rarity].name)}</span>`;
  }

  function collectionChip(item) {
    if (!isCollectionTracked(item)) return "";
    const state = collection.get(item.id) ?? "uncollected";
    const label = collectionStateLabels[state];
    if (state === "uncollected") return `<span class="sr-only">${label}</span>`;
    if (state === "abandoned") return `<span class="collection-chip abandoned-chip">${minusIcon}${label}</span>`;
    if (state === "unavailable") return `<span class="collection-chip unavailable-chip">${unavailableIcon}${label}</span>`;
    return `<span class="collection-chip">${checkIcon}${label}</span>`;
  }

  function itemCard(item, subcategory = "") {
    const game = gameById.get(item.gameId);
    const trail = categoryTrail(categoryById.get(item.categoryId));
    const metadata = [game.name, ...trail.map((category) => category.name)].map(escape).join(' <span aria-hidden="true">/</span> ');
    const sub = subcategory ? `?sub=${encodeURIComponent(subcategory)}` : "";
    const labelId = `item-${escape(item.id)}`;
    const art = item.showDetailArtInList && item.detailArt
      ? largeItemImage(item.detailArt)
      : itemImage(item, 128);
    return `<article class="sprite-card item-card theme-${escape(game.theme)}">
      <a class="card-link" href="#/items/${item.id}${sub}" aria-label="${escape(item.name)}" aria-describedby="${labelId}-meta ${labelId}-status">
        <div class="sprite-stage">
          <div class="sprite-labels" id="${labelId}-status">${rarityChip(item.rarity)}${collectionChip(item)}</div>
          ${art}
        </div>
        <div class="sprite-copy"><p class="tile-meta" id="${labelId}-meta">${metadata}</p><h3>${escape(item.name)}</h3><p class="tile-description">${escape(item.subcategory)}</p></div>
      </a>
    </article>`;
  }

  function itemGrid(group, subcategory = "") {
    return `<div class="tile-grid" aria-label="아이템 목록">${group.map((item) => itemCard(item, subcategory)).join("")}</div>`;
  }

  function itemList(group, category, requestedSubcategory, showCollected) {
    const subcategories = [...new Set(group.map((item) => item.subcategory))];
    const selected = subcategories.includes(requestedSubcategory) ? requestedSubcategory : "";
    const scoped = selected ? group.filter((item) => item.subcategory === selected) : group;
    const visible = showCollected ? scoped : scoped.filter((item) => collection.get(item.id) !== "collected");
    const filters = ["", ...subcategories].map((name) => `<a class="filter${name === selected ? " selected" : ""}" href="${escape(subdividedRoute(category, name, showCollected))}" ${name === selected ? 'aria-current="true"' : ""}>${escape(name || "전체")}</a>`);
    const collectionFilter = `<a class="filter${showCollected ? " selected" : ""}" href="${escape(subdividedRoute(category, selected, !showCollected))}" ${showCollected ? 'aria-current="true"' : ""}>${showCollected ? "수집 완료 포함" : "수집 완료 숨김"}</a>`;

    return `<section class="catalogue list-catalogue" aria-labelledby="items-title">
      <div class="section-heading"><h2 id="items-title">아이템 목록</h2><span class="result-count">${visible.length}개 아이템</span></div>
      <nav class="filters" aria-label="아이템 필터">${filters.join("")}${collectionFilter}</nav>
      ${visible.length ? itemGrid(visible, selected) : emptyState(showCollected ? "표시할 아이템이 없어요" : "모든 아이템을 수집했어요", showCollected ? "선택한 조건에 맞는 아이템이 없습니다." : "수집 완료 항목을 포함하면 전체 목록을 볼 수 있어요.", false)}
    </section>`;
  }

  function categoryPage(game, category, requestedSubcategory, showCollected) {
    const trail = categoryTrail(category).map((entry) => [entry.name, entry === category ? null : categoryRoute(entry)]);
    const children = categories.filter((entry) => entry.gameId === game.id && entry.parentId === category.id);
    const group = items.filter((item) => item.categoryId === category.id);

    return `${breadcrumb([["게임 목록", "#/"], [game.name, gameRoute(game)], ...trail])}
    <header class="page-heading theme-${escape(game.theme)}">
      <div><p class="heading-meta">${escape(game.name)}</p><h1 id="page-title">${escape(category.name)}</h1><p>${escape(category.description)}</p></div>
      <img class="pixel-sprite" src="${escape(category.art)}" alt="" width="96" height="96">
    </header>
    ${children.length ? categorySection(game, children, "하위 카테고리") : ""}
    ${group.length || !children.length ? itemList(group, category, requestedSubcategory, showCollected) : ""}`;
  }

  function itemDetail(item, requestedSubcategory) {
    const game = gameById.get(item.gameId);
    const category = categoryById.get(item.categoryId);
    const state = collection.get(item.id) ?? "uncollected";
    const isCollected = state === "collected";
    const isAbandoned = state === "abandoned";
    const isUnavailable = state === "unavailable";
    const collectionTracked = isCollectionTracked(item);
    const subcategory = requestedSubcategory === item.subcategory ? requestedSubcategory : "";
    const keywords = item.keywords.map((keyword) => `<li><span aria-hidden="true">#</span>${escape(keyword)}</li>`);
    const trail = categoryTrail(category);
    const trailLinks = trail.map((entry) => [entry.name, categoryRoute(entry)]);
    const crumbs = trail.map((entry) => [entry.name, entry === category ? subdividedRoute(entry, subcategory) : categoryRoute(entry)]);
    const categoryPath = [[game.name, gameRoute(game)], ...trailLinks, [item.subcategory, subdividedRoute(category, item.subcategory)]];
    const categoryLinks = categoryPath.map(([name, href]) => `<a href="${escape(href)}">${escape(name)}</a>`).join('<span aria-hidden="true">/</span>');
    const artLabel = `${item.name} 도트 이미지`;
    const largeArt = item.detailArt || (!item.art && missingItemArt);
    const detailArt = largeArt
      ? largeItemImage(largeArt, artLabel)
      : itemImage(item, 192, artLabel);
    const acquisitionFields = [
      ["장소", item.acquisition?.location],
      ["미션", item.acquisition?.mission],
      ["공략", item.acquisition?.guide],
    ].map(([label, value]) => `<div><dt>${label}</dt><dd${value ? "" : ' class="acquisition-empty"'}>${escape(value || "미등록")}</dd></div>`).join("");

    return `${breadcrumb([["게임 목록", "#/"], [game.name, gameRoute(game)], ...crumbs, [item.name]])}
    <article class="detail-card${largeArt ? " detail-card--custom-art" : ""} theme-${escape(game.theme)}">
      <figure class="detail-visual"><div class="detail-frame"><span class="frame-corners" aria-hidden="true"></span>${detailArt}</div></figure>
      <div class="detail-copy">
        <div class="detail-heading"><p class="heading-meta">${escape(game.name)}</p>${rarityChip(item.rarity)}</div>
        <h1 id="page-title">${escape(item.name)}</h1>
        <dl class="item-fields">
          <div><dt>카테고리</dt><dd>${categoryLinks}</dd></div>
          <div><dt>아이템 설명</dt><dd>${escape(item.description)}</dd></div>
          <div><dt>키워드</dt><dd><ul class="keywords">${keywords.join("")}</ul></dd></div>
          ${collectionTracked ? `<div><dt>수집 상태</dt><dd class="collection-state is-${state}"><span aria-hidden="true"></span>${collectionStateLabels[state]}</dd></div>` : ""}
        </dl>
        ${collectionTracked ? "" : '<p class="storage-note">일반 등급 무기는 수집 기록 대상이 아닙니다.</p>'}
        <section class="acquisition" aria-labelledby="acquisition-title">
          <h2 id="acquisition-title">획득 정보</h2>
          <dl class="acquisition-fields">${acquisitionFields}</dl>
        </section>
        ${collectionTracked ? `<div class="collection-actions" data-item-id="${escape(item.id)}">
          <button type="button" class="primary-button${isCollected ? " collected-button" : ""}" data-collection-action="collect" data-next-state="${isCollected ? "uncollected" : "collected"}">${isCollected ? checkIcon : plusIcon}${isCollected ? "수집 취소" : "수집하기"}</button>
          <button type="button" class="secondary-button abandon-button" data-collection-action="abandon" data-next-state="${isAbandoned ? "uncollected" : "abandoned"}">${isAbandoned ? "포기 취소" : "수집 포기"}</button>
          <button type="button" class="secondary-button unavailable-button" data-collection-action="unavailable" data-next-state="${isUnavailable ? "uncollected" : "unavailable"}">${unavailableIcon}${isUnavailable ? "수집 불가 취소" : "수집 불가"}</button>
        </div>` : ""}
        ${storageAvailable ? "" : '<p class="storage-note">브라우저 저장 공간에 접근할 수 없어 현재 탭에서만 수집 기록이 유지됩니다.</p>'}
      </div>
    </article>`;
  }

  function emptyState(title, message, showHome = true) {
    return `<div class="empty-state"><span class="empty-symbol" aria-hidden="true">◇</span><h2>${escape(title)}</h2><p>${escape(message)}</p>${showHome ? '<a class="secondary-button" href="#/">게임 목록 보기</a>' : ""}</div>`;
  }

  function collectionPage() {
    const trackedItems = items.filter(isCollectionTracked);
    const tally = progress(trackedItems);
    const group = trackedItems.filter((item) => collection.get(item.id) === "collected");
    const abandoned = trackedItems.filter((item) => collection.get(item.id) === "abandoned");
    return `${breadcrumb([["게임 목록", "#/"], ["내 수집품"]])}
    <header class="page-heading collection-heading">
      <div><h1 id="page-title">내 수집품</h1><p>전체 ${tally.total}개 아이템 중 ${tally.count}개를 수집했어요.</p></div>
      <div class="backup-actions">
        <button type="button" class="secondary-button" data-backup-action="export">백업 내보내기</button>
        <button type="button" class="secondary-button" data-backup-action="import">백업 불러오기</button>
      </div>
    </header>
    <p class="backup-feedback" id="backup-feedback">${escape(backupFeedback)}</p>
    <section class="catalogue" aria-labelledby="collected-title">
      <div class="section-heading"><h2 id="collected-title">수집 완료한 아이템</h2><span class="result-count">${tally.count}개 아이템</span></div>
      ${group.length ? itemGrid(group) : emptyState("아직 수집한 아이템이 없어요", "아이템 상세에서 수집하기를 눌러 나만의 도감을 채워보세요.")}
    </section>
    ${abandoned.length ? `<section class="catalogue" aria-labelledby="abandoned-title">
      <div class="section-heading"><h2 id="abandoned-title">포기한 아이템</h2><span class="result-count">${abandoned.length}개 아이템</span></div>
      ${itemGrid(abandoned)}
    </section>` : ""}`;
  }

  function searchPage(query) {
    const terms = query.toLocaleLowerCase("ko").split(/\s+/).filter(Boolean);
    const matches = terms.length ? items.filter((item) => {
      const game = gameById.get(item.gameId);
      const categoryNames = categoryTrail(categoryById.get(item.categoryId)).map((category) => category.name);
      const content = [item.name, game.name, game.englishName, ...categoryNames, item.subcategory, item.description, rarities[item.rarity].name, ...item.keywords].join(" ").toLocaleLowerCase("ko");
      return terms.every((term) => content.includes(term));
    }) : [];

    return `${breadcrumb([["게임 목록", "#/"], ["검색 결과"]])}
    <header class="page-heading"><div><h1 id="page-title">검색 결과</h1><p>‘${escape(query)}’ 검색 결과 ${matches.length}개</p></div></header>
    <section class="catalogue" aria-label="검색된 아이템">${matches.length ? itemGrid(matches) : emptyState("일치하는 아이템이 없어요", "다른 아이템 이름이나 키워드로 검색해 보세요.", false)}</section>`;
  }

  function render({ focus = false, collectionAction } = {}) {
    const [path, params = ""] = (location.hash.slice(1) || "/").split("?");
    const parts = path.split("/").filter(Boolean);
    const query = new URLSearchParams(params);
    const [section, id, categoryId] = parts;
    const game = gameById.get(id);
    const category = categoryById.get(categoryId);
    const item = itemById.get(id);
    const isCollection = path === "/collection";
    const isSearch = path === "/search";
    const filterChanged = focus && previousPath === path && section === "games" && category;
    let view;

    if (!section) view = home();
    else if (isCollection) view = collectionPage();
    else if (isSearch) view = searchPage(query.get("q") ?? "");
    else if (section === "games" && game && parts.length === 2) view = gameCategories(game);
    else if (section === "games" && game && category?.gameId === game.id && parts.length === 3) view = categoryPage(game, category, query.get("sub"), query.get("showCollected") === "1");
    else if (section === "items" && item && parts.length === 2) view = itemDetail(item, query.get("sub"));
    else view = `<div class="page-heading"><div><h1 id="page-title">페이지를 찾을 수 없어요</h1><a class="secondary-button" href="#/">게임 목록 보기</a></div></div>`;

    main.innerHTML = view;
    main.querySelectorAll("img[data-pixel-width]").forEach((image) => {
      if (image.complete) renderPixelImage(image);
      else image.addEventListener("load", () => renderPixelImage(image), { once: true });
    });
    const heading = document.getElementById("page-title");
    document.title = !section ? catalogueName : `${heading.textContent} | ${catalogueName}`;
    document.getElementById("nav-count").textContent = progress(items).count;
    document.getElementById("nav-games").toggleAttribute("data-current", !isCollection && !isSearch);
    document.getElementById("nav-collection").toggleAttribute("data-current", isCollection);
    document.querySelectorAll(".main-nav a").forEach((link) => {
      if (link.hasAttribute("data-current")) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    if (focus || previousPath === undefined) searchInput.value = isSearch ? query.get("q") ?? "" : "";
    const previousCard = focus && [...main.querySelectorAll(".card-link")].find((link) =>
      link.getAttribute("href").split("?")[0] === `#${previousPath}`,
    );
    if (focus && filterChanged) {
      main.querySelector(".filter.selected")?.focus({ preventScroll: true });
    } else if (previousCard) {
      previousCard.focus({ preventScroll: true });
      previousCard.scrollIntoView({ block: "nearest" });
    } else if (focus) {
      main.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    } else if (collectionAction) {
      main.querySelector(`[data-collection-action="${CSS.escape(collectionAction)}"]`)?.focus({ preventScroll: true });
    }
    previousPath = path;
  }

  document.getElementById("search-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const query = searchInput.value.trim();
    if (query) location.hash = `/search?q=${encodeURIComponent(query)}`;
    else searchInput.focus();
  });

  document.querySelector(".skip-link").addEventListener("click", (event) => {
    event.preventDefault();
    main.focus();
  });

  main.addEventListener("error", (event) => {
    const image = event.target;
    if (!(image instanceof HTMLImageElement) || !image.hasAttribute("data-item-art")) return;
    if (image.getAttribute("src") === missingItemArt) return;

    delete image.dataset.pixelWidth;
    delete image.dataset.pixelPalette;
    image.alt = "이미지 없음";
    image.src = missingItemArt;
  }, true);

  main.addEventListener("click", async (event) => {
    const backupAction = event.target.closest("[data-backup-action]")?.dataset.backupAction;
    if (backupAction === "export") {
      downloadBackup();
      return;
    }
    if (backupAction === "import") {
      backupFile.click();
      return;
    }

    const button = event.target.closest("[data-collection-action]");
    if (!button) return;
    const item = itemById.get(button.closest("[data-item-id]")?.dataset.itemId);
    const { collectionAction, nextState } = button.dataset;
    if (!item || !isCollectionState(nextState)) return;

    await withCollectionLock(() => {
      collection.set(item.id, nextState);
      if (storageAvailable) {
        try {
          localStorage.setItem(itemStateKey(item.id, readRestoreSnapshot()), nextState);
        } catch {
          storageAvailable = false;
        }
        refreshCollection();
      }

      render({ collectionAction });
      announcement.textContent = `${item.name} ${collectionStateLabels[nextState]}`;
    });
  });

  backupFile.addEventListener("change", async () => {
    const [file] = backupFile.files;
    backupFile.value = "";
    if (!file) return;
    const selection = ++backupSelection;
    let text;
    try {
      text = await file.text();
    } catch {
      if (selection === backupSelection) reportBackup("파일을 읽지 못했어요. 다시 선택해 주세요.");
      return;
    }
    if (selection !== backupSelection || !document.getElementById("backup-feedback")) return;

    try {
      pendingBackup = parseBackup(text);
    } catch (error) {
      reportBackup(error.message);
      return;
    }

    refreshCollection();
    document.getElementById("backup-filename").textContent = file.name;
    backupError.textContent = "";
    updateBackupSummary();
    backupDialog.showModal();
  });

  backupDialog.addEventListener("close", () => {
    if (backupDialog.open) return;
    pendingBackup = undefined;
    main.querySelector('[data-backup-action="import"]')?.focus();
  });

  applyBackupButton.addEventListener("click", async () => {
    const selected = pendingBackup;
    if (!selected || applyingBackup) return;
    applyingBackup = true;
    backupError.textContent = "";
    updateBackupSummary();
    try {
      await withCollectionLock(() => {
        if (!backupDialog.open || pendingBackup !== selected) return;
        refreshCollection();
        const changes = backupChanges();
        if (!changes.length) return;

        const next = new Map(collection);
        for (const [id, state] of changes) next.set(id, state);
        if (storageAvailable) {
          // Commit one complete restore before item changes begin using its own keys.
          const snapshot = {
            id: crypto.getRandomValues(new Uint32Array(4)).join("-"),
            states: Object.fromEntries(next),
          };
          localStorage.setItem(restoredCollectionKey, JSON.stringify(snapshot));
        }

        collection = next;
        backupDialog.close();
        render();
        reportBackup(storageAvailable
          ? `아이템 ${changes.length}개의 수집 기록을 불러왔어요.`
          : `아이템 ${changes.length}개의 수집 기록을 현재 탭에 불러왔어요. 탭을 닫기 전에 백업을 내려받아 주세요.`);
      });
    } catch {
      if (backupDialog.open && pendingBackup === selected) {
        backupError.textContent = "브라우저에 저장하지 못했어요. 기존 기록은 그대로예요.";
      }
    } finally {
      applyingBackup = false;
      if (backupDialog.open) updateBackupSummary();
    }
  });

  window.addEventListener("hashchange", () => {
    backupSelection++;
    if (backupDialog.open) backupDialog.close();
    render({ focus: true });
  });
  window.addEventListener("storage", (event) => {
    const { key } = event;
    if (!storageAvailable || (key !== null && key !== legacyCollectionKey && key !== restoredCollectionKey &&
      !key.startsWith(itemStatePrefix) && !key.startsWith(restoredStatePrefix))) return;
    refreshCollection();
    render({ collectionAction: document.activeElement?.dataset.collectionAction });
    if (backupDialog.open) updateBackupSummary();
  });
  render();
})();
