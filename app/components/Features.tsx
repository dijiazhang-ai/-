import React from 'react';
import styles from './Features.module.css';

export default function Features() {
  const features = [
    {
      title: "石墨烯秒热科技",
      description: "特质高密度石墨烯发热膜，开启后 3 秒即刻感受到温热，热能均匀渗透至关节深处肌理。"
    },
    {
      title: "3D 人体工学无缝贴合",
      description: "基于上万次关节动态数据验证建模，无缝贴合您的膝部曲线，不影响任何日常活动与运动表现。"
    },
    {
      title: "智能矩阵温控",
      description: "内置高精度 NTC 传感器与微处理器，实时监测并动态调整温度，防止低温烫伤，享受持续恒温暖护。"
    }
  ];

  return (
    <section id="features" className={styles.features}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>突破性科技<br/>只为纯粹的感官舒适</h2>
        <div className={styles.grid}>
          {features.map((item, i) => (
            <div key={i} className={styles.card}>
              <div className={styles.iconPlaceholder}></div>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              <p className={styles.cardDesc}>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
