const express = require('express');
const cookieParser = require('cookie-parser')
const authRoutes = require('./routes/auth.route')
const taskRoutes = require("./routes/task.route");
const {errorHandling} = require("./middlewares/error.middleware")
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cookieParser());
app.use(errorHandling);

app.use(cors({
  origin: 'http://localhost:5173' || CLIENT_URL ,
  credentials: true,
}));



app.use('/api/auth', authRoutes);
app.use("/api/tasks", taskRoutes)


module.exports = app;