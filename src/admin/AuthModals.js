import React, { useState, useEffect } from 'react';
import { Modal, Form, Button, InputGroup } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock, FaShieldAlt } from 'react-icons/fa';

export const LoginModal = ({ show, onHide, onSwitchToForgotPassword }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [captcha, setCaptcha] = useState('');
  const [userCaptchaInput, setUserCaptchaInput] = useState('');
  const navigate = useNavigate();
  
  // Твой основной зеленый цвет
  const mainColor = '#006186';

  useEffect(() => {
    if (show) generateCaptcha();
  }, [show]);

  const generateCaptcha = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000).toString();
    setCaptcha(randomCode);
    setUserCaptchaInput('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // 1. Проверка капчи перед отправкой на сервер
    if (userCaptchaInput !== captcha) {
      alert("Неверный код с картинки!");
      generateCaptcha();
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // 2. Сохраняем данные авторизации
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        sessionStorage.setItem('token', data.token); 

        onHide();
        
        // 3. Редирект в зависимости от роли (админ или студент)
        if (data.user.role === 'admin') {
          window.location.href = '/admin';
        } else {
          window.location.href = '/profile';
        }
      } else {
        alert(data.error || "Ошибка входа");
      }
    } catch (err) {
      alert("Сервер не отвечает. Проверьте подключение.");
    }
  };

  return (
    <Modal show={show} onHide={onHide} centered contentClassName="border-0 shadow-lg" style={{ borderRadius: '15px' }}>
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold w-100 text-center mt-3" style={{ color: '#333', fontSize: '1.8rem' }}>
          Вход на сайт
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="px-4 pb-5">
        <div className="mx-auto mb-4" style={{ backgroundColor: mainColor, width: '50px', height: '4px', borderRadius: '2px' }}></div>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-3">
            <Form.Label className="small fw-bold text-muted">Ваш E-mail</Form.Label>
            <InputGroup>
              <InputGroup.Text className="bg-light border-end-0"><FaEnvelope className="text-muted" /></InputGroup.Text>
              <Form.Control
                type="email"
                placeholder="example@mail.com"
                className="bg-light border-start-0 shadow-none py-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label className="small fw-bold text-muted">Пароль</Form.Label>
            <InputGroup>
              <InputGroup.Text className="bg-light border-end-0"><FaLock className="text-muted" /></InputGroup.Text>
              <Form.Control
                type="password"
                placeholder="••••••••"
                className="bg-light border-start-0 shadow-none py-2"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Form.Group className="mb-4">
            <Form.Label className="small fw-bold text-muted">Код с картинки *</Form.Label>
            <div className="d-flex gap-2 align-items-center mb-2">
              <div className="captcha-display flex-grow-1 text-center py-2 fw-bold"
                style={{
                  backgroundColor: '#f8f9fa',
                  fontSize: '22px',
                  letterSpacing: '10px',
                  borderRadius: '8px',
                  border: `1px dashed ${mainColor}`,
                  userSelect: 'none',
                  fontFamily: 'monospace',
                  color: mainColor
                }}>
                {captcha}
              </div>
              <Button variant="outline-success" size="sm" onClick={generateCaptcha} style={{ height: '45px', borderColor: mainColor, color: mainColor }}>
                <FaShieldAlt />
              </Button>
            </div>
            <Form.Control
              type="text"
              placeholder="Введите 4 цифры"
              className="bg-light shadow-none text-center py-2"
              value={userCaptchaInput}
              onChange={(e) => setUserCaptchaInput(e.target.value)}
              required
            />
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100 py-2 fw-bold shadow-sm mb-4 border-0"
            style={{ backgroundColor: mainColor }}
          >
            ВОЙТИ В АККАУНТ
          </Button>

          <div className="text-center d-flex flex-column gap-2">
            <Button variant="link" onClick={onSwitchToForgotPassword} className="text-decoration-none small text-muted p-0">
              Забыли пароль?
            </Button>
            <div className="small text-muted mt-2">
              Нет аккаунта?
              <Button variant="link" className="p-0 ps-1 small fw-bold text-decoration-none" style={{ color: mainColor }}
                onClick={() => { onHide(); navigate('/register'); }}>
                Зарегистрироваться
              </Button>
            </div>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};

export const ForgotPasswordModal = ({ show, onHide, onSwitchToLogin }) => {
  const mainColor = '#018636';
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Инструкции по восстановлению отправлены на ' + email);
    onHide();
  };

  return (
    <Modal show={show} onHide={onHide} centered contentClassName="border-0 shadow-lg">
      <Modal.Header closeButton className="border-0 pb-0">
        <Modal.Title className="fw-bold w-100 text-center mt-3" style={{ color: '#333', fontSize: '1.6rem' }}>
          Восстановление
        </Modal.Title>
      </Modal.Header>
      <Modal.Body className="px-4 pb-5">
        <div className="mx-auto mb-4" style={{ backgroundColor: mainColor, width: '50px', height: '4px', borderRadius: '2px' }}></div>
        <p className="text-center text-muted small mb-4">
          Мы отправим временный пароль на вашу почту
        </p>

        <Form onSubmit={handleSubmit}>
          <Form.Group className="mb-4">
            <Form.Label className="small fw-bold text-muted">Ваш E-mail</Form.Label>
            <InputGroup>
              <InputGroup.Text className="bg-light border-end-0"><FaEnvelope className="text-muted" /></InputGroup.Text>
              <Form.Control
                type="email"
                placeholder="example@mail.com"
                className="bg-light border-start-0 shadow-none py-2"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </InputGroup>
          </Form.Group>

          <Button
            variant="primary"
            type="submit"
            className="w-100 py-2 fw-bold shadow-sm mb-4 border-0"
            style={{ backgroundColor: mainColor }}
          >
            ВЫСЛАТЬ ПАРОЛЬ
          </Button>

          <div className="text-center">
            <Button variant="link" onClick={onSwitchToLogin} className="text-decoration-none small fw-bold p-0" style={{ color: mainColor }}>
              Вернуться к входу
            </Button>
          </div>
        </Form>
      </Modal.Body>
    </Modal>
  );
};