(function() {
    function getRef() {
      try {
        const ref = document.referrer
        if (!ref) return ''
        return new URL(ref).hostname
      } catch { return '' }
    }
  
    function track() {
      fetch('/api/analytics/collect', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          page: window.location.pathname,
          referrer: getRef(),
        })
      }).catch(() => {})
    }
  
    // Track initial page load
    track()
  
    // Track client-side navigation (Next.js)
    let lastPath = window.location.pathname
    const observer = new MutationObserver(() => {
      if (window.location.pathname !== lastPath) {
        lastPath = window.location.pathname
        track()
      }
    })
    observer.observe(document.body, { childList: true, subtree: true })
  })()