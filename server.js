const express = require('express');
const app = express();

const { services, team, gallery } = require('./views/layout/data');

const PORT = 5000;
app.set('view engine', 'ejs');

// static assets
app.use(express.static('public'));
app.use(express.static('views'));

app.get('/', (req, res) => {
    res.render('pages/index', {
        title: 'Home',
        services
    });
});

app.get('/about', (req, res) => {
    res.render('pages/about', {
        title: 'About',
        team
    });
});

app.get('/services', (req, res) => {
    res.render('pages/services', {
        title: 'Services',
        services
    });
});

app.get('/gallery', (req, res) => {
    res.render('pages/gallery', {
        title: 'Gallery',
        gallery
    });
});

app.get('/contact', (req, res) => {
    res.render('pages/contact', {
        title: 'Contact'
    });
});

app.listen(PORT, () => console.log(`http://localhost:${PORT}`));