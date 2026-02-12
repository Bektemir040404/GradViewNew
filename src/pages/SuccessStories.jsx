import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaGraduationCap, FaUserTie } from 'react-icons/fa';
import './SuccessStories.css';

const SuccessStories = () => {
  const mainColor = '#006186';

  const alumni = [
    {
      name: "Зулушев Курманкул Токторалиевич",
      role: "Генеральный прокурор Кыргызстана (с 2020 г.)",
      desc: "Депутат Жогорку Кенеша КР, Парламентская фракция 'Республика - Ата Журт'. Работал в Комитете ЖК КР по конституционным законам. В 1988-1999 годах работал преподавателем и заместителем декана ОшТУ.",
      grad: "Окончил ОшТУ",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Марипов Улукбек Асамидинович",
      role: "Посол Кыргызстана в Саудовской Аравии, Бахрейне и Египте",
      desc: "Занимает должность посла с 2022 года. Специальный и Полномочный посол. Имеет значительный опыт на высших государственных постах.",
      grad: "Выпуск 2001, специальность «Финансы и кредит»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Нурбаев Абдывахап Мамадрасулович",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Комитет по международным делам, обороне и безопасности.",
      grad: "Выпуск 2013, специальность «Промышленное и гражданское строительство»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Примов Улан Бердибаевич",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Комитет по бюджету и финансам.",
      grad: "Выпуск 2000, финансово-экономический факультет",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Сулайманов Алтынбек Турдубаевич",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Лидер фракции «Бир Бол», Комитет по конституционному законодательству, государственному устройству, судебно-правовым вопросам и Регламенту ЖК КР.",
      grad: "Выпуск 2000, финансово-экономический факультет",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Туманбаева Рада Мураталыевна",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Фракция «Республика — Ата Журт», Комитет по аграрной политике, водным ресурсам, экологии и региональному развитию.",
      grad: "Выпуск 2013, специальность «Экономист»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Нурматов Кубанычбек Советович",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Фракция «Кыргызстан», Комитет по бюджету и финансам.",
      grad: "Выпуск 2009, специальность «Финансы и кредит»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Толонов Данияр Эрмекович",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Фракция «Кыргызстан», Комитет по международным делам, обороне и безопасности.",
      grad: "Специальность «Автомобиль и автомобильное хозяйство»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Алимбеков Нурбек Каарыевич",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Фракция «Кыргызстан», Комитет по транспорту, коммуникациям, архитектуре и строительству.",
      grad: "Выпуск 1997, специальность «Инженер-технолог»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Мурашев Нурбек Мурпазилжанович",
      role: "Депутат Жогорку Кенеша КР",
      desc: "Видный государственный деятель.",
      grad: "Выпуск 1997, специальность «Экономист»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Султанов Акылбек Шакирович",
      role: "Председатель Национального статистического комитета",
      desc: "Бывший депутат Жогорку Кенеша от СДПК.",
      grad: "Выпуск 2009, специальность «Экономика»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Райымбаев Чаткалбай Кенейбаевич",
      role: "Ректор Ошского Кыргызско-Узбекского Университета",
      desc: "Руководитель одного из ведущих вузов региона.",
      grad: "Выпуск 1992, инженерно-педагогический факультет",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Мырзакматов Мелис Жоошбаевич",
      role: "Экс-мэр города Ош",
      desc: "Президент фонда «Народная инициатива», депутат ЖК IV созыва, основатель партии «Единство Наций».",
      grad: "Выпуск 1995, специальность «Менеджер»",
      image: "https://via.placeholder.com/500x500"
    },
    {
      name: "Капаров Талантбек Ташиевич",
      role: "Директор БТУ (Бишкекское троллейбусное управление)",
      desc: "Руководит стратегическим коммунальным предприятием столицы.",
      grad: "Выпуск 2022, специальность «Финансы и кредит»",
      image: "https://via.placeholder.com/500x500"
    }
  ];

  return (
    <div className="alumni-page bg-white">
      {/* HEADER — Без изменений */}
      <section className="news-hero py-5 border-bottom">
        <Container>
          <h1 className="display-4 fw-bold mb-3" style={{ color: '#006186' }}>
            Гордость ОшТУ
          </h1>
          <div className="header-line mb-4" style={{ backgroundColor: mainColor, width: '80px', height: '5px' }}></div>
          <p className="lead text-muted mb-0" style={{ maxWidth: '850px' }}>
            Выпускники нашего университета — это лидеры политики, бизнеса и науки, которые ежедневно строят будущее Кыргызстана.
          </p>
        </Container>
      </section>

      <Container className="py-5">
        <Row className="g-4">
          {alumni.map((person, index) => (
            <Col xs={12} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <Card className="border-0 shadow-sm alumni-full-card overflow-hidden">
                  <Row className="g-0 align-items-center">
                    <Col md={3} className="text-center bg-light d-flex align-items-center justify-content-center p-3">
                      <div className="img-holder rounded-circle overflow-hidden shadow-sm border border-4 border-white">
                        <Card.Img src={person.image} alt={person.name} />
                      </div>
                    </Col>
                    <Col md={9}>
                      <Card.Body className="p-4">
                        <div className="d-flex align-items-center mb-2">
                           <FaUserTie className="me-2 text-muted" />
                           <h4 className="fw-bold mb-0" style={{ color: '#1a365d' }}>{person.name}</h4>
                        </div>
                        <p className="fw-bold mb-3" style={{ color: mainColor }}>{person.role}</p>
                        <Card.Text className="text-muted mb-3 border-start ps-3 py-1">
                          {person.desc}
                        </Card.Text>
                        <div className="d-flex align-items-center text-dark small fw-bold mt-auto">
                          <FaGraduationCap className="me-2" style={{ color: mainColor }} size={20} />
                          {person.grad}
                        </div>
                      </Card.Body>
                    </Col>
                  </Row>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default SuccessStories;