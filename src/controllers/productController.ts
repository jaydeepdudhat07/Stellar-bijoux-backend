import { Request, Response } from 'express';
import Product from '../models/Product';

// @desc    Get all products
// @route   GET /api/products
// @access  Public
export const getProducts = async (req: Request, res: Response): Promise<void> => {
  try {
    const { category, subcategory, color, carat, stone, featured, search } = req.query;
    
    const query: any = { isActive: true };
    
    if (category) query.category = category;
    if (subcategory) query.subcategory = subcategory;
    if (color) query.colors = { $in: [color] };
    if (carat) query.carat = carat;
    if (stone) query.stones = { $in: [stone] };
    if (featured === 'true' || featured === '1') {
      query.isFeatured = true;
    }
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const products = await Product.find(query)
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug')
      .populate('stones', 'name')
      .sort({ createdAt: -1 });
    
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get single product
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id)
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug')
      .populate('stones', 'name');
    
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Get product by slug
// @route   GET /api/products/slug/:slug
// @access  Public
export const getProductBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findOne({ slug: req.params.slug })
      .populate('category', 'name slug')
      .populate('subcategory', 'name slug')
      .populate('stones', 'name');
    
    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }
    
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Create product
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      title,
      category,
      subcategory,
      colors,
      carat,
      stones,
      price,
      description,
      photos,
      qa,
      isFeatured
    } = req.body;

    // Validate required fields
    if (!title || !category || !carat || price === undefined || price === null) {
      res.status(400).json({ message: 'Title, category, carat, and price are required' });
      return;
    }

    // Convert price to number if it's a string
    const priceNumber = typeof price === 'string' ? parseFloat(price) : price;
    if (isNaN(priceNumber) || priceNumber < 0) {
      res.status(400).json({ message: 'Price must be a valid positive number' });
      return;
    }

    // Convert subcategory to null if it's an empty string
    const subcategoryValue = subcategory && subcategory.trim() !== '' ? subcategory : null;

    const product = await Product.create({
      title,
      category,
      subcategory: subcategoryValue,
      colors: colors || [],
      carat,
      stones: stones || [],
      price: priceNumber,
      description: description || '',
      photos: photos || [],
      qa: qa || [],
      isFeatured: isFeatured || false
    });

    const populatedProduct = await product.populate([
      { path: 'category', select: 'name slug' },
      { path: 'subcategory', select: 'name slug' },
      { path: 'stones', select: 'name' }
    ]);

    res.status(201).json(populatedProduct);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    const {
      title,
      category,
      subcategory,
      colors,
      carat,
      stones,
      price,
      description,
      photos,
      qa,
      isActive,
      isFeatured
    } = req.body;

    if (title !== undefined) product.title = title;
    if (category !== undefined) product.category = category;
    
    // Handle subcategory: convert empty string to null
    if (subcategory !== undefined) {
      product.subcategory = subcategory && subcategory.trim() !== '' ? subcategory : null;
    }
    
    if (colors !== undefined) product.colors = colors;
    if (carat !== undefined) product.carat = carat;
    if (stones !== undefined) product.stones = stones;
    
    // Convert price to number if it's a string
    if (price !== undefined) {
      const priceNumber = typeof price === 'string' ? parseFloat(price) : price;
      if (isNaN(priceNumber) || priceNumber < 0) {
        res.status(400).json({ message: 'Price must be a valid positive number' });
        return;
      }
      product.price = priceNumber;
    }
    
    if (description !== undefined) product.description = description;
    if (photos !== undefined) product.photos = photos;
    if (qa !== undefined) product.qa = qa;
    if (isActive !== undefined) product.isActive = isActive;
    if (isFeatured !== undefined) product.isFeatured = isFeatured;

    const updatedProduct = await product.save();
    await updatedProduct.populate([
      { path: 'category', select: 'name slug' },
      { path: 'subcategory', select: 'name slug' },
      { path: 'stones', select: 'name' }
    ]);
    
    res.json(updatedProduct);
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req: Request, res: Response): Promise<void> => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      res.status(404).json({ message: 'Product not found' });
      return;
    }

    await product.deleteOne();
    res.json({ message: 'Product removed' });
  } catch (error) {
    res.status(500).json({ message: (error as Error).message });
  }
};

