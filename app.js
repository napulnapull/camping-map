// ── 상수 ─────────────────────────────────────────────────────────
const STORAGE_KEY   = 'camping_sites';
const FAV_KEY       = 'camping_favs';
const TILE_URL      = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
const TILE_ATTR     = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/">CARTO</a>';

// ── 기본 샘플 데이터 ─────────────────────────────────────────────
const SEED = [
  { id:'s1', name:'용화산 계곡 노지',  region:'강원 화천군', desc:'맑은 계곡 옆 넓은 평지, 여름 피서지로 인기', tags:['계곡','주차','펫OK'], lat:38.0623, lng:127.7089, mine:false },
  { id:'s2', name:'방태산 노지캠핑',   region:'강원 인제군', desc:'울창한 원시림 속, 고요한 분위기', tags:['계곡','주차'], lat:38.0895, lng:128.3020, mine:false },
  { id:'s3', name:'두타산 무릉계곡',   region:'강원 동해시', desc:'폭포 인근, 일출 명소. 가을 단풍 최고', tags:['계곡','화장실'], lat:37.4402, lng:129.0310, mine:false },
  { id:'s4', name:'덕유산 능선 노지',  region:'전북 무주군', desc:'고산 초원 지대, 여름에도 서늘한 기온', tags:['주차'], lat:35.8593, lng:127.7481, mine:false },
  { id:'s5', name:'지리산 노고단 인근',region:'전남 구례군', desc:'운해 장관, 봄 야생화 군락지', tags:['화장실','수도'], lat:35.3193, lng:127.5615, mine:false },
  { id:'s6', name:'소백산 철쭉 평원',  region:'충북 단양군', desc:'5월 철쭉 군락, 능선 트레킹 연계 가능', tags:['주차','화로대'], lat:36.9595, lng:128.4889, mine:false },
];

// ── 상태 ─────────────────────────────────────────────────────────
let sites    = loadSites();
let favs     = loadFavs();
let markers  = {};           // id → Leaflet marker
let pendingLatLng = null;
let activeFilter  = 'all';

// ── localStorage 헬퍼 ────────────────────────────────────────────
function loadSites() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [...SEED];
  } catch { return [...SEED]; }
}
function saveSites() { localStorage.setItem(STORAGE_KEY, JSON.stringify(sites)); }

function loadFavs() {
  try {
    const raw = localStorage.getItem(FAV_KEY);
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch { return new Set(); }
}
function saveFavs() { localStorage.setItem(FAV_KEY, JSON.stringify([...favs])); }

// ── 지도 초기화 ─────────────────────────────────────────────────
const map = L.map('map', { center:[36.5, 127.8], zoom:7, zoomControl:true });
L.tileLayer(TILE_URL, { attribution: TILE_ATTR, maxZoom:19 }).addTo(map);

// ── 마커 아이콘 ──────────────────────────────────────────────────
function makeIcon(site) {
  const cls = site.mine ? 'my' : (favs.has(site.id) ? 'fav' : '');
  return L.divIcon({
    className: '',
    html: `<div class="c-marker ${cls}"><span>⛺</span></div>`,
    iconSize: [36,36], iconAnchor:[18,36], popupAnchor:[0,-40],
  });
}

// ── 팝업 HTML ────────────────────────────────────────────────────
function popupHtml(site) {
  const isFav  = favs.has(site.id);
  const tagStr = site.tags.length ? site.tags.map(t=>`<span class="p-tag">${t}</span>`).join('') : '';
  const delBtn = site.mine
    ? `<button class="del-btn" onclick="event.stopPropagation();deleteSite('${site.id}')">🗑 삭제</button>`
    : '';
  return `
    <div class="popup-inner">
      <h3>${site.name}</h3>
      <p class="p-region">${site.region}</p>
      ${site.desc ? `<p class="p-desc">${site.desc}</p>` : ''}
      ${tagStr ? `<div class="p-tags">${tagStr}</div>` : ''}
    </div>
    <div class="popup-actions">
      <button class="${isFav ? 'fav-active' : ''}" onclick="event.stopPropagation();toggleFav('${site.id}')">
        ${isFav ? '♥ 즐겨찾기 해제' : '♡ 즐겨찾기'}
      </button>
      ${delBtn}
    </div>`;
}

// ── 마커 추가 / 갱신 ────────────────────────────────────────────
function addMarker(site) {
  if (markers[site.id]) map.removeLayer(markers[site.id]);
  const m = L.marker([site.lat, site.lng], { icon: makeIcon(site) })
    .bindPopup(popupHtml(site), { maxWidth:280 })
    .addTo(map);
  markers[site.id] = m;
}

function refreshMarker(site) {
  if (!markers[site.id]) return;
  markers[site.id].setIcon(makeIcon(site));
  markers[site.id].setPopupContent(popupHtml(site));
}

// ── 전체 마커 렌더 ───────────────────────────────────────────────
function renderAll() {
  // 기존 마커 제거
  Object.values(markers).forEach(m => map.removeLayer(m));
  markers = {};

  const filtered = getFiltered();
  filtered.forEach(addMarker);
  renderList(filtered);
}

function getFiltered() {
  if (activeFilter === 'fav') return sites.filter(s => favs.has(s.id));
  if (activeFilter === 'my')  return sites.filter(s => s.mine);
  return sites;
}

// ── 사이드 목록 렌더 ────────────────────────────────────────────
function renderList(list) {
  const ul = document.getElementById('camping-list');
  ul.innerHTML = '';
  document.getElementById('list-count').textContent = `캠핑장 ${list.length}곳`;

  list.forEach(site => {
    const isFav = favs.has(site.id);
    const li = document.createElement('li');
    li.innerHTML = `
      <div class="cl-name">
        <span>${site.name}</span>
        <button class="fav-star ${isFav ? 'active' : ''}" data-id="${site.id}" aria-label="즐겨찾기">★</button>
      </div>
      <div class="cl-region">${site.region}</div>
      ${site.tags.length ? `<div class="cl-tags">${site.tags.map(t=>`<span class="cl-tag">${t}</span>`).join('')}</div>` : ''}
    `;
    li.querySelector('.cl-name > span').addEventListener('click', () => flyTo(site));
    li.querySelector('.fav-star').addEventListener('click', e => {
      e.stopPropagation();
      toggleFav(site.id);
    });
    ul.appendChild(li);
  });
}

function flyTo(site) {
  map.flyTo([site.lat, site.lng], 13, { animate:true, duration:.8 });
  setTimeout(() => markers[site.id]?.openPopup(), 900);
}

// ── 즐겨찾기 토글 ────────────────────────────────────────────────
window.toggleFav = function(id) {
  if (favs.has(id)) favs.delete(id); else favs.add(id);
  saveFavs();
  const site = sites.find(s => s.id === id);
  if (site) refreshMarker(site);
  // 현재 필터가 fav면 전체 재렌더
  if (activeFilter === 'fav') renderAll();
  else renderList(getFiltered());
};

// ── 삭제 ────────────────────────────────────────────────────────
window.deleteSite = function(id) {
  if (!confirm('이 캠핑장을 삭제할까요?')) return;
  if (markers[id]) { map.removeLayer(markers[id]); delete markers[id]; }
  favs.delete(id);
  sites = sites.filter(s => s.id !== id);
  saveSites(); saveFavs();
  renderList(getFiltered());
};

// ── 검색 ────────────────────────────────────────────────────────
const searchInput   = document.getElementById('search-input');
const searchClear   = document.getElementById('search-clear');
const searchResults = document.getElementById('search-results');

function renderSearch(q) {
  q = q.trim().toLowerCase();
  searchResults.innerHTML = '';
  if (!q) { searchResults.hidden = true; return; }

  const hits = sites.filter(s =>
    s.name.toLowerCase().includes(q) || s.region.toLowerCase().includes(q)
  );

  if (!hits.length) {
    searchResults.innerHTML = '<li class="no-result">검색 결과가 없습니다.</li>';
  } else {
    hits.forEach(site => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="result-name">${highlight(site.name, q)}</span><span class="result-region">${site.region}</span>`;
      li.addEventListener('click', () => {
        flyTo(site);
        searchInput.value = site.name;
        searchResults.hidden = true;
      });
      searchResults.appendChild(li);
    });
  }
  searchResults.hidden = false;
}

function highlight(text, q) {
  const idx = text.toLowerCase().indexOf(q);
  if (idx < 0) return text;
  return text.slice(0,idx) + `<mark style="background:#d4edda;border-radius:2px">${text.slice(idx,idx+q.length)}</mark>` + text.slice(idx+q.length);
}

searchInput.addEventListener('input', () => renderSearch(searchInput.value));
searchClear.addEventListener('click', () => {
  searchInput.value = ''; searchResults.hidden = true; searchInput.focus();
});
document.addEventListener('click', e => {
  if (!document.getElementById('search-container').contains(e.target)) searchResults.hidden = true;
});

// 키보드 네비게이션
searchInput.addEventListener('keydown', e => {
  const items = [...searchResults.querySelectorAll('li:not(.no-result)')];
  if (!items.length) return;
  const ai = items.findIndex(el => el.classList.contains('active'));
  if (e.key === 'ArrowDown') { e.preventDefault(); move(items, ai < items.length-1 ? ai+1 : 0); }
  else if (e.key === 'ArrowUp') { e.preventDefault(); move(items, ai > 0 ? ai-1 : items.length-1); }
  else if (e.key === 'Enter') { items.find(el=>el.classList.contains('active'))?.click(); }
  else if (e.key === 'Escape') { searchResults.hidden = true; }
});
function move(items, idx) { items.forEach(el=>el.classList.remove('active')); items[idx].classList.add('active'); }

// ── 필터 바 ─────────────────────────────────────────────────────
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeFilter = btn.dataset.filter;
    renderAll();
  });
});

// ── 목록 패널 ───────────────────────────────────────────────────
const listPanel  = document.getElementById('list-panel');
const listOpenBtn = document.getElementById('list-open-btn');

document.getElementById('list-toggle').addEventListener('click', closeList);
listOpenBtn.addEventListener('click', openList);

function openList()  { listPanel.classList.add('open'); listOpenBtn.classList.add('hidden'); }
function closeList() { listPanel.classList.remove('open'); listOpenBtn.classList.remove('hidden'); }

// ── 힌트 숨기기 ─────────────────────────────────────────────────
const hint = document.getElementById('map-hint');
map.once('click', () => { hint.classList.add('hide'); setTimeout(()=>hint.remove(), 400); });

// ── 지도 클릭 → 등록 모달 ───────────────────────────────────────
// 팝업이 열려있을 때 팝업 내부 버튼 클릭이 전파되지 않도록 방어
map.on('click', e => {
  if (e.originalEvent?.target?.closest?.('.leaflet-popup')) return;
  openModal(e.latlng);
});

function openModal(latlng) {
  pendingLatLng = latlng;
  document.getElementById('f-lat').value = latlng.lat.toFixed(6);
  document.getElementById('f-lng').value = latlng.lng.toFixed(6);
  document.getElementById('f-name').value = '';
  document.getElementById('f-region').value = '';
  document.getElementById('f-desc').value = '';
  document.querySelectorAll('#tag-group input').forEach(cb => cb.checked = false);
  document.getElementById('modal-overlay').hidden = false;
  setTimeout(()=>document.getElementById('f-name').focus(), 50);
}

function closeModal() {
  document.getElementById('modal-overlay').hidden = true;
  pendingLatLng = null;
}

document.getElementById('modal-close').addEventListener('click', closeModal);
document.getElementById('modal-cancel').addEventListener('click', closeModal);
document.getElementById('modal-overlay').addEventListener('click', e => {
  if (e.target === document.getElementById('modal-overlay')) closeModal();
});

// 등록 제출
document.getElementById('modal-submit').addEventListener('click', () => {
  const name   = document.getElementById('f-name').value.trim();
  const region = document.getElementById('f-region').value.trim();
  if (!name || !region) { alert('이름과 지역은 필수 입력 항목입니다.'); return; }

  const tags = [...document.querySelectorAll('#tag-group input:checked')].map(cb => cb.value);
  const site = {
    id:     'u' + Date.now(),
    name,
    region,
    desc:   document.getElementById('f-desc').value.trim(),
    tags,
    lat:    pendingLatLng.lat,
    lng:    pendingLatLng.lng,
    mine:   true,
  };

  sites.push(site);
  saveSites();
  addMarker(site);
  renderList(getFiltered());
  closeModal();
  map.flyTo([site.lat, site.lng], 14, { animate:true, duration:.7 });
  setTimeout(() => markers[site.id]?.openPopup(), 800);
});

// ── 초기 렌더 ───────────────────────────────────────────────────
renderAll();
