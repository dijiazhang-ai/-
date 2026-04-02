import React from 'react';
import styles from './CTA.module.css';

export default function CTA() {
  return (
    <section id="buy" className={styles.cta}>
      <div className={styles.container}>
        <h2 className={styles.title}>用科技重新定义温暖的起点</h2>
        <p className={styles.subtitle}>
          此刻下单，体验前沿发热技术带来的极致舒适。<br/>让 AuraKnee 成为您更长久的健康守护。
        </p>
        <button className={styles.actionBtn}>
          订购体验 — ￥899
        </button>
        <p className={styles.guarantee}>包含 30 天无理由退换及 1 年质保</p>
      </div>
    </section>
  );
}
