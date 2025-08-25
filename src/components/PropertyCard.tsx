import React from "react";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

interface PropertyCardProps {
  id?: string;
  title?: string;
  price?: string;
  image?: string;
  location?: string;
  amenities?: string[];
  onClick?: () => void;
}

const PropertyCard = ({
  id = "1",
  title = "Kamar Standard",
  price = "Rp 1.500.000/bulan",
  image = "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=600&q=80",
  location = "Yogyakarta, Indonesia",
  amenities = ["AC", "WiFi", "Kamar Mandi Dalam"],
  onClick = () => {},
}: PropertyCardProps) => {
  const [imageLoaded, setImageLoaded] = React.useState(false);
  const [imageError, setImageError] = React.useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <Card className="w-full max-w-[350px] overflow-hidden bg-white hover:shadow-lg transition-shadow duration-300">
      <div className="relative w-full h-[200px] overflow-hidden">
        {!imageLoaded && !imageError && (
          <Skeleton className="w-full h-full absolute top-0 left-0" />
        )}
        {!imageError ? (
          <img
            src={image}
            alt={title}
            className={`w-full h-full object-cover transition-opacity duration-300 ${imageLoaded ? "opacity-100" : "opacity-0"}`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-muted">
            <span className="text-muted-foreground">Image not available</span>
          </div>
        )}
      </div>

      <CardHeader className="pb-2">
        <h3 className="text-lg font-semibold">{title}</h3>
        <p className="text-sm text-muted-foreground">{location}</p>
      </CardHeader>

      <CardContent className="pb-2">
        <p className="text-lg font-bold text-primary">{price}</p>
        <div className="flex flex-wrap gap-2 mt-2">
          {amenities.map((amenity, index) => (
            <Badge key={index} variant="outline" className="bg-primary/10">
              {amenity}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter>
        <Button onClick={onClick} className="w-full">
          Lihat Detail
        </Button>
      </CardFooter>
    </Card>
  );
};

export default PropertyCard;
