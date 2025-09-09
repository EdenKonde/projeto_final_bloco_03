import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { buscar, deletar } from "../../../services/Service";
import { ClipLoader } from "react-spinners";
import type Categoria from "../../../models/Categoria";

function DeletarCategoria() {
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

  async function deletarCategoria() {
    setIsLoading(true);
    try {
      await deletar(`/categoria/${id}`);
      alert("Categoria deletada com sucesso");
    } catch (error: any) {
        console.log(error)
        alert("Erro ao deletar a categoria.");
      
    }
    setIsLoading(false);
    retornar();
  }

  function retornar() {
    navigate("/categorias");
  }

  return (
    <div className="container w-1/3 mx-auto">
      <h1 className="text-4xl text-center my-6 font-bold text-green-700">
        Deletar Categoria
      </h1>
      <p className="text-center font-medium text-gray-600 mb-6">
        Tem certeza de que deseja apagar a categoria abaixo?
      </p>

      <div className="border border-green-200 flex flex-col rounded-2xl overflow-hidden shadow-md bg-white">
        <header className="py-3 px-6 bg-green-600 text-white font-bold text-xl">
          Categoria
        </header>
        <p className="p-6 text-xl text-green-700 bg-green-50 h-full">
          {categoria.nome}
        </p>

        <div className="flex">
          <button
            className="w-full py-3 text-white bg-gray-400 hover:bg-gray-500 transition"
            onClick={retornar}
          >
            Não
          </button>

          <button
            className="w-full py-3 text-white bg-red-500 hover:bg-red-600 flex items-center justify-center transition"
            onClick={deletarCategoria}
          >
            {isLoading ? (
              <ClipLoader color="#ffffff" size={24} />
            ) : (
              <span>Sim</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeletarCategoria;
