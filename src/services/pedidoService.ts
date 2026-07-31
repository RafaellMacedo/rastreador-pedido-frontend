import { api } from "./api";

export interface Pedido {
  id: number;
  codigo: string;
  status: string;
}

export async function listarPedidos() {
  const response = await api.get<Pedido[]>("/pedidos");

  return response.data;
}

export async function buscarPedido(id: number) {
  const response = await api.get<Pedido>(`/pedidos/${id}`);

  return response.data;
}
