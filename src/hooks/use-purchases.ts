import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axiosConfig";
import { Product } from "./use-products";

export interface Purchase {
  id: number;
  supplierName: string;
  totalAmount: number;
  date: string;
  items?: PurchaseItem[];
}

export interface PurchaseItem {
  id: number;
  purchaseId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
  product?: Product;
}

// CORREGIDO: Adaptado a lo que tu formulario 'Purchases.tsx' envía
export interface InsertPurchase {
  supplier: string;      // Tu form envía 'supplier', no 'supplierName'
  totalCost: number;     // Tu form envía 'totalCost'
  items: {
    productId: number;
    quantity: number;
    cost: number;        // Tu form envía 'cost', no 'unitPrice'
  }[];
}

export function usePurchases() {
  return useQuery({
    queryKey: ["/api/purchases"],
    queryFn: async () => {
      const res = await api.get<Purchase[]>("/purchases");
      return res.data;
    },
  });
}

export function useCreatePurchase() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertPurchase) => {
      // Pequeña transformación antes de enviar para que el Backend (NestJS) entienda
      const backendPayload = {
        supplierName: data.supplier,
        totalAmount: data.totalCost,
        items: data.items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          unitPrice: item.cost
        }))
      };
      
      const res = await api.post<Purchase>("/purchases", backendPayload);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/purchases"] });
      queryClient.invalidateQueries({ queryKey: ["/api/products"] });
    },
  });
}