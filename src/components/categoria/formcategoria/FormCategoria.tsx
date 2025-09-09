import { useNavigate, useParams } from "react-router-dom";
import type Categoria from "../../../models/Categoria";
import { useState, type ChangeEvent, type FormEvent } from "react";
import { atualizar, cadastrar } from "../../../services/Service";
import { PulseLoader } from "react-spinners";

function FormCategoria() {

    const navigate = useNavigate();

    const [isLoading, setIsLoading] = useState<boolean>(false)

    const [categoria, setCategoria] = useState<Categoria>({} as Categoria)

    const { id } = useParams<{ id: string }>()

    function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
            ...categoria,
            [e.target.name]: e.target.value,
        });
    }

    function retornar() {
        navigate('/categorias');
    }

    async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setIsLoading(true)

        if (id !== undefined) {
            try {
                await atualizar(`/categorias/${id}`, categoria, setCategoria)

                alert('Categoria atualizada com sucesso')

            } catch (error: any) {
                    alert('Erro ao atualizar a Categoria')
                }
            }else {
                try {
                    await cadastrar(`/categorias`, categoria, setCategoria,)
                    alert('Categoria cadastrada com sucesso')
                } catch (error: any) {
                    alert('Erro ao cadastrar a Categoria')
                }
            }

        setIsLoading(false)
        retornar()
    }

  return (
    <div className="container flex flex-col mx-auto items-center">
      <h1 className="text-4xl text-center my-8">
        {id !== undefined ? "Editar Categoria" : "Cadastrar Categoria"}
      </h1>

      <form className="flex flex-col w-1/2 gap-4" onSubmit={gerarNovaCategoria}>
        <div className="flex flex-col gap-2">
          <label htmlFor="nome">Nome da Categoria</label>
          <input
            type="text"
            placeholder="Categoria"
            name="nome_categoria"
            required
            className="border-2 border-slate-700 rounded p-2"
            value={categoria.nome_categoria}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="titulo">Descrição</label>
          <input
            type="text"
            placeholder="Descrição"
            name="descricao"
            required
            className="border-2 border-slate-700 rounded p-2"
            value={categoria.descricao}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>
        <button
          type="submit"
          className="rounded disabled:bg-slate-200 bg-green-500 hover:bg-green-800
                     text-white font-bold w-1/2 mx-auto py-2 flex justify-center"        >
          {isLoading ? (
            <PulseLoader color="#ffffff" size={10} />
          ) : (
            <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>
          )}
        </button>
      </form>
    </div>
  );
}


export default FormCategoria;