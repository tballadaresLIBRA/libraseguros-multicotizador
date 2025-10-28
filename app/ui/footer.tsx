import Image from "next/image";

export default function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 w-full bg-gray-100 border-t border-gray-200 shadow-md z-50">
      <Image
        src="https://libraseguros.com.ar/images/foot.png"
        alt="Footer Image"
        width={1000}
        height={180}
        className="w-full h-30 object-cover"
        priority
      />
    </footer>
  );
}
