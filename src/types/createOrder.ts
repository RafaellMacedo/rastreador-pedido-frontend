export interface CreateOrderRequest {
  enderecoEntrega: {
    logradouro: string;
    numero: string;
    bairro: string;
    cidade: string;
    estado: string;
    cep: string;
  };

  itens: {
    produtoId: number;
    quantidade: number;
  }[];
}
