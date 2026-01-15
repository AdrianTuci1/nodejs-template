const UserService = require('../../../src/services/userService');
const UserModel = require('../../../src/models/UserModel');
const bcrypt = require('bcryptjs');

jest.mock('../../../src/models/UserModel');
jest.mock('bcryptjs');

describe('UserService', () => {
    let userService;

    beforeEach(() => {
        userService = new UserService();
        jest.clearAllMocks();
    });

    describe('create', () => {
        it('should hash the password before creating user', async () => {
            const rawPassword = 'password123';
            const hashedPassword = 'hashed_password_123';
            const mockUserData = {
                username: 'testuser',
                email: 'test@example.com',
                password: rawPassword
            };

            // Mock bcrypt behavior
            bcrypt.genSalt.mockResolvedValue('random_salt');
            bcrypt.hash.mockResolvedValue(hashedPassword);

            // Mock mongoose create
            const mockCreatedUser = { ...mockUserData, password: hashedPassword, _id: 'user_id' };
            UserModel.create.mockResolvedValue(mockCreatedUser);

            const result = await userService.create(mockUserData);

            expect(bcrypt.hash).toHaveBeenCalledWith(rawPassword, 'random_salt');
            expect(UserModel.create).toHaveBeenCalledWith({
                ...mockUserData,
                password: hashedPassword
            });
            expect(result.password).toBe(hashedPassword);
        });
    });
});
