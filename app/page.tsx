import Link from 'next/link';
import styles from './page.module.css';

export default function Home() {
  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1>Delicious Food<br />Delivered Fast</h1>
          <p>Order your favorite meals anytime, anywhere.</p>
          <Link href="/menu" className={styles.btn}>Order Now</Link>
        </div>
      </section>

      <section className={styles.features}>
        {[
          { title: '⚡ Fast Delivery', desc: 'Get your food delivered in minutes.' },
          { title: '🥗 Fresh Food', desc: 'Made with fresh ingredients daily.' },
          { title: '💰 Best Prices', desc: 'Affordable meals for everyone.' },
        ].map(({ title, desc }) => (
          <div key={title} className={styles.card}>
            <h2>{title}</h2>
            <p>{desc}</p>
          </div>
        ))}
      </section>

      <footer className={styles.footer}>
        <p>© 2026 FoodExpress. All Rights Reserved.</p>
      </footer>
    </>
  );
}
