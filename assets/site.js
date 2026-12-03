// TFT AI Studio website: language switch (EN default), lightbox, scroll reveal, mobile menu.
(function () {
  var root = document.documentElement
  var saved = null
  try { saved = localStorage.getItem('tftai-lang') } catch (e) {}
  var param = new URLSearchParams(location.search).get('lang')
  setLang(param === 'vi' || param === 'en' ? param : saved === 'vi' ? 'vi' : 'en')

  function setLang(l) {
    root.setAttribute('data-lang', l)
    root.setAttribute('lang', l)
    document.querySelectorAll('[data-set-lang]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-set-lang') === l)) })
    var t = document.querySelector('meta[name="title-' + l + '"]')
    if (t) document.title = t.getAttribute('content')
    try { localStorage.setItem('tftai-lang', l) } catch (e) {}
  }
  document.querySelectorAll('[data-set-lang]').forEach(function (b) {
    b.addEventListener('click', function () { setLang(b.getAttribute('data-set-lang')) })
  })

  var menu = document.querySelector('.menu-btn')
  var nav = document.querySelector('.nav')
  if (menu && nav) {
    menu.addEventListener('click', function () { var o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(o)) })
    nav.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open') }) })
  }

  // Lightbox: any image with data-zoom opens full size
  var lb = document.querySelector('.lightbox')
  if (lb) {
    var lbImg = lb.querySelector('img')
    var lbCap = lb.querySelector('p')
    var last = null
    var open = function (src, alt, from) {
      lbImg.src = src; lbImg.alt = alt || ''; lbCap.textContent = alt || ''
      lb.classList.add('open'); last = from; lb.querySelector('.close').focus()
    }
    var close = function () { lb.classList.remove('open'); lbImg.removeAttribute('src'); if (last) last.focus() }
    document.querySelectorAll('[data-zoom]').forEach(function (el) {
      el.addEventListener('click', function () {
        var img = el.tagName === 'IMG' ? el : el.querySelector('img')
        open(el.getAttribute('data-zoom') || img.src, img.alt, el)
      })
    })
    lb.addEventListener('click', function (e) { if (e.target === lb || e.target.classList.contains('close')) close() })
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && lb.classList.contains('open')) close() })
  }

  // Scroll reveal
  var els = document.querySelectorAll('.reveal')
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } })
    }, { rootMargin: '0px 0px -8% 0px' })
    els.forEach(function (el) { io.observe(el) })
  } else {
    els.forEach(function (el) { el.classList.add('in') })
  }

  var y = document.getElementById('year')
  if (y) y.textContent = String(new Date().getFullYear())
})()
