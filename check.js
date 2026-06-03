const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');
const sharedJs = fs.readFileSync('shared.js', 'utf8');

async function testPage(filename) {
  const html = fs.readFileSync(filename, 'utf8');
  let inlined = html.replace(/<script src="shared\.js"[^>]*><\/script>/, '<script>'+sharedJs+'</script>');
  const vc = new VirtualConsole();
  const dom = new JSDOM(inlined, { runScripts: 'dangerously', pretendToBeVisual: true, url: 'file://' + path.resolve(filename), virtualConsole: vc });
  await new Promise(r => setTimeout(r, 400));
  dom.window.document.documentElement.setAttribute('data-theme', 'light');
  await new Promise(r => setTimeout(r, 100));
  const doc = dom.window.document; const w = dom.window;

  let badCount = 0;
  doc.querySelectorAll('*').forEach(el => {
    const styleAttr = el.getAttribute && el.getAttribute('style');
    if (!styleAttr) return;
    if (!/color\s*:\s*(rgba\(255,\s*255,\s*255|#fff|#FFF|white|#6ee7b7|#c4b5fd|#fbbf24|#fca5a5|#93c5fd|#fde68a|#c084fc|#34d399|#a78bfa)/.test(styleAttr)) return;
    const cs = w.getComputedStyle(el);
    const m = cs.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m && +m[1] > 200 && +m[2] > 200 && +m[3] > 200) badCount++;
  });
  return { file: filename, bad: badCount };
}

(async () => {
  for (const f of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
    const r = await testPage(f);
    console.log(`  ${r.bad === 0 ? '✓' : '⚠ ' + r.bad + ' invisible'} ${f}`);
  }
})();
