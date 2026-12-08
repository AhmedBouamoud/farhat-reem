import { STATS } from '../data';
import styles from './Hero.module.css';

function StatItem({ val, label, src, sourceUrl }) {
  return (
    <div className={styles.statItem}>
      <div className={styles.statVal}>{val}</div>
      <div className={styles.statLabel}>{label}</div>
      <a className={styles.statSrc} href={sourceUrl} target="_blank" rel="noreferrer">
        المصدر: {src} ↗
      </a>
    </div>
  );
}

export default function Hero() {
  return (
    <section className={styles.hero} id="hero">
      <div className={styles.blob1}/>
      <div className={styles.blob2}/>
      <div className={styles.blob3}/>
      <div className={styles.left}>
        <div className={styles.badge}>🎗️ منصة عربية للأشخاص ذوي متلازمة داون وأسرهم</div>
        <h1 className={styles.title}>
          مجتمعٌ يرى<br/>
          <span className={styles.gold}>قدراتهم</span> ويحتفي<br/>
          بحكاياتهم
        </h1>
        <p className={styles.desc}>
          معرفة موثوقة، وتجارب أسرية، وروابط نافعة تساعد على التعلم والمشاركة والعيش بكرامة — مع مساحة خاصة تحتفي برحلة ريم.
        </p>
        <div className={styles.actions}>
          <a href="#edu" className={styles.btnBlue}>🚀 ابدأ الرحلة</a>
          <a href="#rim" className={styles.btnYellow}>🌸 ركن ريم</a>
        </div>
        <div className={styles.stats}>
          {STATS.map(s => <StatItem key={s.val} {...s}/>)}
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.photoWrap}>
          <div className={styles.floatBadge}>
            🎭 لحظة فنية من رحلة ريم<br/>
            <small>عرض مسرحي ✨</small>
          </div>
          <img src="/rim-stage.jpg" alt="ريم على المسرح" className={styles.mainPhoto}/>
          <img src="/rim-paint.jpg" alt="ريم ترسم" className={styles.floatA}/>
          <img src="/rim-pool.jpg" alt="ريم في الماء" className={styles.floatB}/>
        </div>
      </div>
    </section>
  );
}
