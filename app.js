var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
var cors = require('cors');
const mongoose = require('mongoose');

var {connectDB} = require('./config/db');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var usersTasks = require('./routes/tasks');
var goalsRouter = require('./routes/goals');

var app = express();

const mongoURI = 'mongodb+srv://24003545_db_user:VVhr9I4sz5P2eEOR@cluster0.ikomqbp.mongodb.net/?appName=Cluster0';

mongoose.connect(mongoURI)
  .then(() => console.log('¡CONECTADO A LA NUBE CON ÉXITO!'))
  .catch((err) => console.log('Error de conexión:', err));


app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'pug');

app.use(cors());
app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));


const authRouter = express.Router();
authRouter.use((req, res, next) => {
  if(req.headers.authorization && req.headers.authorization === '123456'){
    next();
  } else {
    res.status(401).json({'error': 'No se encontro autorización'});
  }
});


app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/tasks', usersTasks);
app.use('/goals', goalsRouter);


app.use(function(req, res, next) {
  next(createError(404));
});


app.use(function(err, req, res, next) {
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;