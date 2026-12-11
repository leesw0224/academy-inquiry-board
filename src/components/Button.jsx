export default function Button({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  disabled = false,
  style = {},
}) {
  const variants = {
    primary: { backgroundColor: '#1e293b', color: '#ffffff', border: '1px solid #1e293b' },
    secondary: { backgroundColor: '#ffffff', color: '#334155', border: '1px solid #cbd5e1' },
    danger: { backgroundColor: '#ef4444', color: '#ffffff', border: '1px solid #ef4444' },
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: '8px 16px',
        borderRadius: '6px',
        fontSize: '14px',
        fontWeight: '600',
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.6 : 1,
        ...variants[variant],
        ...style,
      }}
    >
      {children}
    </button>
  )
}