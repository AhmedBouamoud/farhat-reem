import { FadeIn, Section, SectionHeader } from './Section';
import styles from './ParentsGuide.module.css';

const PATHS = [
  {
    number: '01',
    icon: '📖',
    title: 'ابدأ بالفهم',
    text: 'اقرأ معلومات واضحة عن متلازمة داون، وخذ وقتك في صياغة الأسئلة التي تهم أسرتك.',
    link: '#edu',
    action: 'تصفّح المعرفة'
  },
  {
    number: '02',
    icon: '🗺️',
    title: 'اكتشف خدمات قريبة',
    text: 'ابحث في دليل المراكز، ثم تواصل مع الجهة مباشرة للتأكد من الخدمات والمواعيد.',
    action: 'افتح دليل المراكز',
    route: 'centers'
  },
  {
    number: '03',
    icon: '🤝',
    title: 'تواصل مع أسر أخرى',
    text: 'تبادل الخبرات قد يخفف الشعور بالوحدة. شارك بالقدر الذي يناسبك ويحفظ خصوصيتك.',
    link: '#family',
    action: 'اذهب إلى مجتمع الأسر'
  }
];

export default function ParentsGuide({ onNavigateCenters }) {
  return (
    <Section id="parents-guide" alt>
      <SectionHeader
        eyebrow="✦ مساحة للوالدين"
        title="من أين أبدأ؟"
        desc="خطوات بسيطة تساعدك على الوصول إلى المعرفة والخدمات ومساندة الأسرة، دون أن تخوض الرحلة وحدك."
      />
      <div className={styles.grid}>
        {PATHS.map((path, index) => (
          <FadeIn key={path.number} delay={index * 90}>
            <article className={styles.card}>
              <div className={styles.top}>
                <span className={styles.number}>{path.number}</span>
                <span className={styles.icon} aria-hidden="true">{path.icon}</span>
              </div>
              <h3 className={styles.title}>{path.title}</h3>
              <p className={styles.text}>{path.text}</p>
              {path.route === 'centers' ? (
                <button className={styles.action} onClick={onNavigateCenters}>
                  {path.action} <span aria-hidden="true">←</span>
                </button>
              ) : (
                <a className={styles.action} href={path.link}>
                  {path.action} <span aria-hidden="true">←</span>
                </a>
              )}
            </article>
          </FadeIn>
        ))}
      </div>
      <p className={styles.note}>المعلومات هنا للتوعية والمساندة، ولا تغني عن استشارة المختصين في الأمور الطبية أو التعليمية.</p>
    </Section>
  );
}
