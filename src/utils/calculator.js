export const initialState = {
  current: '0',
  previous: null,
  operator: null,
  overwrite: false,
}

const MAX_DIGITS = 15

const OPERATIONS = {
  '+': (a, b) => a + b,
  '−': (a, b) => a - b,
  '×': (a, b) => a * b,
  '÷': (a, b) => (b === 0 ? NaN : a / b),
}

// toPrecision removes float noise, e.g. 0.1 + 0.2 = 0.30000000000000004
const format = (n) =>
  Number.isFinite(n) ? String(Number(n.toPrecision(12))) : 'Error'

const compute = ({ previous, current, operator }) =>
  format(OPERATIONS[operator](Number(previous), Number(current)))

export function calculatorReducer(state, action) {
  // After an error, only a new number or AC can continue
  if (state.current === 'Error') {
    if (action.type === 'digit' || action.type === 'decimal') {
      return calculatorReducer(initialState, action)
    }
    return action.type === 'clear' ? initialState : state
  }

  switch (action.type) {
    case 'digit': {
      if (state.overwrite || state.current === '0') {
        return { ...state, current: action.value, overwrite: false }
      }
      if (state.current.replace(/\D/g, '').length >= MAX_DIGITS) return state
      return { ...state, current: state.current + action.value }
    }

    case 'decimal':
      if (state.overwrite) return { ...state, current: '0.', overwrite: false }
      if (state.current.includes('.')) return state
      return { ...state, current: state.current + '.' }

    case 'operator': {
      // Pressing another operator before the next number just replaces it
      if (state.operator && state.overwrite) {
        return { ...state, operator: action.value }
      }
      const result = state.operator ? compute(state) : state.current
      if (result === 'Error') return { ...initialState, current: 'Error' }
      return {
        current: result,
        previous: result,
        operator: action.value,
        overwrite: true,
      }
    }

    case 'equals':
      if (!state.operator) return state
      return { ...initialState, current: compute(state), overwrite: true }

    case 'percent':
      return {
        ...state,
        current: format(Number(state.current) / 100),
        overwrite: false,
      }

    case 'sign':
      if (Number(state.current) === 0) return state
      return {
        ...state,
        current: state.current.startsWith('-')
          ? state.current.slice(1)
          : '-' + state.current,
        overwrite: false,
      }

    case 'delete': {
      if (state.overwrite) return state
      const next = state.current.slice(0, -1)
      return { ...state, current: next === '' || next === '-' ? '0' : next }
    }

    case 'clear':
      return initialState

    default:
      return state
  }
}
