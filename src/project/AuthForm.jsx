import React from 'react';
import { useForm } from 'react-hook-form';
import { useCallback } from 'react';
import './AuthForm.css';
import { api } from '../API/API';

const AuthForm = ({ onToggleForm, isLogin = true, onLoginSuccess }) => {
  const { 
    register, 
    handleSubmit, 
    formState: { errors },
    setError 
  } = useForm();

  const onSubmit = useCallback(async (data) => {
    try {
      let result;
      
      if (isLogin) {
        result = await api.login(data);
      } else {
        result = await api.register(data);
      }
      
      if (result.token) {
        localStorage.setItem('token', result.token);
        onLoginSuccess(result.user);
      }
    } catch (error) {
      setError('password', { 
        type: 'manual', 
        message: 'Ошибка авторизации' 
      });
    }
  }, [isLogin, setError, onLoginSuccess]);

  return (
    <div className="auth-form">
      <h2>{isLogin ? 'Авторизация' : 'Регистрация'}</h2>
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="email"
            {...register('email', {
              required: 'Email обязателен'
            })}
          />
          {errors.email && <span className="error">{errors.email.message}</span>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Пароль</label>
          <input
            id="password"
            type="password"
            {...register('password', {
              required: 'Пароль обязателен',
              minLength: {
                value: 4,
                message: 'Пароль должен быть минимум 4 символа'
              }
            })}
          />
          {errors.password && <span className="error">{errors.password.message}</span>}
        </div>

        {!isLogin && (
          <div className="form-group">
            <label htmlFor="username">Имя пользователя</label>
            <input
              id="username"
              type="text"
              {...register('username', {
                required: 'Имя пользователя обязательно'
              })}
            />
            {errors.username && <span className="error">{errors.username.message}</span>}
          </div>
        )}

        <button type="submit" className="submit-btn">
          {isLogin ? 'Войти' : 'Зарегистрироваться'}
        </button>
      </form>

      <div className="form-toggle">
        <button type="button" onClick={onToggleForm} className="toggle-btn">
          {isLogin ? 'Нет аккаунта? Зарегистрироваться' : 'Есть аккаунт? Войти'}
        </button>
      </div>
    </div>
  );
};

export default AuthForm;