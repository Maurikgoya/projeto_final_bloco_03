function Home() {
  return (
    <>
      <div className="bg-white flex justify-center">
        <div className="container grid grid-cols-2 text-green-900">
          <div className="flex flex-col gap-4 items-center justify-center py-4">
            <h2 className="text-5xl font-bold">Bem Vinde!</h2>
            <p className="text-xl">Crie aqui as categorias de produto</p>

            <div className="flex justify-around gap-4">
                <div className='border rounded px-4 py-2 hover:bg-white hover:text-green-900'>
                    Cadastrar Categoria
                </div>
            </div>
          </div>

          <div className="flex justify-center ">
            <img
              src="https://cdn-icons-png.flaticon.com/512/8072/8072883.png"
              alt="Imagem Página Home"
              className="w-2/3"
            />
          </div>
        </div>
      </div>
    </>
  );
}

export default Home;
