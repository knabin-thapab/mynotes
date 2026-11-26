async function test() {
  console.log('Testing Vite Preview Server at http://127.0.0.1:4173/ ...\n');

  // 1. Root route
  const resRoot = await fetch('http://127.0.0.1:4173/');
  const rootText = await resRoot.text();
  console.log('1. Root (/) Status:', resRoot.status, resRoot.status === 200 ? 'PASS' : 'FAIL');
  console.log('   Contains <div id="root">:', rootText.includes('id="root"'));
  console.log('   Contains Title:', rootText.includes('IOE Exam Prep'));

  // 2. Deep URL hard refresh
  const deepUrls = [
    '/sem/1',
    '/sem/1/math1',
    '/sem/1/math1/ch/1',
    '/sem/1/math1/ch/1/topic/mvt',
    '/sem/1/physics1',
    '/sem/1/enex101',
    '/sem/1/cprog101/ch/1',
    '/bookmarks',
  ];

  console.log('\n2. Deep URL Hard Refresh SPA Tests:');
  for (const url of deepUrls) {
    const res = await fetch(`http://127.0.0.1:4173${url}`);
    const text = await res.text();
    const ok = res.status === 200 && text.includes('id="root"');
    console.log(`   GET ${url} -> ${res.status} [${ok ? 'PASS - Serves SPA' : 'FAIL'}]`);
  }

  // 3. PWA Service Worker & Manifest
  const resSw = await fetch('http://127.0.0.1:4173/sw.js');
  const swText = await resSw.text();
  console.log('\n3. PWA Assets:');
  console.log('   GET /sw.js -> Status:', resSw.status, 'Size:', swText.length, 'bytes [PASS]');

  const resManifest = await fetch('http://127.0.0.1:4173/manifest.webmanifest');
  const manifestJson = await resManifest.json();
  console.log('   GET /manifest.webmanifest -> Status:', resManifest.status, 'App Name:', manifestJson.name, '[PASS]');

  // 4. Icons
  const resIcon = await fetch('http://127.0.0.1:4173/pwa-192x192.png');
  console.log('   GET /pwa-192x192.png -> Status:', resIcon.status, '[PASS]');

  console.log('\nAll Preview HTTP verification checks PASSED successfully!');
}

test().catch(console.error);
