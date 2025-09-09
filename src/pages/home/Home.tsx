import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
function Home() {
  return (
    <div className="min-h-screen bg-green-50 flex flex-col items-center justify-center px-6">
      <img
        src={logo}
        alt="Logo da Farmácia"
        className="w-28 h-28 object-contain mb-6 drop-shadow-lg"
      />

      <h1 className="text-3xl font-extrabold text-green-700 mb-2">
        Bem-vindo à Farmácia
      </h1>

      <p className="text-green-600 text-center max-w-md mb-6">
        Cuidando da sua saúde com confiança e qualidade. Aqui você encontra
        medicamentos, orientação e muito mais.
      </p>

      <div className="flex space-x-4">
        <Link
          to="/categorias"
          className="bg-green-500 hover:bg-green-600 text-white font-medium py-2 px-6 rounded-lg shadow-md transition"
        >
          Ver Categorias
        </Link>
      </div>
    </div>
  );
}

export default Home;
