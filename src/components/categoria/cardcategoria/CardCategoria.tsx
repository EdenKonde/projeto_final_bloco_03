import { Link } from "react-router-dom";
import type Categoria from "../../../models/Categoria";

interface CardCategoriaProps {
  categoria: Categoria
}

function CardCategoria({ categoria }: CardCategoriaProps) {
  return (
    <div className="border border-green-200 flex flex-col rounded-2xl overflow-hidden shadow-lg bg-white transition hover:shadow-xl">
      <header className="py-3 px-6 bg-green-600 text-white font-bold text-xl">
        Categoria
      </header>

      <div className="flex flex-col gap-4 p-6 bg-green-50 text-green-700">
        <div>
          <span className="block text-sm font-semibold text-gray-500">
            Nome
          </span>
          <p className="text-2xl font-bold">{categoria.nome}</p>
        </div>

        <div>
          <span className="block text-sm font-semibold text-gray-500">
            Data de Cadastro
          </span>
          <p className="text-lg">
            {new Date(categoria.dataCadastro).toLocaleDateString("pt-BR", {
              day: "2-digit",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
      </div>
      <div className="flex divide-x divide-white">
        <Link
          to={`/editarcategoria/${categoria.id}`}
          className="w-full bg-green-500 hover:bg-green-600 text-white flex items-center justify-center py-3 font-medium transition"
        >
          Editar
        </Link>

        <Link
          to={`/deletarcategoria/${categoria.id}`}
          className="w-full bg-red-500 hover:bg-red-600 text-white flex items-center justify-center py-3 font-medium transition"
        >
          Deletar
        </Link>
      </div>
    </div>
  );
}

export default CardCategoria;
