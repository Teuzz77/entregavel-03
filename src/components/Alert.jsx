// variant: "success", "error" ou "warning"
function Alert({ variant = 'success', children }) {
  const cores = {
    success: 'bg-green-100 text-green-800',
    error: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
  }

  return <div className={`p-3 rounded ${cores[variant]}`}>{children}</div>
}

export default Alert
