import React, { createContext, useState } from 'react';

export const DealContext = createContext();

export const DealProvider = ({ children }) => {
  const [deals, setDeals] = useState([
    {
      id: '1',
      restaurantName: 'Joe\'s Pizza',
      itemName: 'Pepperoni Slice',
      originalPrice: 3.50,
      discountPrice: 1.50,
      expiryTime: new Date(Date.now() + 1000 * 60 * 60 * 2), // 2 hours from now
      distance: 0.5, // miles
      availableStock: 10,
    },
    {
      id: '2',
      restaurantName: 'Sushi World',
      itemName: 'Salmon Roll',
      originalPrice: 8.00,
      discountPrice: 4.00,
      expiryTime: new Date(Date.now() + 1000 * 60 * 30), // 30 mins
      distance: 1.2,
      availableStock: 5,
    }
  ]);

  const addDeal = (deal) => {
    setDeals([...deals, { ...deal, id: Date.now().toString() }]);
  };

  return (
    <DealContext.Provider value={{ deals, addDeal }}>
      {children}
    </DealContext.Provider>
  );
};
