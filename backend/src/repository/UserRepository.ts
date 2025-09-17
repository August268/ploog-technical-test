import { dataSource } from "../dataSource";
import { User } from "../entities/User";

export const userRepository = dataSource.getRepository(User);