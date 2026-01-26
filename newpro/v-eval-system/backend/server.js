const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes'); 

app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes); 

app.get('/', (req, res) => {
    res.send('V-Eval API is running with DB Connection...');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});