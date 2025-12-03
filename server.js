const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();


app.use(bodyParser.json());
app.use(cors());


const mongoURL = 'mongodb://localhost:27017/mevn_crud_db';

mongoose.connect(mongoURL, { 
    useNewUrlParser: true, 
    useUnifiedTopology: true 
})
.then(() => {
    console.log('Database connected successfully!');
    
 
    require('./models/Word'); 
    
   
    const wordRoutes = require('./routes/word.routes');
    app.use('/words', wordRoutes);
})
.catch(err => console.log('Database connection error:', err));


app.get('/', (req, res) => {
    res.status(200).send({ message: 'Server is running!' });
});


const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Express server is running on port ${PORT}`);
});