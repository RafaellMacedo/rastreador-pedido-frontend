import { api } from "../api/axios";

import type { Produto } from "../types/produto";

export async function getProdutos(): Promise<Produto[]> {
  const response = await api.get<Produto[]>("/produtos");

  return response.data;
}
