"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { addressSchema, AddressInput } from "@/lib/validations";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

interface AddressFormProps {
  onSubmit: (data: AddressInput) => void;
  isSubmitting: boolean;
}

export default function AddressForm({ onSubmit, isSubmitting }: AddressFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<AddressInput>({
    resolver: zodResolver(addressSchema),
  });

  return (
    <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">Full Name <span className="text-destructive">*</span></label>
          <Input {...register("shippingName")} placeholder="John Doe" />
          {errors.shippingName && <p className="text-xs text-destructive">{errors.shippingName.message}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Phone Number <span className="text-destructive">*</span></label>
          <Input {...register("shippingPhone")} placeholder="+62 812..." />
          {errors.shippingPhone && <p className="text-xs text-destructive">{errors.shippingPhone.message}</p>}
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Complete Address <span className="text-destructive">*</span></label>
        <Input {...register("shippingAddress")} placeholder="Jl. Sudirman No. 123, RT 01/RW 02..." />
        {errors.shippingAddress && <p className="text-xs text-destructive">{errors.shippingAddress.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">City <span className="text-destructive">*</span></label>
          <Input {...register("shippingCity")} placeholder="Jakarta Pusat" />
          {errors.shippingCity && <p className="text-xs text-destructive">{errors.shippingCity.message}</p>}
        </div>
        <div className="space-y-1">
          <label className="text-sm font-medium">Postal Code <span className="text-destructive">*</span></label>
          <Input {...register("shippingPostal")} placeholder="10220" />
          {errors.shippingPostal && <p className="text-xs text-destructive">{errors.shippingPostal.message}</p>}
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-sm font-medium">Order Notes (Optional)</label>
        <textarea 
          {...register("notes")} 
          className="flex min-h-[80px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Special instructions for delivery..."
        />
      </div>
      
      {/* Hidden submit button since we will trigger it from a different component if needed, or we just render the submit button here */}
      <Button type="submit" size="xl" disabled={isSubmitting} className="w-full mt-6 text-lg rounded-xl h-14">
        {isSubmitting ? "Processing..." : "Place Order & Pay"}
      </Button>
    </form>
  );
}
