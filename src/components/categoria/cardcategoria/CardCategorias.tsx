import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriasProps {
  categoria: Categoria;
}

function CardCategorias({ categoria }: CardCategoriasProps) {
  return (
    <div
      className="border-slate-900 border 
            flex flex-col rounded overflow-hidden justify-between"
    >
      <div>
        <div className="flex w-full bg-green-500 py-2 px-4 items-center gap-4">
          <h3 className="text-lg font-bold text-center uppercase">
            {categoria.nome_categoria}
          </h3>
        </div>
        <div className="p-4 ">
          <p>Descrição: {categoria.descricao}</p>
        </div>
      </div>
      <div className="flex">
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="w-full text-white bg-green-500 hover:bg-green-800 flex items-center justify-center py-2 rounded"
        >
          Editar
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="text-white bg-red-500 
                    hover:bg-red-700 w-full flex items-center justify-center"
        >
          <button>Deletar</button>
        </Link>
      </div>
    </div>
  );
}

export default CardCategorias;
