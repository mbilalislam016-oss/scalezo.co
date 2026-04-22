const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static('public')); // Ye 'public' folder se HTML uthayega

// Form Data Handle karne ka rasta
app.post('/api/contact', (req, res) => {
    const { name, email, message } = req.body;
    console.log(`New Lead: ${name} (${email})`);
    res.status(200).json({ message: "Success" });
});

app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));