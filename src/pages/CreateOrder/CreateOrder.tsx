import { useState } from "react";

import {
  Button,
  List,
  ListItem,
  ListItemText,
  MenuItem,
  Paper,
  TextField,
  Typography,
} from "@mui/material";

import { createPedido } from "../../services/pedidoService";

import { useEffect } from "react";

import { getProdutos } from "../../services/produtoService";

import type { Produto } from "../../types/produto";

import type { OrderItem } from "../../types/orderItem";

function CreateOrder() {
  const [logradouro, setLogradouro] = useState("");
  const [numero, setNumero] = useState("");
  const [bairro, setBairro] = useState("");
  const [cidade, setCidade] = useState("");
  const [estado, setEstado] = useState("");
  const [cep, setCep] = useState("");

  const [produtos, setProdutos] = useState<Produto[]>([]);

  const [produtoId, setProdutoId] = useState("");
  const [quantidade, setQuantidade] = useState("");

  const [itens, setItens] = useState<OrderItem[]>([]);

  useEffect(() => {
    async function loadProdutos() {
      const data = await getProdutos();

      setProdutos(data);
    }

    loadProdutos();
  }, []);

  function adicionarItem() {
    if (!produtoId || !quantidade) {
      return;
    }

    const novoItem: OrderItem = {
      produtoId: Number(produtoId),
      quantidade: Number(quantidade),
    };

    setItens([...itens, novoItem]);

    setProdutoId("");
    setQuantidade("");
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    if (itens.length === 0) {
      alert("Adicione pelo menos um produto.");
      return;
    }

    await createPedido({
      enderecoEntrega: {
        logradouro,
        numero,
        bairro,
        cidade,
        estado,
        cep,
      },

      itens,
    });

    alert("Pedido criado com sucesso!");
  }

  return (
    <Paper sx={{ padding: 4 }}>
      <Typography variant="h4" mb={3}>
        Criar Pedido
      </Typography>

      <form onSubmit={handleSubmit}>
        <Typography mt={3}>Endereço de entrega</Typography>

        <TextField
          label="Logradouro"
          fullWidth
          margin="normal"
          value={logradouro}
          onChange={(e) => setLogradouro(e.target.value)}
        />

        <TextField
          label="Número"
          fullWidth
          margin="normal"
          value={numero}
          onChange={(e) => setNumero(e.target.value)}
        />

        <TextField
          label="Bairro"
          fullWidth
          margin="normal"
          value={bairro}
          onChange={(e) => setBairro(e.target.value)}
        />

        <TextField
          label="Cidade"
          fullWidth
          margin="normal"
          value={cidade}
          onChange={(e) => setCidade(e.target.value)}
        />

        <TextField
          label="Estado"
          fullWidth
          margin="normal"
          value={estado}
          onChange={(e) => setEstado(e.target.value)}
        />

        <TextField
          label="CEP"
          fullWidth
          margin="normal"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
        />

        <Typography mt={3}>Item</Typography>

        <TextField
          select
          label="Produto"
          fullWidth
          margin="normal"
          value={produtoId}
          onChange={(e) => setProdutoId(e.target.value)}
        >
          {produtos.map((produto) => (
            <MenuItem key={produto.id} value={produto.id}>
              {produto.nome} - R$ {produto.preco.toFixed(2)}
            </MenuItem>
          ))}
        </TextField>

        <TextField
          label="Quantidade"
          type="number"
          fullWidth
          margin="normal"
          value={quantidade}
          onChange={(e) => setQuantidade(e.target.value)}
        />

        <Button type="button" variant="outlined" onClick={adicionarItem}>
          Adicionar produto
        </Button>

        <List>
          {itens.map((item, index) => {
            const produto = produtos.find((p) => p.id === item.produtoId);

            return (
              <ListItem key={index}>
                <ListItemText
                  primary={produto?.nome}
                  secondary={`Quantidade: ${item.quantidade}`}
                />
              </ListItem>
            );
          })}
        </List>

        <Button type="submit" variant="contained" sx={{ mt: 3 }}>
          Criar Pedido
        </Button>
      </form>
    </Paper>
  );
}

export default CreateOrder;
