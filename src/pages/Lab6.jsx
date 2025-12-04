import React from 'react';
import { useLocation } from 'react-router-dom';
import Container from '../project/Container';

const Lab6 = () => {
  const [notification, setNotification] = React.useState('');
  const location = useLocation();

  React.useEffect(() => {
    setNotification('Переключились на Лаб 6');
    const timer = setTimeout(() => setNotification(''), 2000);
    return () => clearTimeout(timer);
  }, [location.pathname]);

  return (
    <div>
      {notification && <div className="page-notification">{notification}</div>}
      
      <Container>
        <h2>Лабораторная 6: REST API</h2>
        
        <div className="card" style={{marginBottom: '40px', background: '#435f7aff'}}>
          <h3>HTTP запросы реализованные в проекте:</h3>
          
          <p><strong>GET</strong> - получение списка отзывов с сервера</p>
          <p><strong>POST</strong> - авторизация пользователя</p>
          <p><strong>POST</strong> - регистрация нового пользователя</p>
          <p><strong>POST</strong> - добавление нового отзыва</p>
          <p><strong>DELETE</strong> - удаление отзыва по ID</p>
          <p><strong>PUT</strong> - обновление данных пользователя</p>
        </div>

        <div className="card" style={{background: '#435f7aff'}}>
          <h3>Изменение пароля (PUT запрос)</h3>
          <UsernameChangeForm />
        </div>
      </Container>
    </div>
  );
};

const UsernameChangeForm = () => {
  const [newUsername, setNewUsername] = React.useState('');
  const [message, setMessage] = React.useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const user = JSON.parse(localStorage.getItem('user'));
    const token = localStorage.getItem('token');
    
    if (!user || !token) {
      setMessage('Сначала авторизуйтесь в Lab5');
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/api/users/${user.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          username: newUsername
        })
      });

      if (response.ok) {
        const updatedUser = await response.json();
        // Обновляем пользователя в localStorage
        localStorage.setItem('user', JSON.stringify(updatedUser));
        setMessage(`✅ Имя изменено на: ${updatedUser.username}`);
        setNewUsername('');
      } else {
        setMessage('❌ Ошибка при изменении имени');
      }
    } catch (error) {
      setMessage('❌ Ошибка сети');
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{marginTop: '10px'}}>
      <input
        type="text"
        placeholder="Новое имя пользователя"
        value={newUsername}
        onChange={(e) => setNewUsername(e.target.value)}
        style={{margin: '5px', padding: '8px', width: '100%', maxWidth: '300px'}}
      />
      <button type="submit" style={{
        margin: '5px', 
        padding: '10px 20px', 
        background: '#3498db', 
        color: 'white', 
        border: 'none', 
        borderRadius: '5px'
      }}>
        Сменить имя (PUT)
      </button>
      {message && <p style={{margin: '5px'}}>{message}</p>}
    </form>
  );
};

export default Lab6;