class UserService {
  constructor(userRepository) {
    this.userRepository = userRepository;
  }

  async createUser(userData) {
    const { name, email, password } = userData;

    if (!name || !email) {
      throw new Error("Name and email are required");
    }

    const existingUser = await this.userRepository.findByEmail(email);

    if (existingUser) {
      throw new Error("User already exists");
    }

    const user = this.userRepository.create(userData);
    return await this.userRepository.save(user);

  }

  async getAllUsers() {
    return await this.userRepository.find();
  }
}

export default UserService;