import csurf from 'csurf';
import cookieParser from 'cookie-parser';

app.use(cookieParser()); 
app.use(csurf({ cookie: true }));

app.get('/form', (req, res) => {
  const token = req.csrfToken();
  res.send(`<form method="POST"><input type="hidden" name="_csrf" value="${token}">`);
});

app.post('/form', (req, res) => {
  res.send('CSRF прошёл');
});
