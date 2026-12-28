// Our own visit counter, shown in PlayerStall HQ. No name, no email, no IP address kept: a random number in the browser,
// where the visit came from, the page and how long it was in view.
// On the designer also the locker they made and how far they got in the save box and estimate form, never what they typed.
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
    // how they found us the first time, kept in their browser and added to any form they send
    if (!L.getItem('ps_first')) L.setItem('ps_first', JSON.stringify({ ref: ref, camp: camp, path: location.pathname, at: new Date().toISOString().slice(0, 10) }))
    var found = function (ref, c) {
      var h = (ref || '').toLowerCase(); c = (c || '').toLowerCase()
      if (c.indexOf('gclid') === 0) return 'Google ad'
      if (c.indexOf('fbclid') === 0 || /facebook|fb\.com/.test(h + c)) return 'Facebook'
      var m = (h + ' ' + c).match(/instagram|tiktok|linkedin|youtube|chatgpt|perplexity|claude|gemini|copilot/)
      if (m) return m[0]
      if (/(^|\.)t\.co$|twitter|(^|\.)x\.com$/.test(h) || c.indexOf('x ') === 0) return 'X'
      if (/mail|outlook/.test(h) || /email/.test(c)) return 'Email'
      if (/google/.test(h)) return 'Google search'
      if (/bing|yahoo|duckduckgo/.test(h)) return 'Other search'
      if (c) return 'Link tagged ' + c
      return h && !/playerstall\.com$/.test(h) ? h : 'Typed the address or not known'
    }
    // the locker in the address. The page leaves the model out when it is the first one, Model S; empty = nothing changed
    var made = function () { var h = location.hash; return !/design-your-locker/.test(location.pathname) || h.indexOf('=') < 0 ? '' : /[#&]model=/.test(h) ? h : '#model=s&' + h.slice(1) }
    var did = '', step = function (k) { if (did.split('.').indexOf(k) < 0) did += (did ? '.' : '') + k }
    var keep = function () { var h = made(); if (h) L.setItem('ps_design', h) }
    var tag = function (f) {
      if (!f.querySelector || !f.querySelector('[name=email]') || /comment/.test(f.className)) return false
      keep()
      var a = JSON.parse(L.getItem('ps_first') || '{}'), d = L.getItem('ps_design')
      var add = function (k, v) {
        var i = f.querySelector('input[name=' + k + ']')
        if (!i) { i = document.createElement('input'); i.type = 'hidden'; i.name = k; f.appendChild(i) }
        i.value = v
      }
      add('came_from', found(a.ref, a.camp) + (a.path ? ', first page ' + a.path : '') + (a.at ? ' on ' + a.at : '') + ', visit ' + visit)
      add('visitor_id', vid)
      if (d) add('locker_designed', 'www.playerstall.com/design-your-locker' + d) // no https: HQ reads that as a planner estimate
      return true
    }
    var id = crypto.randomUUID(), seen = 0, from = document.visibilityState === 'visible' ? now : 0, url = 'https://playerstall-hq.vercel.app/api/visit'
    var send = function (o) { o.id = id; navigator.sendBeacon(url, JSON.stringify(o)) }
    var secs = function () { return Math.round((seen + (from ? Date.now() - from : 0)) / 1000) }
    var sent = ''
    var tell = function (form, leaving) {
      L.setItem('ps_last', Date.now())
      keep()
      var o = { update: 1, secs: secs(), form: form ? 1 : 0 }
      // on the designer: the locker they made, even when they do not save it
      var h = made()
      if (did) h = (h || '#model=s&top=cubby&front=plain&cushion=none&hooks=none&plate=none&logo=none') + '&did=' + did
      if (leaving && window.psShot && h && h !== sent) { sent = h; o.design = h; o.picture = window.psShot() }
      send(o)
    }
    send({ vid: vid, visit: visit, path: location.pathname, ref: ref, campaign: camp, me: L.getItem('ps_me') ? 1 : 0, auto: navigator.webdriver ? 1 : 0 })
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') from = Date.now()
      else if (from) { seen += Date.now() - from; from = 0; tell(false, true) }
    })
    addEventListener('pagehide', function () { tell() })
    setInterval(function () { if (from) tell() }, 20000)
    if (/design-your-locker/.test(location.pathname)) {
      document.addEventListener('click', function (e) {
        var on = function (q) { return e.target.closest && e.target.closest(q) }
        if (on('#b-save')) step('save')
        if (on('#b-quote,#svq')) step('est')
        if (on('#qnext')) setTimeout(function () { var b = document.querySelector('#st2'); if (b && !b.hidden) step('est2') }, 300)
      }, true)
      document.addEventListener('input', function (e) {
        if (!e.isTrusted || !e.target.closest) return
        if (e.target.closest('#svf')) step('savetype')
        if (e.target.closest('#qform')) step('esttype')
      }, true)
    }
    document.addEventListener('submit', function (e) { if (tag(e.target)) tell(true) }, true)
  } catch (e) {}
})()
