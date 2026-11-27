/* =====================================================================
   편의점 상품 40개 데이터 (외부 파일 없이 JS 배열 내장)
   항목: name, category, role, store, serving,
         kcal, carb_g, sugar_g, protein_g, fat_g, satfat_g, sodium_mg
   ===================================================================== */
const PRODUCTS = [
  { id: 1, name: "고소한참치마요삼각", category: "삼각김밥", role: "주식", store: "세븐일레븐", serving: "120g", kcal: 265.2, carb_g: 39.0, sugar_g: 2.0, protein_g: 6.0, fat_g: 9.0, satfat_g: 1.0, sodium_mg: 600.0 },
  { id: 2, name: "갈비삼각", category: "삼각김밥", role: "주식", store: "CU", serving: "101g", kcal: 180.8, carb_g: 31.9, sugar_g: 2.4, protein_g: 6.0, fat_g: 3.3, satfat_g: 0.8, sodium_mg: 393.9 },
  { id: 3, name: "김치제육삼각김밥", category: "삼각김밥", role: "주식", store: "CU", serving: "105g", kcal: 170.1, carb_g: 32.7, sugar_g: 1.2, protein_g: 4.9, fat_g: 2.2, satfat_g: 0.4, sodium_mg: 414.8 },
  { id: 4, name: "전주비빔 삼각김밥", category: "삼각김밥", role: "주식", store: "세븐일레븐", serving: "110g", kcal: 224.8, carb_g: 37.0, sugar_g: 7.0, protein_g: 6.0, fat_g: 6.0, satfat_g: 0.8, sodium_mg: 660.1 },
  { id: 5, name: "곱창김참치마요", category: "삼각김밥", role: "주식", store: "CU", serving: "106g", kcal: 190.8, carb_g: 30.2, sugar_g: 0.4, protein_g: 5.7, fat_g: 5.2, satfat_g: 0.8, sodium_mg: 307.4 },
  { id: 6, name: "고추장삼겹삼각", category: "삼각김밥", role: "주식", store: "CU", serving: "103g", kcal: 209.1, carb_g: 29.9, sugar_g: 2.4, protein_g: 5.4, fat_g: 7.6, satfat_g: 2.3, sodium_mg: 477.9 },
  { id: 7, name: "급식대가정석김밥", category: "김밥", role: "주식", store: "CU", serving: "230g", kcal: 328.9, carb_g: 49.7, sugar_g: 2.3, protein_g: 12.5, fat_g: 9.0, satfat_g: 1.8, sodium_mg: 940.7 },
  { id: 8, name: "NEW참치볶음김치김밥", category: "김밥", role: "주식", store: "CU", serving: "252g", kcal: 360.4, carb_g: 59.3, sugar_g: 8.1, protein_g: 15.0, fat_g: 7.0, satfat_g: 1.2, sodium_mg: 1459.1 },
  { id: 9, name: "구운야채치킨김밥", category: "김밥", role: "주식", store: "CU", serving: "232g", kcal: 341.0, carb_g: 58.2, sugar_g: 2.4, protein_g: 11.8, fat_g: 6.8, satfat_g: 2.2, sodium_mg: 696.0 },
  { id: 10, name: "갈비김밥", category: "김밥", role: "주식", store: "CU", serving: "232g", kcal: 373.5, carb_g: 58.2, sugar_g: 8.8, protein_g: 13.7, fat_g: 9.7, satfat_g: 2.0, sodium_mg: 1081.1 },
  { id: 11, name: "남도떡갈비전주식비빔김밥", category: "김밥", role: "주식", store: "세븐일레븐", serving: "225g", kcal: 405.0, carb_g: 56.0, sugar_g: 12.0, protein_g: 11.0, fat_g: 15.0, satfat_g: 4.0, sodium_mg: 1039.5 },
  { id: 12, name: "급식대가정석도시락", category: "도시락", role: "주식", store: "CU", serving: "415g", kcal: 738.7, carb_g: 112.9, sugar_g: 16.9, protein_g: 38.3, fat_g: 14.8, satfat_g: 5.6, sodium_mg: 1435.9 },
  { id: 13, name: "NEW백종원백반한판", category: "도시락", role: "주식", store: "CU", serving: "410g", kcal: 701.1, carb_g: 105.2, sugar_g: 9.2, protein_g: 27.4, fat_g: 18.9, satfat_g: 5.5, sodium_mg: 1627.7 },
  { id: 14, name: "광양식불고기덮밥", category: "도시락", role: "주식", store: "CU", serving: "380g", kcal: 585.2, carb_g: 89.0, sugar_g: 5.0, protein_g: 24.0, fat_g: 15.0, satfat_g: 4.0, sodium_mg: 877.8 },
  { id: 15, name: "SIGNATURE(시그니처)소불고기정식", category: "도시락", role: "주식", store: "CU", serving: "317g", kcal: 339.2, carb_g: 49.9, sugar_g: 4.7, protein_g: 17.8, fat_g: 7.5, satfat_g: 2.0, sodium_mg: 859.1 },
  { id: 16, name: "7찬도시락", category: "도시락", role: "주식", store: "세븐일레븐", serving: "406g", kcal: 974.4, carb_g: 114.0, sugar_g: 14.0, protein_g: 29.0, fat_g: 45.0, satfat_g: 10.0, sodium_mg: 1538.7 },
  { id: 17, name: "김치제육볶음덮밥", category: "도시락", role: "주식", store: "세븐일레븐", serving: "410g", kcal: 590.4, carb_g: 90.0, sugar_g: 13.0, protein_g: 17.0, fat_g: 18.0, satfat_g: 4.1, sodium_mg: 1828.6 },
  { id: 18, name: "급식대가저당치킨샌드", category: "샌드위치·버거", role: "주식", store: "CU", serving: "198g", kcal: 344.5, carb_g: 45.8, sugar_g: 3.2, protein_g: 26.9, fat_g: 6.0, satfat_g: 1.9, sodium_mg: 805.9 },
  { id: 19, name: "NEW참치샌드", category: "샌드위치·버거", role: "주식", store: "CU", serving: "180g", kcal: 360.0, carb_g: 41.5, sugar_g: 4.6, protein_g: 19.7, fat_g: 12.7, satfat_g: 4.3, sodium_mg: 826.2 },
  { id: 20, name: "NEW반숙계란샌드", category: "샌드위치·버거", role: "주식", store: "CU", serving: "190g", kcal: 410.4, carb_g: 40.0, sugar_g: 8.7, protein_g: 14.2, fat_g: 21.4, satfat_g: 5.5, sodium_mg: 915.8 },
  { id: 21, name: "BELT샌드위치", category: "샌드위치·버거", role: "주식", store: "세븐일레븐", serving: "137g", kcal: 300.0, carb_g: 28.0, sugar_g: 6.0, protein_g: 8.0, fat_g: 17.0, satfat_g: 7.0, sodium_mg: 539.8 },
  { id: 22, name: "골드크리스피치킨버거", category: "샌드위치·버거", role: "주식", store: "세븐일레븐", serving: "168g", kcal: 465.4, carb_g: 40.0, sugar_g: 12.0, protein_g: 20.0, fat_g: 25.0, satfat_g: 12.0, sodium_mg: 789.6 },
  { id: 23, name: "농심라면큰사발면", category: "컵라면", role: "주식", store: "공통", serving: "95g", kcal: 430.4, carb_g: 66.0, sugar_g: 5.0, protein_g: 8.0, fat_g: 15.0, satfat_g: 7.0, sodium_mg: 1590.3 },
  { id: 24, name: "너구리큰사발면", category: "컵라면", role: "주식", store: "공통", serving: "111g", kcal: 515.0, carb_g: 72.0, sugar_g: 5.0, protein_g: 9.0, fat_g: 21.0, satfat_g: 11.0, sodium_mg: 1589.5 },
  { id: 25, name: "김치사발면", category: "컵라면", role: "주식", store: "공통", serving: "86g", kcal: 380.1, carb_g: 56.0, sugar_g: 5.0, protein_g: 7.0, fat_g: 14.0, satfat_g: 7.0, sodium_mg: 1519.6 },
  { id: 26, name: "공화춘삼선짬뽕컵", category: "컵라면", role: "주식", store: "공통", serving: "110g", kcal: 504.9, carb_g: 68.0, sugar_g: 3.0, protein_g: 9.0, fat_g: 22.0, satfat_g: 8.0, sodium_mg: 1689.6 },
  { id: 27, name: "110kcal 허브치킨 샐러드", category: "샐러드", role: "주식", store: "공통", serving: "121g", kcal: 110.1, carb_g: 14.0, sugar_g: 4.0, protein_g: 9.0, fat_g: 3.4, satfat_g: 0.4, sodium_mg: 319.4 },
  { id: 28, name: "COLIN’S DINING 닭가슴살고구마샐러드", category: "샐러드", role: "주식", store: "공통", serving: "237g", kcal: 170.6, carb_g: 24.2, sugar_g: 4.7, protein_g: 13.1, fat_g: 2.4, satfat_g: 0.5, sodium_mg: 286.8 },
  { id: 29, name: "CP로스트치킨샐러드", category: "샐러드", role: "주식", store: "공통", serving: "200g", kcal: 256.0, carb_g: 19.0, sugar_g: 12.0, protein_g: 12.0, fat_g: 18.0, satfat_g: 3.7, sodium_mg: 680.0 },
  { id: 30, name: "가농 구운란 비타민1+등급", category: "계란", role: "곁들임", store: "공통", serving: "80g", kcal: 120.0, carb_g: 0.0, sugar_g: 0.0, protein_g: 10.0, fat_g: 8.2, satfat_g: 2.4, sodium_mg: 110.4 },
  { id: 31, name: "깐반숙란", category: "계란", role: "곁들임", store: "공통", serving: "96g", kcal: 115.2, carb_g: 2.0, sugar_g: 0.0, protein_g: 11.0, fat_g: 7.0, satfat_g: 2.5, sodium_mg: 330.2 },
  { id: 32, name: "THE 부드러운 고단백 닭가슴살", category: "닭가슴살", role: "곁들임", store: "공통", serving: "100g", kcal: 107.0, carb_g: 2.0, sugar_g: 1.0, protein_g: 24.0, fat_g: 0.0, satfat_g: 0.0, sodium_mg: 269.0 },
  { id: 33, name: "60계 닭가슴살 소시지 꼬치 블랙페퍼", category: "닭가슴살", role: "곁들임", store: "공통", serving: "70g", kcal: 119.7, carb_g: 4.0, sugar_g: 1.0, protein_g: 12.0, fat_g: 6.0, satfat_g: 1.7, sodium_mg: 249.9 },
  { id: 34, name: "Only Price 1등급우유", category: "우유", role: "곁들임", store: "공통", serving: "200ml", kcal: 130.0, carb_g: 9.0, sugar_g: 9.0, protein_g: 6.0, fat_g: 8.0, satfat_g: 4.5, sodium_mg: 100.0 },
  { id: 35, name: "990 바나나 우유", category: "우유", role: "곁들임", store: "공통", serving: "300ml", kcal: 186.0, carb_g: 35.0, sugar_g: 30.0, protein_g: 5.0, fat_g: 3.0, satfat_g: 2.0, sodium_mg: 147.0 },
  { id: 36, name: "TAKE CARE 프로틴 플레인", category: "우유", role: "곁들임", store: "공통", serving: "200ml", kcal: 126.0, carb_g: 11.0, sugar_g: 10.0, protein_g: 16.0, fat_g: 1.7, satfat_g: 0.6, sodium_mg: 176.0 },
  { id: 37, name: "갈아만든 진한 국산콩 두유 무가당", category: "두유", role: "곁들임", store: "공통", serving: "190ml", kcal: 70.3, carb_g: 4.6, sugar_g: 0.0, protein_g: 5.0, fat_g: 3.4, satfat_g: 0.0, sodium_mg: 95.0 },
  { id: 38, name: "DO U LOVE저당 검은콩저당두유", category: "두유", role: "곁들임", store: "공통", serving: "190ml", kcal: 74.1, carb_g: 6.0, sugar_g: 3.0, protein_g: 5.0, fat_g: 3.7, satfat_g: 0.5, sodium_mg: 140.6 },
  { id: 39, name: "Oh 떠요 플레인", category: "요구르트", role: "곁들임", store: "공통", serving: "80g", kcal: 64.8, carb_g: 10.0, sugar_g: 8.0, protein_g: 3.0, fat_g: 1.5, satfat_g: 0.7, sodium_mg: 30.4 },
  { id: 40, name: "7-SELECT 요구르트 280mL", category: "요구르트", role: "곁들임", store: "세븐일레븐", serving: "280ml", kcal: 84.0, carb_g: 19.6, sugar_g: 14.0, protein_g: 2.8, fat_g: 0.0, satfat_g: 0.0, sodium_mg: 56.0 }
];

/* =====================================================================
   한 끼 기준 (식약처 1일 영양성분 기준치의 1/3) & 판정 규칙
   ===================================================================== */
const MEAL_REF = {
  kcal: 667,
  carb_g: 108,
  sugar_g: 33,
  protein_g: 18,
  fat_g: 18,
  satfat_g: 5,
  sodium_mg: 667
};

const NUTRIENT_META = [
  { key: "kcal", label: "열량", unit: "kcal", ref: 667, type: "range" },
  { key: "carb_g", label: "탄수화물", unit: "g", ref: 108, type: "range" },
  { key: "sugar_g", label: "당류", unit: "g", ref: 33, type: "limit" },
  { key: "protein_g", label: "단백질", unit: "g", ref: 18, type: "range" },
  { key: "fat_g", label: "지방", unit: "g", ref: 18, type: "range" },
  { key: "satfat_g", label: "포화지방", unit: "g", ref: 5, type: "limit" },
  { key: "sodium_mg", label: "나트륨", unit: "mg", ref: 667, type: "limit" }
];

const MAIN_CATEGORIES = [
  { key: "삼각김밥", emoji: "🍙" },
  { key: "김밥", emoji: "🍣" },
  { key: "도시락", emoji: "🍱" },
  { key: "샌드위치·버거", emoji: "🥪" },
  { key: "컵라면", emoji: "🍜" },
  { key: "샐러드", emoji: "🥗" }
];

const SIDE_CATEGORIES = [
  { key: "전체", emoji: "✨" },
  { key: "계란", emoji: "🥚" },
  { key: "닭가슴살", emoji: "🍗" },
  { key: "우유", emoji: "🥛" },
  { key: "두유", emoji: "🌱" },
  { key: "요구르트", emoji: "🥣" }
];

const GOAL_LABELS = {
  balance: { name: "균형 잡힌 한 끼", emoji: "⚖️" },
  sodium: { name: "나트륨 줄이기", emoji: "🧂" },
  protein: { name: "단백질 채우기", emoji: "💪" },
  light: { name: "가볍게 먹기", emoji: "🥗" }
};

/* =====================================================================
   상태 관리
   ===================================================================== */
const state = {
  store: "전체",
  goal: null,
  activeMainTab: "삼각김밥",
  activeSideTab: "전체",
  cart: {}, // { [productId]: qty }
  portionRatio: 1.0
};

const MAX_MAIN = 2;
const MAX_SIDE = 3;

/* =====================================================================
   DOM 참조 및 유틸리티
   ===================================================================== */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => Array.from(document.querySelectorAll(sel));

let toastTimer = null;
function showToast(msg) {
  const el = $("#toast-float");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}

function switchView(viewId) {
  $$(".view-screen").forEach((v) => v.classList.remove("active"));
  $(`#${viewId}`).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function getProductById(id) {
  return PRODUCTS.find((p) => p.id === Number(id));
}

function getAvailableProducts(role) {
  return PRODUCTS.filter((p) => {
    if (role && p.role !== role) return false;
    if (state.store === "전체") return true;
    return p.store === "공통" || p.store === state.store;
  });
}

function getCartItems(roleFilter = null) {
  const list = [];
  for (const [idStr, qty] of Object.entries(state.cart)) {
    if (qty <= 0) continue;
    const prod = getProductById(idStr);
    if (!prod) continue;
    if (roleFilter && prod.role !== roleFilter) continue;
    list.push({ product: prod, qty });
  }
  return list;
}

function getCartRoleCount(role) {
  return getCartItems(role).reduce((sum, item) => sum + item.qty, 0);
}

function round1(num) {
  return Math.round(num * 10) / 10;
}

function calcTotals(items, ratio = 1) {
  const totals = {
    kcal: 0,
    carb_g: 0,
    sugar_g: 0,
    protein_g: 0,
    fat_g: 0,
    satfat_g: 0,
    sodium_mg: 0
  };
  items.forEach(({ product, qty }) => {
    for (const key of Object.keys(totals)) {
      totals[key] += product[key] * qty * ratio;
    }
  });
  for (const key of Object.keys(totals)) {
    totals[key] = round1(totals[key]);
  }
  return totals;
}

function evaluateNutrient(meta, value) {
  const pctExact = (value / meta.ref) * 100;
  const pct = Math.round(pctExact);
  let status = "ok";
  let label = "적당";
  let icon = "✅";

  if (meta.type === "range") {
    if (pctExact < 70) {
      status = "low";
      label = "부족";
      icon = "🟡";
    } else if (pctExact > 120) {
      status = "high";
      label = "과다";
      icon = "🚨";
    }
  } else {
    if (pctExact > 100) {
      status = "high";
      label = "과다";
      icon = "🚨";
    }
  }
  return { pctExact, pct, status, label, icon };
}

function evaluateAll(totals) {
  const results = {};
  let okCount = 0;
  NUTRIENT_META.forEach((meta) => {
    const ev = evaluateNutrient(meta, totals[meta.key]);
    if (ev.status === "ok") okCount += 1;
    results[meta.key] = { ...meta, value: totals[meta.key], ...ev };
  });
  return { results, okCount };
}

function storeBadgeClass(store) {
  if (store === "CU") return "store-tag cu";
  if (store === "세븐일레븐") return "store-tag seven";
  return "store-tag";
}

function formatItemsText(items) {
  return items
    .map(({ product, qty }) => (qty > 1 ? `${product.name} ×${qty}` : product.name))
    .join(" + ");
}

/* =====================================================================
   장바구니 조작
   ===================================================================== */
function changeQty(productId, delta) {
  const prod = getProductById(productId);
  if (!prod) return;

  const currentQty = state.cart[productId] || 0;
  const nextQty = currentQty + delta;

  if (nextQty <= 0) {
    delete state.cart[productId];
    renderInputUI();
    return;
  }

  if (delta > 0) {
    if (prod.role === "주식" && getCartRoleCount("주식") >= MAX_MAIN) {
      showToast("주식은 최대 2개까지 고를 수 있어요 🍙");
      return;
    }
    if (prod.role === "곁들임" && getCartRoleCount("곁들임") >= MAX_SIDE) {
      showToast("곁들임은 최대 3개까지 담을 수 있어요 🥚");
      return;
    }
  }

  state.cart[productId] = nextQty;
  clearValidation();
  renderInputUI();
}

function filterCartByStore() {
  const removedNames = [];
  for (const idStr of Object.keys(state.cart)) {
    const prod = getProductById(idStr);
    if (!prod) continue;
    if (state.store !== "전체" && prod.store !== "공통" && prod.store !== state.store) {
      removedNames.push(prod.name);
      delete state.cart[idStr];
    }
  }
  if (removedNames.length > 0) {
    showToast(`${state.store}에 없는 상품(${removedNames.length}개)을 제외했어요 🏪`);
  }
}

function clearValidation() {
  $("#validation-banner").classList.remove("show");
  $("#card-goal").classList.remove("attention");
  $("#card-main").classList.remove("attention");
}

/* =====================================================================
   입력 화면 렌더링
   ===================================================================== */
function renderMainTabs() {
  const availableMains = getAvailableProducts("주식");
  const tabsEl = $("#main-tabs");
  tabsEl.innerHTML = MAIN_CATEGORIES.map((cat) => {
    const cnt = availableMains.filter((p) => p.category === cat.key).length;
    const active = state.activeMainTab === cat.key ? "active" : "";
    return `
      <button type="button" class="cat-tab ${active}" data-main-tab="${cat.key}">
        <span>${cat.emoji}</span>
        <span>${cat.key}</span>
        <span class="tab-cnt">${cnt}</span>
      </button>
    `;
  }).join("");

  tabsEl.querySelectorAll("[data-main-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeMainTab = btn.dataset.mainTab;
      renderMainTabs();
      renderMainList();
    });
  });
}

function renderSideTabs() {
  const availableSides = getAvailableProducts("곁들임");
  const tabsEl = $("#side-tabs");
  tabsEl.innerHTML = SIDE_CATEGORIES.map((cat) => {
    const cnt = cat.key === "전체"
      ? availableSides.length
      : availableSides.filter((p) => p.category === cat.key).length;
    const active = state.activeSideTab === cat.key ? "active" : "";
    return `
      <button type="button" class="cat-tab ${active}" data-side-tab="${cat.key}">
        <span>${cat.emoji}</span>
        <span>${cat.key}</span>
        <span class="tab-cnt">${cnt}</span>
      </button>
    `;
  }).join("");

  tabsEl.querySelectorAll("[data-side-tab]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.activeSideTab = btn.dataset.sideTab;
      renderSideTabs();
      renderSideList();
    });
  });
}

function buildProductCardHTML(prod, isSide = false) {
  const qty = state.cart[prod.id] || 0;
  const extraMeta = isSide
    ? `<span>단백질 ${prod.protein_g}g</span><span>나트륨 ${Math.round(prod.sodium_mg)}mg</span>`
    : `<span>나트륨 ${Math.round(prod.sodium_mg)}mg</span>`;

  const controls = qty === 0
    ? `<button type="button" class="btn-add-item" data-add-id="${prod.id}">+ 담기</button>`
    : `
      <div class="stepper" data-stepper-id="${prod.id}">
        <button type="button" class="btn-dec" data-dec-id="${prod.id}" aria-label="수량 빼기">−</button>
        <span>${qty}</span>
        <button type="button" class="btn-inc" data-inc-id="${prod.id}" aria-label="수량 더하기">+</button>
      </div>
    `;

  return `
    <div class="product-card ${qty > 0 ? "in-cart" : ""}" data-card-id="${prod.id}">
      <div class="product-info">
        <div class="product-badges">
          <span class="${storeBadgeClass(prod.store)}">${prod.store}</span>
          ${isSide ? `<span class="cat-mini-tag">${prod.category}</span>` : ""}
        </div>
        <div class="product-name">${prod.name}</div>
        <div class="product-meta">
          <span>${prod.serving}</span>
          <span>${Math.round(prod.kcal)}kcal</span>
          ${extraMeta}
        </div>
      </div>
      ${controls}
    </div>
  `;
}

function bindProductListEvents(container) {
  container.querySelectorAll(".product-card").forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest("button")) return;
      const id = Number(card.dataset.cardId);
      if ((state.cart[id] || 0) === 0) {
        changeQty(id, 1);
      }
    });
  });
  container.querySelectorAll("[data-add-id]").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(Number(btn.dataset.addId), 1));
  });
  container.querySelectorAll("[data-inc-id]").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(Number(btn.dataset.incId), 1));
  });
  container.querySelectorAll("[data-dec-id]").forEach((btn) => {
    btn.addEventListener("click", () => changeQty(Number(btn.dataset.decId), -1));
  });
}

function renderMainList() {
  const items = getAvailableProducts("주식").filter((p) => p.category === state.activeMainTab);
  const listEl = $("#main-list");
  listEl.innerHTML = items.map((p) => buildProductCardHTML(p, false)).join("");
  bindProductListEvents(listEl);
}

function renderSideList() {
  const items = getAvailableProducts("곁들임").filter(
    (p) => state.activeSideTab === "전체" || p.category === state.activeSideTab
  );
  const listEl = $("#side-list");
  listEl.innerHTML = items.map((p) => buildProductCardHTML(p, true)).join("");
  bindProductListEvents(listEl);
}

function renderStickyCart() {
  const mainCnt = getCartRoleCount("주식");
  const sideCnt = getCartRoleCount("곁들임");
  const allItems = getCartItems();
  const totals = calcTotals(allItems);

  $("#main-count-badge").textContent = `필수 · ${mainCnt}/${MAX_MAIN}개`;
  $("#side-count-badge").textContent = `선택 · ${sideCnt}/${MAX_SIDE}개`;
  $("#cart-counts-text").textContent = `주식 ${mainCnt}/${MAX_MAIN} · 곁들임 ${sideCnt}/${MAX_SIDE}`;
  $("#live-kcal-val").textContent = Math.round(totals.kcal).toLocaleString();

  const chipsRow = $("#cart-chips-row");
  if (allItems.length === 0) {
    chipsRow.innerHTML = `<span class="cart-empty-hint">아직 담은 상품이 없어요. 주식을 1~2개 골라보세요 🍙</span>`;
  } else {
    chipsRow.innerHTML = allItems
      .map(({ product, qty }) => `
        <span class="cart-chip">
          <span>${product.name}${qty > 1 ? ` ×${qty}` : ""}</span>
          <button type="button" data-remove-id="${product.id}" aria-label="${product.name} 빼기">×</button>
        </span>
      `)
      .join("");
    chipsRow.querySelectorAll("[data-remove-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        delete state.cart[Number(btn.dataset.removeId)];
        renderInputUI();
      });
    });
  }
}

function renderInputUI() {
  $$("#store-options [data-store]").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.store === state.store);
  });

  $$("#goal-options [data-goal]").forEach((btn) => {
    btn.classList.toggle("selected", btn.dataset.goal === state.goal);
  });
  $("#goal-status-badge").textContent = state.goal
    ? `${GOAL_LABELS[state.goal].name}`
    : "필수 선택";

  renderMainTabs();
  renderMainList();
  renderSideTabs();
  renderSideList();
  renderStickyCart();
}

/* =====================================================================
   한 줄 총평 생성기
   ===================================================================== */
function generateHeadline(items, evalResult, goal) {
  const { results, okCount } = evalResult;
  const namesShort = items.slice(0, 2).map((i) => i.product.name).join("에 ");
  const hasRamen = items.some((i) => i.product.category === "컵라면");
  const hasSalad = items.some((i) => i.product.category === "샐러드");
  const sodiumRatio = results.sodium_mg.value / MEAL_REF.sodium_mg;
  const proteinStatus = results.protein_g.status;
  const kcalStatus = results.kcal.status;
  const sugarStatus = results.sugar_g.status;
  const satfatStatus = results.satfat_g.status;

  if (sodiumRatio >= 2.5) {
    const mult = sodiumRatio.toFixed(1);
    if (hasRamen) {
      return `${namesShort} 조합이면 나트륨이 한 끼 기준의 ${mult}배예요 🧂😱 국물은 반만 먹어볼까요?`;
    }
    return `선택한 조합은 나트륨이 한 끼 기준의 ${mult}배(${Math.round(results.sodium_mg.value)}mg)로 꽤 높아요 🧂💦 짠 소스는 조금 덜어내 볼까요?`;
  }

  if (goal === "sodium") {
    if (results.sodium_mg.status === "ok") {
      return `나트륨 목표 대성공! 한 끼 기준(${MEAL_REF.sodium_mg}mg) 안쪽으로 깔끔하게 담았어요 🧂✨`;
    }
    return `나트륨이 기준보다 ${results.sodium_mg.pct - 100}% 넘었어요 🧂😢 같은 메뉴 중 덜 짠 조합으로 바꿔볼까요?`;
  }

  if (goal === "protein") {
    if (results.protein_g.pct >= 120) {
      return `단백질 ${results.protein_g.value}g으로 기준의 ${results.protein_g.pct}%! 든든한 근손실 방지 한 끼 완성 💪🔥`;
    }
    if (results.protein_g.status === "ok") {
      return `단백질 ${results.protein_g.value}g(${results.protein_g.pct}%)으로 한 끼 기준을 알차게 채웠어요 🥚👍`;
    }
    return `단백질이 ${results.protein_g.value}g으로 기준보다 부족해요 🥲 계란이나 닭가슴살을 곁들여 볼까요?`;
  }

  if (goal === "light") {
    if (kcalStatus === "ok" && sugarStatus === "ok" && results.kcal.value <= 600) {
      return `총 ${Math.round(results.kcal.value)}kcal로 부담 없이 가볍고 산뜻한 한 끼예요 🥗✨`;
    }
    if (kcalStatus === "low") {
      return `${Math.round(results.kcal.value)}kcal로 아주 가벼워요! 🌿 다만 금방 출출할 수 있으니 두유나 계란을 곁들여도 좋아요 🥚`;
    }
    return `가볍게 먹기엔 열량(${Math.round(results.kcal.value)}kcal)이 조금 묵직해요 😅 샐러드나 가벼운 삼각김밥 조합은 어때요?`;
  }

  if (okCount >= 6) {
    return `7가지 영양소 중 ${okCount}개가 '적당'! 편의점 마스터급 균형 한 끼예요 🏆💖`;
  }
  if (hasRamen && results.sodium_mg.status === "high") {
    return `${namesShort} 조합은 맛은 최고지만 나트륨이 ${results.sodium_mg.pct}%로 높아요 🍜🧂 국물은 남기고 단백질 곁들임을 챙겨보세요!`;
  }
  if (sugarStatus === "high") {
    return `달콤한 조합이지만 당류가 기준의 ${results.sugar_g.pct}%로 높아요 🍬😵 무가당 두유나 플레인 제품으로 밸런스를 맞춰볼까요?`;
  }
  if (satfatStatus === "high") {
    return `포화지방이 기준의 ${results.satfat_g.pct}%로 조금 묵직해요 🍔💦 담백한 메뉴를 섞으면 훨씬 균형 잡혀요!`;
  }
  if (proteinStatus === "low") {
    return `${hasSalad ? "산뜻한 샐러드 조합이지만 " : ""}단백질이 기준의 ${results.protein_g.pct}%로 살짝 아쉬워요 🥚✨ 고단백 곁들임을 하나 더해보면 딱 좋아요!`;
  }
  if (kcalStatus === "low") {
    return `총 ${Math.round(results.kcal.value)}kcal로 열량과 탄수화물이 조금 부족해요 🍙 곁들임을 추가하면 더 든든해져요!`;
  }
  return `한 끼 기준 대비 ${okCount}개 영양소가 적당해요! 🍙 조금만 손보면 더 완벽한 건강 한 끼가 될 거예요 ✨`;
}

/* =====================================================================
   더 나은 조합 추천 엔진 (데이터 내 상품만 사용)
   ===================================================================== */
function comboKey(items) {
  return items
    .slice()
    .sort((a, b) => a.product.id - b.product.id)
    .map((i) => `${i.product.id}:${i.qty}`)
    .join("|");
}

function expandToFlat(items) {
  const arr = [];
  items.forEach(({ product, qty }) => {
    for (let i = 0; i < qty; i++) arr.push(product);
  });
  return arr;
}

function collapseFlat(products) {
  const map = new Map();
  products.forEach((p) => {
    map.set(p.id, (map.get(p.id) || 0) + 1);
  });
  const res = [];
  map.forEach((qty, id) => {
    res.push({ product: getProductById(id), qty });
  });
  return res;
}

function scoreCandidate(items, baseTotals, goal, metaFlags = {}) {
  const totals = calcTotals(items);
  const { results, okCount } = evaluateAll(totals);

  let penalty = 0;
  NUTRIENT_META.forEach((m) => {
    const pct = results[m.key].pctExact;
    if (m.type === "range") {
      if (pct < 70) penalty += (70 - pct) * 1.1;
      else if (pct > 120) penalty += (pct - 120) * 1.1;
    } else {
      if (pct > 100) penalty += (pct - 100) * 1.3;
    }
  });

  let score = okCount * 40 - penalty;

  if (goal === "sodium") {
    const sodiumSaved = baseTotals.sodium_mg - totals.sodium_mg;
    score += sodiumSaved * 0.25;
    if (totals.sodium_mg <= MEAL_REF.sodium_mg) score += 120;
    if (metaFlags.sameCategorySwap) score += 45;
    if (totals.kcal < 220) score -= 50;
  } else if (goal === "protein") {
    const proteinGain = totals.protein_g - baseTotals.protein_g;
    score += proteinGain * 8;
    if (totals.protein_g >= MEAL_REF.protein_g) score += 90;
    if (totals.protein_g > 55) score -= (totals.protein_g - 55) * 2;
    if (totals.sodium_mg > baseTotals.sodium_mg + 400) score -= 40;
  } else if (goal === "light") {
    const kcalSaved = baseTotals.kcal - totals.kcal;
    score += kcalSaved * 0.25;
    if (totals.kcal >= 300 && totals.kcal <= 580) score += 100;
    if (totals.kcal < 240) score -= (240 - totals.kcal) * 0.6;
    if (totals.sugar_g <= MEAL_REF.sugar_g) score += 30;
    if (items.some((i) => i.product.category === "샐러드")) score += 35;
  } else {
    score += okCount * 35 - penalty * 0.8;
  }

  return { items, totals, evalResult: { results, okCount }, score, metaFlags };
}

function generateRecommendations(origItems, goal) {
  const poolMains = getAvailableProducts("주식");
  const poolSides = getAvailableProducts("곁들임");
  const origKey = comboKey(origItems);
  const baseTotals = calcTotals(origItems);

  const origMainsFlat = expandToFlat(origItems.filter((i) => i.product.role === "주식"));
  const origSidesFlat = expandToFlat(origItems.filter((i) => i.product.role === "곁들임"));

  const candidates = [];
  const seenKeys = new Set([origKey]);

  function pushCandidate(mainsFlat, sidesFlat, flags = {}) {
    if (mainsFlat.length < 1 || mainsFlat.length > MAX_MAIN) return;
    if (sidesFlat.length > MAX_SIDE) return;
    const combined = collapseFlat([...mainsFlat, ...sidesFlat]);
    const key = comboKey(combined);
    if (seenKeys.has(key)) return;
    seenKeys.add(key);
    candidates.push(scoreCandidate(combined, baseTotals, goal, flags));
  }

  origMainsFlat.forEach((m, idx) => {
    poolMains.forEach((alt) => {
      if (alt.id === m.id) return;
      const nextMains = [...origMainsFlat];
      nextMains[idx] = alt;
      pushCandidate(nextMains, origSidesFlat, {
        sameCategorySwap: alt.category === m.category,
        swappedFrom: m,
        swappedTo: alt
      });
    });
  });

  if (origMainsFlat.length === 2) {
    pushCandidate([origMainsFlat[0]], origSidesFlat, { droppedMain: origMainsFlat[1] });
    pushCandidate([origMainsFlat[1]], origSidesFlat, { droppedMain: origMainsFlat[0] });
  }

  if (origSidesFlat.length < MAX_SIDE) {
    poolSides.forEach((s) => {
      pushCandidate(origMainsFlat, [...origSidesFlat, s], { addedSide: s });
    });
  }

  origSidesFlat.forEach((s, idx) => {
    poolSides.forEach((alt) => {
      if (alt.id === s.id) return;
      const nextSides = [...origSidesFlat];
      nextSides[idx] = alt;
      pushCandidate(origMainsFlat, nextSides, {
        swappedSideFrom: s,
        swappedSideTo: alt
      });
    });
  });

  origSidesFlat.forEach((s, idx) => {
    const nextSides = origSidesFlat.filter((_, i) => i !== idx);
    pushCandidate(origMainsFlat, nextSides, { droppedSide: s });
  });

  const topSides = poolSides
    .slice()
    .sort((a, b) => {
      if (goal === "protein") return b.protein_g - a.protein_g;
      if (goal === "light" || goal === "sodium") return a.kcal + a.sodium_mg * 0.2 - (b.kcal + b.sodium_mg * 0.2);
      return b.protein_g - a.sodium_mg * 0.03 - (a.protein_g - b.sodium_mg * 0.03);
    })
    .slice(0, 4);

  const topMains = poolMains
    .slice()
    .sort((a, b) => {
      if (goal === "sodium") return a.sodium_mg - b.sodium_mg;
      if (goal === "protein") return b.protein_g - a.protein_g;
      if (goal === "light") return a.kcal - b.kcal;
      return (b.protein_g * 5 - b.sodium_mg * 0.04) - (a.protein_g * 5 - a.sodium_mg * 0.04);
    })
    .slice(0, 8);

  origMainsFlat.forEach((m, idx) => {
    topMains.forEach((altMain) => {
      const nextMains = [...origMainsFlat];
      nextMains[idx] = altMain;
      if (origSidesFlat.length < MAX_SIDE) {
        topSides.forEach((s) => {
          pushCandidate(nextMains, [...origSidesFlat, s], {
            sameCategorySwap: altMain.category === m.category,
            swappedFrom: m,
            swappedTo: altMain,
            addedSide: s
          });
        });
      }
      if (origSidesFlat.length > 0) {
        topSides.forEach((s) => {
          pushCandidate(nextMains, [s], {
            sameCategorySwap: altMain.category === m.category,
            swappedFrom: m,
            swappedTo: altMain,
            replacedSides: true
          });
        });
      }
    });
  });

  candidates.sort((a, b) => b.score - a.score);

  const picked = [];
  if (goal === "sodium") {
    const sameCatBest = candidates.find(
      (c) => c.metaFlags.sameCategorySwap && c.totals.sodium_mg < baseTotals.sodium_mg
    );
    if (sameCatBest) picked.push(sameCatBest);
  }

  for (const cand of candidates) {
    if (picked.length >= 2) break;
    const alreadyPicked = picked.some((p) => comboKey(p.items) === comboKey(cand.items));
    if (alreadyPicked) continue;

    if (picked.length === 1) {
      const firstMains = expandToFlat(picked[0].items.filter((i) => i.product.role === "주식"))
        .map((p) => p.id)
        .sort()
        .join(",");
      const curMains = expandToFlat(cand.items.filter((i) => i.product.role === "주식"))
        .map((p) => p.id)
        .sort()
        .join(",");
      if (firstMains === curMains && candidates.length > 5) {
        const diverse = candidates.find((altCand) => {
          const altMains = expandToFlat(altCand.items.filter((i) => i.product.role === "주식"))
            .map((p) => p.id)
            .sort()
            .join(",");
          return altMains !== firstMains && altCand.score >= cand.score - 45;
        });
        if (diverse) {
          picked.push(diverse);
          continue;
        }
      }
    }
    picked.push(cand);
  }

  return picked;
}

function buildReasonAndTip(cand, origItems, baseTotals, origEval, goal) {
  const { totals, evalResult, metaFlags } = cand;
  const sodDiff = round1(totals.sodium_mg - baseTotals.sodium_mg);
  const kcalDiff = round1(totals.kcal - baseTotals.kcal);
  const protDiff = round1(totals.protein_g - baseTotals.protein_g);
  const sugarDiff = round1(totals.sugar_g - baseTotals.sugar_g);

  const reasons = [];

  if (metaFlags.sameCategorySwap && metaFlags.swappedFrom && metaFlags.swappedTo) {
    reasons.push(
      `같은 ${metaFlags.swappedTo.category} 메뉴인 '${metaFlags.swappedTo.name}'(으)로 바꾸면서 맛의 결은 유지하고`
    );
  } else if (metaFlags.swappedFrom && metaFlags.swappedTo) {
    reasons.push(
      `'${metaFlags.swappedFrom.name}' 대신 '${metaFlags.swappedTo.name}'(을)를 골라`
    );
  } else if (metaFlags.addedSide) {
    reasons.push(`'${metaFlags.addedSide.name}'(을)를 곁들여서`);
  } else if (metaFlags.swappedSideFrom && metaFlags.swappedSideTo) {
    reasons.push(
      `'${metaFlags.swappedSideFrom.name}' 대신 '${metaFlags.swappedSideTo.name}'(으)로 바꿔서`
    );
  } else {
    reasons.push("조합을 살짝 조절해서");
  }

  if (goal === "sodium") {
    if (sodDiff < 0) {
      reasons.push(`나트륨을 무려 ${Math.abs(Math.round(sodDiff))}mg이나 줄였어요! 🧂✨`);
    } else {
      reasons.push("전체 영양 균형을 한층 안정적으로 맞췄어요! 🧂");
    }
  } else if (goal === "protein") {
    if (protDiff > 0) {
      reasons.push(`단백질을 ${protDiff}g 더 채워 총 ${totals.protein_g}g(기준의 ${evalResult.results.protein_g.pct}%)을 달성했어요! 💪`);
    } else {
      reasons.push("탄·단·지 비율이 훨씬 깔끔한 고단백 한 끼로 바꿨어요! 💪");
    }
  } else if (goal === "light") {
    if (kcalDiff < 0) {
      reasons.push(`열량을 ${Math.abs(Math.round(kcalDiff))}kcal 덜어내 총 ${Math.round(totals.kcal)}kcal의 산뜻한 한 끼가 되었어요! 🥗`);
    } else {
      reasons.push("당류와 포화지방 부담이 적은 담백한 구성으로 맞췄어요! 🌿");
    }
  } else {
    const worstOrig = NUTRIENT_META.find((m) => origEval.results[m.key].status !== "ok");
    if (evalResult.okCount > origEval.okCount) {
      reasons.push(`적정 영양소가 ${origEval.okCount}개에서 ${evalResult.okCount}개로 늘어났어요! ⚖️💖`);
    } else if (worstOrig && worstOrig.key === "sodium_mg" && sodDiff < 0) {
      reasons.push(`가장 넘쳤던 나트륨을 ${Math.abs(Math.round(sodDiff))}mg 줄여 균형을 맞췄어요! ✨`);
    } else if (sugarDiff < -5) {
      reasons.push(`당류를 ${Math.abs(sugarDiff)}g 줄이고 영양 균형을 깔끔하게 정리했어요! ✨`);
    } else {
      reasons.push("7가지 영양소가 한 끼 기준에 훨씬 가깝게 맞춰졌어요! 👍");
    }
  }

  let tip = "";
  const hasRamen = cand.items.some((i) => i.product.category === "컵라면") || origItems.some((i) => i.product.category === "컵라면");
  if (goal === "sodium" || totals.sodium_mg > MEAL_REF.sodium_mg) {
    if (hasRamen) {
      tip = "💡 꿀팁: 컵라면 국물을 반만 남기면 나트륨 섭취를 약 40~50% 더 줄일 수 있어요 🍜";
    } else {
      tip = "💡 꿀팁: 도시락·김밥·샌드위치의 별첨 소스나 절임류는 반만 곁들이면 나트륨이 확 줄어요 🧂";
    }
  }

  return { reasonText: reasons.join(" "), tip };
}

/* =====================================================================
   결과 화면 렌더링
   ===================================================================== */
function renderNutriBars(items, ratio) {
  const totals = calcTotals(items, ratio);
  const { results, okCount } = evaluateAll(totals);

  $("#result-ok-count").textContent = `적당 ${okCount}/7`;

  const listEl = $("#result-nutri-bars");
  listEl.innerHTML = NUTRIENT_META.map((m) => {
    const r = results[m.key];
    const barWidth = Math.min(100, Math.max(3, r.pctExact / 2));
    const valText = m.key === "kcal" || m.key === "sodium_mg"
      ? Math.round(r.value).toLocaleString()
      : r.value.toFixed(1).replace(/\.0$/, "");
    return `
      <div class="nutri-row">
        <div class="nutri-row-top">
          <div class="nutri-label-wrap">
            <span class="nutri-name">${m.label}</span>
            <span class="nutri-val">${valText} / ${m.ref}${m.unit}</span>
          </div>
          <div class="nutri-right">
            <span class="nutri-pct">${r.pct}%</span>
            <span class="status-badge ${r.status}">${r.icon} ${r.label}</span>
          </div>
        </div>
        <div class="bar-track">
          <div class="bar-ref-line" title="한 끼 기준 100%"></div>
          <div class="bar-fill ${r.status}" style="width: ${barWidth}%;"></div>
        </div>
      </div>
    `;
  }).join("");
}

function diffBadge(val, unit, lowerIsBetter = true) {
  const rounded = unit === "kcal" || unit === "mg" ? Math.round(val) : round1(val);
  if (rounded === 0) return "";
  const sign = rounded > 0 ? `+${rounded}` : `${rounded}`;
  const isGood = lowerIsBetter ? rounded < 0 : rounded > 0;
  const cls = isGood ? "diff-good" : "diff-warn";
  return `<span class="${cls}">(${sign}${unit})</span>`;
}

function renderResultScreen() {
  const items = getCartItems();
  state.portionRatio = 1.0;
  $("#portion-slider").value = 100;
  $("#portion-val-label").textContent = "100% 다 먹기";

  const baseTotals = calcTotals(items, 1);
  const baseEval = evaluateAll(baseTotals);

  const goalInfo = GOAL_LABELS[state.goal];
  $("#result-meta-pills").innerHTML = `
    <span class="meta-pill">🏪 ${state.store}</span>
    <span class="meta-pill">${goalInfo.emoji} ${goalInfo.name}</span>
    <span class="meta-pill">🔥 총 ${Math.round(baseTotals.kcal).toLocaleString()} kcal</span>
  `;
  $("#alt-goal-tag").textContent = `${goalInfo.emoji} ${goalInfo.name}`;

  $("#result-verdict-text").textContent = generateHeadline(items, baseEval, state.goal);
  $("#result-selected-list").innerHTML = `<strong>내가 고른 조합:</strong> ${formatItemsText(items)}`;

  renderNutriBars(items, 1);

  const recs = generateRecommendations(items, state.goal);
  const altListEl = $("#result-alt-list");

  if (recs.length === 0) {
    altListEl.innerHTML = `<div class="reason-box">현재 선택하신 조합이 이미 목표에 아주 잘 맞아요! 👍</div>`;
  } else {
    altListEl.innerHTML = recs.map((cand, idx) => {
      const { reasonText, tip } = buildReasonAndTip(cand, items, baseTotals, baseEval, state.goal);
      const t = cand.totals;
      const b = baseTotals;
      return `
        <div class="alt-card">
          <div class="alt-header">
            <span class="alt-badge">추천 대안 ${idx + 1}</span>
            <span class="req-badge">적당 ${cand.evalResult.okCount}/7</span>
          </div>
          <div class="alt-items">🍙 ${formatItemsText(cand.items)}</div>

          <div class="compare-grid">
            <div class="compare-cell">
              <div class="compare-cell-label">열량 (기준 667kcal)</div>
              <div class="compare-cell-vals">
                ${Math.round(b.kcal)} → ${Math.round(t.kcal)}kcal
                ${diffBadge(t.kcal - b.kcal, "kcal", state.goal !== "protein")}
              </div>
            </div>
            <div class="compare-cell">
              <div class="compare-cell-label">나트륨 (기준 667mg)</div>
              <div class="compare-cell-vals">
                ${Math.round(b.sodium_mg)} → ${Math.round(t.sodium_mg)}mg
                ${diffBadge(t.sodium_mg - b.sodium_mg, "mg", true)}
              </div>
            </div>
            <div class="compare-cell">
              <div class="compare-cell-label">단백질 (기준 18g)</div>
              <div class="compare-cell-vals">
                ${b.protein_g} → ${t.protein_g}g
                ${diffBadge(t.protein_g - b.protein_g, "g", false)}
              </div>
            </div>
            <div class="compare-cell">
              <div class="compare-cell-label">당류 (기준 33g)</div>
              <div class="compare-cell-vals">
                ${b.sugar_g} → ${t.sugar_g}g
                ${diffBadge(t.sugar_g - b.sugar_g, "g", true)}
              </div>
            </div>
          </div>

          <div class="reason-box">
            <strong>💬 추천 이유:</strong> ${reasonText}
          </div>
          ${tip ? `<div class="tip-box">${tip}</div>` : ""}
          <button type="button" class="btn-apply-alt" data-apply-idx="${idx}">
            이 추천 조합으로 자세히 분석해보기 👆
          </button>
        </div>
      `;
    }).join("");

    altListEl.querySelectorAll("[data-apply-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const picked = recs[Number(btn.dataset.applyIdx)];
        if (!picked) return;
        state.cart = {};
        picked.items.forEach(({ product, qty }) => {
          state.cart[product.id] = qty;
        });
        renderInputUI();
        renderResultScreen();
        window.scrollTo({ top: 0, behavior: "smooth" });
        showToast("추천 조합을 적용했어요! ✨");
      });
    });
  }
}

/* =====================================================================
   이벤트 바인딩 및 초기화
   ===================================================================== */
function init() {
  $("#btn-start").addEventListener("click", () => {
    switchView("view-input");
  });

  $$("#store-options [data-store]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.store = btn.dataset.store;
      filterCartByStore();
      renderInputUI();
    });
  });

  $$("#goal-options [data-goal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.goal = btn.dataset.goal;
      clearValidation();
      renderInputUI();
    });
  });

  $("#btn-reset-all").addEventListener("click", () => {
    state.store = "전체";
    state.goal = null;
    state.activeMainTab = "삼각김밥";
    state.activeSideTab = "전체";
    state.cart = {};
    clearValidation();
    renderInputUI();
    showToast("선택을 모두 초기화했어요 🔄");
  });

  $("#btn-analyze").addEventListener("click", () => {
    clearValidation();
    const mainCnt = getCartRoleCount("주식");
    const missing = [];

    if (!state.goal) {
      missing.push("오늘의 식사 목표를 선택해주세요 🎯");
      $("#card-goal").classList.add("attention");
    }
    if (mainCnt < 1) {
      missing.push("주식을 1개 이상 골라주세요 🍙");
      $("#card-main").classList.add("attention");
    }

    if (missing.length > 0) {
      const banner = $("#validation-banner");
      banner.textContent = missing.join(" · ");
      banner.classList.add("show");
      const scrollTarget = !state.goal ? $("#card-goal") : $("#card-main");
      scrollTarget.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    renderResultScreen();
    switchView("view-result");
  });

  $("#portion-slider").addEventListener("input", (e) => {
    const pct = Number(e.target.value);
    state.portionRatio = pct / 100;
    $("#portion-val-label").textContent = pct === 100 ? "100% 다 먹기" : `${pct}%만 먹기`;
    renderNutriBars(getCartItems(), state.portionRatio);
  });

  const goBackInput = () => {
    switchView("view-input");
  };
  $("#btn-back-top").addEventListener("click", goBackInput);
  $("#btn-retry").addEventListener("click", goBackInput);

  renderInputUI();
}

document.addEventListener("DOMContentLoaded", init);
