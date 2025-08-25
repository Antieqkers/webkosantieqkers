import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import PropertyCard from "./PropertyCard";
import ContactForm from "./ContactForm";
import {
  ArrowRight,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Facebook,
} from "lucide-react";

const HomePage = () => {
  // Mock data for property listings
  const properties = [
    {
      id: 1,
      title: "Kamar Standard",
      price: "Rp 800.000/bulan",
      image:
        "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
      amenities: ["AC", "Kamar Mandi Dalam", "Wifi"],
      description:
        "Kamar nyaman dengan fasilitas standar untuk kebutuhan harian Anda.",
    },
    {
      id: 2,
      title: "Kamar Premium",
      price: "Rp 1.200.000/bulan",
      image:
        "https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80",
      amenities: ["AC", "Kamar Mandi Dalam", "Wifi", "TV"],
      description:
        "Kamar luas dengan fasilitas premium untuk kenyamanan maksimal.",
    },
    {
      id: 3,
      title: "Kamar Deluxe",
      price: "Rp 1.500.000/bulan",
      image:
        "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&q=80",
      amenities: ["AC", "Kamar Mandi Dalam", "Wifi", "TV", "Kulkas"],
      description:
        "Kamar mewah dengan fasilitas lengkap untuk pengalaman tinggal terbaik.",
    },
    {
      id: 4,
      title: "Kamar Ekonomi",
      price: "Rp 600.000/bulan",
      image:
        "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80",
      amenities: ["Kipas Angin", "Kamar Mandi Bersama", "Wifi"],
      description:
        "Kamar ekonomis dengan fasilitas dasar untuk penghematan biaya.",
    },
  ];

  // Mock data for testimonials
  const testimonials = [
    {
      id: 1,
      name: "Budi Santoso",
      text: "Saya sudah tinggal di Antieqwisma Kost selama 2 tahun dan sangat puas dengan pelayanan dan fasilitasnya.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=budi",
    },
    {
      id: 2,
      name: "Siti Rahayu",
      text: "Lokasi strategis, dekat dengan kampus dan pusat perbelanjaan. Sangat direkomendasikan!",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=siti",
    },
    {
      id: 3,
      name: "Andi Wijaya",
      text: "Fasilitas lengkap dengan harga yang terjangkau. Pemilik kost juga sangat ramah dan responsif.",
      avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=andi",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header/Navigation */}
      <header className="sticky top-0 z-10 bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center">
            <h1 className="text-2xl font-bold text-primary">
              Antieqwisma Kost
            </h1>
          </div>
          <nav className="hidden md:flex space-x-6">
            <Link to="/" className="text-sm font-medium hover:text-primary">
              Beranda
            </Link>
            <Link
              to="/properties"
              className="text-sm font-medium hover:text-primary"
            >
              Kamar
            </Link>
            <Link
              to="/facilities"
              className="text-sm font-medium hover:text-primary"
            >
              Fasilitas
            </Link>
            <Link
              to="/about"
              className="text-sm font-medium hover:text-primary"
            >
              Tentang Kami
            </Link>
            <Link
              to="/contact"
              className="text-sm font-medium hover:text-primary"
            >
              Kontak
            </Link>
            <Link
              to="/admin"
              className="text-sm font-medium hover:text-primary"
            >
              Admin
            </Link>
          </nav>
          <div className="md:hidden">
            <Button variant="ghost" size="icon">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="3" y1="12" x2="21" y2="12"></line>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <line x1="3" y1="18" x2="21" y2="18"></line>
              </svg>
            </Button>
          </div>
        </div>
      </header>

      {/* Investor Banner */}
      <section className="relative bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-700 text-white overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/90 to-purple-600/90"></div>
          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
            <div className="absolute top-32 right-20 w-16 h-16 bg-white/5 rounded-full animate-bounce"></div>
            <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-white/10 rounded-full animate-pulse delay-300"></div>
            <div className="absolute bottom-32 right-1/3 w-8 h-8 bg-white/5 rounded-full animate-bounce delay-500"></div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-16 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
              🚀 Peluang Investasi Terdepan
            </h2>
            <p className="text-lg md:text-xl text-blue-100 max-w-3xl mx-auto">
              Bergabunglah dengan revolusi digital dalam industri kost dan
              properti
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-12">
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M4 4a2 2 0 00-2 2v1h16V6a2 2 0 00-2-2H4zM18 9H2v5a2 2 0 002 2h12a2 2 0 002-2V9zM4 13a1 1 0 011-1h1a1 1 0 110 2H5a1 1 0 01-1-1zm5-1a1 1 0 100 2h1a1 1 0 100-2H9z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">
                  Kerjasama Kelola Kost
                </h3>
                <p className="text-sm text-blue-100">
                  Partnership strategis dalam pengelolaan properti kost
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-400 to-blue-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M3 4a1 1 0 011-1h12a1 1 0 011 1v2a1 1 0 01-1 1H4a1 1 0 01-1-1V4zM3 10a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H4a1 1 0 01-1-1v-6zM14 9a1 1 0 00-1 1v6a1 1 0 001 1h2a1 1 0 001-1v-6a1 1 0 00-1-1h-2z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Aplikasi Manajemen</h3>
                <p className="text-sm text-blue-100">
                  Solusi teknologi untuk manajemen kost modern
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Project Pembangunan</h3>
                <p className="text-sm text-blue-100">
                  Investasi dalam proyek pembangunan kost baru
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-red-400 to-yellow-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M13 6a3 3 0 11-6 0 3 3 0 016 0zM18 8a2 2 0 11-4 0 2 2 0 014 0zM14 15a4 4 0 00-8 0v3h8v-3z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Komunitas</h3>
                <p className="text-sm text-blue-100">
                  Bergabung dengan komunitas investor properti
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white/10 backdrop-blur-sm border-white/20 hover:bg-white/20 transition-all duration-300 group cursor-pointer">
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                  </svg>
                </div>
                <h3 className="text-lg font-bold mb-2">Karier</h3>
                <p className="text-sm text-blue-100">
                  Peluang karier di industri properti digital
                </p>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <div className="inline-flex items-center gap-4 bg-white/10 backdrop-blur-sm rounded-full px-8 py-4 mb-6">
              <span className="text-sm font-medium">
                🔥 ROI hingga 25% per tahun
              </span>
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="text-sm font-medium">
                💎 Investasi mulai 50 juta
              </span>
              <span className="w-2 h-2 bg-white rounded-full"></span>
              <span className="text-sm font-medium">🚀 Teknologi terdepan</span>
            </div>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-black font-bold px-8 py-3 rounded-full shadow-lg hover:shadow-xl transition-all"
              >
                💰 Mulai Investasi Sekarang
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-white/30 text-white hover:bg-white/10 px-8 py-3 rounded-full"
              >
                📞 Konsultasi Gratis
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary/90 to-primary/70 text-white">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80"
            alt="Antieqwisma Kost"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        <div className="container mx-auto px-4 py-20 md:py-32 relative z-1">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Temukan Kenyamanan di Antieqwisma Kost
            </h1>
            <p className="text-lg md:text-xl mb-8">
              Hunian nyaman dengan fasilitas lengkap dan lokasi strategis untuk
              kebutuhan akomodasi Anda.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="font-medium">
                <Link to="/properties">Lihat Kamar</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                size="lg"
                className="bg-white/10 backdrop-blur-sm font-medium"
              >
                <Link to="/contact">Hubungi Kami</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Property Listings */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Pilihan Kamar</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Berbagai pilihan kamar yang dapat disesuaikan dengan kebutuhan dan
            budget Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard
              key={property.id}
              title={property.title}
              price={property.price}
              image={property.image}
              amenities={property.amenities}
              description={property.description}
            />
          ))}
        </div>

        <div className="text-center mt-10">
          <Button asChild variant="outline" className="font-medium">
            <Link to="/properties" className="flex items-center">
              Lihat Semua Kamar <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Fasilitas Unggulan</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Nikmati berbagai fasilitas yang kami sediakan untuk kenyamanan
              Anda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                    <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
                    <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
                    <line x1="12" y1="20" x2="12" y2="20"></line>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">WiFi Cepat</h3>
                <p className="text-muted-foreground">
                  Koneksi internet stabil dan cepat untuk kebutuhan online Anda.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
                    <circle cx="12" cy="13" r="3"></circle>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">CCTV 24 Jam</h3>
                <p className="text-muted-foreground">
                  Sistem keamanan dengan pemantauan CCTV 24 jam untuk ketenangan
                  Anda.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <rect
                      x="2"
                      y="7"
                      width="20"
                      height="14"
                      rx="2"
                      ry="2"
                    ></rect>
                    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Dapur Bersama</h3>
                <p className="text-muted-foreground">
                  Dapur bersama yang bersih dan lengkap untuk kebutuhan memasak
                  Anda.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M18 20V6a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v14"></path>
                    <path d="M2 20h20"></path>
                    <path d="M14 12v.01"></path>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Akses 24 Jam</h3>
                <p className="text-muted-foreground">
                  Bebas keluar masuk 24 jam dengan sistem keamanan yang terjaga.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Ruang Tamu</h3>
                <p className="text-muted-foreground">
                  Ruang tamu bersama yang nyaman untuk bersantai dan
                  bersosialisasi.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-white">
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 p-3 w-12 h-12 flex items-center justify-center mb-4">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <rect
                      x="3"
                      y="3"
                      width="18"
                      height="18"
                      rx="2"
                      ry="2"
                    ></rect>
                    <circle cx="8.5" cy="8.5" r="1.5"></circle>
                    <polyline points="21 15 16 10 5 21"></polyline>
                  </svg>
                </div>
                <h3 className="text-xl font-bold mb-2">Area Parkir</h3>
                <p className="text-muted-foreground">
                  Area parkir yang luas dan aman untuk kendaraan Anda.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Testimoni Penghuni</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Apa kata mereka yang telah tinggal di Antieqwisma Kost.
          </p>
        </div>

        <Carousel className="w-full max-w-4xl mx-auto">
          <CarouselContent>
            {testimonials.map((testimonial) => (
              <CarouselItem
                key={testimonial.id}
                className="md:basis-1/2 lg:basis-1/3"
              >
                <Card className="h-full">
                  <CardContent className="p-6 flex flex-col h-full">
                    <div className="flex items-center mb-4">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                        <img
                          src={testimonial.avatar}
                          alt={testimonial.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-semibold">{testimonial.name}</h4>
                        <p className="text-sm text-muted-foreground">
                          Penghuni
                        </p>
                      </div>
                    </div>
                    <p className="text-muted-foreground flex-grow">
                      "{testimonial.text}"
                    </p>
                    <div className="flex mt-4">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <svg
                          key={star}
                          xmlns="http://www.w3.org/2000/svg"
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="#FFD700"
                          stroke="#FFD700"
                          strokeWidth="1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
                        </svg>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="-left-4" />
          <CarouselNext className="-right-4" />
        </Carousel>
      </section>

      {/* Location Section */}
      <section className="bg-muted/50 py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Lokasi Strategis</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Terletak di lokasi yang strategis dan mudah diakses.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div className="rounded-lg overflow-hidden shadow-lg h-[400px]">
              {/* Placeholder for Google Maps */}
              <div className="w-full h-full bg-gray-200 flex items-center justify-center">
                <img
                  src="https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?w=800&q=80"
                  alt="Map Location"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <MapPin className="h-6 w-6 text-primary mr-4 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">Alamat</h3>
                  <p className="text-muted-foreground">
                    Jl. Antieqwisma No. 123, Kecamatan Contoh, Kota Contoh,
                    12345
                  </p>
                </div>
              </div>

              <div className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary mr-4 mt-1 flex-shrink-0"
                >
                  <path d="M18 11.5V9a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v1.4"></path>
                  <path d="M14 10V8a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>
                  <path d="M10 10.75V9a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v5"></path>
                  <path d="M6 14v0a2 2 0 0 0-2 2v0a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v0a2 2 0 0 0-2-2"></path>
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">Dekat Dengan</h3>
                  <ul className="text-muted-foreground space-y-2">
                    <li>• Universitas Contoh (5 menit berjalan kaki)</li>
                    <li>• Pusat Perbelanjaan (10 menit berjalan kaki)</li>
                    <li>• Rumah Sakit (15 menit dengan kendaraan)</li>
                    <li>• Halte Bus (3 menit berjalan kaki)</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-start">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-primary mr-4 mt-1 flex-shrink-0"
                >
                  <circle cx="12" cy="12" r="10"></circle>
                  <polyline points="12 6 12 12 16 14"></polyline>
                </svg>
                <div>
                  <h3 className="text-xl font-bold mb-2">Jam Operasional</h3>
                  <p className="text-muted-foreground">
                    Kantor pengelola buka setiap hari dari jam 08.00 - 20.00 WIB
                  </p>
                </div>
              </div>

              <Button asChild className="mt-4">
                <a
                  href="https://maps.google.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Lihat di Google Maps
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="text-3xl font-bold mb-6">Hubungi Kami</h2>
            <p className="text-muted-foreground mb-8">
              Jangan ragu untuk menghubungi kami jika Anda memiliki pertanyaan
              atau ingin memesan kamar.
            </p>

            <div className="space-y-6">
              <div className="flex items-center">
                <Phone className="h-5 w-5 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Telepon</h3>
                  <p className="text-muted-foreground">+62 812 3456 7890</p>
                </div>
              </div>

              <div className="flex items-center">
                <Mail className="h-5 w-5 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Email</h3>
                  <p className="text-muted-foreground">
                    info@antieqwismakost.com
                  </p>
                </div>
              </div>

              <div className="flex items-center">
                <Instagram className="h-5 w-5 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Instagram</h3>
                  <p className="text-muted-foreground">@antieqwismakost</p>
                </div>
              </div>

              <div className="flex items-center">
                <Facebook className="h-5 w-5 text-primary mr-4" />
                <div>
                  <h3 className="font-semibold">Facebook</h3>
                  <p className="text-muted-foreground">Antieqwisma Kost</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <ContactForm />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-white py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">Siap Untuk Memesan Kamar?</h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Jangan lewatkan kesempatan untuk mendapatkan hunian nyaman dengan
            fasilitas lengkap dan harga terjangkau.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              asChild
              size="lg"
              variant="outline"
              className="bg-white text-primary hover:bg-white/90 hover:text-primary border-white"
            >
              <Link to="/properties">Lihat Kamar</Link>
            </Button>
            <Button
              asChild
              size="lg"
              className="bg-white/20 backdrop-blur-sm hover:bg-white/30"
            >
              <Link to="/contact">Hubungi Kami</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Antieqwisma Kost</h3>
              <p className="text-muted-foreground mb-4">
                Hunian nyaman dengan fasilitas lengkap dan lokasi strategis.
              </p>
              <div className="flex space-x-4">
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a
                  href="#"
                  className="text-muted-foreground hover:text-primary"
                >
                  <Facebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Halaman</h3>
              <ul className="space-y-2">
                <li>
                  <Link
                    to="/"
                    className="text-muted-foreground hover:text-primary"
                  >
                    Beranda
                  </Link>
                </li>
                <li>
                  <Link
                    to="/properties"
                    className="text-muted-foreground hover:text-primary"
                  >
                    Kamar
                  </Link>
                </li>
                <li>
                  <Link
                    to="/facilities"
                    className="text-muted-foreground hover:text-primary"
                  >
                    Fasilitas
                  </Link>
                </li>
                <li>
                  <Link
                    to="/about"
                    className="text-muted-foreground hover:text-primary"
                  >
                    Tentang Kami
                  </Link>
                </li>
                <li>
                  <Link
                    to="/contact"
                    className="text-muted-foreground hover:text-primary"
                  >
                    Kontak
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Kontak</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2" />
                  Jl. Antieqwisma No. 123, Kota Contoh
                </li>
                <li className="flex items-center">
                  <Phone className="h-4 w-4 mr-2" />
                  +62 812 3456 7890
                </li>
                <li className="flex items-center">
                  <Mail className="h-4 w-4 mr-2" />
                  info@antieqwismakost.com
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Jam Operasional</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>Senin - Jumat: 08.00 - 20.00</li>
                <li>Sabtu: 09.00 - 18.00</li>
                <li>Minggu: 09.00 - 15.00</li>
              </ul>
            </div>
          </div>

          <div className="border-t border-border mt-8 pt-8 text-center text-muted-foreground">
            <p>
              &copy; {new Date().getFullYear()} Antieqwisma Kost. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
