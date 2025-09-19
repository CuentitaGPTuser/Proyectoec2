import { productAPI } from './api';

export const productService = {
  // Obtener todos los productos
  getProducts: async () => {
    try {
      const response = await productAPI.getAll();
      return response.data.data;
    } catch (error) {
      console.error('Error getting products:', error);
      throw new Error('Error al obtener productos: ' + (error.response?.data?.error || error.message));
    }
  },

  // Obtener producto por ID
  getProductById: async (id) => {
    try {
      const response = await productAPI.getById(id);
      return response.data.data;
    } catch (error) {
      console.error('Error getting product by ID:', error);
      throw new Error('Error al obtener el producto: ' + (error.response?.data?.error || error.message));
    }
  },

  // Crear nuevo producto
  createProduct: async (productData) => {
    try {
      const response = await productAPI.create(productData);
      return response.data;
    } catch (error) {
      console.error('Error creating product:', error);
      throw new Error('Error al crear el producto: ' + (error.response?.data?.error || error.message));
    }
  },

  // Actualizar producto
  updateProduct: async (id, productData) => {
    try {
      const response = await productAPI.update(id, productData);
      return response.data;
    } catch (error) {
      console.error('Error updating product:', error);
      throw new Error('Error al actualizar el producto: ' + (error.response?.data?.error || error.message));
    }
  },

  // Eliminar producto
  deleteProduct: async (id) => {
    try {
      const response = await productAPI.delete(id);
      return response.data;
    } catch (error) {
      console.error('Error deleting product:', error);
      throw new Error('Error al eliminar el producto: ' + (error.response?.data?.error || error.message));
    }
  },

  // Buscar productos
  searchProducts: async (searchTerm) => {
    try {
      const products = await productService.getProducts();
      return products.filter(product =>
        product.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (product.descripcion && product.descripcion.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    } catch (error) {
      console.error('Error searching products:', error);
      throw new Error('Error al buscar productos: ' + error.message);
    }
  }
};