// Our own visit counter, shown in PlayerStall HQ. No name, no email, no IP address kept: a random number in the browser,
// where the visit came from, the page and how long it was in view.
(function () {
  if (!/(^|\.)playerstall\.com$/.test(location.hostname)) return
  try {
    var L = localStorage, S = sessionStorage, q = new URLSearchParams(location.search)
    if (q.get('ps_me') === '1') L.setItem('ps_me', '1')
    var vid = L.getItem('ps_vid')
    if (!/^[a-z0-9]{8,24}$/.test(vid || '')) { vid = Math.random().toString(36).slice(2, 8) + Date.now().toString(36); L.setItem('ps_vid', vid) }
    var now = Date.now(), visit = +L.getItem('ps_n') || 0, last = +L.getItem('ps_last') || 0
    if (!visit || now - last > 18e5) { visit++; L.setItem('ps_n', visit) } // 30 minutes away = a new visit
    L.setItem('ps_last', now)
    var ref = ''
    try { var h = document.referrer && new URL(document.referrer); if (h) ref = h.protocol === 'android-app:' ? h.host : h.hostname } catch (e) {}
    var camp = q.get('utm_source') ? [q.get('utm_source'), q.get('utm_medium'), q.get('utm_campaign')].filter(Boolean).join(' ') : q.get('gclid') ? 'gclid' : q.get('fbclid') ? 'fbclid' : ''
    var id = crypto.randomUUID(), seen = 0, from = document.visibilityState === 'visible' ? now : 0, url = 'https://playerstall-hq.vercel.app/api/visit'
    var send = function (o) { o.id = id; navigator.sendBeacon(url, JSON.stringify(o)) }
    var secs = function () { return Math.round((seen + (from ? Date.now() - from : 0)) / 1000) }
    var sent = ''
    var tell = function (form, leaving) {
      L.setItem('ps_last', Date.now())
      var o = { update: 1, secs: secs(), form: form ? 1 : 0 }
      // on the designer: the locker they made, even when they do not save it
      if (leaving && window.psShot && /model=/.test(location.hash) && location.hash !== sent) { sent = location.hash; o.design = sent; o.picture = window.psShot() }
      send(o)
    }
    send({ vid: vid, visit: visit, path: location.pathname, ref: ref, campaign: camp, me: L.getItem('ps_me') ? 1 : 0, auto: navigator.webdriver ? 1 : 0 })
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') from = Date.now()
      else if (from) { seen += Date.now() - from; from = 0; tell(false, true) }
    })
    addEventListener('pagehide', function () { tell() })
    setInterval(function () { if (from) tell() }, 20000)
    document.addEventListener('submit', function () { tell(true) }, true)
  } catch (e) {}
})()
