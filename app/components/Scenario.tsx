import React from 'react';
import styles from './Scenario.module.css';

export default function Scenario() {
  return (
    <section id="scenario" className={styles.scenario}>
      <div className={styles.container}>
        <div className={styles.textContent}>
          <h2 className={styles.title}>任何场景，<br/>由你定义舒适区</h2>
          <p className={styles.description}>
            不再局限于室内插电，AuraKnee 采用高密度便携电池仓设计。从清晨的户外慢跑，到午后的居家阅读，甚至是高强度工作时的隐秘呵护，其轻薄的属性与强大的续航，让你可以带着温度去任何地方。
          </p>
          <ul className={styles.list}>
            <li><span>✓</span> 长达 8 小时的持久恒温续航</li>
            <li><span>✓</span> 仅 180g 的无感极轻佩戴体验</li>
            <li><span>✓</span> 隐形穿搭，外形丝滑贴肤不起皱</li>
          </ul>
        </div>
        <div className={styles.visualContent}>
          <div className={styles.imagePlaceholder}>
            <span className={styles.imageText}>场景图展示区域 (预留)</span>
          </div>
        </div>
      </div>
    </section>
  );
}
