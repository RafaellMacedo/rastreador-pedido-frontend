import { api } from "../api/axios";

import type { CreateOrderRequest } from "../types/createOrder";
import type { Pedido } from "../types/pedido";

export async function getPedidos(): Promise<Pedido[]> {
  const response = await api.get<Pedido[]>("/pedidos");

  return response.data;
}

export async function createPedido(pedido: CreateOrderRequest) {
  const response = await api.post("/pedidos", pedido);

  return response.data;
}

export async function getPedidoById(id: number): Promise<Pedido> {
  const response = await api.get(`/pedidos/${id}`);

  return response.data;
}
