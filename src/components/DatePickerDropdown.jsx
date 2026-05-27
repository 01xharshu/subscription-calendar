import React, { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { 
  format, addMonths, subMonths, startOfMonth, endOfMonth, 
  startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay 
} from 'date-fns';
import styles from './DatePickerDropdown.module.css';

export default function DatePickerDropdown({ selectedDate, onSelect }) {
  const [currentMonth, setCurrentMonth] = useState(startOfMonth(selectedDate));

  const handlePrevMonth = (e) => {
    e.preventDefault();
    setCurrentMonth(subMonths(currentMonth, 1));
  };
  
  const handleNextMonth = (e) => {
    e.preventDefault();
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const days = eachDayOfInterval({ start: startDate, end: endDate });
  const weekDays = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

  return (
    <div className={styles.dropdownContainer}>
      <div className={styles.header}>
        <button className={styles.navBtn} onClick={handlePrevMonth}>
          <ChevronLeft size={16} />
        </button>
        <div className={styles.monthLabel}>
          {format(currentMonth, 'MMMM yyyy')}
        </div>
        <button className={styles.navBtn} onClick={handleNextMonth}>
          <ChevronRight size={16} />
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
          const isSelected = isSameDay(day, selectedDate);
          
          return (
            <button
              key={day.toString()}
              onClick={(e) => {
                e.preventDefault();
                onSelect(day);
              }}
              className={`
                ${styles.dayBtn} 
                ${!isCurrentMonth ? styles.dimmedDay : ''} 
                ${isSelected ? styles.selectedDay : ''}
              `}
            >
              {format(day, 'd')}
            </button>
          );
        })}
      </div>
    </div>
  );
}
