import { useEffect, useState } from "react";

import { Grid, Typography } from "@mui/material";

import StatCard from "../../components/StatCard";
import { getPedidos } from "../../services/pedidoService";
import type { Pedido } from "../../types/pedido";

function Dashboard() {
  const [pedidos, setPedidos] = useState<Pedido[]>([]);

  useEffect(() => {
    async function loadPedidos() {
      const data = await getPedidos();

      setPedidos(data);
    }

    loadPedidos();
  }, []);

  const total = pedidos.length;

  const recebidos = pedidos.filter(
    (pedido) => pedido.status === "RECEBIDO",
  ).length;

  const emPreparacao = pedidos.filter(
    (pedido) => pedido.status === "EM_PREPARO",
  ).length;

  const enviados = pedidos.filter(
    (pedido) => pedido.status === "ENVIADO",
  ).length;

  return (
    <>
      <Typography variant="h4" mb={3}>
        Dashboard
      </Typography>

      <Grid container spacing={3}>
        <Grid item xs={12} md={3}>
          <StatCard title="Total de pedidos" value={total} />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard title="Recebidos" value={recebidos} />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard title="Em preparação" value={emPreparacao} />
        </Grid>

        <Grid item xs={12} md={3}>
          <StatCard title="Enviados" value={enviados} />
        </Grid>
      </Grid>
    </>
  );
}

export default Dashboard;
