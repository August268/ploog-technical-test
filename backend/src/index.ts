import 'reflect-metadata';
import express from 'express';
import { dataSource } from './dataSource';
import { UserController } from './controllers/UserController';
import { AuthController } from './controllers/AuthController';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

app.use("/users", UserController);
app.use("/auth", AuthController);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

try {
    dataSource.initialize().then(() => {
        console.log('Data Source has been initialized! yayyyyyyy');
    });
} catch (err) {
    console.error('Error during Data Source initialization:', err);
}

app.get('/', (req, res) => {
  res.send('Hello, World!');
});