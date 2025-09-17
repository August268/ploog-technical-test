import bcrypt from 'bcrypt';
import { signToken } from '../utils/jwt';
import { userRepository } from '../repository/UserRepository';
import { UserDto } from '../dtos/UserDto';

export class AuthService {
  async login(email: string, password: string): Promise<string | null> {
    const user = await userRepository.findOneBy({ email });
    if (!user) return null;

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) return null;

    return signToken({ id: user.id, email: user.email });
  }

  async register(name: string, email: string, password: string): Promise<{ userDto: UserDto, token: string }> {
    if (await userRepository.findOneBy({ email })) {
      throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const userEntity = userRepository.create({ name, email, password: hashedPassword });
    await userRepository.save(userEntity);

    const userDto = new UserDto();
    userDto.id = userEntity.id;
    userDto.name = userEntity.name;
    userDto.email = userEntity.email;

    const token = signToken({ id: userEntity.id, email: userEntity.email });
    return { userDto, token };
  }
}