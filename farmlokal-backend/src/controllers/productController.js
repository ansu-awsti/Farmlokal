import * as ProductService from '../services/productService.js';

export const getProducts = async (req, res, next) => {
  try {
    const { category, minPrice, maxPrice, limit = 10, cursor } = req.query;
    
    const products = await ProductService.fetchProducts({
      category, minPrice, maxPrice, limit: parseInt(limit), cursor
    });

    res.status(200).json({
      status: 'success',
      data: products,
      nextCursor: products.length > 0 ? products[products.length - 1].id : null
    });
  } catch (error) {
    next(error);
  }
};