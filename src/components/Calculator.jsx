import { useCalculator } from '../hooks/useCalculator.js'
import Display from './Display.jsx'
import Keypad from './Keypad.jsx'

export default function Calculator() {
  const { state, dispatch } = useCalculator()

  return (
    <div className="w-full max-w-xs rounded-3xl bg-slate-900 p-4 shadow-2xl ring-1 ring-white/10">
      <Display
        current={state.current}
        previous={state.previous}
        operator={state.operator}
      />
      <Keypad onPress={dispatch} />
    </div>
  )
}
