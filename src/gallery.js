export const PHOTOS = [
  { id: 'memory-01', src: '/photos/new/01.jpg', category: 'christmas', title: 'Kỷ niệm đêm sao · 01', kicker: 'Rực rỡ · Kỷ niệm', description: 'Giữ lại khoảnh khắc dịu dàng giữa cực quang và ánh đèn đêm đông.', downloadName: 'wonderland-photo-01.jpg', portrait: true },
  { id: 'memory-02', src: '/photos/new/02.jpg', category: 'christmas', title: 'Kỷ niệm đêm sao · 02', kicker: 'Ấm áp · Bên nhau', description: 'Muôn ánh đèn Giáng sinh thắp sáng nụ cười bạn.', downloadName: 'wonderland-photo-02.jpg', portrait: true },
  { id: 'memory-03', src: '/photos/new/03.jpg', category: 'christmas', title: 'Kỷ niệm đêm sao · 03', kicker: 'Đêm tuyết · Lãng mạn', description: 'Tuyết nhẹ rơi, giữ phút giây đẹp trong khung vàng.', downloadName: 'wonderland-photo-03.jpg', portrait: true },
  { id: 'memory-04', src: '/photos/new/04.jpg', category: 'christmas', title: 'Kỷ niệm đêm sao · 04', kicker: 'Sao trời · Ước nguyện', description: 'Trên đầu là cực quang, bên mình là những phút giây quý giá.', downloadName: 'wonderland-photo-04.jpg', portrait: true },
  { id: 'memory-05', src: '/photos/new/05.jpg', category: 'nature', title: 'Kỷ niệm đêm sao · 05', kicker: 'Ánh sáng · Lưu niệm', description: 'Ánh vàng hòa sắc xanh đêm đông, từng khung hình đẹp như phim.', downloadName: 'wonderland-photo-05.jpg', portrait: true },
  { id: 'memory-06', src: '/photos/new/06.jpg', category: 'nature', title: 'Kỷ niệm đêm sao · 06', kicker: 'Mùa đông · Lời mở đầu', description: 'Giữ hơi ấm này để mỗi mùa đông lại mở ra xem.', downloadName: 'wonderland-photo-06.jpg', portrait: true },
];

export function createGallery({ initialItems = PHOTOS, onCapture, onOpen, onClose, onItemsChange, onViewerChange, onReturnToTree }) {
  const gallery = document.getElementById('gallery');
  const grid = document.getElementById('gallery-grid');
  const viewer = document.getElementById('photo-viewer');
  const filmstrip = document.getElementById('viewer-filmstrip');
  const slideshowBtn = document.getElementById('viewer-slideshow');
  const uploadInput = document.getElementById('gallery-upload-input');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const items = [...initialItems];
  let activeFilter = 'all';
  let visibleItems = [];
  let viewerIndex = 0;
  let previousFocus = null;
  let touchStart = null;
  let captureNumber = 0;
  let uploadNumber = 0;
  let slideshowTimer = null;
  let openedDirectlyFromTree = false;

  function filteredItems() {
    return activeFilter === 'all' ? items : items.filter((item) => item.category === activeFilter);
  }

  function makeCard(item, index) {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = `photo-card${item.portrait ? ' portrait' : ''}`;
    card.setAttribute('aria-label', `Phóng to ảnh ${item.title}`);
    const imageWrap = document.createElement('span');
    imageWrap.className = 'photo-card-image';
    const image = document.createElement('img');
    image.src = item.src;
    image.alt = item.description;
    image.loading = 'lazy';
    const number = document.createElement('span');
    number.className = 'photo-card-number';
    number.textContent = String(index + 1).padStart(2, '0');
    imageWrap.append(image, number);
    const copy = document.createElement('span');
    copy.className = 'photo-card-copy';
    const kicker = document.createElement('small');
    kicker.textContent = item.kicker;
    const title = document.createElement('strong');
    title.textContent = item.title;
    const description = document.createElement('span');
    description.textContent = item.description;
    copy.append(kicker, title, description);
    card.append(imageWrap, copy);
    card.addEventListener('click', () => openViewer(index));
    return card;
  }

  function renderFilmstrip() {
    if (!filmstrip) return;
    filmstrip.replaceChildren();
    visibleItems.forEach((item, idx) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `film-thumb${idx === viewerIndex ? ' active' : ''}`;
      btn.setAttribute('aria-label', `Chuyển sang ảnh ${idx + 1} – ${item.title}`);
      const img = document.createElement('img');
      img.src = item.src;
      img.alt = item.title;
      btn.append(img);
      btn.addEventListener('click', () => {
        viewerIndex = idx;
        updateViewer();
      });
      filmstrip.append(btn);
    });
  }

  function render() {
    visibleItems = filteredItems();
    grid.replaceChildren();
    filters.forEach((button) => {
      const active = button.dataset.filter === activeFilter;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (!visibleItems.length) {
      const empty = document.createElement('div');
      empty.className = 'gallery-empty';
      const title = document.createElement('strong');
      title.textContent = 'Hãy lưu tấm bưu thiếp đầu tiên';
      const copy = document.createElement('p');
      copy.textContent = 'Trở lại cảnh Giáng sinh để treo khoảnh khắc này lên cây hoặc thêm ảnh mùa đông của bạn.';
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'gallery-action';
      button.textContent = 'Chụp bưu thiếp đầu tiên ＋';
      button.addEventListener('click', capture);
      empty.append(title, copy, button);
      grid.append(empty);
      return;
    }
    visibleItems.forEach((item, index) => grid.append(makeCard(item, index)));
  }

  function setFilter(filter) {
    activeFilter = filter;
    render();
  }

  function stopSlideshow() {
    if (slideshowTimer) {
      clearInterval(slideshowTimer);
      slideshowTimer = null;
    }
    if (slideshowBtn) {
      slideshowBtn.classList.remove('active');
      slideshowBtn.textContent = 'Trình chiếu ▶';
    }
  }

  function toggleSlideshow() {
    if (slideshowTimer) {
      stopSlideshow();
      return;
    }
    if (slideshowBtn) {
      slideshowBtn.classList.add('active');
      slideshowBtn.textContent = 'Tạm dừng ❚❚';
    }
    slideshowTimer = setInterval(() => {
      if (viewer.hidden || gallery.hidden) {
        stopSlideshow();
        return;
      }
      stepViewer(1);
    }, 3800);
  }

  let lastSwitchDir = 0;

  function updateViewer(direction = 0) {
    const item = visibleItems[viewerIndex];
    if (!item) return;
    const full = document.getElementById('photo-full');
    full.classList.remove('switching', 'switching-next', 'switching-prev');
    void full.offsetWidth;
    full.decoding = 'async';
    full.src = item.src;
    full.alt = item.description;
    if (direction > 0) full.classList.add('switching-next');
    else if (direction < 0) full.classList.add('switching-prev');
    else full.classList.add('switching');
    lastSwitchDir = direction;
    document.getElementById('photo-kicker').textContent = `${item.kicker} · ${String(viewerIndex + 1).padStart(2, '0')} / ${String(visibleItems.length).padStart(2, '0')}`;
    document.getElementById('photo-title').textContent = item.title;
    document.getElementById('photo-description').textContent = item.description;
    const source = document.getElementById('photo-source');
    source.hidden = !item.source;
    if (item.source) source.href = item.source;
    const download = document.getElementById('photo-download');
    download.href = item.src;
    download.download = item.downloadName || `winter-postcard-${String(viewerIndex + 1).padStart(2, '0')}.jpg`;
    renderFilmstrip();
    // Preload both next and previous neighbors for zero-flicker crisp switching
    const next = visibleItems[(viewerIndex + 1) % visibleItems.length];
    const prev = visibleItems[(viewerIndex - 1 + visibleItems.length) % visibleItems.length];
    if (next) { const p1 = new Image(); p1.src = next.src; }
    if (prev && prev !== next) { const p2 = new Image(); p2.src = prev.src; }
  }

  function openViewer(index) {
    viewerIndex = index;
    updateViewer();
    viewer.hidden = false;
    document.getElementById('viewer-close').focus();
    onViewerChange?.(true);
  }

  function openPhotoById(id) {
    openedDirectlyFromTree = gallery.hidden;
    activeFilter = 'all';
    if (gallery.hidden) open(); else render();
    const index = visibleItems.findIndex((item) => item.id === id);
    if (index >= 0) openViewer(index);
  }

  function closeViewer() {
    stopSlideshow();
    const lastItem = visibleItems[viewerIndex];
    viewer.hidden = true;
    if (openedDirectlyFromTree) {
      openedDirectlyFromTree = false;
      close();
      if (lastItem) onReturnToTree?.(lastItem.id);
      return;
    }
    document.getElementById('gallery-close').focus();
    onViewerChange?.(false);
  }

  function stepViewer(direction) {
    if (!visibleItems.length) return;
    viewerIndex = (viewerIndex + direction + visibleItems.length) % visibleItems.length;
    updateViewer(direction);
  }

  function open() {
    previousFocus = document.activeElement;
    render();
    gallery.hidden = false;
    onOpen?.();
    document.getElementById('gallery-close').focus();
  }

  function close() {
    openedDirectlyFromTree = false;
    stopSlideshow();
    viewer.hidden = true;
    gallery.hidden = true;
    onClose?.();
    if (previousFocus instanceof HTMLElement) previousFocus.focus();
  }

  function addCapture(dataUrl) {
    captureNumber += 1;
    items.unshift({
      id: `capture-${captureNumber}`,
      src: dataUrl,
      category: 'captures',
      title: `Xứ sở Giáng sinh của tôi · ${String(captureNumber).padStart(2, '0')}`,
      kicker: 'Khoảnh khắc của tôi · Trực tiếp 3D',
      description: 'Khoảnh khắc Giáng sinh của riêng bạn đã được treo lên cây.',
      downloadName: `christmas-wonderland-${String(captureNumber).padStart(2, '0')}.jpg`,
    });
    document.getElementById('capture-count').textContent = String(captureNumber + uploadNumber);
    onItemsChange?.(items);
    activeFilter = 'captures';
    if (gallery.hidden) open(); else render();
    openViewer(0);
  }

  function handleLocalUploads(files) {
    if (!files?.length) return;
    Array.from(files).slice(0, 6).forEach((file) => {
      if (!file.type.startsWith('image/')) return;
      const url = URL.createObjectURL(file);
      uploadNumber += 1;
      const cleanName = file.name.replace(/\.[^.]+$/, '').slice(0, 18) || `Kỷ niệm mùa đông của tôi ${uploadNumber}`;
      items.unshift({
        id: `upload-${uploadNumber}-${Date.now()}`,
        src: url,
        category: 'captures',
        title: cleanName,
        kicker: 'Album của tôi · Đã treo lên cây',
        description: 'Ảnh chỉ lưu trong trình duyệt này và đã được treo lên cây.',
        downloadName: file.name,
      });
    });
    document.getElementById('capture-count').textContent = String(captureNumber + uploadNumber);
    onItemsChange?.(items);
    activeFilter = 'captures';
    if (gallery.hidden) open(); else render();
  }

  function capture() {
    const dataUrl = onCapture?.();
    if (dataUrl) addCapture(dataUrl);
  }

  document.getElementById('gallery-toggle').addEventListener('click', open);
  document.getElementById('photo-teaser')?.addEventListener('click', open);
  document.getElementById('capture-toggle').addEventListener('click', capture);
  document.getElementById('gallery-capture').addEventListener('click', capture);
  document.getElementById('gallery-upload-btn')?.addEventListener('click', () => uploadInput?.click());
  uploadInput?.addEventListener('change', (e) => {
    handleLocalUploads(e.target.files);
    e.target.value = '';
  });
  slideshowBtn?.addEventListener('click', toggleSlideshow);
  document.getElementById('gallery-close').addEventListener('click', close);
  document.getElementById('viewer-close').addEventListener('click', closeViewer);
  document.getElementById('photo-prev').addEventListener('click', () => stepViewer(-1));
  document.getElementById('photo-next').addEventListener('click', () => stepViewer(1));
  filters.forEach((button) => button.addEventListener('click', () => setFilter(button.dataset.filter)));
  document.addEventListener('keydown', (event) => {
    if (gallery.hidden) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (!viewer.hidden) closeViewer(); else close();
    } else if (!viewer.hidden && event.key === 'ArrowLeft') stepViewer(-1);
    else if (!viewer.hidden && event.key === 'ArrowRight') stepViewer(1);
    else if (!viewer.hidden && event.key === ' ') { event.preventDefault(); toggleSlideshow(); }
  });
  viewer.addEventListener('pointerdown', (event) => { touchStart = { x: event.clientX, y: event.clientY }; });
  viewer.addEventListener('pointerup', (event) => {
    if (!touchStart) return;
    const distance = event.clientX - touchStart.x;
    const dy = event.clientY - touchStart.y;
    touchStart = null;
    if (Math.abs(distance) > 48 && Math.abs(distance) > Math.abs(dy)) {
      stepViewer(distance > 0 ? -1 : 1);
    } else if (event.target === viewer && Math.abs(distance) < 10 && Math.abs(dy) < 10) {
      closeViewer();
    }
  });
  let lastViewerWheel = 0;
  viewer.addEventListener('wheel', (event) => {
    if (viewer.hidden) return;
    event.preventDefault();
    const now = performance.now();
    if (now - lastViewerWheel < 240) return;
    lastViewerWheel = now;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) > 6) stepViewer(delta > 0 ? 1 : -1);
  }, { passive: false });

  return {
    open,
    close,
    addCapture,
    openPhotoById,
    stepViewer,
    closeViewer,
    getCurrentItem: () => visibleItems[viewerIndex] || null,
    getItems: () => items,
  };
}
