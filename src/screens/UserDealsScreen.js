import React, { useContext, useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { DealContext } from '../context/DealContext';
import { MapPin, Clock } from 'lucide-react';

const DealCard = ({ deal }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date().getTime();
      const expiry = new Date(deal.expiryTime).getTime();
      const distance = expiry - now;

      if (distance < 0) {
        setTimeLeft('Expired');
        return;
      }

      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const formattedHours = hours.toString().padStart(2, '0');
      const formattedMinutes = minutes.toString().padStart(2, '0');
      setTimeLeft(`${formattedHours}h ${formattedMinutes}m`);
    };

    updateCountdown();
    const interval = setInterval(updateCountdown, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [deal.expiryTime]);

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.restaurantName}>{deal.restaurantName}</Text>
        <View style={styles.distanceBadge}>
          <MapPin size={14} color="#FF6B6B" />
          <Text style={styles.distanceText}>{deal.distance} mi</Text>
        </View>
      </View>
      <Text style={styles.itemName}>{deal.itemName}</Text>
      
      <View style={styles.footer}>
        <View style={styles.priceContainer}>
          <Text style={styles.discountPrice}>${Number(deal.discountPrice).toFixed(2)}</Text>
          <Text style={styles.originalPrice}>${Number(deal.originalPrice).toFixed(2)}</Text>
        </View>
        <View style={styles.timeBadge}>
           <Clock size={14} color="#FFA502" />
           <Text style={styles.timeText}>{timeLeft}</Text>
        </View>
      </View>
    </View>
  );
};

export default function UserDealsScreen() {
  const { deals } = useContext(DealContext);

  const activeDeals = deals.filter(deal => new Date(deal.expiryTime).getTime() > Date.now())
                           .sort((a,b) => a.distance - b.distance);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Flash Deals Near You</Text>
      <FlatList 
        data={activeDeals}
        keyExtractor={item => item.id}
        renderItem={({item}) => <DealCard deal={item} />}
        contentContainerStyle={{ paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#343A40',
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  restaurantName: {
    fontSize: 18,
    fontWeight: '600',
    color: '#495057',
  },
  distanceBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF0F0',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  distanceText: {
    marginLeft: 4,
    color: '#FF6B6B',
    fontWeight: '600',
  },
  itemName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#212529',
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  priceContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  discountPrice: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#20C997',
    marginRight: 8,
  },
  originalPrice: {
    fontSize: 16,
    color: '#ADB5BD',
    textDecorationLine: 'line-through',
  },
  timeBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFF8E1',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  timeText: {
    marginLeft: 4,
    color: '#FFA502',
    fontWeight: '600',
  }
});
