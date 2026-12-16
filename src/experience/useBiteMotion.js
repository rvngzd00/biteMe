import {useEffect, useReducer, useSyncExternalStore} from 'react'
import {sources,sizes} from './assets.js'
import {durations, initial, transition} from './machine.js'

const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
function subscribe(callback) {
  preference.addEventListener('change', callback)
  return () => preference.removeEventListener('change', callback)
}

export function useBiteMotion() {
  const instant = useSyncExternalStore(subscribe, () => preference.matches)
  const [state, dispatch] = useReducer(transition, initial)
  useEffect(() => {
    const delay = durations[state.phase]
    if (!delay) return
    if (state.pending && !instant) {
      // Warm the next responsive source during the outgoing motion.
      const image = document.createElement('picture')
      const avif = document.createElement('source')
      avif.type = 'image/avif'
      avif.sizes = sizes
      avif.srcset = sources(state.pending,'avif')
      const fallback = new Image()
      image.append(avif,fallback)
      fallback.sizes = sizes
      fallback.srcset = sources(state.pending,'webp')
    }
    const handle = setTimeout(() => dispatch({type: 'finish', request: state.request, instant}), instant ? 0 : delay)
    return () => clearTimeout(handle)
  }, [state.phase, state.request, state.pending, instant])
  return {state, send: event => dispatch({...event, instant})}
}
