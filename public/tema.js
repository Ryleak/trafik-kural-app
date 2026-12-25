(() => {
  try {
    const kayit = localStorage.getItem('trafik-rehberi-tema');
    const koyu =
      kayit === 'koyu' ||
      (kayit !== 'acik' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    document.documentElement.dataset.tema = koyu ? 'koyu' : 'acik';
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', koyu ? '#0b1120' : '#f6f7f9');
  } catch {
    // Depolama erişimi kısıtlıysa varsayılan tema kalır.
  }
})();
