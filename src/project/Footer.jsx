import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
  Box,
  BottomNavigation,
  BottomNavigationAction,
  Paper,
  Fab,
  useMediaQuery
} from '@mui/material';
import HomeIcon from '@mui/icons-material/Home';
import FeedbackIcon from '@mui/icons-material/Feedback';
import PersonIcon from '@mui/icons-material/Person';
import LoginIcon from '@mui/icons-material/Login';
import LogoutIcon from '@mui/icons-material/Logout';
import AddIcon from '@mui/icons-material/Add';
import { useTheme } from '../context/Context';

const Footer = ({ user, onLogout }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { isDark } = useTheme();
  const [value, setValue] = useState(0);
  const isMobile = useMediaQuery('(max-width: 768px)');

  const handleLogout = () => {
    onLogout();
    navigate('/lab5');
  };

  if (isMobile) {
    // Мобильная версия - нижняя навигация
    return (
      <Paper 
        sx={{ 
          position: 'fixed', 
          bottom: 0, 
          left: 0, 
          right: 0,
          zIndex: 1000,
        }} 
        elevation={3}
      >
        <BottomNavigation
          showLabels
          value={value}
          onChange={(event, newValue) => setValue(newValue)}
          sx={{ 
            backgroundColor: isDark ? '#2c3e50' : '#34495e',
            '& .Mui-selected': {
              color: '#3498db !important'
            }
          }}
        >
          <BottomNavigationAction
            label="Главная"
            icon={<HomeIcon />}
            onClick={() => navigate('/')}
            sx={{ color: 'white' }}
          />
          <BottomNavigationAction
            label="Обратная связь"
            icon={<FeedbackIcon />}
            onClick={() => navigate('/lab5')}
            sx={{ color: 'white' }}
          />
          <BottomNavigationAction
            label={user ? 'Профиль' : 'Войти'}
            icon={user ? <PersonIcon /> : <LoginIcon />}
            onClick={user ? () => navigate('/lab5') : () => navigate('/lab5')}
            sx={{ color: 'white' }}
          />
        </BottomNavigation>
      </Paper>
    );
  }

  // Десктоп версия - обычный футер + плавающая кнопка
  return (
    <>
      <footer style={{
        backgroundColor: isDark ? '#2c3e50' : '#34495e',
        color: 'white',
        padding: '20px',
        textAlign: 'center',
        marginTop: 'auto'
      }}>
        <p>&copy; 2025 СССР_ВП. All rights reserved.</p>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 3, mt: 2 }}>
          <button 
            onClick={() => navigate('/lab5')}
            style={{
              background: 'transparent',
              border: '1px solid white',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
          >
            Обратная связь
          </button>
          <button 
            onClick={user ? handleLogout : () => navigate('/lab5')}
            style={{
              background: 'transparent',
              border: '1px solid white',
              color: 'white',
              padding: '8px 16px',
              borderRadius: '20px',
              cursor: 'pointer'
            }}
          >
            {user ? 'Выйти' : 'Войти'}
          </button>
        </Box>
      </footer>

      {/* Плавающая кнопка для добавления отзыва */}
      {location.pathname === '/lab5' && (
        <Fab
          color="primary"
          sx={{
            position: 'fixed',
            bottom: 32,
            right: 32,
          }}
          onClick={() => navigate('/lab5')}
        >
          <AddIcon />
        </Fab>
      )}
    </>
  );
};

export default Footer;