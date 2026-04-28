import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

interface NewsProps {
  title: string;
  imageUrl: string;
  time: string;
  description: string;
}

const NewsCard: React.FC<NewsProps> = ({ title, imageUrl, time, description }) => {
  const router = useRouter();

  const handlePress = () => {
    // Navigating to your new news-detail file and passing data
    router.push({
      pathname: '/news-detail',
      params: { 
        title: title, 
        img: imageUrl, 
        time: time, 
        description: description 
      }
    });
  };

  return (
    <TouchableOpacity style={styles.card} activeOpacity={0.7} onPress={handlePress}>
      <Image source={{ uri: imageUrl }} style={styles.image} />
      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={3}>{title}</Text>
        <View style={styles.footer}>
          <Text style={styles.time}>🕒 {time}</Text>
          <Text style={styles.stats}>👍 15  💬 8</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: { 
    flexDirection: 'row', 
    padding: 15, 
    backgroundColor: '#FFFFFF', // Clean White background
    borderBottomWidth: 1, 
    borderBottomColor: '#F3F4F6', 
    alignItems: 'center' 
  },
  image: { width: 90, height: 90, borderRadius: 12, backgroundColor: '#E5E7EB' },
  content: { flex: 1, marginLeft: 15 },
  title: { fontSize: 14, color: '#1F2937', fontWeight: '600', lineHeight: 20 },
  footer: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 8 },
  time: { fontSize: 11, color: '#6B7280' },
  stats: { fontSize: 11, color: '#9CA3AF' }
});

export default NewsCard;