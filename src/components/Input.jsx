export default function Input({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  required = false,
  multiline = false,
}) {
  const fieldStyle = {
    width: '100%',
    padding: '10px 12px',
    borderRadius: '6px',
    border: error ? '1px solid #ef4444' : '1px solid #cbd5e1',
    fontSize: '14px',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
  }

  return (
    <div style={{ marginBottom: '16px' }}>
      {label && (
        <label style={{ display: 'block', marginBottom: '6px', fontWeight: '600', fontSize: '14px', color: '#1e293b' }}>
          {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
        </label>
      )}
      {multiline ? (
        <textarea
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={4}
          style={fieldStyle}
        />
      ) : (
        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={fieldStyle}
        />
      )}
      {error && <p style={{ margin: '6px 0 0', color: '#ef4444', fontSize: '13px' }}>{error}</p>}
    </div>
  )
}