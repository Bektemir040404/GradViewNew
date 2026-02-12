import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { FaHandshake, FaLink, FaEnvelope, FaGlobe } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import './Partners.css';

const Partners = () => {
  const mainColor = '#006186';

  const topPartners = [
    {
      name: "Газпром Кыргызстан",
      desc: "Крупнейшее предприятие, обеспечивающее бесперебойную поставку природного газа в республику. Активно инвестирует в газификацию регионов и социальную инфраструктуру.",
      link: "https://gazprom.kg"
    },
    {
      name: "ОАО «НЭСК»",
      desc: "Национальная энергетическая сеть, управляющая всеми высоковольтными линиями страны. Является гарантом энергетической независимости и стабильности энергосистемы КР.",
      link: "https://nesk.kg"
    },
    {
      name: "ОАО «Электрические станции»",
      desc: "Главная генерирующая компания, производящая 98% всей электроэнергии в Кыргызстане. В её состав входят крупнейшие ГЭС и ТЭЦ страны.",
      link: "http://www.energo-es.kg"
    },
    {
      name: "ОАО «Кыргызнефтегаз»",
      desc: "Единственное государственное нефтегазодобывающее предприятие, ведущее разработку месторождений на юге страны. Занимается полным циклом: от разведки до переработки.",
      link: "https://kng.kg"
    },
    {
      name: "ОАО «Международный аэропорт Манас»",
      desc: "Главный авиационный хаб страны, включающий в себя Ошский филиал. Обеспечивает международные стандарты безопасности полетов и логистические услуги.",
      link: "http://www.airport.kg"
    },
    {
      name: "ОсОО «Кыргыз Унаа Курулуш»",
      desc: "Первый в стране современный машиностроительный завод по производству лифтов и электромобилей. Является лидером индустриального возрождения Кыргызстана.",
      link: "http://kyrgyzuna.kg"
    },
    {
      name: "Beeline Кыргызстан",
      desc: "Один из крупнейших мобильных операторов, внедряющий цифровые сервисы и 4G/5G технологии. Активно поддерживает молодежные IT-инициативы и стартапы.",
      link: "https://beeline.kg"
    },
    {
      name: "Технопарк Бишкек",
      desc: "Инновационная площадка для развития высокотехнологичных компаний и креативной индустрии. Предоставляет инфраструктуру для масштабирования местного IT-бизнеса.",
      link: "https://techpark.kg"
    },
    {
      name: "МЧС КР (Ошское управление)",
      desc: "Государственная структура, обеспечивающая защиту населения от стихийных бедствий. Является ключевой базой для практики студентов технических направлений.",
      link: "https://mchs.gov.kg"
    },
    {
      name: "ОАО «Жалалабат Электро»",
      desc: "Региональный оператор, обеспечивающий распределение электроэнергии по всей Джалал-Абадской области. Управляет разветвленной сетью подстанций и ЛЭП.",
      link: "https://jpes.nesk.kg"
    },
    {
      name: "ОАО «Ошэлектро»",
      desc: "Ведущая энергораспределительная компания южного региона Кыргызстана. Занимается эксплуатацией электрических сетей и обслуживанием абонентов города Ош.",
      link: "https://oshpes.nesk.kg"
    },
    {
      name: "Ош шаардык Архитектурасы",
      desc: "Муниципальный орган, ответственный за градостроительный облик и планирование города Ош. Курирует архитектурные проекты и развитие городской среды.",
      link: "https://osh.gov.kg"
    },
    {
      name: "ОМП «Теплоснабжение»",
      desc: "Городское предприятие, обеспечивающее жилые массивы и социальные объекты Оша тепловой энергией. Занимается модернизацией котельных и теплосетей.",
      link: "https://osh.gov.kg"
    },
    {
      name: "ОМП «Ошсвет»",
      desc: "Специализированное предприятие по обслуживанию систем уличного освещения города. Внедряет энергосберегающие технологии в муниципальную инфраструктуру.",
      link: "https://osh.gov.kg"
    },
    {
      name: "ОГМАП (Автотранспортное предприятие)",
      desc: "Обеспечивает работу общественного транспорта и логистику муниципальных перевозок в Оше. Является крупным работодателем для инженеров-механиков.",
      link: "https://osh.gov.kg"
    },
    {
      name: "ЗАО «АККА»",
      desc: "Крупный топливозаправочный комплекс, работающий на базе международного аэропорта. Обеспечивает высококачественным авиатопливом международные рейсы.",
      link: "https://www.osoo.kg/inn/02102199710046/"
    },
    {
      name: "ОсОО «Сапат-Про»",
      desc: "Современное производственное предприятие, специализирующееся на выпуске промышленной продукции. Партнер ОшТУ в сфере технологических инноваций.",
      link: "https://www.osoo.kg/inn/00508201010137/"
    },
    {
      name: "Кыргыз Петролеум Компани",
      desc: "Ведущий производитель нефтепродуктов (бензин, дизель, мазут) на юге страны. Обладает мощной технологической базой для переработки сырой нефти.",
      link: "https://kpc.kg"
    },
  ];

  return (
    <div className="partners-page bg-white">
      {/* HEADER SECTION */}
      <section className="news-hero py-5 border-bottom">
        <Container>
          <h1 className="display-4 fw-bold  mb-3 " style={{ color: mainColor }}>
            Партнеры
          </h1>
          <div className="header-line mb-4" style={{ backgroundColor: mainColor, width: '80px', height: '5px' }}></div>
          <p className="lead text-muted mb-0" style={{ maxWidth: '850px' }}>
            Ассоциация выпускников ОшТУ реализует свои проекты благодаря поддержке меценатов
            и корпоративных партнёров. Мы создаем мост между образованием и реальным бизнесом.
          </p>
        </Container>
      </section>

      <Container className="py-5">
        {/* СТАНЬТЕ ПАРТНЕРОМ */}
        <Row className="mb-5">
          <Col>
            <Card className="border-0 shadow-sm rounded-4 overflow-hidden">
              <Row className="g-0">
                <Col md={1} className="d-none d-md-flex align-items-center justify-content-center" style={{ backgroundColor: mainColor }}>
                  <FaHandshake color="white" size={40} />
                </Col>
                <Col md={11} className="p-4 p-lg-5 bg-light-subtle">
                  <h3 className="fw-bold mb-3" style={{ color: '#1a365d' }}>Присоединяйтесь к сообществу</h3>
                  <p className="fs-5 text-secondary">
                    Мы приглашаем вашу компанию стать частью истории успеха ОшТУ. Поддержите таланты и получите доступ к кадровому резерву университета.
                  </p>
                  <div className="d-flex flex-wrap gap-3 mt-4">
                    <Button
                      as={Link}
                      to="/contact"
                      className="fw-bold px-4 py-2 border-0"
                      style={{ backgroundColor: mainColor }}
                    >
                      <FaEnvelope className="me-2" /> Написать нам
                    </Button>
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>

        {/* СЕТКА ПАРТНЕРОВ */}
        <h2 className="fw-bold mb-4 d-flex align-items-center">
          Наши партнеры <div className="ms-3 flex-grow-1 border-bottom opacity-10"></div>
        </h2>

        <Row className="g-4">
          {topPartners.map((partner, index) => (
            <Col key={index} lg={4} md={6}>
              <motion.div
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className="h-100"
              >
                <Card className="h-100 border-0 shadow-sm rounded-4 p-4 partner-card">
                  <div className="d-flex align-items-center mb-3">
                    <div className="partner-icon-placeholder me-3">
                      <FaGlobe style={{ color: mainColor, opacity: 0.5 }} />
                    </div>
                    <h5 className="fw-bold mb-0" style={{ color: '#1a365d', fontSize: '1.1rem' }}>
                      {partner.name}
                    </h5>
                  </div>
                  <Card.Text className="small text-muted flex-grow-1">
                    {partner.desc}
                  </Card.Text>
                  <div className="mt-3 pt-3 border-top d-flex justify-content-between align-items-center">
                    <span className="small fw-bold text-uppercase" style={{ color: mainColor, fontSize: '0.7rem', letterSpacing: '1px' }}>
                      Официальный партнер
                    </span>
                    <a href={partner.link} target="_blank" rel="noopener noreferrer" className="text-muted">
                      <FaLink size={14} style={{ cursor: 'pointer' }} />
                    </a>
                  </div>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Partners;