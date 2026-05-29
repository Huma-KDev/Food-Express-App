import Link from 'next/link';
import styles from './login.module.css';

export default function LoginPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.box}>
        <h1>Login</h1>
        <p>Welcome back to FoodExpress</p>
        <form className={styles.form}>
          <input type="email" placeholder="Email Address" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">Login</button>
        </form>
        <p className={styles.switch}>Don&apos;t have an account? <Link href="/signup">Sign Up</Link></p>
      </div>
    </div>
  );
}
