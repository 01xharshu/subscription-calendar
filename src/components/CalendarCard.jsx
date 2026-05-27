import React, { useState } from 'react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  eachDayOfInterval, isSameMonth, isSameDay, startOfWeek, endOfWeek,
  getDate, getMonth
} from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './CalendarCard.module.css';

export default function CalendarCard({ selectedDate, onSelectDate, subscriptions = [] }) {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(selectedDate || new Date()));

  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));
  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  
  // Week starts on Monday (weekStartsOn: 1)
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];

  // Helper to check if a day has any subscriptions
  const hasSubscriptions = (day) => {
    return subscriptions.some(sub => {
      if (!sub.billingDate) return false;
      const subDate = new Date(sub.billingDate);
      if (sub.frequency === 'monthly') {
        return getDate(subDate) === getDate(day);
      }
      if (sub.frequency === 'yearly') {
        return getDate(subDate) === getDate(day) && getMonth(subDate) === getMonth(day);
      }
      return isSameDay(subDate, day);
    });
  };

  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <button className={styles.navBtn} onClick={handlePrevMonth}>
          <ChevronLeft size={20} strokeWidth={2.5} />
        </button>
        <h2 className={styles.monthTitle}>{format(currentMonth, 'MMMM yyyy')}</h2>
        <button className={styles.navBtn} onClick={handleNextMonth}>
          <ChevronRight size={20} strokeWidth={2.5} />
        </button>
      </div>

      <div className={styles.weekDays}>
        {weekDays.map(day => (
          <div key={day} className={styles.weekDay}>{day}</div>
        ))}
      </div>

      <div className={styles.daysGrid}>
        {days.map(day => {
          const isCurrentMonth = isSameMonth(day, currentMonth);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const hasSubs = hasSubscriptions(day);
          
          return (
            <button
              key={day.toString()}
              onClick={() => onSelectDate(day)}
              className={`
                ${styles.dayBtn} 
                ${!isCurrentMonth ? styles.dimmedDay : ''} 
                ${isSelected ? styles.selectedDay : ''}
              `}
            >
              <span>{format(day, 'd')}</span>
              {hasSubs && <div className={styles.dotIndicator} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
