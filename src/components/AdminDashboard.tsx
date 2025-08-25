import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  LogOut,
  Home,
  Users,
  Settings,
  Upload,
  Edit,
  Save,
  Plus,
  Trash2,
  Eye,
  Image,
  MapPin,
  Phone,
  Mail,
  Clock,
  Globe,
} from "lucide-react";

interface Property {
  id: number;
  title: string;
  price: string;
  image: string;
  amenities: string[];
  description: string;
}

interface WebsiteContent {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  aboutTitle: string;
  aboutDescription: string;
  contactPhone: string;
  contactEmail: string;
  contactAddress: string;
  socialInstagram: string;
  socialFacebook: string;
  operatingHours: string;
  footerDescription: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  role: string;
  status: string;
  joinDate: string;
}

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [properties, setProperties] = useState<Property[]>([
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
  ]);

  const [websiteContent, setWebsiteContent] = useState<WebsiteContent>({
    heroTitle: "Temukan Kenyamanan di Antieqwisma Kost",
    heroSubtitle: "Hunian nyaman dengan fasilitas lengkap",
    heroDescription:
      "Hunian nyaman dengan fasilitas lengkap dan lokasi strategis untuk kebutuhan akomodasi Anda.",
    heroImage:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200&q=80",
    aboutTitle: "Tentang Antieqwisma Kost",
    aboutDescription:
      "Kami menyediakan hunian nyaman dengan fasilitas lengkap untuk mahasiswa dan pekerja muda.",
    contactPhone: "+62 812 3456 7890",
    contactEmail: "info@antieqwismakost.com",
    contactAddress:
      "Jl. Antieqwisma No. 123, Kecamatan Contoh, Kota Contoh, 12345",
    socialInstagram: "@antieqwismakost",
    socialFacebook: "Antieqwisma Kost",
    operatingHours:
      "Senin - Jumat: 08.00 - 20.00, Sabtu: 09.00 - 18.00, Minggu: 09.00 - 15.00",
    footerDescription:
      "Hunian nyaman dengan fasilitas lengkap dan lokasi strategis.",
  });

  const [users, setUsers] = useState<User[]>([
    {
      id: 1,
      name: "Budi Santoso",
      email: "budi@example.com",
      role: "Penghuni",
      status: "Aktif",
      joinDate: "2024-01-15",
    },
    {
      id: 2,
      name: "Siti Rahayu",
      email: "siti@example.com",
      role: "Penghuni",
      status: "Aktif",
      joinDate: "2024-02-20",
    },
    {
      id: 3,
      name: "Andi Wijaya",
      email: "andi@example.com",
      role: "Calon Penghuni",
      status: "Pending",
      joinDate: "2024-03-10",
    },
  ]);

  const [editingProperty, setEditingProperty] = useState<Property | null>(null);
  const [newProperty, setNewProperty] = useState<Partial<Property>>({});
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingContent, setEditingContent] = useState<Partial<WebsiteContent>>(
    {},
  );
  const [contentUpdateStatus, setContentUpdateStatus] = useState<string>("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("adminLoggedIn");
    if (!isLoggedIn) {
      navigate("/admin");
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("adminLoggedIn");
    navigate("/");
  };

  const handleEditProperty = (property: Property) => {
    setEditingProperty({ ...property });
  };

  const handleSaveProperty = () => {
    if (editingProperty) {
      setProperties(
        properties.map((p) =>
          p.id === editingProperty.id ? editingProperty : p,
        ),
      );
      setEditingProperty(null);
    }
  };

  const handleDeleteProperty = (id: number) => {
    setProperties(properties.filter((p) => p.id !== id));
  };

  const handleAddProperty = () => {
    if (newProperty.title && newProperty.price && newProperty.description) {
      const property: Property = {
        id: Math.max(...properties.map((p) => p.id)) + 1,
        title: newProperty.title || "",
        price: newProperty.price || "",
        image:
          newProperty.image ||
          "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
        amenities: newProperty.amenities || [],
        description: newProperty.description || "",
      };
      setProperties([...properties, property]);
      setNewProperty({});
      setShowAddForm(false);
    }
  };

  const handleUpdateWebsiteContent = (
    field: keyof WebsiteContent,
    value: string,
  ) => {
    setEditingContent({ ...editingContent, [field]: value });
  };

  const handleSaveWebsiteContent = () => {
    setWebsiteContent({ ...websiteContent, ...editingContent });
    setEditingContent({});
    setContentUpdateStatus("Konten berhasil diperbarui!");
    setTimeout(() => setContentUpdateStatus(""), 3000);
  };

  const handleDeleteUser = (id: number) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  const handleUpdateUserStatus = (id: number, status: string) => {
    setUsers(
      users.map((user) => (user.id === id ? { ...user, status } : user)),
    );
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">
                Admin Dashboard - Antieqwisma Kost
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <Button
                variant="outline"
                onClick={() => navigate("/")}
                className="flex items-center"
              >
                <Home className="w-4 h-4 mr-2" />
                Lihat Website
              </Button>
              <Button
                variant="destructive"
                onClick={handleLogout}
                className="flex items-center"
              >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Tabs defaultValue="properties" className="space-y-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="properties">Kelola Kamar</TabsTrigger>
            <TabsTrigger value="content">Konten Website</TabsTrigger>
            <TabsTrigger value="users">Pengguna</TabsTrigger>
            <TabsTrigger value="settings">Pengaturan</TabsTrigger>
          </TabsList>

          {/* Properties Management */}
          <TabsContent value="properties" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Kelola Kamar Kost</h2>
              <Button
                onClick={() => setShowAddForm(true)}
                className="flex items-center"
              >
                <Plus className="w-4 h-4 mr-2" />
                Tambah Kamar
              </Button>
            </div>

            {/* Add Property Form */}
            {showAddForm && (
              <Card>
                <CardHeader>
                  <CardTitle>Tambah Kamar Baru</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="new-title">Nama Kamar</Label>
                      <Input
                        id="new-title"
                        value={newProperty.title || ""}
                        onChange={(e) =>
                          setNewProperty({
                            ...newProperty,
                            title: e.target.value,
                          })
                        }
                        placeholder="Masukkan nama kamar"
                      />
                    </div>
                    <div>
                      <Label htmlFor="new-price">Harga</Label>
                      <Input
                        id="new-price"
                        value={newProperty.price || ""}
                        onChange={(e) =>
                          setNewProperty({
                            ...newProperty,
                            price: e.target.value,
                          })
                        }
                        placeholder="Rp 800.000/bulan"
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="new-image">URL Gambar</Label>
                    <Input
                      id="new-image"
                      value={newProperty.image || ""}
                      onChange={(e) =>
                        setNewProperty({
                          ...newProperty,
                          image: e.target.value,
                        })
                      }
                      placeholder="https://example.com/image.jpg"
                    />
                  </div>
                  <div>
                    <Label htmlFor="new-description">Deskripsi</Label>
                    <Input
                      id="new-description"
                      value={newProperty.description || ""}
                      onChange={(e) =>
                        setNewProperty({
                          ...newProperty,
                          description: e.target.value,
                        })
                      }
                      placeholder="Deskripsi kamar"
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button onClick={handleAddProperty}>
                      <Save className="w-4 h-4 mr-2" />
                      Simpan
                    </Button>
                    <Button
                      variant="outline"
                      onClick={() => setShowAddForm(false)}
                    >
                      Batal
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Properties List */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {properties.map((property) => (
                <Card key={property.id}>
                  <CardContent className="p-4">
                    <img
                      src={property.image}
                      alt={property.title}
                      className="w-full h-48 object-cover rounded-md mb-4"
                    />
                    {editingProperty?.id === property.id ? (
                      <div className="space-y-3">
                        <Input
                          value={editingProperty.title}
                          onChange={(e) =>
                            setEditingProperty({
                              ...editingProperty,
                              title: e.target.value,
                            })
                          }
                        />
                        <Input
                          value={editingProperty.price}
                          onChange={(e) =>
                            setEditingProperty({
                              ...editingProperty,
                              price: e.target.value,
                            })
                          }
                        />
                        <Input
                          value={editingProperty.description}
                          onChange={(e) =>
                            setEditingProperty({
                              ...editingProperty,
                              description: e.target.value,
                            })
                          }
                        />
                        <div className="flex gap-2">
                          <Button size="sm" onClick={handleSaveProperty}>
                            <Save className="w-4 h-4 mr-1" />
                            Simpan
                          </Button>
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => setEditingProperty(null)}
                          >
                            Batal
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div>
                        <h3 className="font-semibold text-lg mb-2">
                          {property.title}
                        </h3>
                        <p className="text-primary font-medium mb-2">
                          {property.price}
                        </p>
                        <p className="text-sm text-gray-600 mb-4">
                          {property.description}
                        </p>
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleEditProperty(property)}
                          >
                            <Edit className="w-4 h-4 mr-1" />
                            Edit
                          </Button>
                          <Button
                            size="sm"
                            variant="destructive"
                            onClick={() => handleDeleteProperty(property.id)}
                          >
                            <Trash2 className="w-4 h-4 mr-1" />
                            Hapus
                          </Button>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Content Management */}
          <TabsContent value="content" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Kelola Konten Website</h2>
              {contentUpdateStatus && (
                <div className="bg-green-100 text-green-800 px-4 py-2 rounded-md">
                  {contentUpdateStatus}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Hero Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Image className="w-5 h-5 mr-2" />
                    Hero Section
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="hero-title">Judul Utama</Label>
                    <Input
                      id="hero-title"
                      value={
                        editingContent.heroTitle ?? websiteContent.heroTitle
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent("heroTitle", e.target.value)
                      }
                      placeholder="Judul hero section"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-subtitle">Subjudul</Label>
                    <Input
                      id="hero-subtitle"
                      value={
                        editingContent.heroSubtitle ??
                        websiteContent.heroSubtitle
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "heroSubtitle",
                          e.target.value,
                        )
                      }
                      placeholder="Subjudul hero section"
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-description">Deskripsi</Label>
                    <Textarea
                      id="hero-description"
                      value={
                        editingContent.heroDescription ??
                        websiteContent.heroDescription
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "heroDescription",
                          e.target.value,
                        )
                      }
                      placeholder="Deskripsi hero section"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="hero-image">URL Gambar Hero</Label>
                    <Input
                      id="hero-image"
                      value={
                        editingContent.heroImage ?? websiteContent.heroImage
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent("heroImage", e.target.value)
                      }
                      placeholder="https://example.com/hero-image.jpg"
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Contact Information */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="w-5 h-5 mr-2" />
                    Informasi Kontak
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="contact-phone">Nomor Telepon</Label>
                    <Input
                      id="contact-phone"
                      value={
                        editingContent.contactPhone ??
                        websiteContent.contactPhone
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "contactPhone",
                          e.target.value,
                        )
                      }
                      placeholder="+62 812 3456 7890"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-email">Email</Label>
                    <Input
                      id="contact-email"
                      value={
                        editingContent.contactEmail ??
                        websiteContent.contactEmail
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "contactEmail",
                          e.target.value,
                        )
                      }
                      placeholder="info@example.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="contact-address">Alamat</Label>
                    <Textarea
                      id="contact-address"
                      value={
                        editingContent.contactAddress ??
                        websiteContent.contactAddress
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "contactAddress",
                          e.target.value,
                        )
                      }
                      placeholder="Alamat lengkap kost"
                      rows={3}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* About Section */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Globe className="w-5 h-5 mr-2" />
                    Tentang Kami
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="about-title">Judul Tentang Kami</Label>
                    <Input
                      id="about-title"
                      value={
                        editingContent.aboutTitle ?? websiteContent.aboutTitle
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent("aboutTitle", e.target.value)
                      }
                      placeholder="Judul section tentang kami"
                    />
                  </div>
                  <div>
                    <Label htmlFor="about-description">Deskripsi</Label>
                    <Textarea
                      id="about-description"
                      value={
                        editingContent.aboutDescription ??
                        websiteContent.aboutDescription
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "aboutDescription",
                          e.target.value,
                        )
                      }
                      placeholder="Deskripsi tentang kost"
                      rows={4}
                    />
                  </div>
                </CardContent>
              </Card>

              {/* Social Media & Footer */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Media Sosial & Footer
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="social-instagram">Instagram</Label>
                    <Input
                      id="social-instagram"
                      value={
                        editingContent.socialInstagram ??
                        websiteContent.socialInstagram
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "socialInstagram",
                          e.target.value,
                        )
                      }
                      placeholder="@username"
                    />
                  </div>
                  <div>
                    <Label htmlFor="social-facebook">Facebook</Label>
                    <Input
                      id="social-facebook"
                      value={
                        editingContent.socialFacebook ??
                        websiteContent.socialFacebook
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "socialFacebook",
                          e.target.value,
                        )
                      }
                      placeholder="Nama halaman Facebook"
                    />
                  </div>
                  <div>
                    <Label htmlFor="operating-hours">Jam Operasional</Label>
                    <Textarea
                      id="operating-hours"
                      value={
                        editingContent.operatingHours ??
                        websiteContent.operatingHours
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "operatingHours",
                          e.target.value,
                        )
                      }
                      placeholder="Jam operasional kantor"
                      rows={2}
                    />
                  </div>
                  <div>
                    <Label htmlFor="footer-description">Deskripsi Footer</Label>
                    <Textarea
                      id="footer-description"
                      value={
                        editingContent.footerDescription ??
                        websiteContent.footerDescription
                      }
                      onChange={(e) =>
                        handleUpdateWebsiteContent(
                          "footerDescription",
                          e.target.value,
                        )
                      }
                      placeholder="Deskripsi singkat untuk footer"
                      rows={2}
                    />
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-center mt-6">
              <Button
                onClick={handleSaveWebsiteContent}
                size="lg"
                className="px-8"
              >
                <Save className="w-4 h-4 mr-2" />
                Simpan Semua Perubahan Konten
              </Button>
            </div>
          </TabsContent>

          {/* Users Management */}
          <TabsContent value="users" className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold">Kelola Pengguna</h2>
              <Button className="flex items-center">
                <Plus className="w-4 h-4 mr-2" />
                Tambah Pengguna
              </Button>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Daftar Pengguna</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left p-3 font-semibold">Nama</th>
                        <th className="text-left p-3 font-semibold">Email</th>
                        <th className="text-left p-3 font-semibold">Role</th>
                        <th className="text-left p-3 font-semibold">Status</th>
                        <th className="text-left p-3 font-semibold">
                          Tanggal Bergabung
                        </th>
                        <th className="text-left p-3 font-semibold">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((user) => (
                        <tr key={user.id} className="border-b hover:bg-gray-50">
                          <td className="p-3">{user.name}</td>
                          <td className="p-3">{user.email}</td>
                          <td className="p-3">
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                              {user.role}
                            </span>
                          </td>
                          <td className="p-3">
                            <span
                              className={`px-2 py-1 rounded-full text-xs ${
                                user.status === "Aktif"
                                  ? "bg-green-100 text-green-800"
                                  : user.status === "Pending"
                                    ? "bg-yellow-100 text-yellow-800"
                                    : "bg-red-100 text-red-800"
                              }`}
                            >
                              {user.status}
                            </span>
                          </td>
                          <td className="p-3">{user.joinDate}</td>
                          <td className="p-3">
                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() =>
                                  handleUpdateUserStatus(
                                    user.id,
                                    user.status === "Aktif"
                                      ? "Nonaktif"
                                      : "Aktif",
                                  )
                                }
                              >
                                <Edit className="w-3 h-3 mr-1" />
                                {user.status === "Aktif"
                                  ? "Nonaktifkan"
                                  : "Aktifkan"}
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                onClick={() => handleDeleteUser(user.id)}
                              >
                                <Trash2 className="w-3 h-3 mr-1" />
                                Hapus
                              </Button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Total Pengguna</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-primary">
                    {users.length}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Pengguna terdaftar
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pengguna Aktif</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-green-600">
                    {users.filter((user) => user.status === "Aktif").length}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Pengguna aktif
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Pending Approval</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold text-yellow-600">
                    {users.filter((user) => user.status === "Pending").length}
                  </div>
                  <p className="text-sm text-muted-foreground">
                    Menunggu persetujuan
                  </p>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Settings */}
          <TabsContent value="settings" className="space-y-6">
            <h2 className="text-xl font-semibold">Pengaturan Sistem</h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Settings className="w-5 h-5 mr-2" />
                    Pengaturan Umum
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="site-name">Nama Website</Label>
                    <Input id="site-name" defaultValue="Antieqwisma Kost" />
                  </div>
                  <div>
                    <Label htmlFor="site-description">Deskripsi Website</Label>
                    <Textarea
                      id="site-description"
                      defaultValue="Hunian nyaman dengan fasilitas lengkap dan lokasi strategis"
                      rows={3}
                    />
                  </div>
                  <div>
                    <Label htmlFor="site-keywords">Keywords SEO</Label>
                    <Input
                      id="site-keywords"
                      defaultValue="kost, hunian, sewa kamar, Antieqwisma"
                      placeholder="Kata kunci untuk SEO"
                    />
                  </div>
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Simpan Pengaturan Umum
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Upload className="w-5 h-5 mr-2" />
                    Upload & Media
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="max-upload-size">
                      Ukuran Upload Maksimal (MB)
                    </Label>
                    <Input
                      id="max-upload-size"
                      type="number"
                      defaultValue="10"
                      placeholder="10"
                    />
                  </div>
                  <div>
                    <Label htmlFor="allowed-formats">
                      Format File yang Diizinkan
                    </Label>
                    <Input
                      id="allowed-formats"
                      defaultValue="jpg, jpeg, png, gif, webp"
                      placeholder="jpg, jpeg, png"
                    />
                  </div>
                  <div>
                    <Label htmlFor="image-quality">
                      Kualitas Kompresi Gambar (%)
                    </Label>
                    <Input
                      id="image-quality"
                      type="number"
                      defaultValue="80"
                      placeholder="80"
                      min="1"
                      max="100"
                    />
                  </div>
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Simpan Pengaturan Media
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="w-5 h-5 mr-2" />
                    Pengaturan Email
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="smtp-host">SMTP Host</Label>
                    <Input id="smtp-host" placeholder="smtp.gmail.com" />
                  </div>
                  <div>
                    <Label htmlFor="smtp-port">SMTP Port</Label>
                    <Input id="smtp-port" type="number" placeholder="587" />
                  </div>
                  <div>
                    <Label htmlFor="smtp-username">Username</Label>
                    <Input
                      id="smtp-username"
                      placeholder="your-email@gmail.com"
                    />
                  </div>
                  <div>
                    <Label htmlFor="smtp-password">Password</Label>
                    <Input
                      id="smtp-password"
                      type="password"
                      placeholder="App password"
                    />
                  </div>
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Simpan Pengaturan Email
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Eye className="w-5 h-5 mr-2" />
                    Pengaturan Tampilan
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <Label htmlFor="theme-color">Warna Tema Utama</Label>
                    <Input
                      id="theme-color"
                      type="color"
                      defaultValue="#1f2937"
                    />
                  </div>
                  <div>
                    <Label htmlFor="items-per-page">Item per Halaman</Label>
                    <Input
                      id="items-per-page"
                      type="number"
                      defaultValue="12"
                      placeholder="12"
                    />
                  </div>
                  <div>
                    <Label htmlFor="enable-dark-mode">Mode Gelap</Label>
                    <select className="w-full p-2 border rounded-md">
                      <option value="auto">Otomatis</option>
                      <option value="light">Terang</option>
                      <option value="dark">Gelap</option>
                    </select>
                  </div>
                  <Button>
                    <Save className="w-4 h-4 mr-2" />
                    Simpan Pengaturan Tampilan
                  </Button>
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle className="text-red-600">Zona Bahaya</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-md p-4">
                  <h3 className="font-semibold text-red-800 mb-2">
                    Reset Data
                  </h3>
                  <p className="text-red-700 text-sm mb-4">
                    Tindakan ini akan menghapus semua data dan tidak dapat
                    dibatalkan.
                  </p>
                  <div className="flex gap-2">
                    <Button variant="destructive" size="sm">
                      Reset Semua Data
                    </Button>
                    <Button variant="outline" size="sm">
                      Backup Data
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
};

export default AdminDashboard;
