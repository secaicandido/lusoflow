const cacheName = 'lusoflow-34'
const cacheRevision = Number(cacheName.slice('lusoflow-'.length))
const assets = [
  'index.html',
  'app.js',
  'speech.js',
  'journey.js',
  'recap.js',
  'insights.js',
  'medals.js',
  'tutor.js',
  'learning-plan.js',
  'missions.js',
  'challenges.js',
  'srs.js',
  'pronunciation.js',
  'dialogues.js',
  'grammar.js',
  'literacy.js',
  'cours.js',
  'assessment.js',
  'art.js',
  'sync.js',
  'style.css',
  'icon.svg',
  'manifest.webmanifest',
  '400Regular.ttf',
  '700Bold.ttf',
]
// Cache.addAll commits the entire set or keeps the previous offline copy.
async function refresh() {
  const cache = await caches.open(cacheName)
  await cache.addAll(assets.map(path => new Request(
    new URL(path, self.registration.scope), {cache: 'no-cache'}
  )))
}
self.oninstall = e => e.waitUntil(refresh().then(() => self.skipWaiting()))
let pending
self.onmessage = e => {
  if (e.data !== 'refresh') return
  pending ??= refresh().catch(() => {}).finally(() => { pending = null })
  e.waitUntil(pending)
}
self.onactivate = (e) =>
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => /^lusoflow-\d+$/.test(k) && Number(k.slice('lusoflow-'.length)) < cacheRevision)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  )
self.onfetch = (e) => {
  if (
    e.request.method !== 'GET' ||
    !e.request.url.startsWith(self.registration.scope)
  )
    return
  e.respondWith(
    caches.open(cacheName).then(async (cache) => {
      const url = new URL(e.request.url)
      url.search = ''
      url.hash = ''
      const key = url.href === self.registration.scope ? new URL('index.html', self.registration.scope).href : e.request
      const hit = await cache.match(key, { ignoreSearch: true })
      return hit || fetch(e.request)
    }),
  )
}
