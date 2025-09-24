import { createContext, useState, useEffect, useContext } from 'react';
import { toast } from 'react-toastify';

const ProductContext = createContext();

// Helper function to get products from localStorage
const getLocalStorage = () => {
  const savedProducts = localStorage.getItem('products');
  return savedProducts ? JSON.parse(savedProducts) : [];
};

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState(getLocalStorage());
  const [loading, setLoading] = useState(false);

  // Save to localStorage whenever products change
  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products));
    console.log(products)
  }, [products]);

  const addProduct = (product) => {
    setLoading(true);
    try {
      const newProduct = {
        ...product,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setProducts([...products, newProduct]);
      toast.success('Product added successfully!');
      return true;
    } catch (error) {
      console.error('Error adding product:', error);
      toast.error('Failed to add product');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateProduct = (id, updatedProduct) => {
    setLoading(true);
    try {
      setProducts(
        products.map((product) =>
          product.id === id ? { ...updatedProduct, id } : product
        )
      );
      toast.success('Product updated successfully!');
      return true;
    } catch (error) {
      console.error('Error updating product:', error);
      toast.error('Failed to update product');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = (id) => {
    setLoading(true);
    try {
      setProducts(products.filter((product) => product.id !== id));
      toast.success('Product deleted successfully!');
      return true;
    } catch (error) {
      console.error('Error deleting product:', error);
      toast.error('Failed to delete product');
      return false;
    } finally {
      setLoading(false);
    }
  };

  const getProductById = (id) => {
    return products.find((product) => product.id === id);
  };

  return (
    <ProductContext.Provider
      value={{
        products,
        loading,
        addProduct,
        updateProduct,
        deleteProduct,
        getProductById,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
};

export default ProductContext;
