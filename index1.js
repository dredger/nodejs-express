const express = require('express');
const path = require('path');
const exphbs = require('express-handlebars');
const homeRoutes = require('./routes/home');
const addRoutes = require('./routes/add');
const coursesRoutes = require('./routes/courses');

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
app.use(express.static( '/public'));
app.use(homeRoutes)
app.use(addRoutes)
app.use(coursesRoutes)

// app.get('/', (req, res) => {
//      res.render('index',{
//          title: 'Welcome',
//          isHome: true,
//      });
//     // res.status(200)
//     // res.sendFile(path.join(__dirname, 'views', 'index.hbs'));
// })
//
// app.get('/courses', (req, res) => {
//     res.render('courses',{
//         title: 'courses',
//         isCourse: true,
//     });
//     // res.status(200)
//     // res.sendFile(path.join(__dirname, 'views', 'courses.hbs'));
// })
//
// app.get('/add', (req, res) => {
//     res.render('add', {
//         title: 'Add Course',
//         isAdd: true,
//     });
//
// })




const PORT= process.env.PORT || 3000;

app.listen(PORT  ,()=>{
    console.log(`Server started on port ${PORT}`);
});

console.log('Happy developing ✨')
