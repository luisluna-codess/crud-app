process.loadEnvFile();
const express = require('express');
const cors = require('cors');

const logMiddleware = require('./middlewares/logMiddleware');
const authRoute = require('./routes/authRoute');
const userRoute = require('./routes/userRoute');
const taskRoute = require('./routes/taskRoute');
const roleRoute = require('./routes/roleRoute');
const userRoleRoute = require('./routes/userRoleRoute');

const app = express();
const port = 3000;

app.use(express.json({ limit: '10mb' }));
app.use(cors());
app.use(logMiddleware);

app.get('/', (req, res) => res.send('crud-app: funka'));
app.get('/status', (req, res) => res.send('crud-app: funka'));

app.use('/api/v1', authRoute);
app.use('/api/v1', userRoute);
app.use('/api/v1', taskRoute);
app.use('/api/v1', roleRoute);
app.use('/api/v1', userRoleRoute);


app.listen(port, () => {
  console.log(`funka en http://localhost:${port}`);
});


// prueba merge para calentar 
// test de rama