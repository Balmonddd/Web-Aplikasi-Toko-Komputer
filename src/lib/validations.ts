import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter"),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password tidak cocok",
  path: ["confirmPassword"],
});

export const productSchema = z.object({
  name: z.string().min(3, "Nama produk minimal 3 karakter"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  price: z.number().positive("Harga harus lebih dari 0"),
  comparePrice: z.number().positive().optional().nullable(),
  stock: z.number().int().min(0, "Stok tidak boleh negatif"),
  categoryId: z.string().min(1, "Pilih kategori"),
  featured: z.boolean().default(false),
  isActive: z.boolean().default(true),
  images: z.array(z.string()).min(1, "Minimal 1 gambar"),
});

export const addressSchema = z.object({
  shippingName: z.string().min(2, "Nama penerima wajib diisi"),
  shippingPhone: z.string().min(10, "Nomor telepon minimal 10 digit"),
  shippingAddress: z.string().min(10, "Alamat lengkap wajib diisi"),
  shippingCity: z.string().min(2, "Kota wajib diisi"),
  shippingPostal: z.string().min(5, "Kode pos wajib diisi"),
  notes: z.string().optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ProductInput = z.infer<typeof productSchema>;
export type AddressInput = z.infer<typeof addressSchema>;
