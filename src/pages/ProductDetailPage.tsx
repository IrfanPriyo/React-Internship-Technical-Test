import { useParams, Link, Navigate } from 'react-router-dom';
import { useProduct } from '@/hooks';
import { Loading, ErrorMessage } from '@/components/common';
import { formatCurrency, calculateDiscountedPrice } from '@/utils/helpers';
import styles from './ProductDetailPage.module.css';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const productId = id ? parseInt(id, 10) : undefined;

  const { product, isLoading, isError, error } = useProduct(productId);

  // Invalid ID
  if (!productId || isNaN(productId)) {
    return <Navigate to="/" replace />;
  }

  if (isLoading) {
    return <Loading message="Loading product details..." />;
  }

  if (isError) {
    return (
      <div className={styles.container}>
        <ErrorMessage 
          message={error?.message || 'Product not found'} 
        />
        <div className={styles.backLink}>
          <Link to="/">← Back to Products</Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className={styles.container}>
        <ErrorMessage message="Product not found" />
        <div className={styles.backLink}>
          <Link to="/">← Back to Products</Link>
        </div>
      </div>
    );
  }

  const discountedPrice = calculateDiscountedPrice(product.price, product.discountPercentage);

  return (
    <div className={styles.container}>
      <div className={styles.breadcrumb}>
        <Link to="/" className={styles.breadcrumbLink}>Products</Link>
        <span className={styles.breadcrumbSeparator}>/</span>
        <span>{product.title}</span>
      </div>

      <div className={styles.content}>
        <div className={styles.gallery}>
          <div className={styles.mainImage}>
            <img src={product.images[0] || product.thumbnail} alt={product.title} />
          </div>
          {product.images.length > 1 && (
            <div className={styles.thumbnails}>
              {product.images.map((image, index) => (
                <div key={index} className={styles.thumbnail}>
                  <img src={image} alt={`${product.title} - ${index + 1}`} />
                </div>
              ))}
            </div>
          )}
        </div>

        <div className={styles.details}>
          <div className={styles.category}>{product.category}</div>
          <h1 className={styles.title}>{product.title}</h1>
          
          <div className={styles.rating}>
            <span className={styles.star}>⭐</span>
            <span className={styles.ratingValue}>{product.rating.toFixed(1)}</span>
            <span className={styles.ratingText}>Rating</span>
          </div>

          <div className={styles.pricing}>
            {product.discountPercentage > 0 ? (
              <>
                <div className={styles.priceRow}>
                  <span className={styles.discountedPrice}>
                    {formatCurrency(discountedPrice)}
                  </span>
                  <span className={styles.badge}>
                    -{Math.round(product.discountPercentage)}% OFF
                  </span>
                </div>
                <div className={styles.originalPrice}>
                  Original: {formatCurrency(product.price)}
                </div>
                <div className={styles.savings}>
                  You save: {formatCurrency(product.price - discountedPrice)}
                </div>
              </>
            ) : (
              <div className={styles.price}>
                {formatCurrency(product.price)}
              </div>
            )}
          </div>

          <div className={styles.stock}>
            {product.stock > 0 ? (
              <>
                <span className={styles.stockIndicator}>●</span>
                <span className={styles.inStock}>In Stock ({product.stock} available)</span>
              </>
            ) : (
              <>
                <span className={styles.stockIndicator}>●</span>
                <span className={styles.outOfStock}>Out of Stock</span>
              </>
            )}
          </div>

          <div className={styles.description}>
            <h2 className={styles.sectionTitle}>Description</h2>
            <p>{product.description}</p>
          </div>

          <div className={styles.specifications}>
            <h2 className={styles.sectionTitle}>Specifications</h2>
            <dl className={styles.specsList}>
              <div className={styles.specItem}>
                <dt>Brand</dt>
                <dd>{product.brand}</dd>
              </div>
              <div className={styles.specItem}>
                <dt>Category</dt>
                <dd>{product.category}</dd>
              </div>
              <div className={styles.specItem}>
                <dt>Product ID</dt>
                <dd>#{product.id}</dd>
              </div>
            </dl>
          </div>

          <div className={styles.actions}>
            <Link to="/" className={styles.backButton}>
              ← Back to Products
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
