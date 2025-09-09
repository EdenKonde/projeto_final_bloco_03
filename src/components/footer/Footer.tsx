import {
  FacebookLogoIcon,
  InstagramLogoIcon,
  LinkedinLogoIcon,
} from "@phosphor-icons/react";

function Footer() {
  const data = new Date().getFullYear();

  return (
    <footer className="flex justify-center bg-green-600 text-white">
      <div className="container flex flex-col items-center py-6 space-y-3">

        <p className="text-lg font-semibold">
          Farmácia - Projeto final bloco 03 | © {data}
        </p>

        <p className="text-sm text-green-100">Acesse nossas redes sociais</p>

        <div className="flex gap-4">
          <a
            href="https://www.linkedin.com/in/#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-200 transition"
          >
            <LinkedinLogoIcon size={32} weight="bold" />
          </a>
          <a
            href="https://www.instagram.com/#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-200 transition"
          >
            <InstagramLogoIcon size={32} weight="bold" />
          </a>
          <a
            href="https://www.facebook.com/#"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-green-200 transition"
          >
            <FacebookLogoIcon size={32} weight="bold" />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
