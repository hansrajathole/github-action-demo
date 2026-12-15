const digit = (value) => ({ label: value, type: 'digit', value })
const operator = (value) => ({
  label: value,
  type: 'operator',
  value,
  variant: 'operator',
})

export const BUTTONS = [
  { label: 'AC', type: 'clear', variant: 'function' },
  { label: '+/−', type: 'sign', variant: 'function' },
  { label: '%', type: 'percent', variant: 'function' },
  operator('÷'),
  digit('7'), digit('8'), digit('9'), operator('×'),
  digit('4'), digit('5'), digit('6'), operator('−'),
  digit('1'), digit('2'), digit('3'), operator('+'),
  digit('0'),
  { label: '.', type: 'decimal' },
  { label: '⌫', type: 'delete' },
  { label: '=', type: 'equals', variant: 'equals' },
]
