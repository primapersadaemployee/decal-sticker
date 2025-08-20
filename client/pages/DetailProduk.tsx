import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  ArrowLeft,
  Star,
  Clock,
  Palette,
  Package,
  Truck,
  Shield,
  Settings,
  Check,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";

export default function DetailProduk() {
  const { id } = useParams();
  const navigate = useNavigate();

  const product = products.find((p) => p.id === parseInt(id || "0"));

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">
            Produk Tidak Ditemukan
          </h1>
          <p className="text-gray-600 mb-6">
            Produk yang Anda cari tidak tersedia.
          </p>
          <Button onClick={() => navigate("/produk")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Kembali ke Produk
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Breadcrumb */}
      <section className="py-6 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <button
              onClick={() => navigate("/")}
              className="hover:text-primary"
            >
              Beranda
            </button>
            <span>/</span>
            <button
              onClick={() => navigate("/produk")}
              className="hover:text-primary"
            >
              Produk
            </button>
            <span>/</span>
            <span className="text-gray-900 font-medium">{product.name}</span>
          </div>
        </div>
      </section>

      {/* Product Detail */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Product Image */}
            <div className="space-y-4">
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-96 object-cover"
                />
                {product.popular && (
                  <Badge className="absolute top-4 left-4 bg-accent text-white">
                    <Star className="h-3 w-3 mr-1" />
                    Popular
                  </Badge>
                )}
                <Badge variant="secondary" className="absolute top-4 right-4">
                  {product.category}
                </Badge>
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h1 className="text-3xl font-bold text-gray-900">
                    {product.name}
                  </h1>
                  <span className="text-sm text-gray-500 font-mono">
                    #{product.code}
                  </span>
                </div>
                <p className="text-4xl font-bold text-primary mb-4">
                  {product.price}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Quick Info */}
              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center space-x-2">
                  <Package className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    Ukuran: {product.size}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    Lead Time: {product.leadTime}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Palette className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    Finishing: {product.finish}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Settings className="h-4 w-4 text-gray-500" />
                  <span className="text-sm text-gray-600">
                    {product.customizable ? "Bisa Custom" : "Design Tetap"}
                  </span>
                </div>
              </div>

              {/* Colors */}
              <div>
                <h3 className="font-semibold text-gray-900 mb-2">
                  Pilihan Warna:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color, index) => (
                    <Badge key={index} variant="outline">
                      {color}
                    </Badge>
                  ))}
                </div>
              </div>

              {/* CTA Buttons */}
              <div className="space-y-3">
                <Button size="lg" className="w-full" asChild>
                  <a
                    href={`https://wa.me/+6281234567890?text=Halo%2C%20saya%20ingin%20memesan%20${encodeURIComponent(
                      product.name,
                    )}%20(${product.code})%20dengan%20harga%20${encodeURIComponent(
                      product.price,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Pesan via WhatsApp
                  </a>
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  className="w-full"
                  onClick={() => navigate("/produk")}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Lihat Produk Lainnya
                </Button>
              </div>
            </div>
          </div>

          {/* Product Specifications */}
          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Specifications */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Package className="h-5 w-5 mr-2" />
                  Spesifikasi Produk
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Material
                    </dt>
                    <dd className="text-sm text-gray-900">
                      {product.material}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Durabilitas
                    </dt>
                    <dd className="text-sm text-gray-900">
                      {product.durability}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Finishing
                    </dt>
                    <dd className="text-sm text-gray-900">{product.finish}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-medium text-gray-500">
                      Kompatibel
                    </dt>
                    <dd className="text-sm text-gray-900">
                      {product.compatible}
                    </dd>
                  </div>
                </div>
                <Separator />
                <div>
                  <dt className="text-sm font-medium text-gray-500 mb-2">
                    Cara Pemasangan
                  </dt>
                  <dd className="text-sm text-gray-900">
                    {product.installation}
                  </dd>
                </div>
              </CardContent>
            </Card>

            {/* Additional Info */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Shield className="h-5 w-5 mr-2" />
                  Informasi Tambahan
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="h-5 w-5 text-green-500 mt-0.5" />
                  <div>
                    <dt className="text-sm font-medium text-gray-900">
                      Garansi
                    </dt>
                    <dd className="text-sm text-gray-600">
                      {product.warranty}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Truck className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <dt className="text-sm font-medium text-gray-900">
                      Waktu Pengerjaan
                    </dt>
                    <dd className="text-sm text-gray-600">
                      {product.leadTime}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Settings className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <dt className="text-sm font-medium text-gray-900">
                      Kustomisasi
                    </dt>
                    <dd className="text-sm text-gray-600">
                      {product.customizable
                        ? "Tersedia opsi custom sesuai keinginan"
                        : "Design standar, tidak bisa diubah"}
                    </dd>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Related Products */}
          <div className="mt-16">
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              Produk Serupa
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {products
                .filter(
                  (p) => p.category === product.category && p.id !== product.id,
                )
                .slice(0, 4)
                .map((relatedProduct) => (
                  <Card
                    key={relatedProduct.id}
                    className="overflow-hidden group hover:shadow-lg transition-all cursor-pointer"
                    onClick={() => navigate(`/produk/${relatedProduct.id}`)}
                  >
                    <div className="relative">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {relatedProduct.popular && (
                        <Badge className="absolute top-2 left-2 bg-accent text-white">
                          <Star className="h-3 w-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {relatedProduct.name}
                      </h3>
                      <p className="text-xl font-bold text-primary">
                        {relatedProduct.price}
                      </p>
                    </CardContent>
                  </Card>
                ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
