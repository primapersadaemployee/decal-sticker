import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const navigation = [
  { name: "Home", href: "/" },
  { name: "Produk", href: "/produk" },
  { name: "Cara Pemesanan", href: "/cara-pemesanan" },
  { name: "Tentang Kami", href: "/tentang-kami" },
  { name: "Kontak", href: "/kontak" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to="/" className="flex items-center">
              <span className="text-2xl font-bold text-primary">
                DecalSticker
              </span>
            </Link>
            <p className="mt-4 text-gray-300 max-w-md">
              Spesialis pembuatan decal sticker berkualitas tinggi dengan desain
              modern dan bahan tahan cuaca untuk kendaraan Anda.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Menu</h3>
            <ul className="space-y-2">
              {navigation.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.href}
                    className="text-gray-300 hover:text-white transition-colors"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                <a
                  href="https://wa.me/+6281234567890"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  +62 812-3456-7890
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-primary" />
                <a
                  href="mailto:info@decalsticker.com"
                  className="text-gray-300 hover:text-white transition-colors"
                >
                  info@decalsticker.com
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 min-w-fit text-primary mt-1" />
                <span className="text-gray-300">
                  Jl. Cibodas Raya No.18, Antapani Tengah, Kec. Antapani, Kota
                  Bandung, Jawa Barat 40291
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800">
          <div className="flex justify-center">
            <p className="text-gray-400">
              © {currentYear} DecalSticker. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
