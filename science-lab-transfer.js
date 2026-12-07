(() => {
  const OLD_ORIGIN = 'https://lete-on.gfieldacademy.net';
  const params = new URLSearchParams(location.search);
  const home = new URL('science-lab/', location.href).href;

  const POPCORN_KEYS = new Set([
    'popcorn-lab-charles1-week-20261013-v1',
    'popcorn.charles01.lab.v1',
    'popcorn.fabre09.current.v1',
  ]);
  const allowedKey = (key) => typeof key === 'string' &&
    (key.startsWith('sciLab.') || POPCORN_KEYS.has(key));
  const safePath = (value) => typeof value === 'string' &&
    (value === '/science-lab' || value.startsWith('/science-lab/') || value === '/popcorn' || value.startsWith('/popcorn/'))
    ? value
    : '/science-lab/';
  const projectPrefix = location.hostname.endsWith('.github.io') ? '/science-lab-site' : '';

  if (params.get('import') === '1') {
    document.body.innerHTML = '<main style="font:16px system-ui;max-width:42rem;margin:4rem auto;padding:1rem"><h1>사이언스랩 기록 가져오기</h1><p>이 브라우저에서 내려받은 사이언스랩 기록 파일을 선택하세요. 파일은 이 기기에만 저장됩니다.</p><input id="record-file" type="file" accept="application/json,.json"><p id="status" role="status"></p></main>';
    document.querySelector('#record-file').addEventListener('change', async (event) => {
      const status = document.querySelector('#status');
      try {
        const payload = JSON.parse(await event.target.files[0].text());
        if (payload.format !== 'science-lab-transfer' || payload.version !== 1 || !Array.isArray(payload.items)) throw new Error();
        let copied = 0;
        for (const pair of payload.items) {
          if (!Array.isArray(pair) || pair.length !== 2 || !allowedKey(pair[0]) || typeof pair[1] !== 'string') continue;
          if (localStorage.getItem(pair[0]) === null) { localStorage.setItem(pair[0], pair[1]); copied++; }
        }
        status.textContent = `기록 ${copied}개를 가져왔어요. 선택한 화면을 열게요.`;
        setTimeout(() => location.replace(`${projectPrefix}${safePath(payload.path)}`), 700);
      } catch (_) {
        status.textContent = '기록 파일을 읽지 못했어요. 사이언스랩에서 내려받은 JSON 파일인지 확인해 주세요.';
      }
    });
    return;
  }

  if (params.get('transfer') !== '1') {
    location.replace(home);
    return;
  }

  const opener = window.opener;
  if (!opener) {
    location.replace(home);
    return;
  }

  let finished = false;
  const announceReady = () => {
    if (!finished) opener.postMessage({ type: 'science-lab-transfer-ready' }, OLD_ORIGIN);
  };

  addEventListener('message', (event) => {
    if (finished || event.origin !== OLD_ORIGIN || event.source !== opener) return;
    const data = event.data;
    if (!data || data.type !== 'science-lab-transfer-data' || !Array.isArray(data.items)) return;

    let copied = 0;
    try {
      for (const pair of data.items) {
        if (!Array.isArray(pair) || pair.length !== 2) continue;
        const [key, value] = pair;
        if (!allowedKey(key) || typeof value !== 'string') continue;
        if (localStorage.getItem(key) === null) {
          localStorage.setItem(key, value);
          copied++;
        }
      }
    } catch (_) {
      opener.postMessage({ type: 'science-lab-transfer-result', copied, error: true }, OLD_ORIGIN);
      return;
    }

    const requestedPath = safePath(data.path);
    finished = true;
    opener.postMessage({ type: 'science-lab-transfer-result', copied, error: false }, OLD_ORIGIN);
    location.replace(`${projectPrefix}${safePath(requestedPath)}`);
  });

  announceReady();
  setTimeout(announceReady, 500);
  setTimeout(announceReady, 1500);
  setTimeout(announceReady, 3000);
})();
