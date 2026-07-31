import { api } from "../api/axios";
import type { Pedido } from "../types/pedido";

export async function getPedidos(): Promise<Pedido[]> {
  const response = await api.get<Pedido[]>("/pedidos");

  return response.data;
}
