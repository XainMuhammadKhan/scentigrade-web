'use client'

import { useState, type InputHTMLAttributes, type ReactNode, type TextareaHTMLAttributes } from 'react'

type InputFieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
}

export function InputField({ label, ...props }: InputFieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <input {...props} />
    </label>
  )
}

type TextareaFieldProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string
}

export function TextareaField({ label, ...props }: TextareaFieldProps) {
  return (
    <label className="field">
      <span>{label}</span>
      <textarea {...props} />
    </label>
  )
}

type PasswordFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string
}

export function PasswordField({ label, ...props }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)
  return (
    <label className="field">
      <span>{label}</span>
      <div className="password-wrap">
        <input type={visible ? 'text' : 'password'} {...props} />
        <button
          type="button"
          className="pw-toggle"
          onClick={() => setVisible(v => !v)}
          aria-label={visible ? 'Hide password' : 'Show password'}
        >
          {visible ? 'Hide' : 'Show'}
        </button>
      </div>
    </label>
  )
}

type CheckboxFieldProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  children: ReactNode
}

export function CheckboxField({ checked, onChange, children }: CheckboxFieldProps) {
  return (
    <label className="check-field">
      <input type="checkbox" checked={checked} onChange={e => onChange(e.target.checked)} />
      <span>{children}</span>
    </label>
  )
}
