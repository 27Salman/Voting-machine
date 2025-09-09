const express = require('express');
const path = require('path');
const connectDB = require('./config/db'); 
const pollRoutes = require('./routes/pollRoutes');
const port = 5000;

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

connectDB();

app.use('/api/polls', pollRoutes);

// serve views folder statically
app.use(express.static(path.join(__dirname, 'views')));
app.get('/', (req, res) =>{
    res.sendFile(path.join(__dirname, 'views', 'index.html'))
});

app.listen(port, () => console.log(`http://localhost:${port}`));
