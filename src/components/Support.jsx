import { Section, SectionHeader, FadeIn } from './Section';
import styles from './Support.module.css';

const ITEMS = [
  {
    ico: '💬',
    h: 'تواصل مع إدارة المنصة',
    p: 'للاستفسار عن المحتوى والموارد. المنصة لا تقدّم تشخيصاً أو علاجاً طبياً.',
    btn: 'راسلنا',
    link: 'https://wa.me/212662087421'
  },
  {
    ico: '🏫',
    h: 'دليل المراكز',
    p: 'ابحث عن مراكز وخدمات الدعم القريبة منك في دليل المراكز.',
    btn: 'استعرض الدليل',
    action: 'centers'
  },
  {
    ico: '🤝',
    h: 'تجارب الأسر',
    p: 'تعرّف على تجارب أسر أخرى وشارك ما يناسبك من خبرتك.',
    btn: 'انتقل إلى المجتمع',
    link: '#family'
  },
  {
    ico: '📚',
    h: 'المعرفة العلمية',
    p: 'اطّلع على مقالات مبسّطة وروابط للمصادر العلمية.',
    btn: 'تصفّح المعرفة',
    link: '#edu'
  }
];

export default function Support({ onNavigateCenters }) {
  return (
    <Section id="support" blue>
      <SectionHeader eyebrow="✦ الموارد والدعم" title="نحن هنا لأجلكم" desc="مسارات عملية للوصول إلى المعرفة والتواصل والموارد" eyeColor="var(--b)"/>
      <div className={styles.grid}>
        {ITEMS.map((s, i) => (
          <FadeIn key={s.h} delay={i * 80}>
            <div className={styles.card}>
              <div className={styles.ico}>{s.ico}</div>
              <h3 className={styles.h}>{s.h}</h3>
              <p className={styles.p}>{s.p}</p>
              {s.action === 'centers' ? (
                <button className={styles.btn} onClick={onNavigateCenters}>{s.btn} →</button>
              ) : (
                <a
                  href={s.link}
                  className={styles.btn}
                  target={s.link.startsWith('https:') ? '_blank' : undefined}
                  rel={s.link.startsWith('https:') ? 'noopener noreferrer' : undefined}
                >
                  {s.btn} →
                </a>
              )}
            </div>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
