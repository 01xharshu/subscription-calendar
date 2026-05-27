import React from 'react';
import { format, addMonths, subMonths } from 'date-fns';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import styles from './Header.module.css';

export default function Header({ currentDate, setCurrentDate, totalMonthlyCost }) {
  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));
  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));

  return (
    <div className={styles.headerContainer}>
      <div className={styles.monthHeaderRow}>
        <h2 className={styles.monthTitle}>{format(currentDate, 'MMMM, yyyy')}</h2>
        <div className={styles.totalCost}>${totalMonthlyCost.toFixed(2)}/mo</div>
      </div>

      <div className={styles.controlsRow}>
        <div className={styles.legend}>
          <div className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.monthly}`}></span> Monthly
          </div>
          <div className={styles.legendItem}>
            <span className={`${styles.dot} ${styles.yearly}`}></span> Yearly
          </div>
        </div>
        
        <div className={styles.arrows}>
          <button className={styles.iconBtn} onClick={handlePrevMonth}>
            <ChevronLeft size={18} />
          </button>
          <button className={styles.iconBtn} onClick={handleNextMonth}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}
