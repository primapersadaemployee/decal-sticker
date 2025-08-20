import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Star, Eye } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { products } from "@/data/products";

const popularProducts = products.filter((product) => product.popular);

export default function Produk() {
  const [activeTab, setActiveTab] = useState("semua");
  const navigate = useNavigate();

  const getFilteredProducts = () => {
    switch (activeTab) {
      case "mobil":
        return products.filter((p) => p.category === "Mobil");
      case "motor":
        return products.filter((p) => p.category === "Motor");
      case "custom":
        return products.filter((p) => p.category === "Custom");
      default:
        return products;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
              Katalog Produk
            </h1>
            <p className="mt-4 text-lg text-white/90">
              Koleksi lengkap decal dan sticker berkualitas premium untuk semua
              jenis kendaraan
            </p>
          </div>
        </div>
      </section>

      {/* Product Categories */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Tabs
            value={activeTab}
            onValueChange={setActiveTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-4 mb-8">
              <TabsTrigger value="semua">Semua Produk</TabsTrigger>
              <TabsTrigger value="mobil">Mobil</TabsTrigger>
              <TabsTrigger value="motor">Motor</TabsTrigger>
              <TabsTrigger value="custom">Custom</TabsTrigger>
            </TabsList>

            <TabsContent value={activeTab} className="mt-8">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {getFilteredProducts().map((product) => (
                  <Card
                    key={product.id}
                    className="overflow-hidden group hover:shadow-lg transition-all flex flex-col h-full"
                  >
                    <div className="relative">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {product.popular && (
                        <Badge className="absolute top-2 left-2 bg-accent text-white">
                          <Star className="h-3 w-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                      <Badge
                        variant="secondary"
                        className="absolute top-2 right-2"
                      >
                        {product.category}
                      </Badge>
                    </div>

                    <CardContent className="p-4 flex flex-col flex-grow">
                      <div className="flex justify-between items-start mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {product.name}
                        </h3>
                        <span className="text-sm text-gray-500">
                          #{product.code}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 mb-3 flex-grow line-clamp-3">
                        {product.description}
                      </p>
                      <p className="text-xl font-bold text-primary mb-4">
                        {product.price}
                      </p>
                      <div className="space-y-2 mt-auto">
                        <Button
                          variant="outline"
                          className="w-full"
                          onClick={() => navigate(`/produk/${product.id}`)}
                        >
                          <Eye className="h-4 w-4 mr-2" />
                          Lihat Detail
                        </Button>
                        <Button className="w-full" asChild>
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
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </section>

      {/* Popular Products Section */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Produk Populer
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Produk yang paling banyak dipesan oleh pelanggan kami
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {popularProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden group hover:shadow-lg transition-all border-primary/20 flex flex-col h-full"
              >
                <div className="relative">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-48 w-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Badge className="absolute top-2 left-2 bg-accent text-white">
                    <Star className="h-3 w-3 mr-1" />
                    Terlaris
                  </Badge>
                  <Badge variant="secondary" className="absolute top-2 right-2">
                    {product.category}
                  </Badge>
                </div>
                <CardContent className="p-4 flex flex-col flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">
                      {product.name}
                    </h3>
                    <span className="text-sm text-gray-500">
                      #{product.code}
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-3 flex-grow line-clamp-3">
                    {product.description}
                  </p>
                  <p className="text-xl font-bold text-primary mb-4">
                    {product.price}
                  </p>
                  <div className="space-y-2 mt-auto">
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => navigate(`/produk/${product.id}`)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      Lihat Detail
                    </Button>
                    <Button className="w-full" asChild>
                      <a
                        href={`https://wa.me/+6281234567890?text=Halo%2C%20saya%20ingin%20memesan%20${encodeURIComponent(product.name)}%20(${product.code})%20dengan%20harga%20${encodeURIComponent(product.price)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Pesan via WhatsApp
                      </a>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Tidak Menemukan yang Anda Cari?
            </h2>
            <p className="mt-4 text-lg text-white/90">
              Kami menerima pesanan custom sesuai dengan desain dan kebutuhan
              Anda
            </p>
            <div className="mt-10 flex items-center justify-center gap-x-6">
              <Button
                variant="outline"
                size="lg"
                className="text-gray-900 border-white hover:bg-white/90 hover:text-gray-900"
                asChild
              >
                <a
                  href="https://wa.me/+6281234567890?text=Halo%2C%20saya%20ingin%20konsultasi%20untuk%20desain%20custom"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Konsultasi Custom Design
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-accent text-white border-none hover:bg-accent/90"
                asChild
              >
                <a href="mailto:info@decalsticker.com?subject=Pertanyaan tentang Produk&body=Halo, saya ingin bertanya tentang produk decal sticker...">
                  Email Kami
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
