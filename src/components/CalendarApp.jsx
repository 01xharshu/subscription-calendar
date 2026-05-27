"use client";

import React, { useState, useEffect } from 'react';
import Header from './Header';
import CalendarGrid from './CalendarGrid';
import AddSubscriptionModal from './AddSubscriptionModal';
import styles from './CalendarApp.module.css';

import { Plus, Code, Sun } from 'lucide-react';

export default function CalendarApp() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [subscriptions, setSubscriptions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem('subscriptions');
    if (saved) {
      try {
        setSubscriptions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse subscriptions from local storage", e);
      }
    }
    setIsLoaded(true);
  }, []);

  // Save to local storage on change
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('subscriptions', JSON.stringify(subscriptions));
    }
  }, [subscriptions, isLoaded]);

  // Calculate total monthly cost
  // Assume we have prices and frequencies. For now just standard sum.
  const totalMonthlyCost = subscriptions.reduce((acc, sub) => {
    let cost = Number(sub.price) || 0;
    if (sub.frequency === 'yearly') {
      cost = cost / 12;
    }
    return acc + cost;
  }, 0);

  const handleAddSubscription = (newSub) => {
    setSubscriptions([...subscriptions, newSub]);
  };

  if (!isLoaded) return null; // Avoid hydration mismatch

  return (
    <div className={styles.appContainer}>
      <div className={styles.topRightGlobal}>
        <button className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Add Subscription
        </button>
      </div>

      <div className={styles.content}>
        <Header 
          currentDate={currentDate} 
          setCurrentDate={setCurrentDate} 
          totalMonthlyCost={totalMonthlyCost}
        />
        
        <CalendarGrid 
          currentDate={currentDate} 
          subscriptions={subscriptions}
        />

        <div className={styles.largeTitleContainer}>
          <h1 className={styles.largeTitle}>
            Subscription <span className={styles.italicTracker}>Tracker</span>
          </h1>
        </div>
      </div>

      <div className={styles.footerGlobal}>
        built by <span className={styles.highlight}>sachi</span>
      </div>

      <div className={styles.bottomRightGlobal}>
        <button className={styles.iconBtnMinimal}><Code size={18} /></button>
        <button className={styles.iconBtnMinimal}><Sun size={18} /></button>
      </div>

      <AddSubscriptionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddSubscription} 
      />
    </div>
  );
}
