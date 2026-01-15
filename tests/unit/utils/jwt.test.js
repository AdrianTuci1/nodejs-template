const jwt = require('jsonwebtoken');
const { signToken, verifyToken } = require('../../../src/utils/jwt');

describe('JWT Utility', () => {
    const userId = '12345';
    let token;

    beforeAll(() => {
        // Set environment variables for testing or rely on defaults
        process.env.JWT_SECRET = 'test_secret';
        process.env.JWT_EXPIRES_IN = '1h';
    });

    afterAll(() => {
        delete process.env.JWT_SECRET;
        delete process.env.JWT_EXPIRES_IN;
    });

    describe('signToken', () => {
        it('should return a valid JWT token', () => {
            token = signToken(userId);
            expect(typeof token).toBe('string');

            // Decode without verifying just to check payload
            const decoded = jwt.decode(token);
            expect(decoded.id).toBe(userId);
        });
    });

    describe('verifyToken', () => {
        it('should verify and return the decoded payload', () => {
            const decoded = verifyToken(token);
            expect(decoded.id).toBe(userId);
            expect(decoded).toHaveProperty('iat');
            expect(decoded).toHaveProperty('exp');
        });

        it('should throw error for invalid token', () => {
            expect(() => {
                verifyToken('invalid.token.here');
            }).toThrow();
        });
    });
});
