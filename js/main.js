document.addEventListener('DOMContentLoaded', () => {
  MD.router.register('dashboard', el => MD.modules.dashboard.render(el));
  MD.router.register('items', el => MD.modules.items.render(el));
  MD.router.register('logs', el => MD.modules.logs.render(el));
  MD.router.register('settings', el => MD.modules.settings.render(el));
  MD.app.init();
});
