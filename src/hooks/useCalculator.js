import { useEffect, useReducer } from 'react'
import { calculatorReducer, initialState } from '../utils/calculator.js'

const KEY_ACTIONS = {
  '+': { type: 'operator', value: '+' },
  '-': { type: 'operator', value: '−' },
  '*': { type: 'operator', value: '×' },
  '/': { type: 'operator', value: '÷' },
  '.': { type: 'decimal' },
  '%': { type: 'percent' },
  '=': { type: 'equals' },
  Enter: { type: 'equals' },
  Backspace: { type: 'delete' },
  Escape: { type: 'clear' },
}

export function useCalculator() {
  const [state, dispatch] = useReducer(calculatorReducer, initialState)

  useEffect(() => {
    function handleKeyDown(event) {
      if (event.ctrlKey || event.metaKey || event.altKey) return
      const action = /^\d$/.test(event.key)
        ? { type: 'digit', value: event.key }
        : KEY_ACTIONS[event.key]
      if (!action) return
      // Stops Enter from also "clicking" the focused button
      event.preventDefault()
      dispatch(action)
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return { state, dispatch }
}
