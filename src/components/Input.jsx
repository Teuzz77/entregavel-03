// erro = true deixa a borda vermelha
function Input({ erro, ...props }) {
  const borda = erro ? 'border-red-500' : 'border-gray-300'

  return (
    <input
      className={`w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 ${borda}`}
      {...props}
    />
  )
}

export default Input
