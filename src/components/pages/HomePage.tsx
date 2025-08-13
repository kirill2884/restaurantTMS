'use client';

import React from "react";
import { useRouter } from "next/navigation";  // импортируем хук роутера
import { Box, Button, Stack, Typography } from "@mui/material";

const HomePage: React.FC = () => {

  const router = useRouter();
  
  const handleBook = () => {
    router.push("/seating");
  };

  const handleAnalytics = () => {
    router.push("/analitics");
  };

  const handleTableAdmin = () => {
    router.push("/seating_admin");;
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      alignItems="center"
      justifyContent="center"
      height="100vh"
      gap={4}
    >
      <Typography variant="h4" fontWeight="bold">
        Restaurant TMS
      </Typography>

      <Stack spacing={2} width="250px">

        <Button variant="contained" size="large" color="primary"  onClick={handleTableAdmin}>
          Раскладка столов
        </Button>

        <Button variant="contained" size="large" color="primary"  onClick={handleBook}>
          Забронировать
        </Button>

        <Button variant="outlined" size="large" color="info" onClick={handleAnalytics}>
          Аналитика
        </Button>
      </Stack>
    </Box>
  );
};

export default HomePage;
