const  express = require('express');
const router = require('./routes');
const errorHandler = require('./middlewares/errorHandler');
const cors = require('cors')

const app = express();

app.use(express.json())
app.use(cors())
app.use('/api',router);
app.use(errorHandler)

module.exports = app;