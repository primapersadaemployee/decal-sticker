import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { testimonials } from "@/data/testimonials";
import { advantages } from "@/data/advantages";

const featuredProducts = [
  {
    id: 1,
    name: "Decal Racing Stripes",
    category: "Mobil",
    image:
      "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=400&h=300&fit=crop",
    price: "Rp 150.000",
    popular: true,
  },
  {
    id: 2,
    name: "Stiker Custom Logo",
    category: "Custom",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop",
    price: "Rp 75.000",
    popular: false,
  },
  {
    id: 3,
    name: "Decal Motor Sport",
    category: "Motor",
    image:
      "https://images.unsplash.com/photo-1677344758233-6c49769a4554?w=400&h=300&fit=crop",
    price: "Rp 120.000",
    popular: true,
  },
  {
    id: 4,
    name: "Stiker Carbon Fiber",
    category: "Mobil",
    image:
      "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=400&h=300&fit=crop",
    price: "Rp 200.000",
    popular: false,
  },
  {
    id: 5,
    name: "Decal Flame Pattern",
    category: "Motor",
    image:
      "https://images.unsplash.com/photo-1714568537010-9978ab55dc7b?w=400&h=300&fit=crop",
    price: "Rp 100.000",
    popular: true,
  },
  {
    id: 6,
    name: "Stiker Reflektif",
    category: "Custom",
    image:
      "https://images.unsplash.com/photo-1610647752706-3bb12232b3ab?w=400&h=300&fit=crop",
    price: "Rp 90.000",
    popular: false,
  },
];

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white">
        <div className="absolute inset-0 bg-black/40"></div>
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-30"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1200&h=800&fit=crop')",
          }}
        ></div>
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Decal Sticker
              <span className="text-primary block">Berkualitas Premium</span>
            </h1>
            <p className="mt-6 text-lg leading-8 text-gray-300">
              Spesialis pembuatan decal dan sticker untuk mobil dan motor dengan
              bahan tahan cuaca, desain modern, dan kualitas terjamin. Buat
              kendaraan Anda tampil berbeda!
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button size="lg" asChild>
                <Link to="/produk">Lihat Produk</Link>
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="text-gray-900 border-white hover:bg-white/90 hover:text-gray-900"
                asChild
              >
                <Link to="/cara-pemesanan">Cara Pemesanan</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Produk Unggulan
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Koleksi decal dan sticker terpopuler dengan kualitas terbaik
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden group hover:shadow-lg transition-all"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {product.popular && (
                    <Badge className="absolute top-2 left-2 bg-primary">
                      Popular
                    </Badge>
                  )}
                  <Badge variant="secondary" className="absolute top-2 right-2">
                    {product.category}
                  </Badge>
                </div>
                <CardContent className="p-4">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-xl font-bold text-primary">
                    {product.price}
                  </p>
                  <Button className="w-full mt-4" asChild>
                    <a
                      href={`https://wa.me/+6281234567890?text=Halo%2C%20saya%20ingin%20memesan%20${encodeURIComponent(product.name)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Pesan via WhatsApp
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-12 text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/produk">Lihat Semua Produk</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Mengapa Pilih Kami?
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Keunggulan yang membuat DecalSticker menjadi pilihan terbaik
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {advantages.map((advantage, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                  <advantage.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-semibold text-gray-900">
                  {advantage.title}
                </h3>
                <p className="mt-2 text-gray-600">{advantage.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Testimoni Pelanggan
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Apa kata mereka yang sudah mempercayakan kendaraannya kepada kami
            </p>
          </div>
          <div className="mx-auto mt-12 grid max-w-6xl grid-cols-1 gap-6 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-1 mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-yellow-400 text-yellow-400"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 mb-4">"{testimonial.comment}"</p>
                  <div>
                    <p className="font-semibold text-gray-900">
                      {testimonial.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {testimonial.vehicle}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Siap Mempercantik Kendaraan Anda?
            </h2>
            <p className="mt-4 text-lg text-white/90">
              Hubungi kami sekarang untuk konsultasi gratis dan dapatkan
              penawaran terbaik
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button
                variant="outline"
                size="lg"
                className="text-gray-900 border-white hover:bg-white/90 hover:text-gray-900"
                asChild
              >
                <Link to="/cara-pemesanan">Cara Pemesanan</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-accent text-white border-none hover:bg-accent/90"
                asChild
              >
                <a
                  href="https://wa.me/+6281234567890?text=Halo%2C%20saya%20ingin%20konsultasi%20tentang%20decal%20sticker"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Konsultasi Gratis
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
