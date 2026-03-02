const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const exphbs = require('express-handlebars');
const homeRoutes = require('./routes/home');
const addRoutes = require('./routes/add');
const coursesRoutes = require('./routes/courses');

const graphQlHTTP = require('express-graphql');
const schema =  require('./graphql/schema');
const resolver =  require('./graphql/resolver');


const app = express();

const hbs= exphbs.create({
    defaultLayout: 'main',
    extname: 'hbs',
    layoutsDir:  path.join(__dirname, '/views/layouts/'),
    partialsDir:  path.join(__dirname, '/views/partials/')
});

app.engine('hbs', hbs.engine);
app.set('view engine', 'hbs');
app.set('views', 'views');
// app.use(express.static( '/public'));
// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.urlencoded({extended:true}));
app.use(express.json());

app.use(graphQlHTTP({
    schema: schema,
    rootValue: resolver,
    graphiql: true,
}));

// app.use('/', homeRoutes)
// app.use('/add',addRoutes)
// app.use('/courses',coursesRoutes)


const PORT= process.env.PORT || 3000;

async function start(){

    try{
         const url= `http://localhost:${PORT}`;
        // await mongoose.connect(url,{useNewUrlParser:true});
        //
        app.listen(PORT  ,()=>{
            console.log(`Server started on port ${PORT}`);
        });
    }catch(e){
        console.log(e)
    }

}


start();

console.log('Happy developing ✨')
