const ReviewService = require('../../../src/services/reviewService');
const ReviewModel = require('../../../src/models/ReviewModel');
const ProductModel = require('../../../src/models/ProductModel');

jest.mock('../../../src/models/ReviewModel');
jest.mock('../../../src/models/ProductModel');

describe('ReviewService', () => {
    let reviewService;

    beforeEach(() => {
        reviewService = new ReviewService();
        jest.clearAllMocks();
    });

    describe('create', () => {
        const mockProductId = 'product_123';
        const mockUserId = 'user_456';
        const mockBody = { rating: 5, review: 'Great!' };

        it('should throw error if product is not found', async () => {
            ProductModel.findById.mockResolvedValue(null);

            await expect(reviewService.create(mockBody, mockProductId, mockUserId))
                .rejects
                .toThrow('Product not found');

            expect(ProductModel.findById).toHaveBeenCalledWith(mockProductId);
        });

        it('should throw error if user is the owner of the product', async () => {
            ProductModel.findById.mockResolvedValue({
                _id: mockProductId,
                ownerId: mockUserId // Same as reviewer
            });

            await expect(reviewService.create(mockBody, mockProductId, mockUserId))
                .rejects
                .toThrow('You cannot review your own product');
        });

        it('should create a review if valid', async () => {
            ProductModel.findById.mockResolvedValue({
                _id: mockProductId,
                ownerId: 'other_user'
            });

            const mockReview = { ...mockBody, _id: 'review_123' };
            ReviewModel.create.mockResolvedValue(mockReview);

            const result = await reviewService.create(mockBody, mockProductId, mockUserId);

            expect(result).toEqual(mockReview);
            expect(ReviewModel.create).toHaveBeenCalledWith({
                ...mockBody,
                product: mockProductId,
                user: mockUserId
            });
        });
    });
});
