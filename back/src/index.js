import Express from 'express';
import Cors from 'cors';

const app = Express();
const port = 3001
app.use(Cors());


app.get('/', (req, res) => {
  res.send('Hello from the backend!');
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});