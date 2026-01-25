import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
// Importamos TU axios configurado, no el de shared
import api from "@/lib/axiosConfig"; 

// Definimos tipos básicos para que TypeScript no se queje
export interface Product {
  id: number;
  name: string;
  description?: string;
  price: number;
  stock: number;
  categoryId?: number;
  // Agregamos estos campos opcionales para que no fallen las otras páginas
  partNumber?: string;
  compatibleBrand?: string;
  compatibleModel?: string;
  location?: string;
}

export interface InsertProduct {
  name: string;
  description?: string;
  price: number;
  stock: number;
  categoryId?: number;
}

export function useProducts(search?: string) {
  return useQuery({
    queryKey: ["/api/products", search],
    queryFn: async () => {
      // Axios maneja automáticamente los query params
      const res = await api.get<Product[]>("/products", {
        params: search ? { search } : undefined
      });
      return res.data;
    },
  });
}

export function useCreateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertProduct) => {
      const res = await api.post<Product>("/products", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertProduct>) => {
      const res = await api.patch<Product>(`/products/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}

export function useDeleteProduct() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/products/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}