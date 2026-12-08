/**
 * PizuPDF service worker — website only. scripts/pwa.mjs copies it into the website build
 * as /sw.js and puts the build's file list in place of __BUILD__; never deploy this file as is.
 *
 * - On install: every page (/, /scal-pdf/ …) and every file the app needs (/assets with the
 *   DejaVu font, pdf.js image decoders, icons…) goes into one cache per version, each checked
 *   against its SHA-256 from the build — a half-copied deployment fails the install and the
 *   previous version stays.
 * - Big files only some PDFs or tools fetch (the rest of pdf.js data, Tesseract OCR) are cached
 *   the first time a tool fetches them, one cache per group and content revision.
 * - A new version installs in the background and waits; the page shows „Jest nowa wersja”
 *   (lib/pwa.ts) and switches only when the visitor clicks „Odśwież” (or closes every tab).
 */
const BUILD = {"app":"1.19.0","version":"a24486733268","hashLength":16,"base":"/pdf/","pages":["/pdf/","/pdf/dostepny-skan-pisma/","/pdf/edytuj-pdf/","/pdf/faktura-xml-na-pdf/","/pdf/kompresuj-pdf/","/pdf/obraz-na-pdf/","/pdf/ocr-pdf/","/pdf/pdf-na-obraz/","/pdf/pdf-na-txt/","/pdf/pdf-na-word/","/pdf/podpisz-pdf/","/pdf/podziel-pdf/","/pdf/scal-pdf/","/pdf/word-na-pdf/","/pdf/wypelnij-formularz-pdf/","/pdf/zamaz-dane-w-pdf/","/pdf/znak-wodny-pdf/"],"offlinePage":"/pdf/404.html","precache":[["/pdf/","7e4474b147934fe6"],["/pdf/dostepny-skan-pisma/","9d68dad3f0d1fb1e"],["/pdf/edytuj-pdf/","8b6cc0f71c7d67d2"],["/pdf/faktura-xml-na-pdf/","11f338cc1be8bc1f"],["/pdf/kompresuj-pdf/","6aa649002375e9e2"],["/pdf/obraz-na-pdf/","332eee87f213185c"],["/pdf/ocr-pdf/","956a17835d8bfc85"],["/pdf/pdf-na-obraz/","fb478dd9a09268b1"],["/pdf/pdf-na-txt/","5c6c690a23933799"],["/pdf/pdf-na-word/","4e400c73c206d3e5"],["/pdf/podpisz-pdf/","bdd709c841e1f5f7"],["/pdf/podziel-pdf/","23058268065d2ad4"],["/pdf/scal-pdf/","f5a777c85f6b7690"],["/pdf/word-na-pdf/","d5d56a5cd53f5fa6"],["/pdf/wypelnij-formularz-pdf/","f33df8f0643371f8"],["/pdf/zamaz-dane-w-pdf/","91200259072d5dcf"],["/pdf/znak-wodny-pdf/","0acd898bb79b0824"],["/pdf/favicon.png","82ea74a8d0ebad74"],["/pdf/settings-init.js","d6eb795783611a3d"],["/pdf/appearance-fonts.css","70c8849f895b670d"],["/pdf/404.html","8c613baffa88e2bf"],["/pdf/404.css","3c181cf453dbda73"],["/pdf/manifest.webmanifest","a3ec5c326be0da05"],["/pdf/icon-192.png","0ccd7cd14a670db5"],["/pdf/icon-512.png","182cdf7bf3c68928"],["/pdf/icon-maskable-512.png","83ac1a38617c85f5"],["/pdf/apple-touch-icon.png","ea6a6543383ed58d"],["/pdf/assets/AccessibleScan-C5MzUvNv.js","e4d4e6adda7fc1a7"],["/pdf/assets/Choice-D2F6h1_6.js","1378181ccbb2d9d5"],["/pdf/assets/CompressPdf-7i-AH_uH.js","5ca96c7779d8a088"],["/pdf/assets/DejaVuSans-CHjR2eXl.ttf","7da195a74c55bef9"],["/pdf/assets/EditPdf-D01qbubj.js","8aff331805e89e26"],["/pdf/assets/FileDropZone-ObeJh-Mn.js","1365da3cef5efc3c"],["/pdf/assets/FillPdfForm-DzidJ7zU.js","b7105209e959b747"],["/pdf/assets/ImageToPdf-MEjX_gQI.js","0d0e8bde6eed5966"],["/pdf/assets/InvoiceXmlToPdf-BYTPrW6x.js","464f9c271e4973bc"],["/pdf/assets/MergePdf-BOqniVVk.js","aaedbcab8ea15f55"],["/pdf/assets/OcrPdf-C91SNUCu.js","d056beafa8d43cf7"],["/pdf/assets/PdfToImage-CbuHlF0y.js","55ea3c195c09e470"],["/pdf/assets/PdfToText-s4TLzhDd.js","6e335d604a70b026"],["/pdf/assets/PdfToWord-C3Ti4JRm.js","996de81a881fc534"],["/pdf/assets/PdfViewer-18Z80XeH.js","c8cc146b5b765a0a"],["/pdf/assets/RedactPdf-BXgH_Vaz.js","03b86ad81029c2cc"],["/pdf/assets/SignPdf-BRkzvNxK.js","5b0cc558e3034fd2"],["/pdf/assets/SplitPdf-BWMCYKVm.js","225738f910fc2c59"],["/pdf/assets/Toast-nXc2T_Va.js","7c753695125d2ad6"],["/pdf/assets/WatermarkPdf-NC41pLRN.js","c18d39d15409824f"],["/pdf/assets/WordToPdf-CZLJCgGf.js","a0e899ce1b5415c8"],["/pdf/assets/binary-BjUQo_QZ.js","7ec4d52c3959e937"],["/pdf/assets/browser-DsdMkOke.js","8124bbcf56dcff1b"],["/pdf/assets/chunk-zsgVPwQN.js","bb6bb9a7845ce36a"],["/pdf/assets/dist-DYv-3eyR.js","cbebb2f3a5136cb6"],["/pdf/assets/env-Cj5UkmZ6.js","c8b04b62e2ba2a6b"],["/pdf/assets/es-Bwpy0l98.js","639f2ad8186ab5ac"],["/pdf/assets/es-DYq6TjsO.js","3e8d08ed3809df22"],["/pdf/assets/fontkit.es-C6jPOAI5.js","fbdc6f17aaab8c30"],["/pdf/assets/image-embed-BS9VCgab.js","95e8e92dc0bd6479"],["/pdf/assets/image-orientation-Am5N-sAW.js","72112da20dd95654"],["/pdf/assets/index-BHPLviO0.css","365505f34cf60fa8"],["/pdf/assets/index-BhiLkrkj.js","098ef030628c3124"],["/pdf/assets/lib-Dk4TGvH4.js","ca4664b48d4c3311"],["/pdf/assets/licenses-DeDQdrMk.js","0216c4423b7615d6"],["/pdf/assets/ocr-B2V1Stp_.js","2bd06af86b2a4197"],["/pdf/assets/ocr-font-DyDWxG8v.js","2776018ac184c3e7"],["/pdf/assets/ocr-text-layer-BNWfa9pA.js","8d6634e7f51652d2"],["/pdf/assets/pako-O7nK5USD.js","72b05001d9a01084"],["/pdf/assets/pdf-load-BhGF5nJJ.js","f57800a88e59a3c3"],["/pdf/assets/pdf-load-CuvJ9qHy.js","dcff11474075fc58"],["/pdf/assets/pdf-setup-BlSFk2mU.js","73d75b7a13a5b638"],["/pdf/assets/pdf-tools-DF_bSXo4.js","79b717a064a41eb2"],["/pdf/assets/pdf.worker.min-Dkey6ZUl.mjs","145d2dd3ab0c8615"],["/pdf/assets/preload-helper-CTXC5jDH.js","4d6ad1ee2ea9aad9"],["/pdf/assets/pwa-Bo2xJLW3.js","15fcb0028e56d190"],["/pdf/assets/recents-DQJ_d9x9.js","cae3c6ffa33f27c6"],["/pdf/assets/routes-BdfYCH-W.js","2c5c37f1552f3b71"],["/pdf/assets/scan-align.worker-sPsED5zO.js","1a22376dfdd766a2"],["/pdf/assets/src-C8ljFK72.js","ffe30711e8b6c681"],["/pdf/assets/tool-activity-y5BORXCY.js","b2cc2d3a80047071"],["/pdf/assets/web-api-Ds3gYV4C.js","55476f8dd26b1782"],["/pdf/fonts/atkinson-hyperlegible-next-latin-wght-normal.woff2","18b2a1a39a2fa298"],["/pdf/fonts/atkinson-hyperlegible-next-latin-ext-wght-normal.woff2","7dae0c6c66af1aec"],["/pdf/pdfjs/wasm/jbig2.wasm","466f45c2a61a6981"],["/pdf/pdfjs/wasm/openjpeg.wasm","95e5002597af0824"],["/pdf/pdfjs/wasm/qcms_bg.wasm","663d86126d5f5fcb"],["/pdf/pdfjs/iccs/CGATS001Compat-v2-micro.icc","73e1ba37d2bad5ba"],["/pdf/pdfjs/standard_fonts/FoxitSymbol.pfb","47967d055530e735"],["/pdf/pdfjs/standard_fonts/FoxitDingbats.pfb","845c752392b6c914"]],"lazy":[{"cache":"pizupdf-fonts-6783e5182b1f","prefix":"/pdf/fonts/"},{"cache":"pizupdf-pdfjs-51cb634ccbab","prefix":"/pdf/pdfjs/"},{"cache":"pizupdf-tesseract-dac72fb1e24f","prefix":"/pdf/tesseract/"}]}
const APP_CACHE = `pizupdf-app-${BUILD.version}`
const PRECACHED = new Set(BUILD.precache.map(([path]) => path))
const PAGES = new Set(BUILD.pages)

async function sha256(body) {
  const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', body))
  return Array.from(digest, (byte) => byte.toString(16).padStart(2, '0')).join('').slice(0, BUILD.hashLength)
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(APP_CACHE)
      await Promise.all(
        BUILD.precache.map(async ([path, hash]) => {
          // a hashed name never changes its content, so the HTTP cache may answer; the rest is revalidated
          const response = await fetch(path, { cache: path.startsWith(BUILD.base + 'assets/') ? 'default' : 'no-cache' })
          if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`)
          const body = await response.clone().arrayBuffer()
          if ((await sha256(body)) !== hash) throw new Error(`${path}: treść inna niż w wersji ${BUILD.version}`)
          // a redirected response cannot answer a navigation — store a plain copy
          await cache.put(path, response.redirected ? new Response(body, response) : response)
        })
      )
    })()
  )
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const current = new Set([APP_CACHE, ...BUILD.lazy.map((group) => group.cache)])
      for (const name of await caches.keys()) {
        if (name.startsWith('pizupdf-') && !current.has(name)) await caches.delete(name)
      }
      // The first install takes over the page that registered it, so files a tool fetches
      // during that first visit are cached too. Later versions get here only after „Odśwież”.
      await self.clients.claim()
    })()
  )
})

self.addEventListener('message', (event) => {
  if (event.data?.type === 'SKIP_WAITING') self.skipWaiting()
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || request.headers.has('range')) return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  const path = url.pathname
  if (request.mode === 'navigate') {
    event.respondWith(page(path, url, request))
  } else if (PRECACHED.has(path)) {
    event.respondWith(fromCache(path, request))
  } else {
    const group = BUILD.lazy.find((entry) => path.startsWith(entry.prefix))
    if (group) event.respondWith(onFirstUse(event, group.cache, path, request))
  }
  // anything else (sitemap.xml, og-image.png …) goes to the server as usual
})

// Query strings (?utm_source=…) do not change a page, so /?x and / share one copy
async function fromCache(path, request) {
  return (await caches.match(path, { cacheName: APP_CACHE })) ?? fetch(request)
}

async function page(path, url, request) {
  if (PAGES.has(path)) return fromCache(path, request)
  // /scal-pdf → /scal-pdf/, as the server does — offline too
  if (PAGES.has(`${path}/`)) return Response.redirect(`${url.origin}${path}/${url.search}`, 301)
  try {
    return await fetch(request)
  } catch {
    return (await caches.match(BUILD.offlinePage, { cacheName: APP_CACHE })) ?? Response.error()
  }
}

async function onFirstUse(event, cacheName, path, request) {
  const cache = await caches.open(cacheName)
  const hit = await cache.match(path)
  if (hit) return hit
  const response = await fetch(request)
  if (response.status === 200 && response.type === 'basic') event.waitUntil(cache.put(path, response.clone()))
  return response
}
