const express = require('express');
const app = express();

app.use(express.static('public'));
app.set('view engine', 'ejs');


const courses = [
    { id: 1, name: "Web Development", duration: "3 months", fees: 5000  },
    { id: 2, name: "Python Programming", duration: "2 months", fees: 4000 },
    { id: 3, name: "Data Science", duration: "4 months", fees: 8000 }
];


app.get('/', (req, res) => {
    res.render('home', { courses });
});

app.get('/about', (req, res) => {
    res.render('about');
});

app.get('/courses', (req, res) => {
    res.render('courses', { courses });
});

app.get('/courses/:id', (req, res) => {
    const course = courses.find(c => c.id == req.params.id);
    if(course) res.render('course-deatails', { course });
    else res.send('Course not found');
});


const HOST = '127.0.0.1';
const PORT = 3000;
app.listen(PORT, HOST, () => {
    console.log(`Server running at http://${HOST}:${PORT}`);
});
