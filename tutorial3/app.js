const express = require('express')
const morgan = require('morgan');
const mongoose = require('mongoose');
const blogRoutes = require('./routes/blogRoutes');
require('dotenv').config();
// express app

const app = express();

// connect to mongodb
const dbURI = process.env.DB_URI;


mongoose.connect(dbURI)
  .then((result) => app.listen(3000))
  .catch((err) => console.log(err))

// register view engine (ejs)
app.set('view engine', 'ejs');

// middleware & static file eg. css/images
app.use(express.static('public'));
app.use(express.urlencoded({extended: true}));
app.use(morgan('dev'));
// app.use((req, res, next) => {
//   res.locals.path = req.path;
//   next();
// });

// mongoose & mongo tests
// app.get('/blogs', (req, res) => {
//   const blog = new Blog({
//     title: 'new blog',
//     snippet: 'about my new blog',
//     body: 'more about my new blog'
//   })
// })

// blog.save()
//   .then(result => {
//     res.send(result);
//   })
//   .catch(err => {
//     console.log(err);
//   });


// routes
app.get('/',(req, res)=>{
  res.redirect('/blogs');

});

app.get('/about',(req, res)=>{
  res.render('about' , { title: 'About'});

});

// blog routes

app.use('/blogs', blogRoutes);

// 404 page

app.use((req, res)=>{
  res.status(404).render('404' , { title: '404'});
})