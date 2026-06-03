const { JSDOM, VirtualConsole } = require('jsdom');
const fs = require('fs');
const path = require('path');
const sharedJs = fs.readFileSync('shared.js', 'utf8');

async function test(filename) {
  const html = fs.readFileSync(filename, 'utf8');
  let inlined = html.replace(/<script src="shared\.js"[^>]*><\/script>/, '<script>'+sharedJs+'</script>');
  const dom = new JSDOM(inlined, {
    runScripts: 'dangerously', pretendToBeVisual: true,
    url: 'file://' + path.resolve(filename), virtualConsole: new VirtualConsole()
  });
  await new Promise(r => setTimeout(r, 350));
  dom.window.document.documentElement.setAttribute('data-theme', 'light');
  await new Promise(r => setTimeout(r, 80));

  const doc = dom.window.document, w = dom.window;
  let bad = 0; const samples = [];
  doc.querySelectorAll('*').forEach(el => {
    const s = el.getAttribute && el.getAttribute('style');
    if (!s) return;
    if (!/color\s*:\s*(rgba\(255|#fff|#FFF|white|#6ee7b7|#c4b5fd|#fbbf24|#fca5a5|#93c5fd|#fde68a|#c084fc|#34d399|#a78bfa)/.test(s)) return;
    const cs = w.getComputedStyle(el);
    const m = cs.color.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/);
    if (m && +m[1] > 220 && +m[2] > 220 && +m[3] > 220) {
      bad++;
      if (samples.length < 2) samples.push({tag:el.tagName, txt:(el.textContent||'').trim().slice(0,30), color:cs.color});
    }
  });
  return { file: filename, bad, samples };
}

(async () => {
  for (const f of fs.readdirSync('.').filter(f => f.endsWith('.html'))) {
    const r = await test(f);
    console.log(`  ${r.bad === 0 ? '✓' : '⚠ '+r.bad+' invisible'} ${f}`);
    r.samples.forEach(s => console.log(`     · <${s.tag}> "${s.txt}" → ${s.color}`));
  }
})();
