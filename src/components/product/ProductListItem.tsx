import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import { formatCurrency, calculateDiscountedPrice } from '@/utils/helpers';
import styles from './ProductListItem.module.css';

interface ProductListItemProps {
  product: Product;
}

export function ProductListItem({ product }: ProductListItemProps) {
  const discountedPrice = calculateDiscountedPrice(product.price, product.discountPercentage);

  return (
    <Link to={`/product/${product.id}`} className={styles.item}>
      <div className={styles.imageContainer}>
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className={styles.image}
        />
      </div>
      
      <div className={styles.content}>
        <div className={styles.header}>
          <div>
            <div className={styles.category}>{product.category}</div>
            <h3 className={styles.title}>{product.title}</h3>
          </div>
          {product.discountPercentage > 0 && (
            <span className={styles.badge}>
              -{Math.round(product.discountPercentage)}%
            </span>
          )}
        </div>
        
        <p className={styles.description}>{product.description}</p>
        
        <div className={styles.footer}>
          <div className={styles.pricing}>
            {product.discountPercentage > 0 ? (
              <>
                <span className={styles.discountedPrice}>
                  {formatCurrency(discountedPrice)}
                </span>
                <span className={styles.originalPrice}>
                  {formatCurrency(product.price)}
                </span>
              </>
            ) : (
              <span className={styles.price}>
                {formatCurrency(product.price)}
              </span>
            )}
          </div>
          
          <div className={styles.meta}>
            <div className={styles.rating}>
              <span className={styles.star}>⭐</span>
              <span>{product.rating.toFixed(1)}</span>
            </div>
            
            <div className={styles.stock}>
              {product.stock > 0 ? (
                <span className={styles.inStock}>In Stock ({product.stock})</span>
              ) : (
                <span className={styles.outOfStock}>Out of Stock</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
