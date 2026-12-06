// variant: "primary", "danger" ou "success"
function Button({ variant = 'primary', children, ...props }) {
  const cores = {
    primary: 'bg-indigo-600 hover:bg-indigo-700',
    danger: 'bg-red-600 hover:bg-red-700',
    success: 'bg-green-600 hover:bg-green-700',
  }

  return (
    <button className={`px-4 py-2 rounded text-white ${cores[variant]}`} {...props}>
      {children}
    </button>
  )
}

export default Button
