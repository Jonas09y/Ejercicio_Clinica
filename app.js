const express= require('express');
const morgan = require('morgan');
const path= require('path');
const mysql= require('mysql2');
const cors = require('cors');
const myConnection= require('express-myconnection');
const app= express();

const config = {
    application: {
        cors: {
            server: [
                {
                    origin: "localhost:3000", 
                    credentials: true
                }
            ]
        }
}
};

app.use(cors(
    config.application.cors.server
  ));



// rutas backend
const hospitalRoutes = require('./rutas/hospital');
const salaRoutes = require('./rutas/sala');
const doctorRoutes = require('./rutas/doctor');

app.set('port', process.env.PORT || 3001);

app.use(morgan('dev'));
app.use(myConnection(mysql,{
    host:'localhost',
    user:'root',
    password:'12345678',
    port:3306,
    database:'clinica'
}, 'single'));
app.use(express.urlencoded({extended: false}));

var bodyParser = require('body-parser');
 // create application/json parser
app.use(bodyParser.json());

app.use('/hospital', hospitalRoutes);
app.use('/sala', salaRoutes);
app.use('/doctor', doctorRoutes);

//inicializando el server
app.listen(app.get('port'), () =>{
    console.log("PUERTO 3001");
});
