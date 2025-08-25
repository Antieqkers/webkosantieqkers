import React, { useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Check, MapPin, Phone, Wifi } from "lucide-react";

interface PropertyDetailsProps {
  id?: string;
  title?: string;
  description?: string;
  price?: number;
  location?: string;
  images?: string[];
  amenities?: string[];
  contactPhone?: string;
  availability?: boolean;
}

const PropertyDetails = ({
  id = "1",
  title = "Antieqwisma Kost - Deluxe Room",
  description = "Comfortable and spacious room with modern amenities. Perfect for students and young professionals looking for a convenient and cozy living space in a strategic location.",
  price = 1500000,
  location = "Jl. Antieqwisma No. 123, Yogyakarta",
  images = [
    "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=800&q=80",
    "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?w=800&q=80",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&q=80",
    "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&q=80",
  ],
  amenities = [
    "WiFi",
    "AC",
    "Private Bathroom",
    "Furnished",
    "Laundry Service",
    "Security",
    "24/7 Access",
    "Parking",
  ],
  contactPhone = "+62 812 3456 7890",
  availability = true,
}: PropertyDetailsProps) => {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(
    new Date(),
  );

  return (
    <div className="container mx-auto px-4 py-8 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column - Images and Basic Info */}
        <div className="lg:col-span-2">
          <Carousel className="w-full">
            <CarouselContent>
              {images.map((image, index) => (
                <CarouselItem key={index}>
                  <div className="p-1">
                    <div className="overflow-hidden rounded-xl">
                      <img
                        src={image}
                        alt={`${title} - Image ${index + 1}`}
                        className="w-full h-[400px] object-cover"
                        onError={(e) => {
                          // Fallback image if loading fails
                          (e.target as HTMLImageElement).src =
                            "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80";
                        }}
                      />
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="left-2" />
            <CarouselNext className="right-2" />
          </Carousel>

          <div className="mt-6">
            <div className="flex items-center justify-between">
              <h1 className="text-3xl font-bold">{title}</h1>
              <Badge variant={availability ? "default" : "destructive"}>
                {availability ? "Available" : "Not Available"}
              </Badge>
            </div>

            <div className="flex items-center mt-2 text-gray-600">
              <MapPin className="h-4 w-4 mr-1" />
              <span>{location}</span>
            </div>

            <div className="mt-4">
              <h2 className="text-2xl font-semibold">
                Rp {price.toLocaleString("id-ID")} / month
              </h2>
            </div>
          </div>

          <Tabs defaultValue="description" className="mt-8">
            <TabsList>
              <TabsTrigger value="description">Description</TabsTrigger>
              <TabsTrigger value="amenities">Amenities</TabsTrigger>
              <TabsTrigger value="location">Location</TabsTrigger>
            </TabsList>
            <TabsContent value="description" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <p className="text-gray-700">{description}</p>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="amenities" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center">
                        <Check className="h-4 w-4 mr-2 text-green-500" />
                        <span>{amenity}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="location" className="mt-4">
              <Card>
                <CardContent className="pt-6">
                  <div className="aspect-video bg-gray-200 rounded-md flex items-center justify-center">
                    <p className="text-gray-500">
                      Map view would be displayed here
                    </p>
                  </div>
                  <p className="mt-4 text-gray-700">
                    Located in a strategic area with easy access to public
                    transportation, shopping centers, and educational
                    institutions. The neighborhood is safe and quiet, perfect
                    for students and young professionals.
                  </p>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Column - Booking and Contact */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>Book This Property</CardTitle>
              <CardDescription>
                Select a date for viewing or reservation
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="grid gap-2">
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {selectedDate ? (
                          format(selectedDate, "PPP")
                        ) : (
                          <span>Pick a date</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={selectedDate}
                        onSelect={setSelectedDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <Button className="w-full">Book Now</Button>
              </div>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>
                Get in touch with the property manager
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2" />
                <span>{contactPhone}</span>
              </div>
              <div className="flex items-center mt-2">
                <Wifi className="h-4 w-4 mr-2" />
                <span>antieqwisma@example.com</span>
              </div>
            </CardContent>
            <CardFooter>
              <Button variant="outline" className="w-full">
                Send Message
              </Button>
            </CardFooter>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Property Rules</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>No smoking inside the room</li>
                <li>Quiet hours from 10 PM to 6 AM</li>
                <li>Visitors allowed until 9 PM</li>
                <li>No pets allowed</li>
                <li>Keep common areas clean</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      <Separator className="my-10" />

      <div className="mt-8">
        <h2 className="text-2xl font-bold mb-4">Similar Properties</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((item) => (
            <Card key={item}>
              <div className="aspect-video overflow-hidden">
                <img
                  src={`https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&q=80`}
                  alt="Similar property"
                  className="w-full h-full object-cover"
                />
              </div>
              <CardHeader>
                <CardTitle>Antieqwisma Kost - Room Type {item}</CardTitle>
                <CardDescription>
                  Starting from Rp{" "}
                  {(price - 200000 * item).toLocaleString("id-ID")}/month
                </CardDescription>
              </CardHeader>
              <CardFooter>
                <Button variant="outline" className="w-full">
                  View Details
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;
