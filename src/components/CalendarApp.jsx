"use client";

import React, { useState, useEffect } from 'react';
import CalendarCard from './CalendarCard';
import SubscriptionCard from './SubscriptionCard';
import AddSubscriptionModal from './AddSubscriptionModal';
import styles from './CalendarApp.module.css';
import { Plus } from 'lucide-react';
import { getDate, getMonth, isSameDay } from 'date-fns';

export default function CalendarApp() {
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  // Default mock data to match the mockup
  const [subscriptions, setSubscriptions] = useState([
    {
      id: 'mock-1',
      name: 'Apple TV+',
      price: 6.99,
      frequency: 'monthly',
      billingDate: '2022-02-15'
    }
  ]);
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('subscriptions_v2');
    if (saved) {
      try {
        setSubscriptions(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse", e);
      }
    }
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem('subscriptions_v2', JSON.stringify(subscriptions));
    }
  }, [subscriptions, isLoaded]);

  const handleAddSubscription = (newSub) => {
    setSubscriptions([...subscriptions, newSub]);
  };

  const handleDeleteSubscription = (id) => {
    setSubscriptions(subscriptions.filter(sub => sub.id !== id));
  };

  const filteredSubscriptions = subscriptions.filter(sub => {
    if (!sub.billingDate) return false;
    const subDate = new Date(sub.billingDate);
    
    // For monthly, match the day of the month
    if (sub.frequency === 'monthly') {
      return getDate(subDate) === getDate(selectedDate);
    }
    
    // For yearly, match day and month
    if (sub.frequency === 'yearly') {
      return getDate(subDate) === getDate(selectedDate) && getMonth(subDate) === getMonth(selectedDate);
    }

    return isSameDay(subDate, selectedDate);
  });

  if (!isLoaded) return null;

  return (
    <div className={styles.appContainer}>
      <div className={styles.topRightGlobal}>
        <button className={styles.addBtn} onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> Add Subscription
        </button>
      </div>

      <div className={styles.content}>
        <CalendarCard 
          selectedDate={selectedDate} 
          onSelectDate={setSelectedDate} 
          subscriptions={subscriptions}
        />
        
        <div className={styles.subscriptionsList}>
          {filteredSubscriptions.length > 0 ? (
            filteredSubscriptions.map(sub => (
              <SubscriptionCard 
                key={sub.id} 
                subscription={sub} 
                onDelete={handleDeleteSubscription}
              />
            ))
          ) : (
            <div className={styles.emptyState}>
              No subscriptions due on this date.
            </div>
          )}
        </div>
      </div>

      <AddSubscriptionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleAddSubscription} 
      />
    </div>
  );
}
