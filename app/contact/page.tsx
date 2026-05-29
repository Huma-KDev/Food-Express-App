import styles from './contact.module.css';

export default function ContactPage() {
  return (
    <div className={styles.wrapper}>
      <section className={styles.contact}>
        <h1>Contact Us</h1>
        <p>We&apos;d love to hear from you. Send us a message!</p>
        <form className={styles.form}>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea placeholder="Your Message" rows={5}></textarea>
          <button type="submit">Send Message</button>
        </form>
      </section>
    </div>
  );
}
