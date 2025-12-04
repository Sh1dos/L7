import React from 'react';
import { Container, Typography, Box } from '@mui/material';
import { useTheme } from '../context/Context';

const Home = () => {
  const { isDark } = useTheme();
  
  return (
    <Container maxWidth="md">
      <Box sx={{ mt: 4, p: 3, bgcolor: isDark ? 'grey.900' : 'grey.100', borderRadius: 2 }}>
        <Typography variant="h3" gutterBottom>
          Главная страница
        </Typography>
        <Typography variant="body1">
          Добро пожаловать в приложение лабораторных работ по веб-разработке.
        </Typography>
      </Box>
    </Container>
  );
};

export default Home;