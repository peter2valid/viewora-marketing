// "Get a quote" opens app.viewora.software, a different server from this
// site. A phone on 3G spends several round trips just connecting to it, and
// a connection opened at page load is dropped after ~10 s, long before most
// people click. So connect the moment a finger lands on (or a mouse moves
// over, or the keyboard focuses) any link to the quote form: that is usually
// 100-300 ms before the click, and the page then starts loading sooner.
export default defineNuxtPlugin(() => {
  let warmed = false
  const isQuoteLink = (el: EventTarget | null) =>
    el instanceof Element && !!el.closest('a[href^="https://app.viewora.software/quote"], a[href^="https://app.viewora.software/q/"]')

  function warm(e: Event) {
    if (warmed || !isQuoteLink(e.target)) return
    warmed = true
    const link = document.createElement('link')
    link.rel = 'preconnect'
    link.href = 'https://app.viewora.software'
    document.head.appendChild(link)
    for (const type of ['touchstart', 'mouseover', 'focusin']) document.removeEventListener(type, warm, true)
  }
  for (const type of ['touchstart', 'mouseover', 'focusin']) document.addEventListener(type, warm, { capture: true, passive: true })
})
