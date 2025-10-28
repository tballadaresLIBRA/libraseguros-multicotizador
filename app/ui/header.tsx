import Image from "next/image";

export default function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <Image
            src="/logo_libra.png"
            alt="Logo"
            width={120}
            height={40}
            priority
            className="object-contain"
          />
        </div>
      </div>
    </header>
  );
}
