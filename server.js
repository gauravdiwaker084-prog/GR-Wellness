const express = require('express');
const path = require('path');
const ejs = require('ejs');
const content = require('./content/site.json'); // all website text lives here

const app = express();
app.engine('ejs', ejs.__express);
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, 'public')));
app.get('/', (req, res) => res.render('index', content));

if (require.main === module) {
  app.listen(3000, () => console.log('Open http://localhost:3000'));
}
module.exports = app; // Vercel uses this
