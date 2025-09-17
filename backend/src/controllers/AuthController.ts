import { Request, Response, Router } from 'express';
import { AuthService } from '../services/AuthService';

const authService = new AuthService();
const router = Router();

router.post('/login', async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const token = await authService.login(email, password);
    if (token) {
        res.json({ token });
    } else {
        res.status(401).json({ message: 'Invalid email or password' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

router.post('/register', async (req: Request, res: Response) => {
  const { name, email, password } = req.body;
  
  try {
    const user = await authService.register(name, email, password);
    if (user) {
      res.status(201).json(user);
    } else {
      res.status(400).json({ message: 'User registration failed' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Internal server error' });
  }
});

export const AuthController = router;
