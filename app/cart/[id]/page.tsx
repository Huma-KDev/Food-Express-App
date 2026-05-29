import { notFound } from 'next/navigation';
import Link from 'next/link';
import { products } from '@/lib/products';
import styles from './cart.module.css';
import sharedStyles from '../../shared.module.css';

export async function generateStaticParams() {
  return products.map((p) => ({ id: String(p.id) }));
}

export default async function CartPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = products.find((p) => p.id === Number(id));
  if (!product) notFound();

  return (
    <>
      <section className={styles.section}>
        <h1>Your Cart</h1>

        <div className={styles.item}>
          <img src={product.image} alt={product.name} />
          <div className={styles.details}>
            <span className={styles.categoryTag}>{product.category}</span>
            <h2>{product.name}</h2>
            <p className={styles.desc}>{product.description}</p>
            <p className={styles.price}>Price: {product.price.toLocaleString()}rs</p>
            <p className={styles.qty}>Quantity: 1</p>
          </div>
        </div>

        <div className={styles.summary}>
          <div className={styles.totalRow}>
            <span>Subtotal</span>
            <span>{product.price.toLocaleString()}rs</span>
          </div>
          <div className={styles.totalRow}>
            <span>Delivery</span>
            <span className={styles.free}>Free</span>
          </div>
          <div className={`${styles.totalRow} ${styles.grandTotal}`}>
            <span>Total</span>
            <span>{product.price.toLocaleString()}rs</span>
          </div>

          <button className={styles.checkoutBtn}>Proceed to Checkout</button>
          <Link href="/menu" className={styles.backLink}>← Continue Shopping</Link>
        </div>
      </section>

      <footer className={sharedStyles.footer}>
        <p>© 2026 FoodExpress. All Rights Reserved.</p>
      </footer>
    </>
  );
}
