import React from 'react';
import { Container, Form, Button, Card, Row, Col } from 'react-bootstrap';
import { FaUserGraduate, FaArrowLeft, FaLightbulb } from 'react-icons/fa';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const FindMentor = () => {
  const navigate = useNavigate();
  const mainColor = '#006186';

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Запрос принят! Мы подберем подходящего ментора и свяжемся с вами.");
    navigate('/students');
  };

  return (
    <div className="bg-light min-vh-100 pb-5">
      <div className="bg-white border-bottom py-3 mb-5 sticky-top shadow-sm">
        
      </div>

      <Container>
        <Row className="justify-content-center">
          <Col lg={7} md={9}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
                {/* Синяя полоса сверху — стиль Менти */}
                <div style={{ height: '6px', backgroundColor: mainColor }}></div>
                
                <Card.Body className="p-4 p-md-5">
                  <div className="text-center mb-5">
                    <div className="bg-primary bg-opacity-10 d-inline-block p-4 rounded-circle mb-3" style={{ color: mainColor }}>
                      <FaUserGraduate size={45} />
                    </div>
                    <h2 className="fw-bold">Найти наставника</h2>
                    <p className="text-muted small mx-auto" style={{ maxWidth: '450px' }}>
                      Заполните анкету, чтобы мы могли подобрать выпускника, чей опыт будет максимально полезен для ваших целей.
                    </p>
                  </div>

                  <Form onSubmit={handleSubmit}>
                    <Row className="g-3 mb-4">
                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted text-uppercase">ФИО полностью</Form.Label>
                          <Form.Control 
                            type="text" 
                            placeholder="Напр: Асанов Асан" 
                            className="bg-light border-0 py-2 px-3 rounded-3"
                            required 
                          />
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted text-uppercase">Факультет и курс</Form.Label>
                          <Form.Control 
                            type="text" 
                            placeholder="Напр: Энергетический, 3 курс" 
                            className="bg-light border-0 py-2 px-3 rounded-3"
                            required 
                          />
                        </Form.Group>
                      </Col>

                      <Col md={12}>
                        <Form.Group>
                          <Form.Label className="small fw-bold text-muted text-uppercase">Ваши цели и задачи</Form.Label>
                          <Form.Control 
                            as="textarea" 
                            rows={4} 
                            placeholder="Опишите, над чем сейчас работаете или в какой сфере хотите развиваться..." 
                            className="bg-light border-0 py-2 px-3 rounded-3"
                            required 
                          />
                        </Form.Group>
                      </Col>

                    </Row>

                    {/* Подсказка как в Контактах */}
                    <div className="bg-light p-3 rounded-4 mb-4 border-start border-4 shadow-xs" style={{ borderColor: mainColor }}>
                      <div className="d-flex align-items-center">
                        <FaLightbulb className="me-2" style={{ color: mainColor }} />
                        <span className="small text-muted">
                          Чем подробнее вы опишете задачу, тем быстрее мы найдем эксперта.
                        </span>
                      </div>
                    </div>

                    <Button 
                      type="submit" 
                      className="w-100 rounded-pill py-3 fw-bold shadow-sm border-0"
                      style={{ backgroundColor: mainColor }}
                    >
                      Отправить запрос
                    </Button>
                  </Form>
                </Card.Body>
              </Card>
            </motion.div>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default FindMentor;