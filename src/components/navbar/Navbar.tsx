function NavBar() {
  return (
 <nav
        className="w-full flex justify-center py-4
            			   bg-green-900 text-white"
      >
        <div className="container flex justify-between text-lg">
          <div className="text-2xl font-bold">
            Farmacia do Mauri
          </div>
          <div className="flex gap-4">
            <div className='hover:underline'>Categorias</div> 
            <div className='hover:underline'>Cadastrar categoria</div> 
          </div>
        </div>
      </nav>
  )
}

export default NavBar
