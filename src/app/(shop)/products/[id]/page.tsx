import { notFound } from "next/navigation";
import prisma from "@/lib/prisma";
import ProductGallery from "@/components/product/ProductGallery";
import { formatPrice, getDiscountPercentage } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import AddToCartButton from "./AddToCartButton";

interface PageProps {
  params: {
    id: string;
  };
}

async function getProduct(slug: string) {
  const product = await prisma.product.findUnique({
    where: { slug },
    include: {
      category: true,
    },
  });

  if (!product || !product.isActive) {
    return null;
  }

  return product;
}

export async function generateMetadata({ params }: PageProps) {
  const product = await getProduct(params.id);

  if (!product) {
    return { title: "Product Not Found" };
  }

  return {
    title: product.name,
    description: product.description.substring(0, 160),
  };
}

export default async function ProductDetailPage({ params }: PageProps) {
  const product = await getProduct(params.id);

  if (!product) {
    notFound();
  }

  const discount = product.comparePrice
    ? getDiscountPercentage(product.price, product.comparePrice)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16">
        
        {/* Left Column: Gallery */}
        <div className="w-full">
          <ProductGallery images={product.images as string[]} productName={product.name} />
        </div>

        {/* Right Column: Details */}
        <div className="flex flex-col">
          {/* Breadcrumbs / Category */}
          <div className="mb-4">
            <span className="text-sm font-medium uppercase tracking-wider text-primary">
              {product.category.name}
            </span>
          </div>

          {/* Title */}
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold font-display leading-[1.1] tracking-tight mb-4 text-foreground">
            {product.name}
          </h1>

          {/* Price & Badges */}
          <div className="flex flex-wrap items-center gap-4 mb-6">
            <span className="text-3xl font-bold text-primary">
              {formatPrice(product.price)}
            </span>
            {product.comparePrice && product.comparePrice > product.price && (
              <span className="text-lg text-muted-foreground line-through decoration-muted-foreground/30">
                {formatPrice(product.comparePrice)}
              </span>
            )}
            {discount > 0 && (
              <Badge variant="destructive" className="text-sm px-3 py-1">
                Save {discount}%
              </Badge>
            )}
          </div>

          <div className="h-px w-full bg-border/60 my-6" />

          {/* Stock Info */}
          <div className="mb-8">
            <div className="flex items-center gap-2 mb-2">
              <div className={`h-2.5 w-2.5 rounded-full ${product.stock > 10 ? 'bg-emerald-500' : product.stock > 0 ? 'bg-amber-500' : 'bg-destructive'}`} />
              <span className="font-medium text-sm">
                {product.stock > 10 ? 'In Stock to Ship' : product.stock > 0 ? `Low Stock: Only ${product.stock} left` : 'Out of Stock'}
              </span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Actions */}
          <div className="mt-auto">
            <AddToCartButton 
              product={{
                id: product.id,
                name: product.name,
                slug: product.slug,
                price: product.price,
                stock: product.stock,
                image: Array.isArray(product.images) ? (product.images[0] as string) : "",
              }} 
            />
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 pt-8 border-t border-border/60">
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2 text-muted-foreground">
              <ShieldCheck className="h-6 w-6 text-primary/70" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">1 Year Warranty</span>
            </div>
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2 text-muted-foreground">
              <Truck className="h-6 w-6 text-primary/70" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">Free Shipping</span>
            </div>
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left gap-2 text-muted-foreground">
              <RotateCcw className="h-6 w-6 text-primary/70" />
              <span className="text-xs font-semibold uppercase tracking-wider text-foreground">30-Day Returns</span>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
