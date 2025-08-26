const express = require('express');
const dotenv = require('dotenv');

const app = express();
const cors = require('cors');
dotenv.config();

const PORT = process.env.PORT;

app.use(express.json());
app.use(cors());

app.get('/api', (req, res) => {
    res.send('Hello from API');
});

const productController = require('./products/product.controller'); 

app.use('/products', productController);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})