import Link from 'next/link';
import { products } from '@/lib/products';
import styles from './menu.module.css';
import sharedStyles from '../shared.module.css';

export default function MenuPage() {
  return (
    <>
      <section className={styles.pageTitle}>
        <h1>Our Menu</h1>
        <p>Fresh, delicious meals made to order</p>
      </section>

      <section className={styles.grid}>
        {products.map((product) => (
          <div key={product.id} className={styles.card}>
            <div className={styles.imgWrapper}>
              <img src={product.image} alt={product.name} />
              <span className={styles.badge}>{product.category}</span>
            </div>
            <div className={styles.info}>
              <h2>{product.name}</h2>
              <p className={styles.desc}>{product.description}</p>
              <div className={styles.footer}>
                <span className={styles.price}>{product.price.toLocaleString()}rs</span>
                <Link href={`/cart/${product.id}`} className={styles.orderBtn}>
                  Order Now
                </Link>
              </div>
            </div>
          </div>
        ))}
      </section>

      <footer className={sharedStyles.footer}>
        <p>© 2026 FoodExpress. All Rights Reserved.</p>
      </footer>
    </>
  );
}
