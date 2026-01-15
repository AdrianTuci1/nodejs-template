const ProductService = require('../../../src/services/productService');
const ProductModel = require('../../../src/models/ProductModel');

jest.mock('../../../src/models/ProductModel');

describe('ProductService', () => {
    let productService;

    beforeEach(() => {
        productService = new ProductService();
        jest.clearAllMocks();
    });

    describe('update', () => {
        const mockProductId = 'product_123';
        const mockUserId = 'user_999';
        const mockUpdateBody = { name: 'Updated Name' };

        it('should throw error if product not found', async () => {
            ProductModel.findById.mockResolvedValue(null);

            await expect(productService.update(mockProductId, mockUpdateBody, mockUserId))
                .rejects
                .toThrow('Product not found');
        });

        it('should throw error if user is not the owner', async () => {
            ProductModel.findById.mockResolvedValue({
                _id: mockProductId,
                ownerId: 'other_user'
            });

            await expect(productService.update(mockProductId, mockUpdateBody, mockUserId))
                .rejects
                .toThrow('You are not allowed to update this product');
        });

        it('should update product if user is owner', async () => {
            ProductModel.findById.mockResolvedValue({
                _id: mockProductId,
                ownerId: mockUserId
            });

            const mockUpdatedProduct = { ...mockUpdateBody, _id: mockProductId, ownerId: mockUserId };
            ProductModel.findByIdAndUpdate.mockResolvedValue(mockUpdatedProduct);

            const result = await productService.update(mockProductId, mockUpdateBody, mockUserId);

            expect(result).toEqual(mockUpdatedProduct);
            expect(ProductModel.findByIdAndUpdate).toHaveBeenCalledWith(mockProductId, mockUpdateBody, {
                new: true,
                runValidators: true
            });
        });
    });

    describe('delete', () => {
        const mockProductId = 'product_123';
        const mockUserId = 'user_999';

        it('should throw error if user is not the owner', async () => {
            ProductModel.findById.mockResolvedValue({
                _id: mockProductId,
                ownerId: 'other_user'
            });

            await expect(productService.delete(mockProductId, mockUserId))
                .rejects
                .toThrow('You are not allowed to delete this product');
        });

        it('should delete product if user is owner', async () => {
            const mockProduct = { _id: mockProductId, ownerId: mockUserId };
            ProductModel.findById.mockResolvedValue(mockProduct);
            ProductModel.findByIdAndDelete.mockResolvedValue(true);

            await productService.delete(mockProductId, mockUserId);

            expect(ProductModel.findByIdAndDelete).toHaveBeenCalledWith(mockProductId);
        });
    });
});
