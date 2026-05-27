import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, HelpCircle } from 'lucide-react';
import { format } from 'date-fns';
import styles from './AddSubscriptionModal.module.css';
import DatePickerDropdown from './DatePickerDropdown';

export default function AddSubscriptionModal({ isOpen, onClose, onSave }) {
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');
  const [frequency, setFrequency] = useState('monthly');
  const [billingDate, setBillingDate] = useState(new Date());
  const [isDatePickerOpen, setIsDatePickerOpen] = useState(false);

  if (!isOpen) return null;

  const handleSave = () => {
    if (!name || !price) return;
    onSave({
      id: Date.now().toString(),
      name,
      price: parseFloat(price),
      frequency,
      billingDate: format(billingDate, 'yyyy-MM-dd')
    });
    setName('');
    setPrice('');
    setFrequency('monthly');
    setBillingDate(new Date());
    onClose();
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modalContainer}>
        <div className={styles.header}>
          <h2 className={styles.title}>Add Subscription</h2>
          <button className={styles.closeBtn} onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className={styles.formGroupRow}>
          <button className={styles.iconPickerBtn}>
            ?
          </button>
          <input 
            type="text" 
            className={styles.input} 
            placeholder="Netflix, Spotify..." 
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div className={styles.formGroup}>
          <div className={styles.priceInputWrapper}>
            <span className={styles.currencyPrefix}>$</span>
            <input 
              type="number" 
              className={`${styles.input} ${styles.priceInput}`} 
              placeholder="9.99" 
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              step="0.01"
              min="0"
            />
          </div>
        </div>

        <div className={styles.toggleGroup}>
          <button 
            className={`${styles.toggleBtn} ${frequency === 'monthly' ? styles.activeToggle : ''}`}
            onClick={() => setFrequency('monthly')}
          >
            Monthly
          </button>
          <button 
            className={`${styles.toggleBtn} ${frequency === 'yearly' ? styles.activeToggle : ''}`}
            onClick={() => setFrequency('yearly')}
          >
            Yearly
          </button>
        </div>

        <div className={styles.formGroup}>
          <label className={styles.label}>Billing date</label>
          <div className={styles.datePickerWrapper}>
            <button 
              className={styles.dateInputBtn}
              onClick={() => setIsDatePickerOpen(!isDatePickerOpen)}
            >
              <CalendarIcon size={16} className={styles.calendarIcon} />
              {format(billingDate, 'MMMM do, yyyy')}
            </button>
            
            {isDatePickerOpen && (
              <DatePickerDropdown 
                selectedDate={billingDate} 
                onSelect={(date) => {
                  setBillingDate(date);
                  setIsDatePickerOpen(false);
                }} 
              />
            )}
          </div>
        </div>

        <button className={styles.saveBtn} onClick={handleSave}>
          Save
        </button>
      </div>
    </div>
  );
}
