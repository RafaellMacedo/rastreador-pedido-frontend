import { useEffect, useState } from "react";

import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";

import { getPedidoById, getPedidos } from "../../services/pedidoService";
import type { Pedido } from "../../types/pedido";

function Orders() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [pedidoSelecionado, setPedidoSelecionado] = useState<Pedido | null>(
    null,
  );
  const [openModal, setOpenModal] = useState(false);
  const [loadingDetalhe, setLoadingDetalhe] = useState(false);

  async function visualizarPedido(id: number) {
    try {
      setLoadingDetalhe(true);

      const pedido = await getPedidoById(id);

      setPedidoSelecionado(pedido);
      setOpenModal(true);
    } catch {
      setError("Não foi possível carregar os detalhes do pedido.");
    } finally {
      setLoadingDetalhe(false);
    }
  }

  useEffect(() => {
    async function loadPedidos() {
      try {
        const data = await getPedidos();

        setPedidos(data);
      } catch {
        setError("Não foi possível carregar os pedidos.");
      } finally {
        setLoading(false);
      }
    }

    loadPedidos();
  }, []);

  if (loading) {
    return <CircularProgress />;
  }

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "1200px",
      }}
    >
      <Typography variant="h4" mb={3}>
        Pedidos
      </Typography>

      {error && <Alert severity="error">{error}</Alert>}

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Cliente</TableCell>
              <TableCell>Status</TableCell>
              <TableCell>Data criação</TableCell>
              <TableCell>Ações</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {pedidos.map((pedido) => (
              <TableRow key={pedido.id}>
                <TableCell>{pedido.id}</TableCell>

                <TableCell>{pedido.clienteId}</TableCell>

                <TableCell>{pedido.status}</TableCell>

                <TableCell>
                  {new Date(pedido.dataCriacao).toLocaleString()}
                </TableCell>

                <TableCell>
                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => visualizarPedido(pedido.id)}
                  >
                    Visualizar
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>Detalhes do Pedido</DialogTitle>

        <DialogContent>
          {loadingDetalhe && <CircularProgress />}

          {pedidoSelecionado && (
            <>
              <TextField
                label="Cliente"
                value={pedidoSelecionado.clienteId}
                fullWidth
                margin="normal"
                disabled
              />

              <TextField
                label="Status"
                value={pedidoSelecionado.status}
                fullWidth
                margin="normal"
                disabled
              />

              <TextField
                label="Data criação"
                value={new Date(pedidoSelecionado.dataCriacao).toLocaleString()}
                fullWidth
                margin="normal"
                disabled
              />

              <Typography variant="h6" mt={3}>
                Endereço de Entrega
                <br />
                <Grid container spacing={2} mt={1}>
                  <Grid item xs={12}>
                    <TextField
                      label="Logradouro"
                      value={pedidoSelecionado.enderecoEntrega.logradouro}
                      fullWidth
                      disabled
                    />
                  </Grid>

                  <Grid item xs={4}>
                    <TextField
                      label="Número"
                      value={pedidoSelecionado.enderecoEntrega.numero}
                      fullWidth
                      disabled
                    />
                  </Grid>

                  <Grid item xs={8}>
                    <TextField
                      label="Bairro"
                      value={pedidoSelecionado.enderecoEntrega.bairro}
                      fullWidth
                      disabled
                    />
                  </Grid>

                  <Grid item xs={6}>
                    <TextField
                      label="Cidade"
                      value={pedidoSelecionado.enderecoEntrega.cidade}
                      fullWidth
                      disabled
                    />
                  </Grid>

                  <Grid item xs={3}>
                    <TextField
                      label="Estado"
                      value={pedidoSelecionado.enderecoEntrega.estado}
                      fullWidth
                      disabled
                    />
                  </Grid>

                  <Grid item xs={3}>
                    <TextField
                      label="CEP"
                      value={pedidoSelecionado.enderecoEntrega.cep}
                      fullWidth
                      disabled
                    />
                  </Grid>
                </Grid>
              </Typography>

              <TextField
                label="Valor Total"
                value={`R$ ${pedidoSelecionado.total}`}
                fullWidth
                margin="normal"
                disabled
              />

              <Typography variant="h6" mt={3}>
                Itens
              </Typography>

              {pedidoSelecionado.itens?.map((item) => (
                <Paper key={item.id} sx={{ padding: 2, mt: 1 }}>
                  Produto: {item.nome}
                  <br />
                  Quantidade: {item.quantidade}
                  <br />
                  Valor: R$ {item.valor}
                </Paper>
              ))}
            </>
          )}
        </DialogContent>
      </Dialog>
    </Box>
  );
}

export default Orders;
