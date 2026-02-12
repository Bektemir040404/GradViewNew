import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './Header.css';
import { Navbar, Nav, Container, Button, Form, FormControl, Dropdown, NavDropdown } from 'react-bootstrap';
import { FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { LoginModal } from '../admin/AuthModals';
import 'bootstrap/dist/css/bootstrap.min.css';
import { useTranslation } from 'react-i18next';
import i18n from '../i18n';

const PAGES = [
  { path: '/', title: { en: 'Home', ru: 'Главная', kg: 'Башкы' }, key: 'home' },
  { path: '/about', title: { en: 'About', ru: 'О нас', kg: 'Биз жөнүндө' }, key: 'about' },
  { path: '/news', title: { en: 'News', ru: 'Новости', kg: 'Жаңылыктар' }, key: 'news' },
  { path: '/students', title: { en: 'Students', ru: 'Студенты', kg: 'Студенттер' }, key: 'students' },
  { path: '/alumni', title: { en: 'Alumni', ru: 'Выпускники', kg: 'Бүтүрүүчүлөр' }, key: 'alumni' },
  { path: '/career', title: { en: 'Career', ru: 'Карьера', kg: 'Кесип' }, key: 'career' },
  { path: '/partners', title: { en: 'Partners', ru: 'Партнеры', kg: 'Өнөктөштөр' }, key: 'partners' },
  { path: '/find-alumni', title: { en: 'Find Alumni', ru: 'Найти выпускников', kg: 'Бүтүрүүчүлөрдү табуу' }, key: 'find-alumni' },
  { path: '/contact', title: { en: 'Contact', ru: 'Контакты', kg: 'Байланыш' }, key: 'contact' },
  { path: '/donate', title: { en: 'Donate', ru: 'Пожертвовать', kg: 'Көмөк көрсөтүү' }, key: 'donate' },
  { path: '/register', title: { en: 'Register', ru: 'Регистрация', kg: 'Каттоо' }, key: 'register' },
  { path: '/success-stories', title: { en: 'Success Stories', ru: 'История успеха', kg: 'Ийгилик тарыхы' }, key: 'success-stories' },
];

const Header = () => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [expanded, setExpanded] = useState(false);
  const { t, i18n: { language } } = useTranslation();
  const navigate = useNavigate();
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    if (savedUser) setUserData(JSON.parse(savedUser));
  }, [showLoginModal]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    sessionStorage.clear();
    setUserData(null);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      const result = PAGES.find(p => p.title[language]?.toLowerCase().includes(searchQuery.toLowerCase()));
      if (result) navigate(result.path);
      setSearchQuery('');
      setExpanded(false);
    }
  };

  const changeLanguage = (lng) => i18n.changeLanguage(lng);

  return (
    <>
      <div className="top-bar">
        <Container className="d-flex justify-content-between align-items-center py-2">
          <div className="d-flex align-items-center b-click">
            <Link to="/" className="brand-logo d-flex align-items-center text-decoration-none">
              <img src="/logo_oshtu.png" alt="Logo" className="brand-img me-2" />
              <div className="brand-text">
                <span>{t("university_line1")}</span>
                <span>{t("university_line2")}</span>
              </div>
            </Link>

            <Button as={Link} to="/donate" variant="danger" size="sm" className="rounded-pill px-3 py-1 fw-semibold donate-btn ms-3 d-none d-lg-block">
              {t("support_association")}
            </Button>
          </div>

          <div className="icon-group d-flex align-items-center gap-2">
            {/* Поиск: только Desktop (d-lg-block) */}
            <div className="search-container position-relative d-none d-lg-block">
              <Form onSubmit={handleSearch} className="d-flex">
                <FormControl
                  type="search"
                  placeholder={t("search")}
                  className="me-2 search-input"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </Form>
            </div>

            {/* Авторизация: только Desktop (d-lg-flex) */}
            {!userData && (
              <div className="auth-desktop-links d-none d-lg-flex align-items-center gap-2">
                <Nav.Link onClick={() => setShowLoginModal(true)} className="p-0" style={{color: '#006186', fontWeight: '500'}}>
                  {t("login")}
                </Nav.Link>
                <span style={{color: '#006186'}}>|</span>
                <Nav.Link as={Link} to="/register" className="p-0" style={{color: '#006186', fontWeight: '500'}}>
                  {t("register")}
                </Nav.Link>
              </div>
            )}

            {userData && (
              <NavDropdown
                title={<div className="profile-icon-wrapper"><FaUserCircle size={24} /></div>}
                id="user-nav-dropdown"
                className="user-menu-dropdown no-caret"
                align="end"
              >
                <NavDropdown.Item disabled><strong>{userData?.fio}</strong></NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={Link} to={userData.role === 'admin' ? "/admin" : "/profile"}>
                  {userData.role === 'admin' ? 'Админ-панель' : 'Мой профиль'}
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item onClick={handleLogout} className="text-danger">
                  <FaSignOutAlt className="me-2" /> {t("logout")}
                </NavDropdown.Item>
              </NavDropdown>
            )}

            <Dropdown className="language-selector">
              <Dropdown.Toggle id="dropdown-language" className="lang-toggle">
                <span className="lang-text">{language.toUpperCase()}</span>
              </Dropdown.Toggle>
              <Dropdown.Menu align="end" className="lang-menu">
                <Dropdown.Item onClick={() => changeLanguage('en')}>🇺🇸 English</Dropdown.Item>
                <Dropdown.Item onClick={() => changeLanguage('ru')}>🇷🇺 Русский</Dropdown.Item>
                <Dropdown.Item onClick={() => changeLanguage('kg')}>🇰🇬 Кыргызча</Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            <Navbar.Toggle
              aria-controls="main-navbar-nav"
              className="ms-2 custom-toggle d-lg-none"
              onClick={() => setExpanded(!expanded)}
            />
          </div>
        </Container>
      </div>

      <Navbar expanded={expanded} expand="lg" variant="dark" className="main-navbar p-0">
        <Container>
          <Navbar.Collapse id="main-navbar-nav">
            <Nav className="mx-auto align-items-center" style={{ textAlign: 'center' }}>
              <Nav.Link as={Link} to="/" onClick={() => setExpanded(false)}>{t("nav_home")}</Nav.Link>
              <Nav.Link as={Link} to="/about" onClick={() => setExpanded(false)}>{t("nav_about")}</Nav.Link>
              <Nav.Link as={Link} to="/news" onClick={() => setExpanded(false)}>{t("nav_news")}</Nav.Link>
              <Nav.Link as={Link} to="/students" onClick={() => setExpanded(false)}>{t("nav_students")}</Nav.Link>
              <Nav.Link as={Link} to="/alumni" onClick={() => setExpanded(false)}>{t("nav_alumni")}</Nav.Link>
              <Nav.Link as={Link} to="/success-stories" onClick={() => setExpanded(false)}>{t("nav_success_stories")}</Nav.Link>
              <Nav.Link as={Link} to="/career" onClick={() => setExpanded(false)}>{t("nav_career")}</Nav.Link>
              <Nav.Link as={Link} to="/partners" onClick={() => setExpanded(false)}>{t("nav_partners")}</Nav.Link>
              <Nav.Link as={Link} to="/find-alumni" onClick={() => setExpanded(false)}>{t("nav_find_alumni")}</Nav.Link>
              <Nav.Link as={Link} to="/contact" onClick={() => setExpanded(false)}>{t("nav_contact")}</Nav.Link>

              {/* Мобильный блок (виден только < d-lg) */}
              <div className="d-lg-none w-100 border-top mt-2 pt-3 pb-3 text-center px-3">
                <Form onSubmit={handleSearch} className="mb-3">
                  <FormControl
                    type="search"
                    placeholder={t("search")}
                    className="rounded-pill search-input"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </Form>
                
                {!userData && (
                  <div className="auth-mobile-links mb-3">
                    <Nav.Link onClick={() => { setShowLoginModal(true); setExpanded(false); }} className="d-inline-block mx-2">{t("login")}</Nav.Link>
                    <Nav.Link as={Link} to="/register" onClick={() => setExpanded(false)} className="d-inline-block mx-2">{t("register")}</Nav.Link>
                  </div>
                )}
                
                <Button as={Link} to="/donate" onClick={() => setExpanded(false)} variant="danger" className="rounded-pill px-4 donate-btn w-100">
                  {t("support_association")}
                </Button>
              </div>
            </Nav>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      <LoginModal show={showLoginModal} onHide={() => setShowLoginModal(false)} />
    </>
  );
};

export default Header;