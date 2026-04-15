"use client";

import { useState } from "react";
import { useCartStore } from "@/store/cart-store";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Minus, Plus, Flame } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface AddToCartButtonProps {
  product: {
    id: string;
    name: string;
    slug: string;
    price: number;
    stock: number;
    image: string;
  };
}

export default function AddToCartButton({ product }: AddToCartButtonProps) {
  const [quantity, setQuantity] = useState(1);
  const [showAnimation, setShowAnimation] = useState(false);
  const { addItem, openCart } = useCartStore();

  const handleAddToCart = () => {
    if (product.stock === 0) return;

    addItem({
      ...product,
      quantity,
    });
    
    // trigger animation
    setShowAnimation(true);
    setTimeout(() => {
      setShowAnimation(false);
      openCart();
    }, 800);
  };

  const increaseQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(q => q + 1);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 1) {
      setQuantity(q => q - 1);
    }
  };

  if (product.stock === 0) {
    return (
      <Button size="xl" disabled className="w-full sm:w-auto mt-4 px-12">
        Out of Stock
      </Button>
    );
  }

  return (
    <div className="flex flex-col sm:flex-row gap-4 items-center w-full">
      {/* Quantity Selector */}
      <div className="flex items-center justify-between h-12 md:h-14 w-full sm:w-36 rounded-xl border-2 border-input bg-background/50 px-2 shadow-sm relative z-10">
        <button 
          onClick={decreaseQuantity}
          disabled={quantity <= 1}
          className="p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors disabled:opacity-50"
          aria-label="Decrease quantity"
        >
          <Minus className="h-4 w-4" />
        </button>
        <span className="font-semibold text-lg w-8 text-center bg-transparent appearance-none focus:outline-none">
          {quantity}
        </span>
        <button 
          onClick={increaseQuantity}
          disabled={quantity >= product.stock}
          className="p-2 rounded-md hover:bg-muted text-muted-foreground transition-colors disabled:opacity-50"
          aria-label="Increase quantity"
        >
          <Plus className="h-4 w-4" />
        </button>
      </div>

      {/* Add To Cart Button */}
      <div className="relative w-full sm:w-auto flex-1">
        <Button 
          size="xl" 
          onClick={handleAddToCart}
          className="w-full gap-2 relative overflow-hidden transition-all active:scale-[0.98] shadow-primary/20 hover:shadow-primary/40 text-base md:text-lg rounded-xl h-12 md:h-14"
        >
          <AnimatePresence mode="wait">
            {showAnimation ? (
              <motion.div
                key="added"
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -20, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <Flame className="h-5 w-5 text-amber-400" />
                Added!
              </motion.div>
            ) : (
              <motion.div
                key="add"
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 20, opacity: 0 }}
                className="flex items-center gap-2"
              >
                <ShoppingCart className="h-5 w-5" />
                Add to Cart
              </motion.div>
            )}
          </AnimatePresence>
        </Button>
      </div>
    </div>
  );
}
