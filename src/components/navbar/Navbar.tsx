import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";

function Navbar() {
  return (
    <nav className="bg-green-500 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link
            to="/home"
            className="flex items-center space-x-3 hover:opacity-90 transition"
          >
            <img
              src={logo}
              alt="Logo da Farmácia"
              className="h-10 w-10 object-contain"
            />
            <span className="font-bold text-lg tracking-wide">Farmácia</span>
          </Link>
          <div className="hidden md:flex space-x-6">
            <Link to="/home" className="hover:text-green-100 transition">
              Home
            </Link>
            <Link to="/categorias" className="hover:text-green-100 transition">
              Categorias
            </Link>
            <Link
              to="/cadastrarcategoria"
              className="hover:text-green-100 transition"
            >
              Cadastrar Categorias
            </Link>
          </div>
          <div>
            <button className="bg-white text-green-600 font-medium px-4 py-1.5 rounded-md shadow hover:bg-green-100 transition">
              Login
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
