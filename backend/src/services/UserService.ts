import { UserDto } from "../dtos/UserDto";
import { userRepository } from "../repository/UserRepository";
import bcrypt from 'bcrypt';

export class UserService {
  async createUser(name: string, email: string, password: string): Promise<UserDto> {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = userRepository.create({ name, email, password: hashedPassword });

    const savedUser = await userRepository.save(user);
    return {
      id: savedUser.id,
      name: savedUser.name,
      email: savedUser.email
    };
  }

  async getUserById(id: number): Promise<UserDto | null> {
    const user = await userRepository.findOneBy({ id });
    if (!user) return null;

    return {
      id: user.id,
      name: user.name,
      email: user.email
    };
  }

  async getAllUsers(): Promise<UserDto[]> {
    const users = await userRepository.find();
    return users.map(user => ({
      id: user.id,
      name: user.name,
      email: user.email
    }));
  }

  async deleteUser(id: number): Promise<void> {
    await userRepository.delete(id);
  }
}