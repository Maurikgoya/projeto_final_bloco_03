import CardCategorias from "../cardcategoria/CardCategorias";
import { useEffect, useState } from "react";
import { buscar } from "../../../services/Service";
import { SyncLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";

function ListaCategorias() {
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    buscarCategorias();
  }, []);

  async function buscarCategorias() {
    try {
      setIsLoading(true);

      await buscar("/categorias", setCategorias);
    } catch (error: any) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
}

    return (
      <>
        {isLoading && (
          <div className="flex justify-center w-full my-8">
            <SyncLoader color="#06402B" size={32} />
          </div>
        )}

        <div className="flex justify-center w-full my-4">
          <div className="container flex flex-col mx-2">
            {!isLoading && categorias.length === 0 && (
              <span className="text-3xl text-center my-8">
                Nenhuma Categoria foi encontrada!
              </span>
            )}

            <div
              className="grid grid-cols-1 md:grid-cols-2 
                                    lg:grid-cols-3 gap-8"
            >
              {categorias.map((categoria) => (
                <CardCategorias key={categoria.id} categoria={categoria} />
              ))}
            </div>
          </div>
        </div>
      </>
    );
  }

export default ListaCategorias;
