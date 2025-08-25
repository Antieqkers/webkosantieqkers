import React, { useState } from "react";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { format } from "date-fns";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

const bookingFormSchema = z.object({
  fullName: z
    .string()
    .min(2, { message: "Full name must be at least 2 characters" }),
  email: z.string().email({ message: "Please enter a valid email address" }),
  phone: z
    .string()
    .min(10, { message: "Phone number must be at least 10 digits" }),
  checkInDate: z.date({ required_error: "Please select a check-in date" }),
  checkOutDate: z.date({ required_error: "Please select a check-out date" }),
  roomType: z.string({ required_error: "Please select a room type" }),
  guests: z.string().min(1, { message: "Please enter number of guests" }),
  specialRequests: z.string().optional(),
});

type BookingFormValues = z.infer<typeof bookingFormSchema>;

interface BookingFormProps {
  onSubmit?: (data: BookingFormValues) => void;
  isSubmitting?: boolean;
}

const BookingForm = ({
  onSubmit = () => {},
  isSubmitting = false,
}: BookingFormProps) => {
  const [submissionStatus, setSubmissionStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
    setValue,
    watch,
    reset,
  } = useForm<BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      fullName: "",
      email: "",
      phone: "",
      roomType: "",
      guests: "1",
      specialRequests: "",
    },
  });

  const checkInDate = watch("checkInDate");
  const checkOutDate = watch("checkOutDate");

  const handleFormSubmit = async (data: BookingFormValues) => {
    try {
      await onSubmit(data);
      setSubmissionStatus("success");
      reset();
      // Reset form after 3 seconds
      setTimeout(() => setSubmissionStatus("idle"), 3000);
    } catch (error) {
      setSubmissionStatus("error");
      // Reset error state after 3 seconds
      setTimeout(() => setSubmissionStatus("idle"), 3000);
    }
  };

  return (
    <Card className="w-full max-w-2xl mx-auto bg-white shadow-lg">
      <CardHeader className="bg-primary text-primary-foreground">
        <CardTitle className="text-2xl font-bold">Book Your Stay</CardTitle>
        <CardDescription className="text-primary-foreground/90">
          Fill out the form below to reserve your room at Antieqwisma Kost
        </CardDescription>
      </CardHeader>

      <CardContent className="pt-6">
        {submissionStatus === "success" && (
          <Alert className="mb-6 bg-green-50 text-green-800 border-green-200">
            <AlertDescription>
              Your booking request has been submitted successfully! We will
              contact you shortly to confirm your reservation.
            </AlertDescription>
          </Alert>
        )}

        {submissionStatus === "error" && (
          <Alert className="mb-6 bg-red-50 text-red-800 border-red-200">
            <AlertDescription>
              There was an error submitting your booking request. Please try
              again or contact us directly.
            </AlertDescription>
          </Alert>
        )}

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                placeholder="John Doe"
                {...register("fullName")}
                className={errors.fullName ? "border-red-500" : ""}
              />
              {errors.fullName && (
                <p className="text-sm text-red-500">
                  {errors.fullName.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input
                id="email"
                type="email"
                placeholder="john@example.com"
                {...register("email")}
                className={errors.email ? "border-red-500" : ""}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input
                id="phone"
                placeholder="+1234567890"
                {...register("phone")}
                className={errors.phone ? "border-red-500" : ""}
              />
              {errors.phone && (
                <p className="text-sm text-red-500">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="roomType">Room Type</Label>
              <Select onValueChange={(value) => setValue("roomType", value)}>
                <SelectTrigger
                  id="roomType"
                  className={errors.roomType ? "border-red-500" : ""}
                >
                  <SelectValue placeholder="Select room type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="standard">Standard Room</SelectItem>
                  <SelectItem value="deluxe">Deluxe Room</SelectItem>
                  <SelectItem value="suite">Suite</SelectItem>
                  <SelectItem value="family">Family Room</SelectItem>
                </SelectContent>
              </Select>
              {errors.roomType && (
                <p className="text-sm text-red-500">
                  {errors.roomType.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkInDate">Check-in Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !checkInDate && "text-muted-foreground",
                      errors.checkInDate && "border-red-500",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {checkInDate ? (
                      format(checkInDate, "PPP")
                    ) : (
                      <span>Select date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkInDate}
                    onSelect={(date) => date && setValue("checkInDate", date)}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {errors.checkInDate && (
                <p className="text-sm text-red-500">
                  {errors.checkInDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="checkOutDate">Check-out Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !checkOutDate && "text-muted-foreground",
                      errors.checkOutDate && "border-red-500",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {checkOutDate ? (
                      format(checkOutDate, "PPP")
                    ) : (
                      <span>Select date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={checkOutDate}
                    onSelect={(date) => date && setValue("checkOutDate", date)}
                    disabled={(date) => date < (checkInDate || new Date())}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              {errors.checkOutDate && (
                <p className="text-sm text-red-500">
                  {errors.checkOutDate.message}
                </p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="guests">Number of Guests</Label>
              <Select
                onValueChange={(value) => setValue("guests", value)}
                defaultValue="1"
              >
                <SelectTrigger
                  id="guests"
                  className={errors.guests ? "border-red-500" : ""}
                >
                  <SelectValue placeholder="Select number of guests" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 Guest</SelectItem>
                  <SelectItem value="2">2 Guests</SelectItem>
                  <SelectItem value="3">3 Guests</SelectItem>
                  <SelectItem value="4">4 Guests</SelectItem>
                  <SelectItem value="5+">5+ Guests</SelectItem>
                </SelectContent>
              </Select>
              {errors.guests && (
                <p className="text-sm text-red-500">{errors.guests.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="specialRequests">Special Requests (Optional)</Label>
            <Textarea
              id="specialRequests"
              placeholder="Any special requirements or requests..."
              {...register("specialRequests")}
              className="min-h-[100px]"
            />
          </div>
        </form>
      </CardContent>

      <CardFooter className="flex justify-between border-t p-6">
        <Button variant="outline" onClick={() => reset()}>
          Reset Form
        </Button>
        <Button
          onClick={handleSubmit(handleFormSubmit)}
          disabled={isSubmitting || submissionStatus === "success"}
          className="bg-primary hover:bg-primary/90"
        >
          {isSubmitting ? "Submitting..." : "Book Now"}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default BookingForm;
