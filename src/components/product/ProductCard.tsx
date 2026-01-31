import { Link } from 'react-router-dom';
import type { Product } from '@/types/product';
import { formatCurrency, calculateDiscountedPrice, truncateText } from '@/utils/helpers';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const discountedPrice = calculateDiscountedPrice(product.price, product.discountPercentage);

  return (
    <Link to={`/product/${product.id}`} className={styles.card}>
      <div className={styles.imageContainer}>
        <img 
          src={product.thumbnail} 
          alt={product.title}
          className={styles.image}
        />
        {product.discountPercentage > 0 && (
          <span className={styles.badge}>
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </div>
      
      <div className={styles.content}>
        <div className={styles.category}>{product.category}</div>
        <h3 className={styles.title}>{truncateText(product.title, 50)}</h3>
        <p className={styles.description}>{truncateText(product.description, 80)}</p>
        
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
          
          <div className={styles.rating}>
            <span className={styles.star}>⭐</span>
            <span>{product.rating.toFixed(1)}</span>
          </div>
        </div>
        
        <div className={styles.stock}>
          {product.stock > 0 ? (
            <span className={styles.inStock}>In Stock ({product.stock})</span>
          ) : (
            <span className={styles.outOfStock}>Out of Stock</span>
          )}
        </div>
      </div>
    </Link>
  );
}
