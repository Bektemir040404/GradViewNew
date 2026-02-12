import React from 'react';
import { Container, Row, Col, Card, Button } from 'react-bootstrap';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaCalendarAlt, FaArrowRight, FaRegClock } from 'react-icons/fa';
import { useTranslation } from 'react-i18next';
import './News.css';

const News = () => {
  const { t } = useTranslation();

  // Данные остаются в коде, но тексты берем из t()
  const newsData = [
    { id: 0, image: 'https://overclockers.ru/st/c/650/400/legacy/blog/429624/541088_O.jpg', link: '/news/1' },
    { id: 1, image: 'https://gornovosti.ru/media/cache/94/8e/948e602bf8c1ea694cc4bb6adbf99fa5.webp', link: '/news/2' },
    { id: 2, image: 'https://avatars.mds.yandex.net/get-altay/14272474/2a000001951f3f38e36ec18f6d378c343bbb/L_height', link: '/news/3' },
    { id: 3, image: 'https://vt.chuvsu.ru/uploads/posts/2020-11/1606209109_1606209161298.png', link: '/news/4' },
    { id: 4, image: 'https://oshtu.kg/wp-content/uploads/2022/09/img15.jpg', link: '/news/5' },
    { id: 5, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSewSBfbSB4IWjmMLl1Ps6TUn9VhtauxuLGiQ&s', link: '/news/6' },
    { id: 6, image: 'https://cryptonews.net/upload/article/detail/10b/10b87f7d9e1bd39e88bd595377744842.png', link: '/news/7' },
    { id: 7, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ6zefHK-xeI7wYB5ZhQxp9m6hN20LYjEjitw&s', link: '/news/8' },
  ];

  return (
    <div className="news-page bg-light-subtle">
      {/* HERO SECTION */}
      <section className="news-hero py-5">
        <Container>
          <Row>
            <Col lg={8}>
              <h1 className="display-4 fw-bold  mb-3" style={{ color: '#006186' }}>
                {t('news_title')}
              </h1>
              <div className="header-line mb-4" style={{ color: '#006186' }}></div>
              <p className="lead text-muted">
                {t('news_subtitle')}
              </p>
            </Col>
          </Row>
        </Container>
      </section>

      {/* NEWS GRID */}
      <Container className="py-5">
        <Row className="g-4">
          {newsData.map((news, index) => (
            <Col key={news.id} md={6} lg={4}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="news-card h-100 border-0 shadow-sm">
                  <div className="card-img-wrapper">
                    <Card.Img
                      variant="top"
                      src={news.image}
                      className="news-img"
                    />
                    <div className="date-badge">
                      <FaCalendarAlt className="me-1" /> {t(`news_${news.id}_date`)}
                    </div>
                  </div>
                  <Card.Body className="p-4 d-flex flex-column">
                    <h5 className="news-card-title mb-3">
                      {t(`news_${news.id}_title`)}
                    </h5>
                    <p className="news-card-desc text-muted flex-grow-1">
                      {t(`news_${news.id}_desc`)}
                    </p>
                    <div className="pt-3 border-top mt-3 d-flex justify-content-between align-items-center">
                      <Button
                        variant="link"
                        as={Link}
                        to={news.link}
                        className="p-0 text-primary text-decoration-none fw-bold news-btn"
                      >
                        {t('news_read_more')} <FaArrowRight className="ms-2 arrow-icon" />
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </motion.div>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default News;