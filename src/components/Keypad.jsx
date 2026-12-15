import { BUTTONS } from '../utils/buttons.js'
import Button from './Button.jsx'

export default function Keypad({ onPress }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {BUTTONS.map(({ label, type, value, variant }) => (
        <Button
          key={label}
          label={label}
          variant={variant}
          onClick={() => onPress({ type, value })}
        />
      ))}
    </div>
  )
}
