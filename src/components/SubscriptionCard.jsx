import React, { useState, useRef, useEffect } from 'react';
import { Monitor, MoreVertical, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import styles from './SubscriptionCard.module.css';

export default function SubscriptionCard({ subscription, onDelete }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuRef]);

  // Use a fallback date if needed
  const dateStr = subscription.billingDate 
    ? format(new Date(subscription.billingDate), 'dd MMM, yyyy')
    : 'Unknown Date';

  // Format price with comma and EUR, as requested/shown in the mockup
  const priceFormatted = Number(subscription.price).toFixed(2).replace('.', ',');

  return (
    <div className={styles.card}>
      <div className={styles.iconContainer}>
        <Monitor size={24} />
      </div>
      
      <div className={styles.details}>
        <div className={styles.title}>{subscription.name}</div>
        <div className={styles.date}>{dateStr}</div>
      </div>
      
      <div className={styles.priceContainer}>
        <span className={styles.price}>{priceFormatted} EUR</span>
        <div className={styles.menuContainer} ref={menuRef}>
          <button 
            className={styles.menuBtn} 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <MoreVertical size={20} />
          </button>
          
          {isMenuOpen && (
            <div className={styles.dropdown}>
              <button 
                className={styles.deleteBtn}
                onClick={() => {
                  onDelete(subscription.id);
                  setIsMenuOpen(false);
                }}
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
