import styles from './about.module.css';
import sharedStyles from '../shared.module.css';

export default function AboutPage() {
  return (
    <>
      <section className={styles.about}>
        <h1>About Us</h1>
        <img
          src="https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=80"
          alt="Our Team"
          className={styles.img}
        />
        <div className={styles.text}>
          <p>Welcome to <strong>FoodExpress</strong> — your trusted partner for fast, fresh, and delicious food delivery.</p>
          <p>At FoodExpress, we believe great food should be just a few clicks away. Our mission is to connect hungry customers with their favorite meals from the best local restaurants while providing a smooth and reliable delivery experience.</p>
          <p>Whether you are craving juicy burgers, cheesy pizzas, creamy pasta, or tasty desserts, FoodExpress makes ordering food simple, quick, and convenient.</p>

          <h2>Why Choose FoodExpress?</h2>
          <ul>
            {[
              'Fast and reliable delivery',
              'Freshly prepared meals',
              'Affordable prices',
              'Easy online ordering',
              'Friendly customer support',
            ].map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
          <p>Thank you for choosing FoodExpress. We look forward to serving you!</p>
        </div>
      </section>
      <footer className={sharedStyles.footer}>
        <p>© 2026 FoodExpress. All Rights Reserved.</p>
      </footer>
    </>
  );
}
