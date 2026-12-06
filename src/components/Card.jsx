// Recebe titulo e o conteúdo como children
function Card({ titulo, children }) {
  return (
    <div className="border border-gray-300 rounded-lg p-4 m-4">
      <h2 className="text-xl font-bold mb-2">{titulo}</h2>
      {children}
    </div>
  )
}

export default Card
