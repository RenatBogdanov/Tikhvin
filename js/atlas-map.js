(() => {
  'use strict';

  const $ = id => document.getElementById(id);
  const mapEl = $('map');
  if (!mapEl) return;

  const COLORS = {
    sacred: '#A75F49',
    culture: '#BBA36B',
    water: '#6D929E',
    urban: '#768875'
  };

  // Locations are sourced and dated individually. The waterway itself is drawn
  // from OpenStreetMap vector geometry, not from an invented hand-drawn line.
  const places = [
    {
      id: 'uspensky-cathedral', n: '01', name: 'Успенский собор',
      category: 'sacred', kind: 'Собор', date: 1515,
      coordinates: [33.521159, 59.653204],
      address: 'ул. Тихвинская, 1, Тихвин, Ленинградская область',
      description: 'Каменный собор Тихвинского Богородичного монастыря. Строительство началось в 1507 году и завершилось в 1515-м. Собор стал архитектурным ядром монастырского ансамбля и важнейшим ориентиром старого Тихвина.',
      source: 'https://sobory.ru/article/?object=05268',
      sourceLabel: 'Соборы России'
    },
    {
      id: 'uspensky-monastery', n: '02', name: 'Богородичный Успенский монастырь',
      category: 'sacred', kind: 'Монастырский ансамбль', date: 1560,
      coordinates: [33.520683, 59.652950],
      address: 'ул. Тихвинская, 1, Тихвин, Ленинградская область',
      description: 'Монастырь основан в 1560 году по повелению Ивана IV. Его возникновение связано с почитанием Тихвинской иконы Божией Матери. Каменные стены, башни и храмы формируют один из главных исторических ансамблей города.',
      source: 'https://sobory.ru/article/?object=00115',
      sourceLabel: 'Соборы России'
    },
    {
      id: 'ascension-gate', n: '03', name: 'Церковь Вознесения Господня',
      category: 'sacred', kind: 'Надвратная церковь', date: 1593,
      coordinates: [33.519545, 59.653127],
      address: 'Монастырский ансамбль, Тихвин, Ленинградская область',
      description: 'Надвратная церковь Вознесения построена в 1591–1593 годах и входит в исторический ансамбль Успенского монастыря.',
      source: 'https://sobory.ru/article/?object=05270',
      sourceLabel: 'Соборы России'
    },
    {
      id: 'vedensky-monastery', n: '04', name: 'Введенский женский монастырь',
      category: 'sacred', kind: 'Монастырский ансамбль', date: 1560,
      coordinates: [33.509349, 59.653042],
      address: 'ул. Зайцева, Тихвин, Ленинградская область',
      description: 'Введенский монастырь возник в XVI веке, в период основания главных монастырских центров Тихвина. Его история образует отдельный, менее известный слой городской сакральной географии.',
      source: 'https://sobory.ru/article/?object=00547',
      sourceLabel: 'Соборы России'
    },
    {
      id: 'rimsky-museum', n: '05', name: 'Дом-музей Н. А. Римского-Корсакова',
      category: 'culture', kind: 'Мемориальный музей', date: 1801,
      coordinates: [33.515083, 59.653558],
      address: 'ул. Римского-Корсакова, 12, Тихвин, Ленинградская область',
      description: 'Мемориальный дом связан с семьёй композитора Николая Андреевича Римского-Корсакова, родившегося в Тихвине в 1844 году. Дом построен в начале XIX века; музей открылся в 1944 году. Перед посещением уточняйте режим работы.',
      source: 'https://www.lenoblmus.ru/museums/gosudarstvennyy-memorialnyy-dom-muzey-na-rimskogo-korsakova',
      sourceLabel: 'Ленинградское областное музейное агентство'
    },
    {
      id: 'preobrazhensky', n: '06', name: 'Спасо-Преображенский собор',
      category: 'sacred', kind: 'Собор', date: 1748,
      coordinates: [33.511444, 59.646416],
      address: 'пл. Свободы, 9, Тихвин, Ленинградская область',
      description: 'Строительство собора началось в конце XVII века и завершилось в 1748 году. Храм стал важным центром исторического посада и отдельным архитектурным акцентом за пределами монастырского ансамбля.',
      source: 'https://sobory.ru/article/?object=02220',
      sourceLabel: 'Соборы России'
    },
    {
      id: 'railway-station', n: '07', name: 'Железнодорожный вокзал Тихвина',
      category: 'urban', kind: 'Транспортная инфраструктура', date: 1905,
      coordinates: [33.504747, 59.636845],
      address: 'Привокзальная площадь, 1, Тихвин, Ленинградская область',
      description: 'Железная дорога изменила транспортную географию Тихвина. К началу XX века железнодорожное сообщение постепенно перетягивало на себя грузовые потоки, прежде связанные с водными путями.',
      source: 'https://admtih.ru/files/book/Tikhvin_2.pdf',
      sourceLabel: 'История Тихвина, муниципальное издание'
    }
  ];

  const timeline = [
    { year: 1678, title: 'Старый город', short: 'План Тихвина XVII века', text: 'В Президентской библиотеке хранится план Тихвина 1678 года. Он позволяет исследовать город до утверждения регулярной планировки XVIII века.', source: 'https://www.prlib.ru/section/683258', label: 'Президентская библиотека' },
    { year: 1770, title: 'План Квасова', short: 'Новая регулярная планировка', text: 'После пожара 1770 года для Тихвина разрабатывался регулярный план. Материалы по истории архитектурного проектирования сохраняют планировочные решения этого периода.', source: 'https://tehne.com/library/sovremennye-problemy-istorii-i-teorii-arhitektury-sbornik-materialov-vi-vserossiyskoy-nauchno-prakticheskoy-konferencii-s-peterburg-2021', label: 'Сборник по истории архитектуры' },
    { year: 1783, title: 'План Михаила Панкратова', short: 'Рукописный план нового города', text: 'План новоучреждённого города составлен землемером прапорщиком Михаилом Панкратовым 22 января 1783 года. На нём показано деление на кварталы. Документ опубликован как отдельный архивный объект и здесь не накладывается на современную карту: геопривязка не подтверждена.', source: 'https://commons.wikimedia.org/wiki/File:Tikhvin_plan_1783.jpg', label: 'Wikimedia Commons · общественное достояние' },
    { year: 1802, title: 'Проект водного пути', short: 'Утверждение проекта', text: '1 января 1802 года Александр I утвердил проект Тихвинской водной системы — сложного пути, соединявшего бассейн Волги с северо-западными водными коммуникациями.', source: 'https://admtih.ru/files/book/Tikhvin_2.pdf', label: 'История Тихвина, муниципальное издание' },
    { year: 1811, title: 'Открытие водной системы', short: 'Начало навигации', text: 'Первый участок Тихвинской водной системы был открыт в 1811 году. Каналы, реки и шлюзы на протяжении полутора столетий определяли транспортное значение города и окрестностей.', source: 'https://admtih.ru/files/book/Tikhvin_2.pdf', label: 'История Тихвина, муниципальное издание' },
    { year: 1830, title: 'Гидрографическая карта', short: 'Водный путь на картах', text: 'В историческом издании опубликованы материалы гидрографического описания Тихвинской системы. Они позволяют изучать инженерную сеть как самостоятельный ландшафтный объект.', source: 'https://admtih.ru/files/book/Tikhvin_2.pdf', label: 'История Тихвина, муниципальное издание' },
    { year: 1895, title: 'Карта Тихвинского уезда', short: 'Окружение города', text: 'Карта уезда показывает Тихвин в более широком контексте — среди дорог, поселений, рек и сельских территорий. Важный документ для изучения региональных связей.', source: 'https://admtih.ru/files/book/Tikhvin_2.pdf', label: 'История Тихвина, муниципальное издание' },
    { year: 1905, title: 'Железная дорога', short: 'Новая транспортная ось', text: 'Железнодорожное сообщение стало важным конкурентом водного пути. В начале XX века грузовые потоки всё заметнее переходили на железную дорогу.', source: 'https://admtih.ru/files/book/Tikhvin_2.pdf', label: 'История Тихвина, муниципальное издание' },
    { year: 1941, title: 'Тихвинская операция', short: 'Город в годы войны', text: 'В ноябре–декабре 1941 года район Тихвина стал местом крупной военной операции, имевшей значение для коммуникаций и снабжения Ленинграда. В дальнейшем город получил почётное звание «Город воинской славы».', source: 'https://admtih.ru/region/history/', label: 'Администрация Тихвинского района' },
    { year: 1966, title: 'Конец навигации', short: 'Закрытие водной системы', text: 'Тихвинская водная система постепенно утратила транспортное значение и была закрыта для навигации в 1966 году. Её следы остались в планировке, гидрографии и инженерном наследии региона.', source: 'https://admtih.ru/files/book/Tikhvin_2.pdf', label: 'История Тихвина, муниципальное издание' },
    { year: 2026, title: 'Тихвин сегодня', short: 'Современная карта', text: 'Современная карта построена на данных OpenStreetMap и OpenFreeMap. Историческая шкала ниже показывает события и архивные документы, а не реконструирует каждый год городской застройки. Подложка остаётся современной при любом выбранном годе.', source: 'https://www.openstreetmap.org/copyright', label: 'OpenStreetMap contributors' }
  ];

  const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[ch]));

  const state = {
    map: null,
    selected: null,
    categories: new Set(['sacred', 'culture', 'water', 'urban']),
    showWater: true,
    year: 1783,
    playing: false,
    playTimer: null,
    pointsAdded: false,
    waterLayerReady: false,
    buildingLayerReady: false,
    rasterFallback: false,
    scale: null
  };

  const pointData = {
    type: 'FeatureCollection',
    features: places.map(place => ({
      type: 'Feature',
      id: place.id,
      properties: {
        id: place.id, number: place.n, title: place.name,
        category: place.category, date: place.date
      },
      geometry: { type: 'Point', coordinates: place.coordinates }
    }))
  };

  function getVisiblePlaces() {
    const query = $('place-search').value.trim().toLocaleLowerCase('ru');
    return places.filter(place => state.categories.has(place.category) &&
      (place.date <= state.year || state.year === 2026) &&
      (!query || [place.name, place.kind, place.address, place.description].join(' ').toLocaleLowerCase('ru').includes(query)));
  }

  function drawPlaceList() {
    const visible = getVisiblePlaces();
    $('place-count').textContent = String(visible.length).padStart(2, '0');
    const existingList = $('place-list');
    existingList.innerHTML = visible.length ? visible.map(place => `
      <button type="button" data-place-id="${escapeHTML(place.id)}" aria-current="${String(state.selected === place.id)}">
        <span class="list-number">${escapeHTML(place.n)}</span>
        <span><strong>${escapeHTML(place.name)}</strong><small>${escapeHTML(place.kind)} · ${place.date}</small></span>
      </button>`).join('') : '<div class="no-results">Нет объектов для выбранного среза.</div>';

    existingList.querySelectorAll('[data-place-id]').forEach(button => {
      button.addEventListener('click', () => {
        const place = places.find(item => item.id === button.dataset.placeId);
        if (place) selectPlace(place, true);
      });
    });
  }

  function renderDetail(place) {
    const panel = $('selected-place');
    if (!place) {
      panel.innerHTML = `<div class="empty-selection">
        <span class="selection-index">ОБЪЕКТ НЕ ВЫБРАН</span>
        <h2>Выберите место на карте</h2>
        <p>Здесь появится историческая справка, дата, адрес и ссылка на источник.</p>
      </div>`;
      return;
    }

    panel.innerHTML = `<article class="place-detail">
      <span class="selection-index">${escapeHTML(place.kind)} / ${place.n || 'OSM'}</span>
      <h2>${escapeHTML(place.name)}</h2>
      <p class="place-subtitle">${place.date ? 'ДАТА В АТЛАСЕ / ' + place.date : 'ДАТА ПОСТРОЙКИ НЕ УКАЗАНА'}</p>
      <p>${escapeHTML(place.description || 'Сведения об объекте загружены из OpenStreetMap. Дата постройки и историческая справка пока не подтверждены.')}</p>
      <div class="place-facts">
        ${place.address ? `<div><strong>Адрес:</strong> ${escapeHTML(place.address)}</div>` : ''}
        ${place.osmType ? `<div><strong>Тип:</strong> ${escapeHTML(place.osmType)}</div>` : ''}
        ${place.osmId ? `<div><strong>OSM:</strong> ${escapeHTML(place.osmType + ' ' + place.osmId)}</div>` : ''}
      </div>
      <div class="place-actions">
        ${place.source ? `<a href="${escapeHTML(place.source)}" target="_blank" rel="noopener">${escapeHTML(place.sourceLabel || 'ИСТОЧНИК')} ↗</a>` : ''}
        <a href="https://www.openstreetmap.org/?mlat=${place.coordinates[1]}&mlon=${place.coordinates[0]}#map=18/${place.coordinates[1]}/${place.coordinates[0]}" target="_blank" rel="noopener">ОТКРЫТЬ В OSM ↗</a>
      </div>
    </article>`;
  }

  function selectPlace(place, flyTo) {
    state.selected = place.id;
    renderDetail(place);
    drawPlaceList();
    if (flyTo && state.map) {
      state.map.flyTo({ center: place.coordinates, zoom: Math.max(state.map.getZoom(), 16), duration: 650 });
    }
  }

  function paintPoints() {
    if (!state.map || !state.pointsAdded) return;
    const visibleIds = new Set(getVisiblePlaces().map(place => place.id));
    const filter = ['in', ['get', 'id'], ['literal', [...visibleIds]]];
    if (state.map.getLayer('tikhvin-poi-circles')) state.map.setFilter('tikhvin-poi-circles', filter);
    if (state.map.getLayer('tikhvin-poi-labels')) state.map.setFilter('tikhvin-poi-labels', filter);
    if (state.selected) {
      const selected = places.find(place => place.id === state.selected);
      if (selected && !visibleIds.has(selected.id)) {
        state.selected = null;
        renderDetail(null);
      }
    }
  }

  function colorExpression() {
    return ['match', ['get', 'category'],
      'sacred', COLORS.sacred,
      'culture', COLORS.culture,
      'water', COLORS.water,
      'urban', COLORS.urban,
      '#768875'];
  }

  function addPOILayers() {
    const map = state.map;
    map.addSource('tikhvin-poi', { type: 'geojson', data: pointData });
    map.addLayer({
      id: 'tikhvin-poi-circles', type: 'circle', source: 'tikhvin-poi',
      paint: {
        'circle-radius': ['interpolate', ['linear'], ['zoom'], 11, 4, 14, 6, 17, 8],
        'circle-color': colorExpression(),
        'circle-stroke-color': '#F0F0E8',
        'circle-stroke-width': 1.7,
        'circle-opacity': 0.96
      }
    });
    const style = map.getStyle();
    const symbolStyle = style.layers.find(layer =>
      layer.type === 'symbol' && Array.isArray(layer.layout?.['text-font'])
    );
    // A raster-only fallback has no glyph endpoint; keep clickable POI circles there.
    if (style.glyphs && symbolStyle) {
      map.addLayer({
        id: 'tikhvin-poi-labels', type: 'symbol', source: 'tikhvin-poi',
        minzoom: 14,
        layout: {
          'text-field': ['get', 'number'],
          'text-font': symbolStyle.layout['text-font'],
          'text-size': 10,
          'text-offset': [0, 1.15],
          'text-allow-overlap': false
        },
        paint: { 'text-color': '#203B35', 'text-halo-color': '#F0F0E8', 'text-halo-width': 1.4 }
      });
    }
    state.pointsAdded = true;

    map.on('click', 'tikhvin-poi-circles', event => {
      const feature = event.features?.[0];
      if (!feature) return;
      const place = places.find(item => item.id === feature.properties.id);
      if (place) selectPlace(place, false);
    });
    map.on('mouseenter', 'tikhvin-poi-circles', () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'tikhvin-poi-circles', () => { map.getCanvas().style.cursor = ''; });
    paintPoints();
  }

  function addReferenceLayers() {
    const map = state.map;
    // OpenFreeMap vector tiles are OpenMapTiles-compatible.
    map.addSource('tikhvin-openfreemap', {
      type: 'vector',
      url: 'https://tiles.openfreemap.org/planet'
    });

    const firstSymbol = map.getStyle().layers.find(layer => layer.type === 'symbol')?.id;

    map.addLayer({
      id: 'tikhvin-waterways',
      type: 'line',
      source: 'tikhvin-openfreemap',
      'source-layer': 'waterway',
      filter: ['in', ['get', 'class'], ['literal', ['river', 'canal', 'stream', 'ditch']]],
      paint: {
        'line-color': '#7C9EAA',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10, 0.7, 14, 1.8, 17, 3.2],
        'line-opacity': 0.62
      }
    }, firstSymbol);

    map.addLayer({
      id: 'tikhvin-waterway',
      type: 'line',
      source: 'tikhvin-openfreemap',
      'source-layer': 'waterway',
      filter: ['any',
        ['==', ['get', 'name'], 'Тихвинка'],
        ['==', ['get', 'name:ru'], 'Тихвинка'],
        ['==', ['get', 'name:latin'], 'Tikhvinka']
      ],
      paint: {
        'line-color': '#6D929E',
        'line-width': ['interpolate', ['linear'], ['zoom'], 10, 1.4, 14, 3.3, 17, 6],
        'line-opacity': 0.95
      }
    }, firstSymbol);

    // A barely visible hit layer makes ordinary OSM building footprints selectable.
    map.addLayer({
      id: 'tikhvin-building-hit',
      type: 'fill',
      source: 'tikhvin-openfreemap',
      'source-layer': 'building',
      minzoom: 15,
      paint: { 'fill-color': '#203B35', 'fill-opacity': 0.015 }
    }, firstSymbol);

    map.addLayer({
      id: 'tikhvin-building-3d',
      type: 'fill-extrusion',
      source: 'tikhvin-openfreemap',
      'source-layer': 'building',
      minzoom: 14,
      layout: { visibility: 'none' },
      filter: ['!=', ['get', 'hide_3d'], true],
      paint: {
        'fill-extrusion-color': [
          'interpolate', ['linear'], ['coalesce', ['get', 'render_height'], 5],
          5, '#D5D5C9', 25, '#AEBDAF', 70, '#899F95'
        ],
        'fill-extrusion-height': ['interpolate', ['linear'], ['zoom'], 14, 0, 16, ['coalesce', ['get', 'render_height'], 5]],
        'fill-extrusion-base': ['coalesce', ['get', 'render_min_height'], 0],
        'fill-extrusion-opacity': 0.88
      }
    }, firstSymbol);

    state.buildingLayerReady = true;
    state.waterLayerReady = true;

    map.on('click', 'tikhvin-building-hit', event => {
      if (!event.features?.length) return;
      const feature = event.features[0];
      const props = feature.properties || {};
      const coords = event.lngLat.toArray();
      const addr = [
        props['addr:street'] || props['addr:place'],
        props['addr:housenumber'],
        props['addr:city'] || 'Тихвин'
      ].filter(Boolean).join(', ');

      const rawType = props.building || props.amenity || props.shop || props.tourism || 'building';
      selectPlace({
        id: 'osm-' + (props.id || Math.round(coords[0] * 1e5) + '-' + Math.round(coords[1] * 1e5)),
        name: props.name || props['name:ru'] || 'Здание без названия',
        kind: rawType,
        osmType: 'building',
        osmId: props.id || 'не указан',
        coordinates: coords,
        address: addr || 'Адрес не указан',
        date: null,
        description: 'Карточка содержит только сведения, опубликованные в OpenStreetMap. Дата постройки, архитектурный стиль и историческое значение не подтверждены этим набором данных.',
        source: 'https://www.openstreetmap.org/',
        sourceLabel: 'OpenStreetMap'
      }, false);
    });
    map.on('mouseenter', 'tikhvin-building-hit', () => { map.getCanvas().style.cursor = 'pointer'; });
    map.on('mouseleave', 'tikhvin-building-hit', () => { map.getCanvas().style.cursor = ''; });
  }

  function setMapMode(mode) {
    const is3d = mode === '3d';
    state.mode = mode;
    $('mode-2d').classList.toggle('selected', !is3d);
    $('mode-3d').classList.toggle('selected', is3d);
    $('mode-2d').setAttribute('aria-pressed', String(!is3d));
    $('mode-3d').setAttribute('aria-pressed', String(is3d));
    if (state.buildingLayerReady) {
      state.map.setLayoutProperty('tikhvin-building-3d', 'visibility', is3d ? 'visible' : 'none');
    }
    state.map.easeTo({
      pitch: is3d ? 52 : 0,
      bearing: is3d ? -14 : 0,
      duration: 650
    });
    $('map-caption').textContent = state.rasterFallback
      ? 'Резервная растровая подложка OpenStreetMap'
      : (is3d ? 'Трёхмерная высотная модель зданий по данным OpenStreetMap' : 'Современная городская среда');
  }

  function setWaterLayer(visible) {
    state.showWater = visible;
    if (state.waterLayerReady) {
      state.map.setLayoutProperty('tikhvin-waterway', 'visibility', visible ? 'visible' : 'none');
      state.map.setLayoutProperty('tikhvin-waterways', 'visibility', visible ? 'visible' : 'none');
    }
  }

  function updateTimeline(year) {
    state.year = Number(year);
    $('timeline-year').textContent = String(state.year);
    $('timeline-range').value = String(state.year);

    const milestone = [...timeline].reverse().find(item => item.year <= state.year) || timeline[0];
    $('timeline-title').textContent = milestone.title;
    $('timeline-summary').querySelector('p').textContent = milestone.text;
    $('timeline-source').href = milestone.source;
    $('timeline-source').textContent = 'ИСТОЧНИК: ' + milestone.label.toLocaleUpperCase('ru') + ' ↗';

    document.querySelectorAll('#timeline-events button').forEach(button => {
      const isActive = Number(button.dataset.year) === milestone.year;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    $('map-caption').textContent = state.rasterFallback
      ? (state.year === 2026 ? 'Резервная растровая подложка OpenStreetMap' : 'Исторический срез · растровая подложка OpenStreetMap')
      : (state.year === 2026 ? 'Современная городская среда' : 'Исторический срез · современная подложка карты');
    drawPlaceList();
    paintPoints();
  }

  function stopTimeline() {
    state.playing = false;
    if (state.playTimer) window.clearInterval(state.playTimer);
    state.playTimer = null;
    $('timeline-play').textContent = '▶';
    $('timeline-play').setAttribute('aria-pressed', 'false');
    $('timeline-play').setAttribute('aria-label', 'Воспроизвести хронологию');
  }

  function startTimeline() {
    if (state.playing) { stopTimeline(); return; }
    state.playing = true;
    $('timeline-play').textContent = 'Ⅱ';
    $('timeline-play').setAttribute('aria-pressed', 'true');
    $('timeline-play').setAttribute('aria-label', 'Приостановить хронологию');
    let index = timeline.findIndex(item => item.year >= state.year);
    if (index < 0 || index === timeline.length - 1) index = 0;
    state.playTimer = window.setInterval(() => {
      index += 1;
      if (index >= timeline.length) { stopTimeline(); return; }
      updateTimeline(timeline[index].year);
    }, 1800);
  }

  function showMapError(error) {
    console.error('Tikhvin atlas map:', error);
    $('map-loading').hidden = true;
    const message = $('map-error').querySelector('span');
    if (message) {
      message.textContent = 'Не удалось загрузить картографическую подложку. Проверьте блокировщики, соединение или откройте карту в OpenStreetMap.';
    }
    $('map-error').hidden = false;
  }

  function init() {
    const osmRasterStyle = {
      version: 8,
      sources: {
        'osm-raster': {
          type: 'raster',
          tiles: ['https://tile.openstreetmap.org/{z}/{x}/{y}.png'],
          tileSize: 256,
          attribution: '© OpenStreetMap contributors',
          maxzoom: 19
        }
      },
      layers: [
        { id: 'osm-raster', type: 'raster', source: 'osm-raster', minzoom: 0, maxzoom: 19 }
      ]
    };
    const styleCandidates = [
      'https://tiles.openfreemap.org/styles/positron',
      'https://basemaps.cartocdn.com/gl/positron-gl-style/style.json',
      osmRasterStyle
    ];
    let styleIndex = 0;
    let initialized = false;
    let preparedStyleIndex = -1;
    let lastResourceError = null;
    let loadTimer = null;

    const attribution = new maplibregl.AttributionControl({
      compact: true,
      customAttribution: '© OpenStreetMap contributors · © OpenFreeMap · © OpenMapTiles · © CARTO'
    });

    const map = new maplibregl.Map({
      container: 'map',
      style: styleCandidates[0],
      center: [33.518, 59.650],
      zoom: 13.4,
      minZoom: 10.8,
      maxZoom: 19,
      pitch: 0,
      bearing: 0,
      attributionControl: false,
      cooperativeGestures: true,
      canvasContextAttributes: { antialias: true }
    });

    state.map = map;
    map.addControl(new maplibregl.NavigationControl({ visualizePitch: true }), 'top-right');
    map.addControl(new maplibregl.ScaleControl({ maxWidth: 110, unit: 'metric' }), 'bottom-left');
    map.addControl(attribution, 'bottom-right');

    function clearLoadTimer() {
      if (loadTimer !== null) window.clearTimeout(loadTimer);
      loadTimer = null;
    }

    function setLoadingText(text) {
      const loadingText = $('map-loading').querySelector('span:last-child');
      if (loadingText) loadingText.textContent = text;
    }

    function scheduleLoadTimeout() {
      clearLoadTimer();
      loadTimer = window.setTimeout(() => {
        if (!initialized) tryFallback(new Error('Map style or tiles timed out'));
      }, 15000);
    }

    function prepareAtlasLayers() {
      if (preparedStyleIndex === styleIndex) return;
      preparedStyleIndex = styleIndex;
      state.pointsAdded = false;
      state.waterLayerReady = false;
      state.buildingLayerReady = false;
      state.rasterFallback = styleIndex === styleCandidates.length - 1;

      // The last-resort raster map must remain useful even if vector services are blocked.
      if (styleIndex < styleCandidates.length - 1) {
        try {
          addReferenceLayers();
        } catch (error) {
          console.warn('Optional Tikhvin vector layers are unavailable:', error);
          lastResourceError = error;
        }
      } else {
        $('mode-3d').disabled = true;
        $('water-layer-toggle').disabled = true;
        if (state.mode === '3d') setMapMode('2d');
      }

      try {
        addPOILayers();
      } catch (error) {
        console.error('Could not add Tikhvin POI layers:', error);
        lastResourceError = error;
        throw error;
      }

      if (styleIndex < styleCandidates.length - 1) {
        $('mode-3d').disabled = false;
        $('water-layer-toggle').disabled = false;
      }
      if (state.mode === '3d' && state.buildingLayerReady) {
        map.setLayoutProperty('tikhvin-building-3d', 'visibility', 'visible');
        map.easeTo({ pitch: 52, bearing: -14, duration: 0 });
      } else {
        map.setPitch(0);
        map.setBearing(0);
      }
      drawPlaceList();
      updateTimeline(state.year);
    }

    function markMapReady() {
      if (initialized) return;
      if (lastResourceError && styleIndex < styleCandidates.length - 1) {
        const error = lastResourceError;
        tryFallback(error);
        return;
      }
      if (lastResourceError && styleIndex === styleCandidates.length - 1) {
        clearLoadTimer();
        showMapError(lastResourceError);
        return;
      }
      initialized = true;
      clearLoadTimer();
      $('map-loading').hidden = true;
      $('map-error').hidden = true;
      window.requestAnimationFrame(() => map.resize());
    }

    function tryFallback(reason) {
      if (initialized) return;
      if (styleIndex < styleCandidates.length - 1) {
        styleIndex += 1;
        lastResourceError = null;
        preparedStyleIndex = -1;
        console.warn('Map style unavailable; trying next fallback:', reason);
        $('map-loading').hidden = false;
        $('map-error').hidden = true;
        setLoadingText(styleIndex === styleCandidates.length - 1
          ? 'ПОДКЛЮЧАЕМ РЕЗЕРВНУЮ КАРТУ OSM'
          : 'ПОДКЛЮЧАЕМ РЕЗЕРВНУЮ ВЕКТОРНУЮ КАРТУ');
        try {
          map.setStyle(styleCandidates[styleIndex], { diff: false });
          scheduleLoadTimeout();
        } catch (error) {
          lastResourceError = error;
          tryFallback(error);
        }
        return;
      }
      clearLoadTimer();
      showMapError(reason);
    }

    map.on('style.load', () => {
      try {
        prepareAtlasLayers();
      } catch (error) {
        tryFallback(error);
      }
    });

    map.on('idle', markMapReady);

    map.on('error', event => {
      if (event?.error) {
        lastResourceError = event.error;
        console.warn('MapLibre resource error:', event.error.message || event.error);
      }
    });

    scheduleLoadTimeout();
  }
  $('category-filters').querySelectorAll('input[type="checkbox"]').forEach(input => {
    input.addEventListener('change', () => {
      if (input.checked) state.categories.add(input.value);
      else state.categories.delete(input.value);
      drawPlaceList();
      paintPoints();
    });
  });

  $('place-search').addEventListener('input', () => {
    drawPlaceList();
    paintPoints();
  });
  $('mode-2d').addEventListener('click', () => setMapMode('2d'));
  $('mode-3d').addEventListener('click', () => setMapMode('3d'));
  $('water-layer-toggle').addEventListener('change', event => setWaterLayer(event.target.checked));
  $('archive-layer-toggle').addEventListener('change', event => {
    $('archive-map-overlay').hidden = !event.target.checked;
  });
  $('archive-open').addEventListener('click', () => $('archive-dialog').showModal());
  $('archive-dialog-close').addEventListener('click', () => $('archive-dialog').close());
  $('archive-close').addEventListener('click', () => {
    $('archive-layer-toggle').checked = false;
    $('archive-map-overlay').hidden = true;
  });
  $('timeline-range').addEventListener('input', event => {
    stopTimeline();
    updateTimeline(event.target.value);
  });
  document.querySelectorAll('#timeline-events button').forEach(button => {
    button.addEventListener('click', () => {
      stopTimeline();
      updateTimeline(button.dataset.year);
    });
  });
  $('timeline-play').addEventListener('click', startTimeline);
  $('timeline-reset').addEventListener('click', () => {
    stopTimeline();
    updateTimeline(2026);
  });

  if (window.maplibregl) {
    init();
  } else {
    showMapError(new Error('MapLibre did not load'));
  }
})();