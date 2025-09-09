import {
  useEffect,
  useState,
  type ChangeEvent,
  type FormEvent,
} from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ClipLoader } from "react-spinners";
import { atualizar, buscar, cadastrar } from "../../../services/Service";
import type Categoria from "../../../models/Categoria";

function FormCategoria() {
      const navigate = useNavigate();

      const [categoria, setCategoria] = useState<Categoria>({} as Categoria);

      const [isLoading, setIsLoading] = useState<boolean>(false);

      const { id } = useParams<{ id: string }>();

      async function buscarPorId(id: string) {
        try {
          await buscar(`/categoria/${id}`, setCategoria);
        } catch (error: any) {
          console.log(error)
        }
      }

      useEffect(() => {
        if (id !== undefined) {
          buscarPorId(id);
        }
      }, [id]);

      function atualizarEstado(e: ChangeEvent<HTMLInputElement>) {
        setCategoria({
          ...categoria,
          [e.target.name]: e.target.value,
        });
      }

      function retornar() {
        navigate("/categorias");
      }

      async function gerarNovaCategoria(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setIsLoading(true);

        if (id !== undefined) {
          try {
            await atualizar(`/categoria`, categoria, setCategoria);
            alert("Categoria atualizado com sucesso!");
          } catch (error: any) {
              console.log(error)
              alert("Erro ao atualizar a categoria.");
            }
          
        } else {
          try {
            await cadastrar(
              `/categoria`,
              { ...categoria, dataCadastro:new Date() },
              setCategoria
            );
            alert("Categoria cadastrada com sucesso!");
          } catch (error: any) {
              console.log(error)
              alert("Erro ao cadastrar a categoria.");
            
          }
        }

        setIsLoading(false);
        retornar();
      }

  return (
    <div className="container flex flex-col items-center justify-center mx-auto">
      <h1 className="text-4xl text-green-700 font-bold text-center my-8">
        {id === undefined ? "Cadastrar Categoria" : "Editar Categoria"}
      </h1>

      <form
        className="w-1/2 flex flex-col gap-6 bg-white shadow-md rounded-xl p-6"
        onSubmit={gerarNovaCategoria}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="descricao" className="text-green-700 font-medium">
            Nome da categoria
          </label>
          <input
            type="text"
            placeholder="Descreva o nome da categoria"
            name="nome"
            className="border-2 border-green-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-green-500"
            value={categoria.nome}
            onChange={(e: ChangeEvent<HTMLInputElement>) => atualizarEstado(e)}
          />
        </div>

        <button
          className="rounded-lg text-white bg-green-500 hover:bg-green-600 w-1/2 py-2 mx-auto flex justify-center shadow-md transition"
          type="submit"
        >
          {isLoading ? (
            <ClipLoader color="#ffffff" size={24} />
          ) : (
            <span>{id === undefined ? "Cadastrar" : "Atualizar"}</span>
          )}
        </button>
      </form>
    </div>
  );
}

export default FormCategoria;
