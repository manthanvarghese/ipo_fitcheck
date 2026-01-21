import RankingForm from '../components/RankingForm';
import styles from './page.module.css';

export default function Home() {
  return (
    <main className={styles.main}>
      <div className={styles.bgGradient} />

      <header className={styles.header}>
        <h1 className={styles.title}>
          IPO <span className={styles.highlight}>Navigator</span>
        </h1>
        <p className={styles.subtitle}>
          Find the perfect Investment Bank for your public debut.
          <br />
          Data-driven rankings tailored to your company's profile.
        </p>
      </header>

      <section className={styles.formSection}>
        <RankingForm />
      </section>
    </main>
  );
}
