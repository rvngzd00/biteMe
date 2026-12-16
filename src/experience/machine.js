import {sandwiches} from '../data/index.js'
export const initial = {selectedProductId: 'cheese', phase: 'whole', pending: null, request: 0}
export const durations = {opening: 640, closing: 460, switching: 230, entering: 230}
export const showsInside = state => ['opening','inside'].includes(state.phase)

export function transition(state, event) {
  const request = state.request + 1
  const settle = (phase, selectedProductId = state.selectedProductId) =>
    ({selectedProductId, phase, request, pending: null})
  switch (event.type) {
    case 'step': {
      // Accumulate taps against the latest intent, even before its midpoint.
      const current = sandwiches.findIndex(p => p.id === (state.pending ?? state.selectedProductId))
      const id = sandwiches[(current + event.delta + sandwiches.length) % sandwiches.length].id
      return event.instant || id === state.selectedProductId
        ? settle('whole', id)
        : {...state, phase: 'switching', pending: id, request}
    }
    case 'select':
      return sandwiches.some(p => p.id === event.id) ? settle('whole', event.id) : state
    case 'toggle':
      return showsInside(state)
        ? settle(event.instant ? 'whole' : 'closing')
        : settle(event.instant ? 'inside' : 'opening')
    case 'finish':
      if (event.request !== state.request) return state
      if (state.pending) return settle(event.instant ? 'whole' : 'entering', state.pending)
      return settle(showsInside(state) ? 'inside' : 'whole')
    default: return state
  }
}
