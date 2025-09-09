import { Link } from "react-router-dom"

function NavBar() {
  return (
 <nav
        className="w-full flex justify-center py-4
            			   bg-green-900 text-white"
      >
        <div className="container flex justify-between text-lg">
          <Link to="/home" className="text-2xl font-bold">
            Farmácia do Mauri
          </Link>
          <div className="flex gap-4">
            <Link to="/categorias" className='hover:underline'>Categorias</Link> 
          </div>
        </div>
      </nav>
  )
}

export default NavBar

