import React from 'react';
import { 
  startOfMonth, endOfMonth, startOfWeek, endOfWeek, 
  eachDayOfInterval, format, isSameMonth, isToday 
} from 'date-fns';
import styles from './CalendarGrid.module.css';

export default function CalendarGrid({ currentDate, subscriptions = [] }) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const dateFormat = "d";
  const days = eachDayOfInterval({
    start: startDate,
    end: endDate
  });

  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={styles.gridContainer}>
      <div className={styles.weekDays}>
        {weekDays.map(day => (
          <div className={styles.weekDayCell} key={day}>{day}</div>
        ))}
      </div>
      
      <div className={styles.daysGrid}>
        {days.map((day, i) => {
          const isCurrentMonth = isSameMonth(day, monthStart);
          
          // Find subscriptions for this day
          const dayDate = day.getDate();
          const dayMonth = day.getMonth();
          
          const subsOnThisDay = subscriptions.filter(sub => {
            if (!sub.billingDate) return false;
            const subDate = new Date(sub.billingDate);
            // Ignore invalid dates
            if (isNaN(subDate.getTime())) return false;
            
            if (sub.frequency === 'monthly') {
               // Matches if the day of the month is the same
               return subDate.getDate() === dayDate;
            } else if (sub.frequency === 'yearly') {
               // Matches if month and day of the month are the same
               return subDate.getDate() === dayDate && subDate.getMonth() === dayMonth;
            }
            return false;
          });
          
          return (
            <div 
              key={day.toString()} 
              className={`${styles.dayCell} ${!isCurrentMonth ? styles.dimmed : styles.active}`}
            >
              <div className={styles.dotsContainer}>
                {subsOnThisDay.map(sub => (
                  <span 
                    key={sub.id} 
                    className={`${styles.dot} ${sub.frequency === 'monthly' ? styles.monthlyDot : styles.yearlyDot}`}
                    title={`${sub.name} - $${sub.price}`}
                  />
                ))}
              </div>
              <span className={styles.dateNumber}>{format(day, dateFormat)}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
