import React from 'react';
import { useLocation } from 'react-router-dom';
import Container from '../project/Container';

const Lab7 = () => {
  const [notification, setNotification] = React.useState('');
  const location = useLocation();

  React.useEffect(() => {
    setNotification('Переключились на Лаб 7');
    const timer = setTimeout(() => setNotification(''), 2000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div>
      {notification && <div className="page-notification">{notification}</div>}
      
      <Container>
        <div className="card" style={{
          background: '#435f7aff',
          color: 'white',
          padding: '30px'
        }}>
          <h2 style={{ textAlign: 'center' }}>Лабораторная 7: UI Kit + Адаптивность</h2>
          
          <div style={{ textAlign: 'left', marginTop: '20px' }}>
            <p><strong>Выполнено:</strong></p>
            <ul>
              <li>Внедрён Material-UI (MUI)</li>
              <li>Переделан Header с Drawer меню</li>
              <li>Добавлены страницы "Главная" и "О себе"</li>
              <li>Тема перенесена в Header</li>
              <li>Реализован адаптивный Footer</li>
              <li>Полная адаптивность под мобильные устройства</li>
            </ul>
            
            <p style={{ marginTop: '20px', fontStyle: 'italic' }}>
              Приложение получило современный интерфейс с поддержкой всех устройств.
            </p>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default Lab7;