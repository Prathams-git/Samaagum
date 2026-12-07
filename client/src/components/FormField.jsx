import React from 'react';
import { Input } from './ui/input.jsx';
import { Label } from './ui/label.jsx';

/**
 * Reusable labeled input with server-returned Zod field error display.
 */
export function FormField({
  id,
  name,
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  autoComplete,
  hint,
  errors,
  disabled,
}) {
  const errorText = Array.isArray(errors) && errors.length > 0 ? errors[0] : null;

  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        disabled={disabled}
        aria-invalid={errorText ? 'true' : 'false'}
      />
      {errorText ? (
        <p className="text-xs font-medium text-danger">{errorText}</p>
      ) : hint ? (
        <p className="text-xs text-muted-foreground">{hint}</p>
      ) : null}
    </div>
  );
}
