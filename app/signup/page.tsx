import Link from 'next/link';
import styles from './signup.module.css';

export default function SignupPage() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.box}>
        <h1>Sign Up</h1>
        <p>Create a free account or <Link href="/login">log in</Link></p>
        <form className={styles.form}>
          <div className={styles.field}>
            <label>Email</label>
            <input type="email" placeholder="Email address" required />
          </div>
          <div className={styles.field}>
            <label>Username</label>
            <input type="text" placeholder="Enter your username" required />
          </div>
          <div className={styles.field}>
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
          </div>
          <button type="submit">Sign Up</button>
        </form>
      </div>
    </div>
  );
}
