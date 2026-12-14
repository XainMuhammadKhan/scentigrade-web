'use client'

type QuantityPickerProps = {
  value: number
  min?: number
  onChange: (next: number) => void
}

export function QuantityPicker({ value, min = 1, onChange }: QuantityPickerProps) {
  return (
    <div className="quantity-picker" role="group" aria-label="Quantity">
      <button
        type="button"
        aria-label="Decrease quantity"
        disabled={value <= min}
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        &minus;
      </button>
      <output aria-label="Quantity">{value}</output>
      <button type="button" aria-label="Increase quantity" onClick={() => onChange(value + 1)}>
        +
      </button>
    </div>
  )
}
