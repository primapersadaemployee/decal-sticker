import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Construction } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export default function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <Card className="border-dashed border-2 border-gray-300">
              <CardContent className="p-12">
                <Construction className="mx-auto h-16 w-16 text-gray-400 mb-6" />
                <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl mb-4">
                  {title}
                </h1>
                <p className="text-lg text-gray-600 mb-8">
                  {description}
                </p>
                <p className="text-sm text-gray-500 mb-6">
                  Halaman ini sedang dalam tahap pengembangan. 
                  Silakan hubungi kami untuk informasi lebih lanjut.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button asChild>
                    <a
                      href="https://wa.me/+6281234567890?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20layanan%20DecalSticker"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Hubungi via WhatsApp
                    </a>
                  </Button>
                  <Button variant="outline" asChild>
                    <a href="/">Kembali ke Beranda</a>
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
