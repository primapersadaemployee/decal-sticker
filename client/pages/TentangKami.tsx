import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Target,
  Users,
  Award,
  Shield,
  Palette,
  Zap,
  Heart,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const missionPoints = [
  {
    icon: Shield,
    title: "Bahan Premium",
    description:
      "Menyediakan cutting sticker dengan bahan premium yang tahan cuaca, sinar matahari, dan penggunaan jangka panjang.",
  },
  {
    icon: Palette,
    title: "Desain Custom",
    description:
      "Memberikan layanan desain custom untuk memenuhi kebutuhan personalisasi pelanggan.",
  },
  {
    icon: Users,
    title: "Pelayanan Profesional",
    description:
      "Menjaga standar pelayanan yang ramah, cepat tanggap, dan profesional.",
  },
  {
    icon: Zap,
    title: "Inovasi Berkelanjutan",
    description:
      "Terus berinovasi dalam menghadirkan koleksi terbaru yang mengikuti tren otomotif.",
  },
];

const advantages = [
  {
    icon: Shield,
    title: "Bahan Premium",
    description:
      "Semua produk dibuat dengan material berkualitas tinggi yang tahan lama, tidak mudah pudar, dan kuat terhadap cuaca ekstrem.",
    highlight: "Tahan Lama",
  },
  {
    icon: Palette,
    title: "Desain Custom",
    description:
      "Pelanggan bebas berkreasi sesuai selera. Tim desain kami siap membantu merealisasikan ide menjadi sticker yang unik dan personal.",
    highlight: "100% Custom",
  },
  {
    icon: Heart,
    title: "Pelayanan Ramah",
    description:
      "Kami percaya pelayanan terbaik adalah kunci loyalitas pelanggan. Setiap order ditangani dengan komunikasi yang jelas, cepat, dan penuh perhatian.",
    highlight: "Service Excellent",
  },
];

const workImages = [
  {
    src: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=400&h=300&fit=crop",
    alt: "Workshop DecalSticker",
    title: "Workshop Modern",
  },
  {
    src: "https://images.unsplash.com/photo-1581092162384-8987c1d64718?w=400&h=300&fit=crop",
    alt: "Proses Produksi",
    title: "Proses Cutting",
  },
  {
    src: "https://images.unsplash.com/photo-1581092921461-eab62e97a780?w=400&h=300&fit=crop",
    alt: "Tim DecalSticker",
    title: "Tim Profesional",
  },
];

export default function TentangKami() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Tentang Decal Sticker
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              Menghadirkan cutting sticker berkualitas untuk kendaraan Anda
              dengan fokus pada detail, estetika, dan daya tahan yang maksimal
            </p>
          </div>
        </div>
      </section>

      {/* Company Description */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Tentang Kami
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                Passion untuk Kendaraan Anda
              </h2>
            </div>
            <div className="prose prose-lg mx-auto text-gray-600">
              <p className="text-xl leading-relaxed mb-6">
                Decal Sticker hadir sebagai penyedia cutting sticker berkualitas
                untuk mobil dan motor dengan fokus pada detail, estetika, serta
                daya tahan. Kami percaya bahwa setiap kendaraan tidak hanya
                berfungsi sebagai alat transportasi, tetapi juga dapat menjadi
                cerminan gaya hidup dan kepribadian pemiliknya.
              </p>
              <p className="text-lg leading-relaxed">
                Karena itu, kami menghadirkan berbagai pilihan desain yang
                stylish, modern, dan dapat disesuaikan sesuai kebutuhan
                pelanggan. Setiap produk yang kami buat dirancang untuk
                memberikan sentuhan personal pada kendaraan Anda.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Vision */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <Target className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
              Visi Kami
            </h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              Menjadi brand cutting sticker terpercaya di Indonesia yang
              menghadirkan produk kreatif, inovatif, dan tahan lama, sehingga
              mampu menambah nilai estetika sekaligus melindungi kendaraan
              pelanggan.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Misi Kami
            </h2>
            <p className="text-lg text-gray-600">
              Komitmen kami dalam memberikan yang terbaik untuk setiap pelanggan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {missionPoints.map((mission, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                        <mission.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        {mission.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {mission.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <Badge variant="outline" className="mb-4">
                Pengalaman
              </Badge>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-6">
                Melayani dengan Dedikasi
              </h2>
            </div>
            <div className="bg-white rounded-lg p-8 shadow-sm">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Sejak awal berdiri, Decal Sticker telah melayani{" "}
                <strong className="text-primary">ratusan pelanggan</strong>,
                baik pemilik mobil maupun motor, dari berbagai kota di
                Indonesia. Pengalaman ini mengajarkan kami bahwa kepuasan
                pelanggan adalah prioritas utama.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                Banyak dari mereka yang kembali mempercayakan kebutuhan sticker
                karena kualitas produk yang konsisten dan layanan yang
                bersahabat. Setiap feedback dan kepercayaan yang diberikan
                menjadi motivasi kami untuk terus berkembang dan memberikan yang
                terbaik.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Advantages */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Keunggulan Kami
            </h2>
            <p className="text-lg text-gray-600">
              Mengapa pelanggan memilih dan mempercayai DecalSticker
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {advantages.map((advantage, index) => (
              <Card
                key={index}
                className="relative overflow-hidden hover:shadow-xl transition-all group"
              >
                <CardContent className="p-8 text-center">
                  <Badge className="absolute top-4 right-4 bg-accent text-white">
                    {advantage.highlight}
                  </Badge>
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 mb-6 group-hover:bg-primary/20 transition-colors">
                    <advantage.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    {advantage.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {advantage.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Workshop Gallery */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Behind The Scenes
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Workshop & Tim Kami
            </h2>
            <p className="text-lg text-gray-600">
              Lihat proses di balik setiap produk berkualitas yang kami hasilkan
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workImages.map((image, index) => (
              <Card
                key={index}
                className="overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="aspect-[4/3] relative">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardContent className="p-4">
                  <h3 className="font-semibold text-gray-900 text-center">
                    {image.title}
                  </h3>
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
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
              Siap Membuat Kendaraan Anda Lebih Menarik?
            </h2>
            <p className="text-lg text-white/90 mb-10">
              Temukan berbagai koleksi cutting sticker kami yang siap
              mempercantik kendaraan Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                variant="outline"
                size="lg"
                className="text-gray-900 border-white hover:bg-white/90 hover:text-gray-900"
                asChild
              >
                <Link to="/produk">Lihat Produk</Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="bg-accent text-white border-none hover:bg-accent/90"
                asChild
              >
                <Link to="/kontak">Hubungi Kami</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
