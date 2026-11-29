/*--------------------------------------------------------*\
|  ██████   ██  |
|  ██  ██   ██  |
|  ██  ██   ██  |
|  ██████   ██  |  binary : tech art
|
|  React-friendly script loader.
|----------------------------------------------------------
|  Copyright(C) 2021 Valeriy Novytskyy
\*---------------------------------------------------------*/

// Third-party SDKs (Facebook, Google) are frequently blocked by ad blockers,
// privacy browsers and tracking protection. Never leave callers hanging.
const SCRIPT_LOAD_TIMEOUT_MS = 8000;

const loadScript = (
  id: string,
  url: string,
): Promise<string> => (
  new Promise((resolve, reject) => {
    if (typeof window === `undefined`) {
      reject(new Error('loadScript called without a window'));
      return;
    }

    const existing = document.getElementById(id);
    if (existing && existing.dataset.loaded === 'true') {
      resolve(id);
      return;
    }

    const scriptEl = (existing as HTMLScriptElement) ||
      document.createElement('script');

    const timer = setTimeout(
      () => reject(new Error(`Timed out loading ${url}`)),
      SCRIPT_LOAD_TIMEOUT_MS
    );

    scriptEl.addEventListener('load', () => {
      clearTimeout(timer);
      scriptEl.dataset.loaded = 'true';
      resolve(id);
    });

    scriptEl.addEventListener('error', () => {
      clearTimeout(timer);
      reject(new Error(`Failed to load ${url}`));
    });

    if (!existing) {
      scriptEl.id = id;
      scriptEl.src = url;
      scriptEl.async = true;
      window.document.body.appendChild(scriptEl);
    }
  })
);

export default loadScript;
