import { useEffect, useState } from "react";

import {
  Alert,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";

import { getPedidos } from "../../services/pedidoService";
import type { Pedido } from "../../types/pedido";

function Orders() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
    <div>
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
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}

export default Orders;
