import { useEffect, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "leaflet/dist/leaflet.css";

// Dynamic Map Component
function DynamicMap() {
  const [mapComponents, setMapComponents] = useState<any>(null);
  const [L, setL] = useState<any>(null);
  const position: [number, number] = [-6.926368837152212, 107.6651707401098];

  useEffect(() => {
    const loadMapComponents = async () => {
      try {
        const leaflet = await import("leaflet");
        const { MapContainer, TileLayer, Marker, Popup } = await import(
          "react-leaflet"
        );

        // Fix for default markers in react-leaflet
        delete (leaflet.default.Icon.Default.prototype as any)._getIconUrl;
        leaflet.default.Icon.Default.mergeOptions({
          iconRetinaUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png",
          iconUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png",
          shadowUrl:
            "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png",
        });

        setL(leaflet.default);
        setMapComponents({ MapContainer, TileLayer, Marker, Popup });
      } catch (error) {
        console.error("Failed to load map components:", error);
      }
    };

    loadMapComponents();
  }, []);

  if (!mapComponents) {
    return (
      <div className="h-96 flex items-center justify-center bg-gray-100 rounded-b-lg">
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto mb-2"></div>
          <p className="text-gray-600">Memuat peta...</p>
        </div>
      </div>
    );
  }

  const { MapContainer, TileLayer, Marker, Popup } = mapComponents;

  return (
    <div className="h-96 relative">
      <MapContainer
        center={position}
        zoom={15}
        scrollWheelZoom={false}
        attributionControl={false}
        className="h-full w-full rounded-b-lg"
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={position}>
          <Popup>
            <div className="text-center">
              <strong>Decal Sticker</strong>
              <br />
              Jl. Cibodas Raya No.18, Antapani Tengah
              <br />
              Kota Bandung
            </div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  );
}

export default function Kontak() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Kontak Kami
            </h1>
            <p className="mt-4 text-lg text-white/90">
              Hubungi kami untuk konsultasi dan pemesanan decal sticker
            </p>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                Anda Dapat Menghubungi Kami di
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
              {/* Email */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8 h-full flex flex-col justify-between">
                  <div className="flex flex-col">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                      <Mail className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Email
                    </h3>
                    <p className="text-gray-600 mb-4">decalsticker@gmail.com</p>
                  </div>
                  <Button asChild>
                    <a href="mailto:decalsticker@gmail.com">Kirim Email</a>
                  </Button>
                </CardContent>
              </Card>

              {/* WhatsApp */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-8 h-full flex flex-col justify-between">
                  <div className="flex flex-col">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                      <Phone className="h-8 w-8 text-primary" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      WhatsApp
                    </h3>
                    <p className="text-gray-600 mb-4">085712349876</p>
                  </div>
                  <Button asChild>
                    <a
                      href="https://wa.me/+62085712349876?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20decal%20sticker"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Chat WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>

              {/* Lokasi */}
              <Card className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="py-8 px-4">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-4">
                    <MapPin className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Lokasi
                  </h3>
                  <p className="text-gray-600 mb-4">
                    Jl. Cibodas Raya No.18, Antapani Tengah, Kec. Antapani, Kota
                    Bandung, Jawa Barat 40291
                  </p>
                  <Button variant="outline" asChild>
                    <a
                      href="https://maps.google.com/?q=Jl.+Cibodas+Raya+No.+67+Kota+Bandung"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Lihat di Google Maps
                    </a>
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Map Section */}
            <Card className="mb-12">
              <CardContent className="p-0">
                <div className="bg-gray-50 p-6">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4 text-center">
                    Lokasi Workshop Kami
                  </h3>
                </div>
                <DynamicMap />
              </CardContent>
            </Card>

            {/* Contact Form */}
            <Card>
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-gray-900 mb-6 text-center">
                  Kirim Pesan Kepada Kami
                </h3>
                <form className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="Masukkan nama lengkap"
                        required
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        No. WhatsApp
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                        placeholder="08xxxxxxxxxx"
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      placeholder="nama@email.com"
                      required
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="subject"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Subjek
                    </label>
                    <select
                      id="subject"
                      name="subject"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      required
                    >
                      <option value="">Pilih subjek</option>
                      <option value="inquiry">Pertanyaan Produk</option>
                      <option value="custom">Desain Custom</option>
                      <option value="order">Pemesanan</option>
                      <option value="complaint">Keluhan/Saran</option>
                      <option value="other">Lainnya</option>
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-medium text-gray-700 mb-2"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary"
                      placeholder="Tulis pesan Anda di sini..."
                      required
                    ></textarea>
                  </div>
                  <div className="text-center">
                    <Button type="submit" size="lg" className="px-8">
                      Kirim Pesan
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Quick Contact CTA */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Butuh Respon Cepat?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Hubungi langsung via WhatsApp untuk konsultasi dan pemesanan
            </p>
            <div className="mt-10">
              <Button size="lg" asChild>
                <a
                  href="https://wa.me/+62085712349876?text=Halo%2C%20saya%20ingin%20konsultasi%20tentang%20decal%20sticker"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Chat WhatsApp Sekarang
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
