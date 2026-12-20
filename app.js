(() => {
  'use strict';

  const STORAGE_PRODUCTS = 'zoomir_orsk_v2_products';
  const STORAGE_CART = 'zoomir_orsk_v2_cart';

  const STATUS_MAP = {
    instock: { label: 'В наличии', cls: '' },
    soon: { label: 'Скоро в продаже', cls: 'is-soon' },
    order: { label: 'Под заказ', cls: 'is-order' },
    out: { label: 'Нет в наличии', cls: 'is-out' }
  };

  // Fallback used only if opened directly via file:// without HTTP server
  const FALLBACK_SITE = {
    brand: {
      name: 'ЗООМИР',
      city: 'Орск',
      address: 'пр. Ленина, 93',
      addressDetail: 'г. Орск, пр. Ленина, 93, 1-й этаж, Новый город',
      hours: 'Ежедневно, 10:00–19:00',
      phoneMain: '+7 (905) 898-47-47',
      phoneMainHref: 'tel:+79058984747',
      phonesExtra: [
        { label: '+7 (905) 899-47-47', href: 'tel:+79058994747' },
        { label: '+7 (3537) 27-14-26', href: 'tel:+73537271426' }
      ],
      email: 'Zoomir-orsk@mail.ru',
      vkGroup: 'https://vk.com/zoomirorsk56',
      vkChat: 'https://vk.me/zoomirorsk56',
      vkHoursTopic: 'https://vk.ru/topic-211515452_68333353',
      yandexMaps: 'https://yandex.ru/maps/?text=%D0%9E%D1%80%D1%81%D0%BA,%20%D0%BF%D1%80%D0%BE%D1%81%D0%BF%D0%B5%D0%BA%D1%82%20%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0,%2093',
      twoGis: 'https://2gis.ru/orsk/search/%D0%97%D0%BE%D0%BE%D0%BC%D0%B8%D1%80%20%D0%9B%D0%B5%D0%BD%D0%B8%D0%BD%D0%B0%2093',
      promoText: 'Скидка 10% на первый заказ за подписку на группу ВКонтакте'
    },
    hero: {
      title: 'Аквариумы, ручные птицы и экзоты в Орске',
      lead: 'Бесшовные аквариумы, гуппи по 150 ₽, попугаи собственного разведения, корма и фитолампы. Собираем заказ за минуту — забираете на пр. Ленина, 93.',
      primaryCta: 'Перейти к витрине',
      secondaryCta: 'Написать в ВК'
    },
    sets: [
      { id: 'set-aqua', title: 'Старт для первого аквариума', note: 'Аквариум с тумбой, фон, растения и гуппи', items: ['aquarium-set', 'backgrounds', 'plants-decor', 'guppy'] },
      { id: 'set-bird', title: 'Пернатый друг домой', note: 'Ручная корелла и подбор корма на месте', items: ['corella', 'exotic-care'] },
      { id: 'set-decor', title: 'Обновить подводный пейзаж', note: 'Грот «Крепость» (3 500 ₽), новый фон и зелень', items: ['grot-krepost', 'backgrounds', 'plants-decor'] }
    ],
    about: {
      title: 'Лично подберём питомца и оборудование под ваш дом',
      intro: 'В «Зоомире» на пр. Ленина, 93 не продают вслепую: подскажем, какие рыбки уживаются в одном аквариуме, подберём свет и покажем, как приручить птенца с первого дня.',
      facts: [
        { label: 'Руководитель в зале', text: 'Инна Александровна Черноземова лично консультирует по подбору питомца, запуску аквариума и кормлению.' },
        { label: 'Собственное разведение', text: 'Молодые кореллы и волнистые попугайчики уже едят сами, привыкли к рукам и готовы к переезду.' },
        { label: 'Вода и джунгли', text: 'Бесшовные объёмные аквариумы, свежие фоны, гроты, фитолампы, премиальные корма и экзотические питомцы.' }
      ]
    },
    adminPin: '5656'
  };

  const FALLBACK_CATALOG = {
    categories: [
      { id: 'all', label: 'Все' },
      { id: 'fish', label: 'Рыбки и амфибии' },
      { id: 'birds', label: 'Попугаи и птицы' },
      { id: 'aqua', label: 'Аквариумы и декор' },
      { id: 'exotic', label: 'Кролики и экзоты' },
      { id: 'care', label: 'Корма и свет' }
    ],
    products: [
      { id: 'guppy', title: 'Гуппи — десятки окрасов', category: 'fish', price: 150, status: 'instock', img: 'assets/img/guppy.jpg', variants: ['1 рыбка', 'Стайка 5 шт', 'Стайка 10 шт'], desc: 'Живые яркие гуппи с разными узорами хвостов. Неприхотливы, хорошо подходят для первого домашнего аквариума.' },
      { id: 'grot-krepost', title: 'Грот «Крепость» для аквариума', category: 'aqua', price: 3500, status: 'instock', img: 'assets/img/decor-grot.jpg', variants: ['Как на витрине'], desc: 'Крупный замок-грот с башнями и сквозными проёмами-укрытиями. Безопасен для воды и рыбок.' },
      { id: 'corella', title: 'Кореллы собственного разведения', category: 'birds', price: 0, status: 'instock', img: 'assets/img/corella.jpg', variants: ['С розовыми щёчками', 'Белолицая без щёчек'], desc: 'Молодые ручные птенцы: едят самостоятельно, спокойные и контактные. Расскажем всё по клетке и приручению.' },
      { id: 'aquarium-set', title: 'Бесшовные и объёмные аквариумы', category: 'aqua', price: 0, status: 'instock', img: 'assets/img/decor-ny.jpg', variants: ['Компактный до 60 л', 'Средний 80–120 л', 'Панорамный 150+ л'], desc: 'Аквариумы с тумбами в наличии на пр. Ленина, 93. Сразу подберём фильтр, грелку, свет и грунт.' },
      { id: 'goldfish', title: 'Золотые рыбки', category: 'fish', price: 0, status: 'instock', img: 'assets/img/goldfish.jpg', variants: ['Подбор по окрасу', 'Пара'], desc: 'Здоровые, активные золотые рыбки разных оттенков. Подскажем нужный объём воды и совместимых соседей.' },
      { id: 'frogs', title: 'Шпорцевые лягушки', category: 'fish', price: 0, status: 'instock', img: 'assets/img/frogs.jpg', variants: ['1 шт', 'Пара'], desc: 'Подвижные водные лягушки — простые в уходе и интересные в наблюдении. Корм и памятку по содержанию подберём в зале.' },
      { id: 'parrots-mix', title: 'Розеллы, неразлучники, амадины, горные', category: 'birds', price: 0, status: 'instock', img: 'assets/img/parrots.jpg', variants: ['Розелла', 'Неразлучник', 'Амадина', 'Горный / краснокрылый'], desc: 'Большой выбор пернатых в магазине — подберём птицу по характеру, громкости и вашему опыту.' },
      { id: 'budgies', title: 'Волнистые попугайчики', category: 'birds', price: 0, status: 'instock', img: 'assets/img/budgies.jpg', variants: ['Ручной птенец'], desc: 'Молоденькие волнистики разных окрасов — растут в руках, быстро осваиваются дома.' },
      { id: 'backgrounds', title: 'Фоны для аквариума', category: 'aqua', price: 0, status: 'instock', img: 'assets/img/bg-aqua1.jpg', variants: ['Корни и лес', 'Подводный туман', 'Отрез под ваш размер'], desc: 'Свежее поступление фонов для задней стенки — добавляют глубину и собирают аквариум в цельную картину.' },
      { id: 'plants-decor', title: 'Искусственные растения для аквариума', category: 'aqua', price: 0, status: 'instock', img: 'assets/img/plants.jpg', variants: ['Высокое растение', 'Куст с цветами', 'Сезонный декор'], desc: 'Мягкие формы на тяжёлом основании из гальки — держатся в грунте без всплытия и не травмируют плавники.' },
      { id: 'rabbits', title: 'Декоративные крольчата', category: 'exotic', price: 0, status: 'soon', img: 'assets/img/rabbits.jpg', variants: ['Предварительная запись'], desc: 'Малыши подрастают и скоро появятся в зале. Можно добавить в заявку, чтобы мы написали первыми.' },
      { id: 'exotic-care', title: 'Премиальные корма, фитолампы и экзоты', category: 'care', price: 0, status: 'order', img: 'assets/img/feed-parrot.jpg', variants: ['Премиальный корм', 'Фитолампа', 'Игуана / хамелеон'], desc: 'Корма для рыб, птиц и грызунов, фитолампы для живой зелени и консультация по содержанию экзотических животных.' }
    ]
  };

  const state = {
    site: FALLBACK_SITE,
    categories: FALLBACK_CATALOG.categories,
    baseProducts: FALLBACK_CATALOG.products,
    products: [],
    cart: [],
    activeCat: 'all',
    search: '',
    stockOnly: false,
    variants: {},
    promo: false,
    customer: {
      name: '',
      phone: '',
      pickup: 'Самовывоз (г. Орск, пр. Ленина, 93)',
      comment: ''
    },
    adminOpen: false,
    adminUnlocked: false,
    adminPinEntry: '',
    adminTab: 'list'
  };

  // --- UTILS ---
  function esc(v) {
    return String(v ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function rub(n) {
    return new Intl.NumberFormat('ru-RU').format(Math.round(n)) + ' ₽';
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 3600);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (_) {}
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      const ok = document.execCommand('copy');
      document.body.removeChild(ta);
      return ok;
    } catch (_) {
      return false;
    }
  }

  async function sendToVK(message, openChat = true) {
    const copied = await copyText(message);
    if (openChat) {
      showToast(
        copied
          ? 'Текст заявки скопирован — вставьте его в открывшийся чат ВК'
          : 'Открываем диалог магазина «ЗООМИР» во ВКонтакте'
      );
      window.open(state.site.brand.vkChat, '_blank', 'noopener,noreferrer');
    } else {
      showToast(copied ? 'Текст скопирован в буфер обмена' : 'Не удалось скопировать');
    }
  }

  function saveProducts() {
    try {
      localStorage.setItem(STORAGE_PRODUCTS, JSON.stringify(state.products));
    } catch (_) {
      showToast('Не удалось сохранить в память браузера (уменьшите размер фото)');
    }
  }

  function loadStoredProducts(defaults) {
    try {
      const raw = localStorage.getItem(STORAGE_PRODUCTS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    return defaults.map((p) => ({ ...p, variants: [...(p.variants || [])] }));
  }

  function saveCart() {
    try {
      localStorage.setItem(STORAGE_CART, JSON.stringify(state.cart));
    } catch (_) {}
  }

  function loadCart() {
    try {
      const raw = localStorage.getItem(STORAGE_CART);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch (_) {}
    return [];
  }

  function catLabel(catId) {
    return (state.categories.find((c) => c.id === catId) || { label: 'Витрина' }).label;
  }

  function selectedVariant(p) {
    if (!p.variants || p.variants.length === 0) return '';
    return state.variants[p.id] || p.variants[0];
  }

  function cartQtyForProduct(productId) {
    return state.cart
      .filter((c) => c.productId === productId)
      .reduce((sum, c) => sum + c.qty, 0);
  }

  // --- POPULATE SITE CONTENT FROM JSON ---
  function renderSiteCopy() {
    const { brand, hero, sets, about } = state.site;

    const ledger = document.getElementById('heroLedger');
    if (ledger) {
      ledger.innerHTML = `
        <span>г. ${esc(brand.city)}, ${esc(brand.address)}</span>
        <span>${esc(brand.hours)}</span>
        <a href="${esc(brand.phoneMainHref)}">${esc(brand.phoneMain)}</a>
      `;
    }

    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };
    setText('heroTitle', hero.title);
    setText('heroLead', hero.lead);
    setText('heroPromoText', brand.promoText);
    setText('aboutTitle', about.title);
    setText('aboutIntro', about.intro);
    setText('menuPhone', brand.phoneMain);
    setText('menuAddress', `г. ${brand.city}, ${brand.address} · ${brand.hours.toLowerCase()}`);

    const menuPhone = document.getElementById('menuPhone');
    if (menuPhone) menuPhone.href = brand.phoneMainHref;
    const menuVk = document.getElementById('menuVkLink');
    if (menuVk) menuVk.href = brand.vkChat;
    const heroSec = document.getElementById('heroSecondaryCta');
    if (heroSec) heroSec.href = brand.vkChat;
    const footerVk = document.getElementById('footerVk');
    if (footerVk) footerVk.href = brand.vkGroup;
    const heroPhoto = document.getElementById('heroPhoto');
    if (heroPhoto && brand.heroPhoto) {
      heroPhoto.src = brand.heroPhoto;
      if (brand.heroPhotoAlt) heroPhoto.alt = brand.heroPhotoAlt;
    }

    // Starter sets
    const setsList = document.getElementById('setsList');
    if (setsList && Array.isArray(sets)) {
      setsList.innerHTML = sets
        .map(
          (s) => `
          <button type="button" class="set-row" data-apply-set="${esc(s.id)}">
            <span>
              <span class="set-row-title">${esc(s.title)}</span>
              <span class="set-row-note">${esc(s.note)}</span>
            </span>
            <span class="set-row-plus" aria-hidden="true">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 2.5v9M2.5 7h9" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              </svg>
            </span>
          </button>
        `
        )
        .join('');
    }

    // Salon ledger
    const aboutLedger = document.getElementById('aboutLedger');
    if (aboutLedger && Array.isArray(about.facts)) {
      aboutLedger.innerHTML = about.facts
        .map(
          (f) => `
          <div class="salon-ledger-row">
            <dt>${esc(f.label)}</dt>
            <dd>${esc(f.text)}</dd>
          </div>
        `
        )
        .join('');
    }

    // Contacts ledger
    const contactsLedger = document.getElementById('contactsLedger');
    if (contactsLedger) {
      const extraPhones = (brand.phonesExtra || [])
        .map((p) => `<a href="${esc(p.href)}" class="muted">${esc(p.label)}</a>`)
        .join('');

      contactsLedger.innerHTML = `
        <div class="info-row">
          <dt>Адрес</dt>
          <dd>${esc(brand.addressDetail)}</dd>
        </div>
        <div class="info-row">
          <dt>Режим работы</dt>
          <dd>${esc(brand.hours)}</dd>
        </div>
        <div class="info-row">
          <dt>Телефоны</dt>
          <dd>
            <a href="${esc(brand.phoneMainHref)}"><strong>${esc(brand.phoneMain)}</strong></a>
            ${extraPhones}
          </dd>
        </div>
        <div class="info-row">
          <dt>Почта и ВК</dt>
          <dd>
            <a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a>
            <a href="${esc(brand.vkGroup)}" target="_blank" rel="noopener noreferrer">vk.com/zoomirorsk56</a>
          </dd>
        </div>
      `;
    }

    const mapLinks = document.getElementById('mapLinks');
    if (mapLinks) {
      mapLinks.innerHTML = `
        <a href="${esc(brand.yandexMaps)}" target="_blank" rel="noopener noreferrer" class="btn btn-line">Открыть на Яндекс Картах</a>
        <a href="${esc(brand.twoGis)}" target="_blank" rel="noopener noreferrer" class="btn btn-line">Открыть в 2ГИС</a>
        <a href="${esc(brand.vkChat)}" target="_blank" rel="noopener noreferrer" class="btn btn-accent">Написать в ВК</a>
      `;
    }
  }

  // --- CATALOG RENDER ---
  function renderTabs() {
    const el = document.getElementById('catTabs');
    if (!el) return;
    el.innerHTML = state.categories
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? state.products.length
            : state.products.filter((p) => p.category === cat.id).length;
        const active = state.activeCat === cat.id;
        return `
          <button
            type="button"
            class="cat-tab${active ? ' is-active' : ''}"
            role="tab"
            aria-selected="${active ? 'true' : 'false'}"
            data-cat="${esc(cat.id)}"
          >
            <span>${esc(cat.label)}</span>
            <span class="cat-tab-num">${count}</span>
          </button>
        `;
      })
      .join('');
  }

  function filteredProducts() {
    const q = state.search.trim().toLowerCase();
    return state.products.filter((p) => {
      if (state.activeCat !== 'all' && p.category !== state.activeCat) return false;
      if (state.stockOnly && p.status !== 'instock') return false;
      if (q) {
        const hay = `${p.title} ${p.desc} ${catLabel(p.category)} ${(p.variants || []).join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderCatalog() {
    renderTabs();
    const grid = document.getElementById('catalogGrid');
    const empty = document.getElementById('emptyState');
    if (!grid) return;

    const list = filteredProducts();
    if (list.length === 0) {
      grid.innerHTML = '';
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    grid.innerHTML = list
      .map((p, idx) => {
        const st = STATUS_MAP[p.status] || STATUS_MAP.instock;
        const activeVar = selectedVariant(p);
        const qtyInCart = cartQtyForProduct(p.id);
        const isOut = p.status === 'out';
        const loadAttr = idx < 6 ? 'eager' : 'lazy';

        const priceHtml =
          p.price > 0
            ? `<span class="item-price">${rub(p.price)}</span>`
            : `<span class="item-price is-ask">По прайсу в ВК</span>`;

        const varsHtml =
          p.variants && p.variants.length > 1
            ? `<div class="variants">
                ${p.variants
                  .map(
                    (v) => `
                  <button
                    type="button"
                    class="var-btn${v === activeVar ? ' is-active' : ''}"
                    data-pick-var="${esc(p.id)}"
                    data-val="${esc(v)}"
                  >${esc(v)}</button>`
                  )
                  .join('')}
              </div>`
            : '';

        const btnText = isOut
          ? 'Нет в наличии'
          : qtyInCart > 0
          ? `В заказе · ${qtyInCart}`
          : p.status === 'soon'
          ? 'В бронь'
          : '+ В заказ';

        return `
          <article class="item is-entering" style="--stagger:${Math.min(idx, 8) * 38}ms">
            <div class="item-top">
              <div class="item-media" data-open-product="${esc(p.id)}">
                <img src="${esc(p.img)}" alt="${esc(p.title)}" loading="${loadAttr}">
              </div>
              <div class="item-meta">
                <span>${esc(catLabel(p.category))}</span>
                <span class="status-txt ${st.cls}">${esc(st.label)}</span>
              </div>
              <h3 class="item-title" data-open-product="${esc(p.id)}">${esc(p.title)}</h3>
              <p class="item-desc">${esc(p.desc)}</p>
              ${varsHtml}
            </div>
            <div class="item-foot">
              ${priceHtml}
              <button
                type="button"
                class="add-btn${qtyInCart > 0 ? ' is-added' : ''}"
                data-add-item="${esc(p.id)}"
                ${isOut ? 'disabled' : ''}
              >
                ${btnText}
              </button>
            </div>
          </article>
        `;
      })
      .join('');
  }

  // --- ORDER / CART ---
  function computeTotals() {
    let pricedSum = 0;
    let askCount = 0;
    let totalQty = 0;
    const resolved = [];

    for (const c of state.cart) {
      const p = state.products.find((item) => item.id === c.productId);
      if (!p) continue;
      totalQty += c.qty;
      if (p.price > 0) pricedSum += p.price * c.qty;
      else askCount += c.qty;
      resolved.push({ ...c, product: p });
    }

    const discount = state.promo ? Math.round(pricedSum * 0.1) : 0;
    const finalSum = Math.max(0, pricedSum - discount);
    return { resolved, pricedSum, discount, finalSum, askCount, totalQty };
  }

  function syncDockAndBadge() {
    const { totalQty, finalSum, askCount } = computeTotals();
    const badge = document.getElementById('headerCartCount');
    if (badge) badge.textContent = String(totalQty);

    const dock = document.getElementById('orderDock');
    const summary = document.getElementById('orderDockSummary');
    if (!dock || !summary) return;

    if (totalQty === 0) {
      dock.classList.remove('is-visible');
      dock.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('has-dock');
      return;
    }

    dock.classList.add('is-visible');
    dock.setAttribute('aria-hidden', 'false');
    document.body.classList.add('has-dock');
    const parts = [`Позиций: ${totalQty}`];
    if (finalSum > 0) parts.push(`<strong>${rub(finalSum)}</strong>`);
    if (askCount > 0) parts.push(`<span>+ ${askCount} по прайсу</span>`);
    summary.innerHTML = parts.join(' · ');
  }

  function addItem(productId, forcedVar, silent = false) {
    const p = state.products.find((item) => item.id === productId);
    if (!p || p.status === 'out') return;
    const variant = forcedVar !== undefined ? forcedVar : selectedVariant(p);
    const key = `${p.id}::${variant}`;
    const existing = state.cart.find((c) => c.key === key);
    if (existing) existing.qty += 1;
    else state.cart.push({ key, productId: p.id, variant, qty: 1 });

    saveCart();
    syncDockAndBadge();
    renderCatalog();
    const badge = document.getElementById('headerCartCount');
    if (badge) {
      badge.classList.remove('is-pop');
      void badge.offsetWidth;
      badge.classList.add('is-pop');
    }
    if (!silent) showToast(`Добавлено: ${p.title}`);
  }

  function applyStarterSet(setId) {
    const found = (state.site.sets || []).find((s) => s.id === setId);
    if (!found) return;
    found.items.forEach((pid) => addItem(pid, undefined, true));
    showToast(`Набор «${found.title}» добавлен в заказ`);
    setCartOpen(true);
  }

  function changeQty(key, delta) {
    const idx = state.cart.findIndex((c) => c.key === key);
    if (idx === -1) return;
    state.cart[idx].qty += delta;
    if (state.cart[idx].qty <= 0) state.cart.splice(idx, 1);
    saveCart();
    syncDockAndBadge();
    renderCatalog();
    renderCart();
  }

  function buildOrderText() {
    const { resolved, pricedSum, discount, finalSum, askCount } = computeTotals();
    const lines = ['Здравствуйте! Собрал(а) заказ на сайте «ЗООМИР Орск»:'];

    resolved.forEach((entry, i) => {
      const v = entry.variant ? ` (${entry.variant})` : '';
      const pr = entry.product.price > 0 ? rub(entry.product.price * entry.qty) : 'по прайсу';
      lines.push(`${i + 1}. ${entry.product.title}${v} × ${entry.qty} — ${pr}`);
    });

    if (pricedSum > 0) {
      if (state.promo && discount > 0) {
        lines.push(`Скидка 10% (подписчик ВК): −${rub(discount)}`);
        lines.push(`Итого по позициям с ценой: ${rub(finalSum)}`);
      } else {
        lines.push(`Позиции с ценой: ${rub(pricedSum)}`);
      }
    }
    if (askCount > 0) lines.push(`Позиций на уточнение цены: ${askCount} шт.`);
    if (state.promo && pricedSum === 0) lines.push('Подписчик группы ВК (прошу скидку 10% на первый заказ)');

    lines.push(`Получение: ${state.customer.pickup}`);
    if (state.customer.name.trim()) lines.push(`Имя: ${state.customer.name.trim()}`);
    if (state.customer.phone.trim()) lines.push(`Телефон: ${state.customer.phone.trim()}`);
    if (state.customer.comment.trim()) lines.push(`Комментарий: ${state.customer.comment.trim()}`);
    return lines.join('\n');
  }

  function renderCart() {
    const el = document.getElementById('cartBody');
    if (!el) return;
    const { resolved, pricedSum, discount, finalSum, askCount } = computeTotals();

    if (resolved.length === 0) {
      el.innerHTML = `
        <div class="cart-empty">
          <p>В заказе пока ничего нет.</p>
          <p class="muted">Добавьте нужные позиции из витрины или выберите готовый набор.</p>
          <button type="button" class="btn btn-line" data-close-cart>Вернуться к витрине</button>
        </div>
      `;
      return;
    }

    el.innerHTML = `
      <div class="cart-list">
        ${resolved
          .map((item) => {
            const sumTxt =
              item.product.price > 0 ? rub(item.product.price * item.qty) : 'По прайсу';
            return `
              <div class="cart-row">
                <img src="${esc(item.product.img)}" alt="${esc(item.product.title)}">
                <div class="cart-row-main">
                  <div class="cart-row-title">${esc(item.product.title)}</div>
                  ${item.variant ? `<div class="cart-row-var">${esc(item.variant)}</div>` : ''}
                  <div class="cart-row-bottom">
                    <div class="stepper">
                      <button type="button" data-dec="${esc(item.key)}" aria-label="Уменьшить">−</button>
                      <span>${item.qty}</span>
                      <button type="button" data-inc="${esc(item.key)}" aria-label="Увеличить">+</button>
                    </div>
                    <span class="tabular">${sumTxt}</span>
                  </div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <label class="stock-toggle">
        <input type="checkbox" id="promoToggle" ${state.promo ? 'checked' : ''}>
        <span>Подписан(а) на ВК — скидка 10% на первый заказ</span>
      </label>

      <div class="cart-totals">
        ${pricedSum > 0 ? `<div class="total-line"><span>Позиции с ценой</span><strong>${rub(pricedSum)}</strong></div>` : ''}
        ${discount > 0 ? `<div class="total-line"><span>Скидка 10% (ВК)</span><strong>−${rub(discount)}</strong></div>` : ''}
        ${pricedSum > 0 ? `<div class="total-line"><span>К оплате</span><strong>${rub(finalSum)}</strong></div>` : ''}
        ${askCount > 0 ? `<div class="muted">Ещё ${askCount} поз. — точную цену назовём в чате ВК</div>` : ''}
      </div>

      <form id="orderForm" class="form-stack" novalidate>
        <div class="field">
          <label for="oName">Ваше имя</label>
          <input id="oName" type="text" placeholder="Как к вам обращаться" value="${esc(state.customer.name)}">
        </div>
        <div class="field">
          <label for="oPhone">Телефон</label>
          <input id="oPhone" type="tel" placeholder="+7 (___) ___-__-__" value="${esc(state.customer.phone)}">
        </div>
        <div class="field">
          <label for="oPickup">Получение</label>
          <select id="oPickup">
            <option value="Самовывоз (г. Орск, пр. Ленина, 93)" ${state.customer.pickup.includes('Самовывоз') ? 'selected' : ''}>Самовывоз — пр. Ленина, 93</option>
            <option value="Уточнить доставку по Орску" ${state.customer.pickup.includes('доставку') ? 'selected' : ''}>Уточнить доставку по Орску</option>
          </select>
        </div>
        <div class="field">
          <label for="oComment">Комментарий</label>
          <input id="oComment" type="text" placeholder="Например: зайду сегодня к 17:00" value="${esc(state.customer.comment)}">
        </div>

        <div class="preview-box" id="orderPreview">${esc(buildOrderText())}</div>

        <button type="submit" class="btn btn-accent btn-full">Отправить заказ во ВКонтакте</button>
        <button type="button" class="btn btn-line btn-full" id="copyOrderBtn">Скопировать текст заказа</button>
      </form>
    `;

    document.getElementById('promoToggle')?.addEventListener('change', (e) => {
      state.promo = e.target.checked;
      syncDockAndBadge();
      renderCart();
    });

    const syncField = (id, key) => {
      document.getElementById(id)?.addEventListener('input', (e) => {
        state.customer[key] = e.target.value;
        const prev = document.getElementById('orderPreview');
        if (prev) prev.textContent = buildOrderText();
      });
    };
    syncField('oName', 'name');
    syncField('oPhone', 'phone');
    syncField('oPickup', 'pickup');
    syncField('oComment', 'comment');

    document.getElementById('orderForm')?.addEventListener('submit', (e) => {
      e.preventDefault();
      sendToVK(buildOrderText(), true);
    });

    document.getElementById('copyOrderBtn')?.addEventListener('click', () => {
      sendToVK(buildOrderText(), false);
    });
  }

  // --- SHEETS & MODALS ---
  const menuSheet = document.getElementById('menuSheet');
  const openMenuBtn = document.getElementById('openMenuBtn');
  const cartSheet = document.getElementById('cartSheet');
  const productModal = document.getElementById('productModal');
  const adminModal = document.getElementById('adminModal');

  function updateScrollLock() {
    const anyOpen =
      menuSheet?.classList.contains('is-open') ||
      cartSheet?.classList.contains('is-open') ||
      productModal?.classList.contains('is-open') ||
      adminModal?.classList.contains('is-open');
    document.body.classList.toggle('is-locked', Boolean(anyOpen));
  }

  function setMenuOpen(open) {
    if (!menuSheet) return;
    menuSheet.classList.toggle('is-open', open);
    menuSheet.setAttribute('aria-hidden', open ? 'false' : 'true');
    openMenuBtn?.setAttribute('aria-expanded', open ? 'true' : 'false');
    updateScrollLock();
  }

  function setCartOpen(open) {
    if (!cartSheet) return;
    if (open) renderCart();
    cartSheet.classList.toggle('is-open', open);
    cartSheet.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.classList.toggle('is-cart-open', open);
    updateScrollLock();
  }

  function openProductModal(productId) {
    const p = state.products.find((item) => item.id === productId);
    const body = document.getElementById('productModalBody');
    if (!p || !productModal || !body) return;

    const st = STATUS_MAP[p.status] || STATUS_MAP.instock;
    let chosen = selectedVariant(p);
    const isOut = p.status === 'out';

    body.innerHTML = `
      <img class="pm-img" src="${esc(p.img)}" alt="${esc(p.title)}">
      <div class="pm-body">
        <div class="item-meta">
          <span>${esc(catLabel(p.category))}</span>
          <span class="status-txt ${st.cls}">${esc(st.label)}</span>
        </div>
        <h3 id="pmTitle">${esc(p.title)}</h3>
        <p class="item-desc">${esc(p.desc)}</p>
        ${
          p.variants && p.variants.length > 0
            ? `<div class="variants">
                ${p.variants
                  .map(
                    (v) => `<button type="button" class="var-btn${v === chosen ? ' is-active' : ''}" data-pm-var="${esc(v)}">${esc(v)}</button>`
                  )
                  .join('')}
              </div>`
            : ''
        }
        <div class="item-foot">
          ${p.price > 0 ? `<span class="item-price">${rub(p.price)}</span>` : `<span class="item-price is-ask">По прайсу в ВК</span>`}
          <button type="button" class="btn btn-accent" id="pmAddBtn" ${isOut ? 'disabled' : ''}>
            ${isOut ? 'Нет в наличии' : 'Добавить в заказ'}
          </button>
        </div>
      </div>
    `;

    body.querySelectorAll('[data-pm-var]').forEach((btn) => {
      btn.addEventListener('click', () => {
        chosen = btn.dataset.pmVar;
        state.variants[p.id] = chosen;
        body.querySelectorAll('[data-pm-var]').forEach((b) => b.classList.toggle('is-active', b === btn));
        renderCatalog();
      });
    });

    document.getElementById('pmAddBtn')?.addEventListener('click', () => {
      addItem(p.id, chosen);
      closeProductModal();
    });

    productModal.classList.add('is-open');
    productModal.setAttribute('aria-hidden', 'false');
    updateScrollLock();
  }

  function closeProductModal() {
    if (!productModal) return;
    productModal.classList.remove('is-open');
    productModal.setAttribute('aria-hidden', 'true');
    updateScrollLock();
  }

  // --- MOBILE PIN ADMIN ---
  function compressPhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('read'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('img'));
        img.onload = () => {
          const max = 680;
          let { width: w, height: h } = img;
          if (w > max || h > max) {
            if (w >= h) {
              h = Math.round((h * max) / w);
              w = max;
            } else {
              w = Math.round((w * max) / h);
              h = max;
            }
          }
          const c = document.createElement('canvas');
          c.width = w;
          c.height = h;
          c.getContext('2d').drawImage(img, 0, 0, w, h);
          resolve(c.toDataURL('image/jpeg', 0.8));
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  function exportCatalogJson() {
    const payload = JSON.stringify({ categories: state.categories, products: state.products }, null, 2);
    const blob = new Blob([payload], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'catalog.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast('Файл catalog.json скачан');
  }

  function enterPinDigit(d) {
    if (state.adminPinEntry.length >= 4) return;
    state.adminPinEntry += d;
    renderAdmin();
    if (state.adminPinEntry.length === 4) {
      if (state.adminPinEntry === (state.site.adminPin || '5656')) {
        state.adminUnlocked = true;
        state.adminPinEntry = '';
        showToast('Доступ к управлению витриной открыт');
        renderAdmin();
      } else {
        document.getElementById('pinDots')?.classList.add('is-err');
        showToast('Неверный PIN-код (демо: 5656)');
        setTimeout(() => {
          state.adminPinEntry = '';
          renderAdmin();
        }, 500);
      }
    }
  }

  function openAdminModal() {
    if (!adminModal) return;
    state.adminPinEntry = '';
    renderAdmin();
    adminModal.classList.add('is-open');
    adminModal.setAttribute('aria-hidden', 'false');
    updateScrollLock();
    setTimeout(() => {
      adminModal.querySelector('.pin-key, .admin-tab')?.focus();
    }, 80);
  }

  function closeAdminModal() {
    if (!adminModal) return;
    adminModal.classList.remove('is-open');
    adminModal.setAttribute('aria-hidden', 'true');
    updateScrollLock();
  }

  function renderAdmin() {
    const body = document.getElementById('adminBody');
    if (!body) return;

    if (!state.adminUnlocked) {
      const len = state.adminPinEntry.length;
      body.innerHTML = `
        <div class="pin-wrap">
          <p class="pin-note">Введите PIN-код владельца, чтобы менять цены, наличие и фото прямо с телефона. Демо-код: <strong>${esc(state.site.adminPin || '5656')}</strong></p>
          <div class="pin-dots" id="pinDots">
            ${[0, 1, 2, 3].map((i) => `<span class="pin-dot${i < len ? ' is-on' : ''}"></span>`).join('')}
          </div>
          <div class="pin-grid">
            ${['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((d) => `<button type="button" class="pin-key" data-pin="${d}">${d}</button>`).join('')}
            <button type="button" class="pin-key pin-key-txt" data-pin-clear>Сброс</button>
            <button type="button" class="pin-key" data-pin="0">0</button>
            <button type="button" class="pin-key pin-key-txt" data-pin-back>←</button>
          </div>
        </div>
      `;
      return;
    }

    const tabs = `
      <div class="admin-tabs">
        <button type="button" class="admin-tab${state.adminTab === 'list' ? ' is-active' : ''}" data-admin-tab="list">Цены и наличие (${state.products.length})</button>
        <button type="button" class="admin-tab${state.adminTab === 'add' ? ' is-active' : ''}" data-admin-tab="add">Добавить позицию</button>
      </div>
    `;

    if (state.adminTab === 'list') {
      body.innerHTML = `
        ${tabs}
        <p class="muted" style="font-size:13px;margin-bottom:12px">Поставьте цену в рублях (0 = «По прайсу в ВК») или смените статус — витрина обновится сразу.</p>
        <div class="admin-rows">
          ${state.products
            .map(
              (p) => `
              <div class="admin-row">
                <div class="admin-row-top">
                  <img src="${esc(p.img)}" alt="">
                  <div class="admin-row-name">${esc(p.title)}</div>
                </div>
                <div class="admin-row-inputs">
                  <input type="number" min="0" step="10" value="${p.price}" data-a-price="${esc(p.id)}" aria-label="Цена ₽">
                  <select data-a-status="${esc(p.id)}" aria-label="Статус">
                    <option value="instock" ${p.status === 'instock' ? 'selected' : ''}>В наличии</option>
                    <option value="soon" ${p.status === 'soon' ? 'selected' : ''}>Скоро в продаже</option>
                    <option value="order" ${p.status === 'order' ? 'selected' : ''}>Под заказ</option>
                    <option value="out" ${p.status === 'out' ? 'selected' : ''}>Нет в наличии</option>
                  </select>
                  <button type="button" class="btn btn-danger" data-a-del="${esc(p.id)}">Удалить</button>
                </div>
              </div>
            `
            )
            .join('')}
        </div>
        <div class="admin-foot">
          <button type="button" class="btn btn-line" id="exportJsonBtn">Скачать catalog.json</button>
          <button type="button" class="btn btn-line" id="resetCatalogBtn">Сбросить</button>
          <button type="button" class="btn btn-accent" id="logoutAdminBtn">Выйти</button>
        </div>
      `;
    } else {
      body.innerHTML = `
        ${tabs}
        <form id="addProductForm" class="form-stack">
          <div class="field">
            <label for="apTitle">Название</label>
            <input id="apTitle" type="text" placeholder="Например: Аквариум 80 л с подсветкой" required>
          </div>
          <div class="field">
            <label for="apCat">Категория</label>
            <select id="apCat">
              ${state.categories
                .filter((c) => c.id !== 'all')
                .map((c) => `<option value="${esc(c.id)}">${esc(c.label)}</option>`)
                .join('')}
            </select>
          </div>
          <div class="field">
            <label for="apPrice">Цена в рублях (0 = «По прайсу в ВК»)</label>
            <input id="apPrice" type="number" min="0" step="10" value="0">
          </div>
          <div class="field">
            <label for="apStatus">Статус</label>
            <select id="apStatus">
              <option value="instock">В наличии</option>
              <option value="soon">Скоро в продаже</option>
              <option value="order">Под заказ</option>
            </select>
          </div>
          <div class="field">
            <label for="apVars">Варианты через запятую (необязательно)</label>
            <input id="apVars" type="text" placeholder="Например: 500 г, 1 кг">
          </div>
          <div class="field">
            <label for="apDesc">Описание</label>
            <textarea id="apDesc" rows="2" placeholder="Коротко о товаре или питомце"></textarea>
          </div>
          <div class="field">
            <label for="apFile">Фото с телефона или ПК (необязательно)</label>
            <input id="apFile" type="file" accept="image/*">
          </div>
          <button type="submit" class="btn btn-accent btn-full">Добавить на витрину</button>
        </form>
      `;

      document.getElementById('addProductForm')?.addEventListener('submit', async (e) => {
        e.preventDefault();
        const title = document.getElementById('apTitle').value.trim();
        if (!title) {
          showToast('Укажите название позиции');
          return;
        }
        const category = document.getElementById('apCat').value;
        const price = Math.max(0, Math.round(Number(document.getElementById('apPrice').value) || 0));
        const status = document.getElementById('apStatus').value;
        const rawVars = document.getElementById('apVars').value.trim();
        const variants = rawVars ? rawVars.split(',').map((s) => s.trim()).filter(Boolean) : [];
        const desc =
          document.getElementById('apDesc').value.trim() ||
          'В наличии и под заказ на пр. Ленина, 93.';

        let img = 'assets/img/decor-ny.jpg';
        const fileEl = document.getElementById('apFile');
        if (fileEl?.files?.[0]) {
          try {
            img = await compressPhoto(fileEl.files[0]);
          } catch (_) {
            showToast('Фото не прочиталось — подставлен общий кадр зала');
          }
        }

        state.products.unshift({
          id: 'p-' + Date.now(),
          title,
          category,
          price,
          status,
          img,
          variants,
          desc
        });
        saveProducts();
        renderCatalog();
        state.adminTab = 'list';
        renderAdmin();
        showToast(`Добавлено на витрину: ${title}`);
      });
    }
  }

  // --- EVENTS ---
  document.getElementById('openMenuBtn')?.addEventListener('click', () => setMenuOpen(true));
  document.getElementById('openCartBtn')?.addEventListener('click', () => setCartOpen(true));
  document.getElementById('openCartFromDock')?.addEventListener('click', () => setCartOpen(true));
  document.getElementById('openAdminBtn')?.addEventListener('click', openAdminModal);

  document.getElementById('catTabs')?.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-cat]');
    if (!tab) return;
    state.activeCat = tab.dataset.cat;
    renderCatalog();
  });

  document.getElementById('setsList')?.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-apply-set]');
    if (btn) applyStarterSet(btn.dataset.applySet);
  });

  document.getElementById('searchInput')?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderCatalog();
  });

  document.getElementById('stockOnlyToggle')?.addEventListener('change', (e) => {
    state.stockOnly = e.target.checked;
    renderCatalog();
  });

  document.getElementById('resetFiltersBtn')?.addEventListener('click', () => {
    state.activeCat = 'all';
    state.search = '';
    state.stockOnly = false;
    const s = document.getElementById('searchInput');
    const c = document.getElementById('stockOnlyToggle');
    if (s) s.value = '';
    if (c) c.checked = false;
    renderCatalog();
  });

  document.getElementById('catalogGrid')?.addEventListener('click', (e) => {
    const vBtn = e.target.closest('[data-pick-var]');
    if (vBtn) {
      state.variants[vBtn.dataset.pickVar] = vBtn.dataset.val;
      renderCatalog();
      return;
    }
    const addBtn = e.target.closest('[data-add-item]');
    if (addBtn) {
      addItem(addBtn.dataset.addItem);
      return;
    }
    const openBtn = e.target.closest('[data-open-product]');
    if (openBtn) openProductModal(openBtn.dataset.openProduct);
  });

  document.getElementById('cartBody')?.addEventListener('click', (e) => {
    const dec = e.target.closest('[data-dec]');
    if (dec) {
      changeQty(dec.dataset.dec, -1);
      return;
    }
    const inc = e.target.closest('[data-inc]');
    if (inc) changeQty(inc.dataset.inc, 1);
  });

  document.getElementById('adminBody')?.addEventListener('click', (e) => {
    const pin = e.target.closest('[data-pin]');
    if (pin) {
      enterPinDigit(pin.dataset.pin);
      return;
    }
    if (e.target.closest('[data-pin-clear]')) {
      state.adminPinEntry = '';
      renderAdmin();
      return;
    }
    if (e.target.closest('[data-pin-back]')) {
      state.adminPinEntry = state.adminPinEntry.slice(0, -1);
      renderAdmin();
      return;
    }
    const tab = e.target.closest('[data-admin-tab]');
    if (tab) {
      state.adminTab = tab.dataset.adminTab;
      renderAdmin();
      return;
    }
    const del = e.target.closest('[data-a-del]');
    if (del) {
      const id = del.dataset.aDel;
      state.products = state.products.filter((p) => p.id !== id);
      state.cart = state.cart.filter((c) => c.productId !== id);
      saveProducts();
      saveCart();
      syncDockAndBadge();
      renderCatalog();
      renderAdmin();
      showToast('Позиция удалена');
      return;
    }
    if (e.target.closest('#exportJsonBtn')) {
      exportCatalogJson();
      return;
    }
    if (e.target.closest('#resetCatalogBtn')) {
      localStorage.removeItem(STORAGE_PRODUCTS);
      state.products = loadStoredProducts(state.baseProducts);
      renderCatalog();
      renderAdmin();
      showToast('Каталог восстановлен из data/catalog.json');
      return;
    }
    if (e.target.closest('#logoutAdminBtn')) {
      state.adminUnlocked = false;
      state.adminPinEntry = '';
      closeAdminModal();
    }
  });

  document.getElementById('adminBody')?.addEventListener('change', (e) => {
    const pr = e.target.closest('[data-a-price]');
    if (pr) {
      const p = state.products.find((item) => item.id === pr.dataset.aPrice);
      if (p) {
        p.price = Math.max(0, Math.round(Number(pr.value) || 0));
        saveProducts();
        syncDockAndBadge();
        renderCatalog();
        showToast(p.price > 0 ? `Цена обновлена: ${rub(p.price)}` : 'Выставлено: По прайсу в ВК');
      }
      return;
    }
    const st = e.target.closest('[data-a-status]');
    if (st) {
      const p = state.products.find((item) => item.id === st.dataset.aStatus);
      if (p) {
        p.status = st.value;
        saveProducts();
        renderCatalog();
        showToast(`Статус: ${(STATUS_MAP[p.status] || {}).label}`);
      }
    }
  });

  document.getElementById('quickAskForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('askName')?.value.trim() || '';
    const topic = document.getElementById('askTopic')?.value || '';
    const text = document.getElementById('askText')?.value.trim() || '';

    const lines = [
      'Здравствуйте! Вопрос с сайта «ЗООМИР Орск»:',
      `Тема: ${topic}`
    ];
    if (name) lines.push(`Имя: ${name}`);
    if (text) lines.push(`Комментарий: ${text}`);
    sendToVK(lines.join('\n'), true);
  });

  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-menu]')) setMenuOpen(false);
    if (e.target.closest('[data-close-cart]')) setCartOpen(false);
    if (e.target.closest('[data-close-product]')) closeProductModal();
    if (e.target.closest('[data-close-admin]')) closeAdminModal();
    if (e.target.closest('[data-open-admin]')) openAdminModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (adminModal?.classList.contains('is-open')) closeAdminModal();
      if (productModal?.classList.contains('is-open')) closeProductModal();
      if (cartSheet?.classList.contains('is-open')) setCartOpen(false);
      if (menuSheet?.classList.contains('is-open')) setMenuOpen(false);
      return;
    }
    if (adminModal?.classList.contains('is-open') && !state.adminUnlocked) {
      if (/^[0-9]$/.test(e.key)) enterPinDigit(e.key);
      else if (e.key === 'Backspace') {
        state.adminPinEntry = state.adminPinEntry.slice(0, -1);
        renderAdmin();
      }
    }
  });

  // --- BOOTSTRAP FROM JSON ---
  async function init() {
    try {
      const [siteRes, catRes] = await Promise.all([
        fetch('data/site.json'),
        fetch('data/catalog.json')
      ]);
      if (siteRes.ok) state.site = await siteRes.json();
      if (catRes.ok) {
        const catJson = await catRes.json();
        if (Array.isArray(catJson.categories)) state.categories = catJson.categories;
        if (Array.isArray(catJson.products)) state.baseProducts = catJson.products;
      }
    } catch (_) {
      // Fallback already populated for file:// opening
    }

    state.products = loadStoredProducts(state.baseProducts);
    state.cart = loadCart();

    renderSiteCopy();
    renderCatalog();
    syncDockAndBadge();
    initMotion();
  }

  function initMotion() {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const progressEl = document.getElementById('scrollProgress');
    const heroImg = document.getElementById('heroPhoto');

    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const pct = Math.min(1, Math.max(0, scrollTop / maxScroll));
        if (progressEl) {
          progressEl.style.transform = `scaleX(${pct.toFixed(4)})`;
        }
        if (heroImg && !reduced && window.innerWidth > 900 && scrollTop < 720) {
          heroImg.style.transform = `translate3d(0, ${(scrollTop * 0.045).toFixed(1)}px, 0)`;
        }
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const revealTargets = document.querySelectorAll('.sets-strip, .salon-copy, .salon-visuals, .contacts-ledger-col, .ask-col');
    if (reduced || !('IntersectionObserver' in window)) {
      revealTargets.forEach((el) => el.classList.add('is-in'));
      return;
    }
    revealTargets.forEach((el) => el.classList.add('reveal'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );
    revealTargets.forEach((el) => io.observe(el));
  }

  init();
})();
