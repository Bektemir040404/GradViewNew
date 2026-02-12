import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Button, Form, Image, Nav, Alert } from 'react-bootstrap';
import {
    FaCamera, FaUserCircle, FaCog, FaChalkboardTeacher, FaHeadset, FaUser, FaLock,
    FaChevronRight, FaHandshake, FaUserCheck, FaSearch, FaRocket, FaShieldAlt,
    FaMapMarkerAlt, FaPhone, FaEnvelope, FaDirections
} from 'react-icons/fa';
import { Link } from "react-router-dom";

const Profile = () => {
    // Состояние для переключения вкладок
    const [activeTab, setActiveTab] = useState('profile');
    // Внутреннее состояние для "Мои настройки"
    const [settingsView, setSettingsView] = useState('main');

    const [user, setUser] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({});
    const mainColor = '#006186';

    // Состояния для смены пароля
    const [passwordData, setPasswordData] = useState({ oldPassword: '', newPassword: '', confirmPassword: '' });

    // Состояния для админа
    const [verificationCode] = useState(Math.floor(1000 + Math.random() * 9000));

    const [directions, setDirections] = useState([]);
    const [specialties, setSpecialties] = useState([]);

    useEffect(() => {
        fetchProfile();
        fetchDirections();
    }, []);

    const fetchDirections = async () => {
        try {
            const res = await fetch('http://localhost:5000/api/directions');
            const data = await res.json();
            setDirections(data);
        } catch (err) {
            console.error("Ошибка загрузки направлений", err);
        }
    };

    useEffect(() => {
        if (formData.direction) {
            fetch(`http://localhost:5000/api/specialties/${encodeURIComponent(formData.direction)}`)
                .then(res => res.json())
                .then(data => setSpecialties(data))
                .catch(err => console.error("Ошибка загрузки специальностей", err));
        } else {
            setSpecialties([]);
        }
    }, [formData.direction]);

    const fetchProfile = async () => {
        const token = localStorage.getItem('token');
        try {
            const res = await fetch('http://localhost:5000/api/auth/me', {
                headers: { 'Authorization': `Bearer ${token}` }
            });
            const data = await res.json();
            const mappedData = {
                ...data,
                gradYear: data.graduation_year || data.edu_grad_year || '',
                profilePic: data.profile_pic || ''
            };
            setUser(mappedData);
            setFormData(mappedData);
        } catch (err) {
            console.error("Ошибка загрузки профиля", err);
        }
    };

    const isOshTU = user?.university === 'ОшТУ';

    const handlePhotoChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setFormData({ ...formData, profilePic: reader.result });
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        const token = localStorage.getItem('token');
        const updatePayload = {
            fio: formData.fio,
            email: formData.email,
            university: formData.university,
            direction: formData.direction,
            specialty: formData.specialty,
            gradYear: formData.gradYear,
            profilePic: formData.profilePic
        };
        const res = await fetch('http://localhost:5000/api/auth/update', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify(updatePayload)
        });
        if (res.ok) {
            setUser(formData);
            setIsEditing(false);
            alert("Профиль обновлен!");
        }
    };

    const handlePasswordChange = async (e) => {
        e.preventDefault();
        if (passwordData.newPassword !== passwordData.confirmPassword) {
            alert("Пароли не совпадают!");
            return;
        }
        const token = localStorage.getItem('token');
        try {
            const res = await fetch('http://localhost:5000/api/auth/change-password', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    oldPassword: passwordData.oldPassword,
                    newPassword: passwordData.newPassword
                })
            });
            if (res.ok) {
                alert("Пароль успешно изменен!");
                setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
                setSettingsView('main');
            } else {
                const error = await res.json();
                alert(error.message || "Ошибка при смене пароля");
            }
        } catch (err) {
            alert("Ошибка сервера");
        }
    };

    const handleRemovePhoto = async () => {
        if (window.confirm("Удалить фото профиля?")) {
            const token = localStorage.getItem('token');
            const res = await fetch('http://localhost:5000/api/auth/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({ ...formData, profilePic: "" })
            });
            if (res.ok) {
                setFormData({ ...formData, profilePic: "" });
                setUser({ ...user, profilePic: "" });
                alert("Фото удалено");
            }
        }
    };

    if (!user) return <div className="text-center mt-5">Загрузка...</div>;

    return (
        <Container className="py-5" style={{ backgroundColor: '#f8f9fa', minHeight: '100vh', marginTop: '60px' }}>
            <Row>
                <Col md={3}>
                    <Card className="border-0 shadow-sm mb-4 p-2" style={{ borderRadius: '15px' }}>
                        <Nav className="flex-column nav-pills text-start">
                            {/* 1. Мой профиль */}
                            <Nav.Link
                                active={activeTab === 'profile'}
                                onClick={() => setActiveTab('profile')}
                                style={activeTab === 'profile' ? { backgroundColor: mainColor, borderRadius: '10px' } : {}}
                                className={`py-3 mb-2 ${activeTab !== 'profile' ? 'text-secondary' : ''}`}
                            >
                                <FaUser className="me-2" /> Мой профиль
                            </Nav.Link>

                            {/* 2. Мои настройки */}
                            <Nav.Link
                                active={activeTab === 'settings' && settingsView === 'main'}
                                onClick={() => { setActiveTab('settings'); setSettingsView('main'); }}
                                style={activeTab === 'settings' && settingsView === 'main' ? { backgroundColor: mainColor, borderRadius: '10px' } : {}}
                                className={`py-3 mb-2 ${activeTab === 'settings' && settingsView === 'main' ? '' : 'text-secondary'}`}
                            >
                                <FaCog className="me-2" /> Мои настройки
                            </Nav.Link>

                            {/* 3. Менторская программа */}
                            <Nav.Link
                                active={activeTab === 'settings' && settingsView === 'mentorship'}
                                onClick={() => { setActiveTab('settings'); setSettingsView('mentorship'); }}
                                style={activeTab === 'settings' && settingsView === 'mentorship' ? { backgroundColor: mainColor, borderRadius: '10px' } : {}}
                                className={`py-3 mb-2 ${activeTab === 'settings' && settingsView === 'mentorship' ? '' : 'text-secondary'}`}
                            >
                                <FaChalkboardTeacher className="me-2" /> Менторская программа
                            </Nav.Link>

                            {/* 4. Связь с админом */}
                            <Nav.Link
                                active={activeTab === 'settings' && settingsView === 'contact'}
                                onClick={() => { setActiveTab('settings'); setSettingsView('contact'); }}
                                style={activeTab === 'settings' && settingsView === 'contact' ? { backgroundColor: mainColor, borderRadius: '10px' } : {}}
                                className={`py-3 mt-2 border-top ${activeTab === 'settings' && settingsView === 'contact' ? '' : 'text-secondary'}`}
                            >
                                <FaHeadset className="me-2" /> Связь с админом
                            </Nav.Link>
                        </Nav>
                    </Card>
                </Col>

                <Col md={9}>
                    <Card className="border-0 shadow-sm" style={{ borderRadius: '20px' }}>
                        <div style={{ backgroundColor: mainColor, height: '120px', borderRadius: '20px 20px 0 0' }}></div>
                        <Card.Body className="px-4 pb-5" style={{ marginTop: '-60px' }}>

                            {activeTab === 'profile' && (
                                <>
                                    <div className="text-center mb-4">
                                        <div className="position-relative d-inline-block">
                                            {formData.profilePic ? (
                                                <Image src={formData.profilePic} roundedCircle style={{ width: '140px', height: '140px', border: '5px solid white', objectFit: 'cover' }} />
                                            ) : (
                                                <FaUserCircle style={{ width: '140px', height: '140px', color: '#ccc', backgroundColor: 'white', borderRadius: '50%' }} />
                                            )}
                                            {isEditing && (
                                                <>
                                                    <label className="position-absolute bottom-0 end-0 bg-white rounded-circle shadow-sm d-flex align-items-center justify-content-center"
                                                        style={{ width: '40px', height: '40px', cursor: 'pointer', border: `1px solid ${mainColor}`, zIndex: 2 }}>
                                                        <FaCamera style={{ color: mainColor }} />
                                                        <input type="file" hidden onChange={handlePhotoChange} accept="image/*" />
                                                    </label>
                                                    {formData.profilePic && (
                                                        <button onClick={handleRemovePhoto} className="position-absolute top-0 end-0 bg-danger text-white rounded-circle border-0 shadow-sm d-flex align-items-center justify-content-center" style={{ width: '30px', height: '30px', zIndex: 2 }}>×</button>
                                                    )}
                                                </>
                                            )}
                                        </div>
                                        <h2 className="mt-3 fw-bold">{user.fio}</h2>
                                        <span className="badge px-3 py-2" style={{ backgroundColor: mainColor + '20', color: mainColor }}>{user.university}</span>
                                    </div>
                                    <Form>
                                        <h6 className="text-uppercase text-muted small fw-bold mb-3">Основные сведения</h6>
                                        <Form.Group className="mb-3">
                                            <Form.Label className="small text-muted">ФИО</Form.Label>
                                            <Form.Control readOnly={!isEditing} value={formData.fio || ''} onChange={(e) => setFormData({ ...formData, fio: e.target.value })} className={!isEditing ? "border-0 bg-transparent p-0 fw-bold" : ""} />
                                        </Form.Group>
                                        <Form.Group className="mb-4">
                                            <Form.Label className="small text-muted">Email</Form.Label>
                                            <Form.Control readOnly={!isEditing} value={formData.email || ''} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className={!isEditing ? "border-0 bg-transparent p-0 fw-bold" : ""} />
                                        </Form.Group>
                                        {isOshTU && (
                                            <>
                                                <h6 className="text-uppercase text-muted small fw-bold mb-3">Учёба</h6>
                                                <Form.Group className="mb-3">
                                                    <Form.Label className="small text-muted">Направление</Form.Label>
                                                    {isEditing ? (
                                                        <Form.Select value={formData.direction || ''} onChange={(e) => setFormData({ ...formData, direction: e.target.value, specialty: '' })}>
                                                            <option value="">Выберите направление...</option>
                                                            {directions.map((dir, i) => <option key={i} value={dir.name || dir}>{dir.name || dir}</option>)}
                                                        </Form.Select>
                                                    ) : <Form.Control readOnly className="border-0 bg-transparent p-0 fw-bold" value={formData.direction || ''} />}
                                                </Form.Group>
                                                <Form.Group className="mb-3">
                                                    <Form.Label className="small text-muted">Специальность</Form.Label>
                                                    {isEditing ? (
                                                        <Form.Select disabled={!formData.direction} value={formData.specialty || ''} onChange={(e) => setFormData({ ...formData, specialty: e.target.value })}>
                                                            <option value="">{formData.direction ? "Выберите специальность..." : "Сначала выберите направление"}</option>
                                                            {specialties.map((spec, i) => <option key={i} value={spec.name || spec}>{spec.name || spec}</option>)}
                                                        </Form.Select>
                                                    ) : <Form.Control readOnly className="border-0 bg-transparent p-0 fw-bold" value={formData.specialty || ''} />}
                                                </Form.Group>
                                            </>
                                        )}
                                        <div className="text-center mt-5">
                                            {!isEditing ? (
                                                <Button onClick={() => setIsEditing(true)} style={{ backgroundColor: mainColor, border: 'none', borderRadius: '10px', padding: '10px 45px' }}>Редактировать</Button>
                                            ) : (
                                                <div className="d-flex justify-content-center gap-2">
                                                    <Button variant="light" onClick={() => { setIsEditing(false); setFormData(user); }}>Отмена</Button>
                                                    <Button onClick={handleSave} style={{ backgroundColor: mainColor, border: 'none', borderRadius: '10px', padding: '10px 45px' }}>Сохранить</Button>
                                                </div>
                                            )}
                                        </div>
                                    </Form>
                                </>
                            )}

                            {activeTab === 'settings' && (
                                <div className="mt-5 pt-2">
                                    {settingsView === 'main' && (
                                        <>
                                            <div className="text-center mb-5">
                                                <div className="bg-light d-inline-block p-4 rounded-circle mb-3">
                                                    <FaLock size={40} style={{ color: mainColor }} />
                                                </div>
                                                <h3 className="fw-bold">Безопасность</h3>
                                            </div>
                                            <Form style={{ maxWidth: '450px', margin: '0 auto' }} onSubmit={handlePasswordChange}>
                                                <Form.Group className="mb-3">
                                                    <Form.Label className="small text-muted">Текущий пароль</Form.Label>
                                                    <Form.Control type="password" required value={passwordData.oldPassword} onChange={(e) => setPasswordData({ ...passwordData, oldPassword: e.target.value })} />
                                                </Form.Group>
                                                <Form.Group className="mb-3">
                                                    <Form.Label className="small text-muted">Новый пароль</Form.Label>
                                                    <Form.Control type="password" required value={passwordData.newPassword} onChange={(e) => setPasswordData({ ...passwordData, newPassword: e.target.value })} />
                                                </Form.Group>
                                                <Form.Group className="mb-4">
                                                    <Form.Label className="small text-muted">Подтверждение</Form.Label>
                                                    <Form.Control type="password" required value={passwordData.confirmPassword} onChange={(e) => setPasswordData({ ...passwordData, confirmPassword: e.target.value })} />
                                                </Form.Group>
                                                <Button type="submit" className="w-100 py-2" style={{ backgroundColor: mainColor, border: 'none', borderRadius: '10px' }}>Обновить пароль</Button>
                                            </Form>
                                        </>
                                    )}

                                    {settingsView === 'mentorship' && (
                                        <div className="animate__animated animate__fadeIn">
                                            <h4 className="fw-bold mb-4" style={{ color: mainColor }}>Менторская программа ОшТУ</h4>
                                            <Row className="g-4">
                                                <Col md={6}>
                                                    <Card className="h-100 p-4 border-0 shadow-sm rounded-4 border-top border-4 border-danger">
                                                        <FaHandshake size={32} className="text-danger mb-3" />
                                                        <h5 className="fw-bold">Стать Ментором</h5>
                                                        <p className="small text-muted">Делитесь опытом с новым поколением студентов.</p>
                                                        <Button as={Link} to="/register-mentor" variant="danger" className="w-100 rounded-pill mt-auto small">Заполнить анкету</Button>
                                                    </Card>
                                                </Col>
                                                <Col md={6}>
                                                    <Card className="h-100 p-4 border-0 shadow-sm rounded-4 border-top border-4" style={{ borderColor: mainColor }}>
                                                        <FaChalkboardTeacher size={32} style={{ color: mainColor }} className="mb-3" />
                                                        <h5 className="fw-bold">Стать Менти</h5>
                                                        <p className="small text-muted">Получайте советы от успешных выпускников.</p>
                                                        <Button as={Link} to="/find-mentor" className="w-100 rounded-pill mt-auto small" style={{ backgroundColor: mainColor, border: 'none' }}>Найти наставника</Button>
                                                    </Card>
                                                </Col>
                                            </Row>
                                        </div>
                                    )}

                                    {/* ЭКРАН СВЯЗИ С АДМИНОМ */}
                                    {settingsView === 'contact' && (
                                        <div className="animate__animated animate__fadeIn">
                                            <h4 className="fw-bold mb-4" style={{ color: mainColor }}>Написать администрации</h4>
                                            <Row className="g-4">
                                                <Col lg={5}>
                                                    <Card className="border-0 shadow-sm rounded-4 p-4 bg-light text-center h-100">
                                                        <Image src="https://cojo.ru/wp-content/uploads/2022/12/avatarka-38.webp" roundedCircle width="80" className="mx-auto mb-3 shadow-sm" />
                                                        <h6 className="fw-bold mb-1">Асан Усонов</h6>
                                                        <p className="text-muted small mb-3">Техническая поддержка</p>
                                                        <div className="text-start small">
                                                            <div className="mb-2"><FaMapMarkerAlt className="me-2 text-primary" /> Ош, ул. Исанова 81</div>
                                                            <div className="mb-2"><FaPhone className="me-2 text-primary" /> +996 3222 4 38 83</div>
                                                            <div><FaEnvelope className="me-2 text-primary" /> oshtu.adyshev@mail.ru</div>
                                                        </div>
                                                    </Card>
                                                </Col>
                                                <Col lg={7}>
                                                    <Form className="p-4 bg-white border rounded-4 shadow-sm">
                                                        <Form.Group className="mb-3">
                                                            <Form.Label className="small fw-bold">Ваше сообщение</Form.Label>
                                                            <Form.Control as="textarea" rows={3} placeholder="Опишите ваш вопрос..." className="border-0 bg-light" />
                                                        </Form.Group>
                                                        <Form.Group className="mb-3 p-3 rounded-3 bg-light text-center border">
                                                            <small className="d-block mb-2">Код проверки: <strong>{verificationCode}</strong></small>
                                                            <Form.Control type="text" placeholder="Введите код" className="text-center fw-bold" />
                                                        </Form.Group>
                                                        <Button className="w-100 py-2 fw-bold" style={{ backgroundColor: mainColor, border: 'none' }}>ОТПРАВИТЬ</Button>
                                                    </Form>
                                                </Col>
                                            </Row>
                                        </div>
                                    )}
                                </div>
                            )}
                        </Card.Body>
                    </Card>
                </Col>
            </Row>
        </Container>
    );
};

export default Profile;