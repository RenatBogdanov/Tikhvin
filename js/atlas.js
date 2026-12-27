(() => {
  'use strict';
  const places = [
    {id:'monastery',num:'01',name:'Тихвинский Богородичный Успенский монастырь',short:'Успенский монастырь',category:'sacred',type:'САКРАЛЬНАЯ АРХИТЕКТУРА',year:1560,lat:59.653204,lon:33.521159,address:'ул. Тихвинская, монастырский ансамбль, Тихвин, Ленинградская область, Россия',description:'Монастырский ансамбль вырос вокруг почитаемой Тихвинской иконы Божией Матери. Каменный Успенский собор возвели в начале XVI века; сам монастырь был основан по указу Ивана IV в 1560 году. Его стены и храмы стали главным пространственным ориентиром исторического Тихвина.',image:'https://upload.wikimedia.org/wikipedia/commons/0/01/Tikhvin.jpg',source:'https://admtih.ru/region/history/',sourceLabel:'Историческая справка города',color:'#6F929A'},
    {id:'museum',num:'02',name:'Тихвинский историко-мемориальный музей',short:'Исторический музей',category:'culture',type:'МУЗЕЙ / ИСТОРИЧЕСКАЯ СРЕДА',year:1913,lat:59.652692,lon:33.517802,address:'Территория Богородичного Успенского монастыря, Тихвин, Ленинградская область, Россия',description:'Музей был создан в 1913 году и связан с изучением истории города, монастырского ансамбля и местной культуры. Это удобная точка, чтобы перейти от архитектурного впечатления к документам и предметам городской памяти.',image:'https://upload.wikimedia.org/wikipedia/commons/0/01/Tikhvin.jpg',source:'https://www.lenoblmus.ru/museums/tikhvinskiy-istoriko-memorialnyy-i-arkhitekturno-khudozhestvennyy-muzey',sourceLabel:'Страница музея',color:'#B7A36D'},
    {id:'lock',num:'03',name:'Исторический Тихвинский шлюз',short:'Старый шлюз',category:'water',type:'ИНЖЕНЕРНОЕ НАСЛЕДИЕ',year:1811,lat:59.65409,lon:33.52565,address:'ул. Красноармейская, 3, Тихвин, Ленинградская область, Россия',description:'Шлюзы были ключевыми сооружениями Тихвинской водной системы — крупного пути, соединявшего бассейн Волги с северо-западом России. Первый участок системы открылся в 1811 году; к середине XIX века она включала сотни километров водных путей и десятки шлюзов. Навигационная роль системы ушла в прошлое, но её инженерный след остался частью городской истории.',image:'https://cdn.tvc.ru/pictures/mood/o/114/807.jpg',source:'https://bigenc.ru/c/tikhvinskaia-vodnaia-sistema-8e2c8b',sourceLabel:'Большая российская энциклопедия',color:'#A85D47'},
    {id:'rimsky',num:'04',name:'Дом-музей Н. А. Римского-Корсакова',short:'Дом Римского-Корсакова',category:'culture',type:'МЕМОРИАЛЬНЫЙ МУЗЕЙ',year:1844,lat:59.653536,lon:33.514910,address:'ул. Римского-Корсакова, 12, Тихвин, Ленинградская область, Россия',description:'В Тихвине родился Николай Андреевич Римский-Корсаков. Мемориальный музей находится в доме, связанном с семьёй композитора: здесь рассказывают о детстве будущего автора «Шехеразады», «Снегурочки» и «Садко». Перед посещением проверьте актуальный режим работы и условия записи.',image:'https://www.lenoblmus.ru/sites/default/files/styles/spisok_materialov_standart_3_2_/public/2025-09/%D0%B0%D0%B2%D0%B3%D1%83%D1%81%D1%82-%D0%B3%D0%BE%D1%80%D0%BE%D0%B4%D0%B5%D1%86%D0%BA%D0%B8%D0%B9.jpg?itok=eLB_jsfg',source:'https://www.lenoblmus.ru/museums/gosudarstvennyy-memorialnyy-dom-muzey-na-rimskogo-korsakova',sourceLabel:'Официальная страница музея',color:'#B7A36D'},
    {id:'cathedral',num:'05',name:'Спасо-Преображенский собор',short:'Преображенский собор',category:'sacred',type:'САКРАЛЬНАЯ АРХИТЕКТУРА',year:1748,lat:59.646416,lon:33.511444,address:'пл. Свободы, 9, Тихвин, Ленинградская область, Россия',description:'Собор строился с конца XVII до середины XVIII века и стал одним из главных ориентиров исторического города вне монастырской территории. Его архитектура помогает увидеть, как религиозные центры формировали разные части Тихвина.',image:'https://sobory.ru/pic/02200/02220_20240917_0830384.jpg',source:'https://sobory.ru/article/?object=02220',sourceLabel:'Соборы России',color:'#6F929A'},
    {id:'garden',num:'06',name:'Летний сад',short:'Летний сад',category:'urban',type:'ГОРОДСКОЕ ПРОСТРАНСТВО',year:1870,lat:59.6484,lon:33.5144,address:'Летний сад, Тихвин, Ленинградская область, Россия',description:'Городской сад сложился во второй половине XIX века и стал общественным пространством для прогулок и отдыха. Его история — менее монументальный, но важный слой Тихвина: повседневная жизнь, городские привычки и зелёная среда.',image:'https://protikhvin.ru/img/letsad3.webp',source:'https://protikhvin.ru/',sourceLabel:'Городской информационный портал',color:'#788A78'}
  ];

  const mapEl = document.getElementById('map');
  const fallback = document.getElementById('map-fallback');
  const listEl = document.getElementById('place-list');
  const countEl = document.getElementById('result-count');
  const yearRange = document.getElementById('year-range');
  const yearOutput = document.getElementById('year-output');
  const searchInput = document.getElementById('place-search');
  const detail = document.getElementById('detail-panel');
  const filterInputs = [...document.querySelectorAll('#category-filters input')];
  if (!mapEl || !listEl || !countEl || !yearRange || !yearOutput || !searchInput || !detail) return;

  let map = null;
  const markers = new Map();
  let currentPlace = null;
  let selectedYear = Number(yearRange.value) || 2026;

  const escapeHtml = value => String(value).replace(/[&<>"']/g, char => ({
    '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'
  })[char]);

  const getVisible = () => {
    const active = new Set(filterInputs.filter(input => input.checked).map(input => input.value));
    const query = searchInput.value.trim().toLocaleLowerCase('ru');
    return places.filter(place => active.has(place.category) &&
      place.year <= selectedYear &&
      (!query || `${place.name} ${place.short} ${place.type} ${place.description}`.toLocaleLowerCase('ru').includes(query)));
  };

  function showDetails(place) {
    currentPlace = place.id;
    document.querySelectorAll('.place-item').forEach(item =>
      item.setAttribute('aria-current', String(item.dataset.id === place.id)));

    detail.innerHTML = `<article class="detail-content">
      <div>
        <div class="eyebrow">${escapeHtml(place.type)} / ${place.num}</div>
        <h2>${escapeHtml(place.name)}</h2>
        <div class="detail-meta">ДАТА В АТЛАСЕ // ${place.year} &nbsp;·&nbsp; ${escapeHtml(place.address)}</div>
        <p>${escapeHtml(place.description)}</p>
        <div class="detail-actions">
          <a href="https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=17/${place.lat}/${place.lon}" target="_blank" rel="noopener noreferrer">ОТКРЫТЬ НА OSM ↗</a>
          <a href="${escapeHtml(place.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(place.sourceLabel)} ↗</a>
        </div>
      </div>
      <img src="${escapeHtml(place.image)}" alt="${escapeHtml(place.short)}" loading="lazy" onerror="this.hidden=true">
    </article>`;

    if (map && markers.has(place.id)) {
      map.flyTo([place.lat, place.lon], 16, {duration: .5});
      markers.get(place.id).openPopup();
    }
  }

  function renderList() {
    const visible = getVisible();
    countEl.textContent = String(visible.length).padStart(2, '0');
    listEl.innerHTML = visible.length ? visible.map(place =>
      `<button type="button" class="place-item" data-id="${place.id}" aria-current="${String(currentPlace === place.id)}">
        <span class="place-num">${place.num}</span>
        <span><strong>${escapeHtml(place.short)}</strong><small>${escapeHtml(place.type)} · ${place.year}</small></span>
      </button>`).join('') : '<div class="no-results">По этому запросу ничего не найдено.</div>';

    listEl.querySelectorAll('.place-item').forEach(button => {
      button.addEventListener('click', () => {
        const place = places.find(item => item.id === button.dataset.id);
        if (place) showDetails(place);
      });
    });

    if (map) {
      visible.forEach(place => markers.get(place.id)?.addTo(map));
      markers.forEach((marker, id) => {
        if (!visible.some(place => place.id === id)) map.removeLayer(marker);
      });
    }

    if (currentPlace && !visible.some(place => place.id === currentPlace)) {
      currentPlace = null;
      detail.innerHTML = '<div class="detail-empty"><span class="detail-index">FILTER / —</span><div><h2>Объект скрыт фильтрами</h2><p>Измените тему, поиск или год, чтобы вернуть его в список.</p></div><span class="detail-cross">＋</span></div>';
    }
  }

  function makeIcon(place) {
    return L.divIcon({
      className: '',
      html: `<div class="custom-marker" style="background:${place.color}">${place.num}</div>`,
      iconSize: [25, 25],
      iconAnchor: [12, 12]
    });
  }

  function initMap() {
    if (!window.L) {
      if (fallback) fallback.style.display = 'block';
      renderList();
      return;
    }
    try {
      map = L.map(mapEl, {scrollWheelZoom: false, zoomControl: true})
        .setView([59.6518, 33.5195], 14);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
      }).addTo(map);

      places.forEach(place => {
        const marker = L.marker([place.lat, place.lon], {
          icon: makeIcon(place), title: place.name
        }).bindPopup(`<strong>${escapeHtml(place.short)}</strong><span>${escapeHtml(place.type)}</span>`);
        marker.on('click', () => showDetails(place));
        markers.set(place.id, marker);
      });
      if (fallback) fallback.style.display = 'none';
      renderList();
      window.setTimeout(() => map?.invalidateSize(), 250);
    } catch (error) {
      console.error('Не удалось инициализировать карту:', error);
      if (fallback) fallback.style.display = 'block';
      map = null;
      renderList();
    }
  }

  function setYear(year) {
    selectedYear = Number(year);
    yearOutput.value = String(selectedYear);
    yearOutput.textContent = String(selectedYear);
    const events = [...document.querySelectorAll('.timeline-event')];
    const activeEvent = events.filter(event => Number(event.dataset.year) <= selectedYear).pop();
    events.forEach(event => event.classList.toggle('active', event === activeEvent));

    const milestones = {
      1383:'Ранний городской слой: погост и деревянная церковь.',
      1515:'Каменный Успенский собор уже формирует монастырский центр.',
      1560:'Основан Богородичный Успенский монастырь.',
      1773:'Тихвин получает статус уездного города.',
      1811:'Открывается первый участок Тихвинской водной системы.',
      1844:'В городе рождается Николай Андреевич Римский-Корсаков.',
      1941:'Город освобождён 9 декабря 1941 года.',
      2010:'Тихвину присвоено почётное звание «Город воинской славы».',
      2026:'Показаны объекты всех представленных исторических периодов.'
    };
    const lastMilestone = Object.keys(milestones).map(Number).filter(yearValue => yearValue <= selectedYear).pop();
    const note = document.getElementById('period-note');
    if (note) note.textContent = milestones[lastMilestone] || 'Показаны объекты, известные к выбранному году.';
    renderList();
  }

  filterInputs.forEach(input => input.addEventListener('change', renderList));
  searchInput.addEventListener('input', renderList);
  yearRange.addEventListener('input', event => setYear(event.target.value));
  document.getElementById('clear-filters')?.addEventListener('click', () => {
    filterInputs.forEach(input => { input.checked = true; });
    searchInput.value = '';
    yearRange.value = '2026';
    setYear(2026);
  });
  document.querySelectorAll('.timeline-event').forEach(button => {
    button.addEventListener('click', () => {
      yearRange.value = button.dataset.year;
      setYear(button.dataset.year);
    });
  });

  initMap();
  renderList();
})();