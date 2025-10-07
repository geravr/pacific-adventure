import Image from "next/image";

const Footer = () => {
  return (
    <footer className="bg-black text-white py-8 px-4 md:px-8">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Image
          src="/logo-pacific-adventures.png"
          alt="Pacific Adventures"
          width={150}
          height={45}
          className="object-contain"
        />
        <p className="text-gray-300 text-center md:text-right">Los destinos más impresionantes del Pacífico</p>
      </div>
      <div className="text-center text-gray-400 mt-4 border-t border-gray-800 pt-4">
        © 2024 Pacific Adventures.
      </div>
    </footer>
  );
};

export default Footer;