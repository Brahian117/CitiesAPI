import express  from 'express';

const PORT = process.env.PORT ?? 1234;
const app = express();

app.use(express.json());


app.get('/', (req, res) => {
  res.send('¡Hello world!');
});


app.listen(PORT, () => {
  console.log(`Running server: http://localhost:${PORT}`);
});