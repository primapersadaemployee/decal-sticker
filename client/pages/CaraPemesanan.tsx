import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ShoppingCart,
  Clipboard,
  MessageCircle,
  Settings,
  CreditCard,
  Clock,
  DollarSign,
  Truck,
  Mail,
  Phone,
  CheckCircle,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const orderSteps = [
  {
    step: 1,
    icon: ShoppingCart,
    title: "Pilih Produk",
    description:
      "Buka halaman Produk dan pilih desain sticker yang sesuai dengan selera Anda.",
    action: "Lihat Produk",
    actionLink: "/produk",
  },
  {
    step: 2,
    icon: Clipboard,
    title: "Catat Kode atau Nama Produk",
    description:
      "Setiap produk memiliki kode/nama khusus agar memudahkan kami mengenali pesanan Anda.",
    highlight: "Contoh: DS001 - Racing Stripes Classic",
  },
  {
    step: 3,
    icon: MessageCircle,
    title: "Hubungi Kami via WhatsApp atau Email",
    description:
      "Kirim detail pesanan ke nomor WhatsApp atau alamat email yang tersedia.",
    action: "Hubungi Sekarang",
    actionLink: "/kontak",
  },
  {
    step: 4,
    icon: Settings,
    title: "Tentukan Detail Pesanan",
    description:
      "Sampaikan informasi tambahan, seperti warna, ukuran, jumlah, atau permintaan custom.",
    highlight: "Detail diperlukan untuk akurasi pesanan",
  },
  {
    step: 5,
    icon: CreditCard,
    title: "Konfirmasi Pembayaran",
    description:
      "Setelah pesanan disetujui, lakukan pembayaran sesuai instruksi. Kami akan segera memproses produksi dan pengiriman.",
    highlight: "Pembayaran aman & terpercaya",
  },
];

const importantNotes = [
  {
    icon: Clock,
    title: "Estimasi Waktu",
    description:
      "Proses pengerjaan normal memerlukan waktu 2–4 hari kerja, tergantung kompleksitas desain.",
    highlight: "2-4 Hari Kerja",
  },
  {
    icon: DollarSign,
    title: "Uang Muka (DP)",
    description:
      "Untuk pesanan custom, diperlukan DP minimal 50% sebagai tanda jadi.",
    highlight: "Min. 50% untuk Custom",
  },
  {
    icon: Truck,
    title: "Pengiriman",
    description:
      "Produk dikirim menggunakan jasa ekspedisi terpercaya dengan nomor resi yang dapat dilacak.",
    highlight: "Tracking Number Tersedia",
  },
];

export default function CaraPemesanan() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Header */}
      <section className="bg-gradient-to-r from-primary to-accent py-16 text-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl mb-6">
              Pesan Cutting Sticker dengan Mudah
            </h1>
            <p className="text-lg text-white/90 leading-relaxed">
              Kami berkomitmen memberikan pengalaman belanja yang sederhana dan
              cepat untuk semua pelanggan. Berikut adalah langkah-langkah mudah
              untuk melakukan pemesanan cutting sticker di Decal Sticker.
            </p>
          </div>
        </div>
      </section>

      {/* Order Steps */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Panduan Pemesanan
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Langkah Pemesanan
            </h2>
            <p className="text-lg text-gray-600">
              Ikuti 5 langkah sederhana untuk mendapatkan sticker berkualitas
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            {orderSteps.map((step) => (
              <div key={step.step} className="relative">
                <Card className="mb-8 hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row md:items-start gap-6">
                      {/* Step Number & Icon */}
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <div className="flex items-center justify-center w-16 h-16 bg-primary rounded-full text-white">
                            <step.icon className="h-8 w-8" />
                          </div>
                          <Badge className="absolute -top-2 -right-2 bg-accent text-white">
                            {step.step}
                          </Badge>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                          {step.title}
                        </h3>
                        <p className="text-gray-600 leading-relaxed mb-4">
                          {step.description}
                        </p>

                        {step.highlight && (
                          <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-sm mb-4">
                            <CheckCircle className="h-4 w-4" />
                            {step.highlight}
                          </div>
                        )}

                        {step.action && (
                          <Button variant="outline" asChild>
                            <Link to={step.actionLink || "#"}>
                              {step.action}
                            </Link>
                          </Button>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-16 bg-primary">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl mb-4">
              Hubungi Kami Sekarang
            </h2>
            <p className="text-lg text-white/90 mb-10">
              Siap untuk memesan? Pilih cara komunikasi yang paling nyaman untuk
              Anda
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-lg mx-auto">
              <Button
                variant="outline"
                size="lg"
                className="flex items-center gap-2 text-gray-900 border-white hover:bg-white/90 hover:text-gray-900"
                asChild
              >
                <a
                  href="https://wa.me/+62085712349876?text=Halo%2C%20saya%20ingin%20memesan%20cutting%20sticker.%20Bisa%20dibantu%3F"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Phone className="h-5 w-5" />
                  Pesan via WhatsApp
                </a>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="text-white border-white hover:bg-white/90 text-primary hover:text-primary flex items-center gap-2"
                asChild
              >
                <a href="mailto:decalsticker@gmail.com?subject=Pertanyaan Pemesanan Cutting Sticker&body=Halo, saya ingin memesan cutting sticker. Mohon informasi lebih lanjut.">
                  <Mail className="h-5 w-5" />
                  Pesan via Email
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Important Notes */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center mb-12">
            <Badge variant="outline" className="mb-4">
              Informasi Penting
            </Badge>
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
              Catatan Penting
            </h2>
            <p className="text-lg text-gray-600">
              Hal-hal yang perlu Anda ketahui sebelum melakukan pemesanan
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {importantNotes.map((note, index) => (
              <Card
                key={index}
                className="hover:shadow-lg transition-shadow border-l-4 border-l-primary"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0">
                      <div className="flex items-center justify-center w-12 h-12 bg-primary/10 rounded-full">
                        <note.icon className="h-6 w-6 text-primary" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">
                          {note.title}
                        </h3>
                      </div>
                      <Badge variant="secondary" className="mb-3">
                        {note.highlight}
                      </Badge>
                      <p className="text-gray-600 leading-relaxed">
                        {note.description}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Summary CTA */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <Card className="bg-gradient-to-r from-gray-50 to-gray-100 border-0">
              <CardContent className="p-8 text-center">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  Mulai Pesanan Anda Sekarang
                </h2>
                <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                  Dengan mengikuti langkah-langkah di atas, Anda dapat
                  memperoleh cutting sticker berkualitas yang siap mempercantik
                  kendaraan Anda dengan mudah dan cepat.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button size="lg" asChild>
                    <Link to="/produk">Pilih Produk Sekarang</Link>
                  </Button>
                  <Button size="lg" variant="outline" asChild>
                    <a
                      href="https://wa.me/+62085712349876?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20proses%20pemesanan"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Tanya Proses Pemesanan
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
