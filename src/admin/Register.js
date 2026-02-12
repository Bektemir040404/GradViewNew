import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Form, Button, InputGroup } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaUserAlt, FaGraduationCap, FaLock, FaImage, FaSyncAlt } from 'react-icons/fa';
import './Register.css';

const Register = () => {
  const mainColor = '#006186';
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    middleName: '',
    email: '',
    password: '',
    agreeToTerms: false,
    university: 'oshTU',
    direction: '',
    customDirection: '', // Для ручного ввода
    specialty: '',
    customSpecialty: '', // Для ручного ввода
    yearOfAdmission: '',
    yearOfGraduation: '',
    photo: '',
  });

  const [directions, setDirections] = useState([]);
  const [specialties, setSpecialties] = useState([]);
  const [captcha, setCaptcha] = useState('');
  const [userCaptchaInput, setUserCaptchaInput] = useState('');

  useEffect(() => {
    generateCaptcha();
    fetchDirections();
  }, []);

  // Загрузка направлений из БД
  const fetchDirections = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/directions');
      const data = await response.json();
      setDirections(data);
    } catch (err) { console.error('Ошибка загрузки направлений'); }
  };

  // Загрузка специальностей при смене направления
  useEffect(() => {
    const fetchSpecs = async () => {
      if (formData.direction && formData.direction !== 'custom') {
        try {
          const response = await fetch(`http://localhost:5000/api/specialties/${encodeURIComponent(formData.direction)}`);
          const data = await response.json();
          setSpecialties(data);
        } catch (err) { console.error('Ошибка специальностей'); }
      } else {
        setSpecialties([]);
      }
    };
    fetchSpecs();
  }, [formData.direction]);

  const generateCaptcha = () => {
    const randomCode = Math.floor(1000 + Math.random() * 9000).toString();
    setCaptcha(randomCode);
  };

  const handleChange = (e) => {
    const { name, value, type, checked, files } = e.target;

    if (type === 'file' && name === 'photo') {
      const file = files[0];
      if (file) {
        const reader = new FileReader();
        reader.onloadend = () => {
          setFormData(prev => ({ ...prev, photo: reader.result }));
        };
        reader.readAsDataURL(file);
      }
    } else {
      setFormData(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (userCaptchaInput !== captcha) {
      alert("Пожалуйста, введите правильный код с картинки");
      return;
    }

    const isOshTU = formData.university === 'oshTU';
    
    // Определяем финальные значения (из списка или ручной ввод)
    const finalDirection = formData.direction === 'custom' ? formData.customDirection : formData.direction;
    const finalSpecialty = formData.specialty === 'custom' ? formData.customSpecialty : formData.specialty;

    const payload = {
      fio: `${formData.lastName} ${formData.firstName} ${formData.middleName}`.trim(),
      email: formData.email,
      password: formData.password,
      university: isOshTU ? 'ОшТУ' : 'Другой ВУЗ',
      direction: isOshTU ? finalDirection : null,
      specialty: isOshTU ? finalSpecialty : null,
      gradYear: isOshTU ? formData.yearOfGraduation : null,
      profilePic: formData.photo 
    };

    try {
      const response = await fetch('http://localhost:5000/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        window.location.replace('/profile');
      } else {
        alert("Ошибка регистрации: " + data.error);
      }
    } catch (err) {
      alert("Сервер не отвечает!");
    }
  };

  return (
    <div className="register-page bg-white" style={{ marginTop: '10px' }}>
      <Container className="pb-5">
        <Row className="justify-content-center">
          <Col lg={10} xl={8}>
            <Card className="border-0 shadow-lg rounded-4 overflow-hidden">
              <div className="p-4 text-white text-center fw-bold text-uppercase" style={{ backgroundColor: mainColor, letterSpacing: '1px' }}>
                Анкета выпускника ОшТУ
              </div>
              <Card.Body className="p-4 p-md-5 bg-light-subtle">
                <Form onSubmit={handleSubmit}>

                  <h5 className="fw-bold mb-4 d-flex align-items-center" style={{ color: mainColor }}>
                    <FaUserAlt className="me-2" /> Личные данные
                  </h5>
                  <Row className="g-3 mb-4">
                    <Col md={4}><Form.Group><Form.Label className="small fw-bold">Фамилия *</Form.Label><Form.Control name="lastName" className="py-2 border-0 shadow-sm" onChange={handleChange} required /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label className="small fw-bold">Имя *</Form.Label><Form.Control name="firstName" className="py-2 border-0 shadow-sm" onChange={handleChange} required /></Form.Group></Col>
                    <Col md={4}><Form.Group><Form.Label className="small fw-bold">Отчество</Form.Label><Form.Control name="middleName" className="py-2 border-0 shadow-sm" onChange={handleChange} /></Form.Group></Col>
                  </Row>

                  <Row className="g-3 mb-4 border-bottom pb-4">
                    <Col md={6}><Form.Group><Form.Label className="small fw-bold">Email *</Form.Label><Form.Control type="email" name="email" className="py-2 border-0 shadow-sm" onChange={handleChange} required /></Form.Group></Col>
                    <Col md={6}>
                      <Form.Group>
                        <Form.Label className="small fw-bold">Пароль *</Form.Label>
                        <InputGroup className="shadow-sm rounded">
                          <Form.Control type="password" name="password" className="py-2 border-0" onChange={handleChange} required />
                          <InputGroup.Text className="bg-white border-0"><FaLock className="text-muted" /></InputGroup.Text>
                        </InputGroup>
                      </Form.Group>
                    </Col>
                  </Row>

                  <h5 className="fw-bold mb-4 d-flex align-items-center" style={{ color: mainColor }}>
                    <FaGraduationCap className="me-2" /> Образование
                  </h5>
                  <Form.Group className="mb-4 d-flex gap-4 p-3 bg-white rounded shadow-sm">
                    <Form.Check type="radio" label="Выпускник ОшТУ" name="university" value="oshTU" checked={formData.university === 'oshTU'} onChange={handleChange} />
                    <Form.Check type="radio" label="Другой ВУЗ" name="university" value="other" checked={formData.university === 'other'} onChange={handleChange} />
                  </Form.Group>

                  {formData.university === 'oshTU' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                      <Row className="g-3 mb-3">
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label className="small fw-bold">Направление *</Form.Label>
                            <Form.Select name="direction" value={formData.direction} className="py-2 border-0 shadow-sm" onChange={handleChange} required>
                              <option value="">Выберите...</option>
                              {directions.map((d, i) => <option key={i} value={d}>{d}</option>)}
                              <option value="custom" className="text-primary fw-bold">+ Моего направления нет</option>
                            </Form.Select>
                            {formData.direction === 'custom' && (
                              <Form.Control name="customDirection" placeholder="Введите название направления" className="mt-2 border-primary" onChange={handleChange} required />
                            )}
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group>
                            <Form.Label className="small fw-bold">Специальность *</Form.Label>
                            <Form.Select name="specialty" value={formData.specialty} className="py-2 border-0 shadow-sm" onChange={handleChange} disabled={!formData.direction || formData.direction === 'custom'} required={formData.direction !== 'custom'}>
                              <option value="">Выберите...</option>
                              {specialties.map((s, i) => <option key={i} value={s}>{s}</option>)}
                              <option value="custom" className="text-primary fw-bold">+ Моей специальности нет</option>
                            </Form.Select>
                            {(formData.specialty === 'custom' || formData.direction === 'custom') && (
                              <Form.Control name="customSpecialty" placeholder="Введите название специальности" className="mt-2 border-primary" onChange={handleChange} required />
                            )}
                          </Form.Group>
                        </Col>
                      </Row>
                      <Row className="g-3 mb-4">
                        <Col md={6}><Form.Group><Form.Label className="small fw-bold">Год поступления *</Form.Label><Form.Control type="number" name="yearOfAdmission" className="py-2 border-0 shadow-sm" onChange={handleChange} required /></Form.Group></Col>
                        <Col md={6}><Form.Group><Form.Label className="small fw-bold">Год выпуска *</Form.Label><Form.Control type="number" name="yearOfGraduation" className="py-2 border-0 shadow-sm" onChange={handleChange} required /></Form.Group></Col>
                      </Row>
                      <Form.Group className="mb-4">
                        <Form.Label className="small fw-bold"><FaImage className="me-1" /> Фотография (для профиля) *</Form.Label>
                        <Form.Control type="file" name="photo" className="py-2 border-0 shadow-sm bg-white" onChange={handleChange} required />
                      </Form.Group>
                    </motion.div>
                  )}

                  <div className="captcha-section p-4 rounded-4 text-center mb-4" style={{ backgroundColor: '#f0f4f7' }}>
                    <Form.Label className="fw-bold small text-uppercase mb-3">Проверка безопасности</Form.Label>
                    <div className="d-flex justify-content-center align-items-center gap-3 mb-3">
                      <div className="captcha-box">{captcha}</div>
                      <Button variant="link" onClick={generateCaptcha} className="p-0 text-dark"><FaSyncAlt /></Button>
                    </div>
                    <Form.Control placeholder="Введите код выше" className="text-center border-0 py-2 mx-auto shadow-sm" style={{ maxWidth: '200px' }} value={userCaptchaInput} onChange={(e) => setUserCaptchaInput(e.target.value)} required />
                  </div>

                  <Form.Check className="mb-4 small text-muted" type="checkbox" label="Я даю согласие на обработку персональных данных" required />

                  <Button type="submit" className="w-100 py-3 border-0 fw-bold shadow" style={{ backgroundColor: mainColor }}>ЗАРЕГИСТРИРОВАТЬСЯ</Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Register;

