const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');

const sharedJs = fs.readFileSync('shared.js', 'utf8');

async function testPage(filename) {
  const html = fs.readFileSync(filename, 'utf8');
  let inlined = html.replace(/<script src="shared\.js"[^>]*><\/script>/, '<script>'+sharedJs+'</script>');
  const vc = new VirtualConsole();
  const dom = new JSDOM(inlined, {
    runScripts: 'dangerously', pretendToBeVisual: true,
    url: 'file://' + path.resolve(filename), virtualConsole: vc
  });
  await new Promise(r => setTimeout(r, 400));
  dom.window.document.documentElement.setAttribute('data-theme', 'light');
  await new Promise(r => setTimeout(r, 100));

  const doc = dom.window.document;
  const w = dom.window;

  // Find phone-frame, glass-strong, mcard, body — check their computed bg is light
  const surfaces = ['body','.phone-frame','.glass','.glass-strong','.mcard','.mobile-card','.bottom-nav','.modal-card'];
  const results = {};
  surfaces.forEach(sel => {
    const el = doc.querySelector(sel);
    if (!el) return;
    const cs = w.getComputedStyle(el);
    const bg = cs.backgroundColor || cs.background;
    // Treat any RGB where all channels > 200 as "light"
    const m = bg.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    const isLight = m && +m[1] > 200 && +m[2] > 200 && +m[3] > 200;
    results[sel] = { bg: bg.slice(0,60), isLight: isLight ? 'light' : 'OPAQUE-OR-DARK' };
  });

  return { file: filename, results };
}

(async () => {
  console.log('=== LIGHT THEME: surface backgrounds ===');
  for (const f of ['index.html','mobile_dmt_member.html','mobile_plant_head.html','mobile_compound_head.html','mobile_be_head.html','mobile_mfg_ops.html','web_dmt_member.html','web_plant_head.html']) {
    const r = await testPage(f);
    console.log(`\n--- ${f} ---`);
    Object.entries(r.results).forEach(([sel, v]) => {
      const ok = v.isLight === 'light' || v.bg === 'rgba(0, 0, 0, 0)' || v.bg === 'transparent' ? '✓' : '⚠';
      console.log(`  ${ok} ${sel.padEnd(18)} bg=${v.bg}`);
    });
  }
})();
