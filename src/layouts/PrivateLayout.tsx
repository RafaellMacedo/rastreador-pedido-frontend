import { Box, Button, Container, Typography } from "@mui/material";
import { Outlet, useNavigate } from "react-router-dom";

import { useAuth } from "../contexts/AuthContext";

function PrivateLayout() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: 2,
          borderBottom: "1px solid #ddd",
        }}
      >
        <Typography variant="h6">Rastreador de Pedidos</Typography>

        <Button variant="outlined" onClick={handleLogout}>
          Sair
        </Button>
      </Box>

      <Container sx={{ mt: 4 }}>
        <Outlet />
      </Container>
    </Box>
  );
}

export default PrivateLayout;
