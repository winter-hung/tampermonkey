// ==UserScript==
// @name         GMX Sanity Check
// @match        *://*/*
// @grant        GM_xmlhttpRequest
// @connect      httpbin.org
// ==/UserScript==

(function () {
  const req = (typeof GM !== 'undefined' && GM.xmlHttpRequest) ? GM.xmlHttpRequest : GM_xmlhttpRequest;
  req({
    method: 'GET',
    url: 'https://api.restful-api.dev/objects',
    responseType: 'json',
    timeout: 10000,
    onload: res => console.log('[GMX OK]', res.status, res.response),
    onerror: e => console.error('[GMX ERROR]', e),
    ontimeout: () => console.warn('[GMX TIMEOUT]'),
  });
})();
