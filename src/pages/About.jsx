import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';
import { useTheme } from '../context/Context';

const About = () => {
  const { isDark } = useTheme();
  
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Paper 
        elevation={3}
        sx={{
          p: 4,
          background: '#636e72',
          color: 'white',
          borderRadius: 3,
          textAlign: 'center'
        }}
      >
        <Typography variant="h4" gutterBottom fontWeight="bold">
          GigaProject
        </Typography>
        <Typography variant="h6" gutterBottom sx={{ mb: 3 }}>
          Платформа для лабораторных работ
        </Typography>
        
        <Typography variant="body1" paragraph>
          Учебный проект, созданный для освоения современных технологий веб-разработки.
          Включает 7 лабораторных работ от основ React до REST API и адаптивного дизайна.
        </Typography>
        
        <Typography variant="body1" paragraph>
          Используемые технологии: React, Redux, Node.js, Material-UI, REST архитектура.
        </Typography>
        
        <Typography variant="body2" sx={{ mt: 3, fontStyle: 'italic' }}>
          Проект демонстрирует полный цикл разработки современного веб-приложения.
        </Typography>
      </Paper>
    </Container>
  );
};

export default About;