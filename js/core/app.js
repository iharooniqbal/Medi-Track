const MD = window.MD || {};
MD.app = {
  init() {
    this.applyTheme();
    document.addEventListener('click', e => {
      if (e.target.closest('#nav-toggle')) document.body.classList.toggle('nav-open');
      if (e.target.closest('.nav-link')) document.body.classList.remove('nav-open');
    });
    MD.router.init();
  },
  applyTheme() {
    let t = MD.storage.getSettings().theme || 'system';
    if (t === 'system') t = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
  },
  setTheme(theme) {
    const s = MD.storage.getSettings(); s.theme = theme; MD.storage.saveSettings(s); this.applyTheme();
  },
  loadSample() {
    MD.storage.saveItems([
      { id: 'i1', name: 'Sample Item 1', category: 'demo', notes: 'Demo for MediTrack' },
      { id: 'i2', name: 'Sample Item 2', category: 'demo', notes: '' }
    ]);
    MD.storage.saveLogs([
      { id: 'l1', title: 'Sample log', date: new Date().toISOString().slice(0,10), notes: 'Sample entry' }
    ]);
    MD.utils.toast('Sample data loaded', 'success');
    MD.router.navigate('dashboard');
  }
};
window.MD = MD;
