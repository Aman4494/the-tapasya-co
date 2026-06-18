// src/hooks/useProducts.js
import { useEffect, useState, useCallback } from 'react';
import { getProducts, getProduct, getProductsByCategory } from '../services/api';

/**
 * Fetches the full product catalog (or a category subset) and exposes
 * { products, loading, error, refetch }.
 *
 * @param {string} category - optional category filter, defaults to 'all'
 */
export function useProducts(category = 'all') {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data =
        category && category !== 'all'
          ? await getProductsByCategory(category)
          : await getProducts();
      setProducts(data);
    } catch (err) {
      setError(err.message || 'Failed to load products.');
    } finally {
      setLoading(false);
    }
  }, [category]);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  return { products, loading, error, refetch: fetchProducts };
}

/**
 * Fetches a single product by id and exposes { product, loading, error }.
 *
 * @param {string|number} id - the product id, typically from useParams()
 */
export function useProduct(id) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;
    setLoading(true);
    setError(null);

    getProduct(id)
      .then((data) => {
        if (!isMounted) return;
        if (!data) {
          setError('Product not found.');
        } else {
          setProduct(data);
        }
      })
      .catch((err) => {
        if (isMounted) setError(err.message || 'Failed to load product.');
      })
      .finally(() => {
        if (isMounted) setLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, [id]);

  return { product, loading, error };
}
