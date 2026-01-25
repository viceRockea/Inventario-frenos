import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axiosConfig";

// 1. Interfaz de RESPUESTA (Lo que viene del Backend para mostrar en tablas)
export interface WorkOrder {
  id: number;
  clientName?: string; // Hacemos opcionales para evitar errores si faltan
  vehiclePlate?: string;
  description?: string;
  status: "pending" | "in_progress" | "completed" | "cancelled";
  total: number;       // CORREGIDO: El Dashboard busca 'total', no 'totalAmount'
  date: string;
  items?: WorkOrderItem[];
}

export interface WorkOrderItem {
  id: number;
  workOrderId: number;
  productId: number;
  quantity: number;
  unitPrice: number;
}

// 2. Interfaz de CREACIÓN (Lo que tu formulario envía al guardar)
// Actualizada para coincidir con los errores que me mostraste
export interface InsertWorkOrder {
  status: string;
  patent: string;      // Tu form usa 'patent' en vez de 'vehiclePlate'
  brand: string;
  model: string;
  km: number;
  total: number;
  mechanic: string;
  supervisor: string;
  clientSignature?: string | null;
  services?: any;      // Permitimos cualquier cosa aquí para flexibilidad
  items?: {            // Hacemos items opcional por si acaso
    productId: number;
    quantity: number;
  }[];
  // Mapeamos campos antiguos por si el backend los requiere
  clientName?: string;
  description?: string;
}

export function useWorkOrders(status?: string) {
  return useQuery({
    queryKey: ["/api/work-orders", status],
    queryFn: async () => {
      const res = await api.get<WorkOrder[]>("/work-orders", {
        params: status ? { status } : undefined
      });
      return res.data;
    },
  });
}

export function useCreateWorkOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: InsertWorkOrder) => {
      // NOTA: Aquí podrías necesitar transformar 'patent' a 'vehiclePlate' 
      // si tu backend es estricto. Por ahora lo enviamos tal cual.
      const res = await api.post<WorkOrder>("/work-orders", data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/work-orders"] });
    },
  });
}

export function useUpdateWorkOrder() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...data }: { id: number } & Partial<InsertWorkOrder>) => {
      const res = await api.patch<WorkOrder>(`/work-orders/${id}`, data);
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/work-orders"] });
    },
  });
}