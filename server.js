const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();
const PORT = 5000;
const JWT_SECRET = 'oshtu_super_secret_key_2026';

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

const db = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'server_213',
    database: 'university_db'
});

app.post('/api/auth/register', async (req, res) => {
    try {
        console.log("Получены данные:", req.body); // Ты увидишь это в терминале

        const { fio, email, password, university, direction, specialty, gradYear, profilePic } = req.body;

        if (!fio || !email || !password) {
            return res.status(400).json({ error: "ФИО, Email и Пароль обязательны" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        const isOshTU = university === 'ОшТУ' || university === 'oshTU';

        // Формируем безопасный массив данных
        const sql = `INSERT INTO users 
            (fio, email, password, university, u_type, edu_direction, edu_specialty, edu_grad_year, profile_pic) 
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`;

        const values = [
            String(fio).trim(),
            String(email).trim().toLowerCase(),
            hashedPassword,
            String(university),
            isOshTU ? 'OshTU' : 'Other',
            isOshTU ? direction : null,
            isOshTU ? specialty : null,
            (isOshTU && gradYear) ? parseInt(gradYear) : null,
            profilePic
        ];

        const [result] = await db.query(sql, values);

        const token = jwt.sign({ id: result.insertId }, JWT_SECRET, { expiresIn: '10h' });

        res.status(201).json({
            token,
            user: { id: result.insertId, fio, university }
        });

    } catch (err) {
        // ВОТ ТУТ ТЫ УВИДИШЬ РЕАЛЬНУЮ ПРИЧИНУ В ТЕРМИНАЛЕ NODE.JS
        console.error("--- ОШИБКА БАЗЫ ДАННЫХ ---");
        console.error("Код ошибки:", err.code);
        console.error("Сообщение:", err.sqlMessage);

        res.status(500).json({ error: "Ошибка на стороне сервера: " + (err.sqlMessage || err.message) });
    }
});

// Проверка профиля
app.get('/api/auth/me', async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) return res.status(401).json({ error: 'Нет токена' });

        const decoded = jwt.verify(token, JWT_SECRET);

        const [rows] = await db.query(
            `SELECT id, fio, email, university, u_type, 
             edu_direction AS direction, 
             edu_specialty AS specialty, 
             edu_grad_year AS graduation_year,
             profile_pic -- ОБЯЗАТЕЛЬНО ДОБАВИТЬ ЭТО ПОЛЕ
             FROM users WHERE id = ?`,
            [decoded.id]
        );

        if (rows.length === 0) return res.status(404).json({ error: 'Пользователь не найден' });
        res.json(rows[0]);
    } catch (err) {
        console.error("Ошибка авторизации:", err.message);
        res.status(401).json({ error: 'Сессия истекла' });
    }
});

// Роут для входа (Login)
app.post('/api/auth/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // 1. Ищем пользователя по email
        const [rows] = await db.query('SELECT * FROM users WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(401).json({ error: "Пользователь с таким email не найден" });
        }

        const user = rows[0];

        // 2. Проверяем пароль (сравниваем зашифрованный из БД)
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ error: "Неверный пароль" });
        }

        // 3. Создаем токен (JWT)
        const token = jwt.sign(
            { id: user.id, role: user.role || 'student' },
            JWT_SECRET,
            { expiresIn: '10h' }
        );

        // 4. Отправляем ответ
        res.json({
            token,
            user: {
                id: user.id,
                fio: user.fio,
                role: user.role || 'student',
                university: user.university
            }
        });

    } catch (err) {
        console.error("Ошибка при логине:", err);
        res.status(500).json({ error: "Ошибка сервера при входе" });
    }
});

// Добавьте этот роут в server.js
// Роут для обновления профиля
app.put('/api/auth/update', async (req, res) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];
        if (!token) return res.status(401).json({ error: 'Не авторизован' });

        const decoded = jwt.verify(token, JWT_SECRET);
        const { fio, email, university, direction, specialty, gradYear, profilePic } = req.body;

        const sql = `UPDATE users SET 
            fio = ?, 
            email = ?, 
            university = ?, 
            edu_direction = ?, 
            edu_specialty = ?, 
            edu_grad_year = ?, 
            profile_pic = ? 
            WHERE id = ?`;

        const values = [
            fio,
            email,
            university,
            direction,
            specialty,
            gradYear ? parseInt(gradYear) : null,
            profilePic, // Сюда придет строка Base64
            decoded.id
        ];

        await db.query(sql, values);
        res.json({ message: "Профиль обновлен успешно" });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Ошибка при обновлении: " + err.message });
    }
});

// Роут для смены пароля
app.put('/api/auth/change-password', async (req, res) => {
    try {
        const authHeader = req.headers.authorization;
        const token = authHeader && authHeader.split(' ')[1];

        if (!token) return res.status(401).json({ error: 'Не авторизован' });

        // 1. Проверяем токен
        const decoded = jwt.verify(token, JWT_SECRET);
        const { oldPassword, newPassword } = req.body;

        if (!oldPassword || !newPassword) {
            return res.status(400).json({ error: 'Необходимо указать старый и новый пароли' });
        }

        // 2. Получаем текущего пользователя из базы
        const [rows] = await db.query('SELECT password FROM users WHERE id = ?', [decoded.id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }

        const user = rows[0];

        // 3. Проверяем, совпадает ли старый пароль
        const isMatch = await bcrypt.compare(oldPassword, user.password);
        if (!isMatch) {
            return res.status(400).json({ error: 'Неверный текущий пароль' });
        }

        // 4. Хешируем новый пароль
        const hashedPassword = await bcrypt.hash(newPassword, 10);

        // 5. Обновляем пароль в базе данных
        await db.query('UPDATE users SET password = ? WHERE id = ?', [hashedPassword, decoded.id]);

        res.json({ message: "Пароль успешно изменен" });

    } catch (err) {
        console.error("Ошибка при смене пароля:", err);
        if (err.name === 'JsonWebTokenError') {
            return res.status(401).json({ error: 'Невалидный токен' });
        }
        res.status(500).json({ error: "Ошибка сервера: " + err.message });
    }
});


app.post('/api/alumni', async (req, res) => {
    try {
        const { fio, direction, specialty, graduation_year, performance_year } = req.body;
        let query = 'SELECT * FROM alumni WHERE 1=1';
        const params = [];

        if (fio?.trim()) { query += ' AND fio LIKE ?'; params.push(`%${fio.trim()}%`); }
        if (direction && direction !== 'не выбрано') { query += ' AND direction = ?'; params.push(direction); }
        if (specialty && specialty !== 'не выбрано') { query += ' AND specialty = ?'; params.push(specialty); }
        if (graduation_year) { query += ' AND graduation_year = ?'; params.push(parseInt(graduation_year)); }
        if (performance_year) { query += ' AND performance_year = ?'; params.push(parseInt(performance_year)); }

        const [results] = await db.query(query, params);
        res.json(results);
    } catch (err) {
        res.status(500).json({ error: 'Ошибка сервера при поиске' });
    }
});

app.get('/api/directions', async (req, res) => {
    try {
        const [results] = await db.query('SELECT DISTINCT direction FROM alumni');
        res.json(results.map(item => item.direction));
    } catch (err) {
        res.status(500).json({ error: 'Ошибка получения направлений' });
    }
});

app.get('/api/specialties/:direction', async (req, res) => {
    try {
        const { direction } = req.params;
        const [results] = await db.query('SELECT DISTINCT specialty FROM alumni WHERE direction = ?', [direction]);
        res.json(results.map(item => item.specialty));
    } catch (err) {
        res.status(500).json({ error: 'Ошибка получения специальностей' });
    }
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`🚀 Сервер запущен: http://localhost:${PORT}`);
    console.log(`🌐 Доступен в сети для тестов`);
});