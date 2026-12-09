const CAL_EMBED_URL = 'https://app.cal.com/embed/embed.js'
const CAL_ORIGIN = 'https://app.cal.com'

export const CAL_NAMESPACE = 'meeting-or-consultation'
export const CAL_LINK = 'viewora/meeting-or-consultation'
export const CAL_BOOKING_COMPLETE_PATH = '/booking-confirmed'
const CAL_MODAL_CONFIG = {
  layout: 'month_view',
  useSlotsViewOnSmallScreen: 'true',
}

/**
 * Load and initialise Cal only on pages that render a booking trigger.
 * Booking controls are buttons, so Cal always opens in-page and never falls
 * back to navigating away from Viewora.
 */
export function initCalEmbed() {
  if (typeof window === 'undefined') return

  const calWindow = window as typeof window & {
    Cal?: any
    __vieworaCalInitialised?: boolean
  }

  if (calWindow.__vieworaCalInitialised) return

  const push = (api: any, args: any) => api.q.push(args)
  const doc = calWindow.document

  calWindow.Cal = calWindow.Cal || function (...args: any[]) {
    const cal = calWindow.Cal

    if (!cal.loaded) {
      cal.ns = {}
      cal.q = cal.q || []
      const script = doc.createElement('script')
      script.src = CAL_EMBED_URL
      script.async = true
      doc.head.appendChild(script)
      cal.loaded = true
    }

    if (args[0] === 'init') {
      const api: any = function (...apiArgs: any[]) {
        push(api, apiArgs)
      }
      const namespace = args[1]
      api.q = api.q || []

      if (typeof namespace === 'string') {
        cal.ns[namespace] = cal.ns[namespace] || api
        push(cal.ns[namespace], args)
        push(cal, ['initNamespace', namespace])
      } else {
        push(cal, args)
      }
      return
    }

    push(cal, args)
  }

  const Cal = calWindow.Cal
  Cal('init', CAL_NAMESPACE, { origin: CAL_ORIGIN })
  Cal.config = Cal.config || {}
  Cal.config.forwardQueryParams = true
  Cal.ns[CAL_NAMESPACE]('preload', { calLink: CAL_LINK })
  Cal.ns[CAL_NAMESPACE]('ui', {
    hideEventTypeDetails: false,
    layout: 'month_view',
  })
  Cal.ns[CAL_NAMESPACE]('on', {
    action: 'bookingSuccessfulV2',
    callback: () => {
      if (calWindow.location.pathname !== CAL_BOOKING_COMPLETE_PATH) {
        calWindow.location.assign(CAL_BOOKING_COMPLETE_PATH)
      }
    },
  })

  calWindow.__vieworaCalInitialised = true
}

/**
 * Queue an in-page modal open, even when the visitor clicks before Cal's
 * external script has finished loading. There is deliberately no URL fallback.
 */
export function openCalEmbed() {
  if (typeof window === 'undefined') return

  initCalEmbed()

  const Cal = (window as typeof window & { Cal?: any }).Cal
  Cal?.ns?.[CAL_NAMESPACE]?.('modal', {
    calLink: CAL_LINK,
    config: CAL_MODAL_CONFIG,
  })
}
