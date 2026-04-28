import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';

// මෙහි 'any' භාවිතා කිරීමෙන් TypeScript error එක ඉවත් වේ
interface ElephantInfoCardProps {
  title: string;
  icon: any; 
  onPress: () => void;
}

const ElephantInfoCard: React.FC<ElephantInfoCardProps> = ({ title, icon, onPress }) => {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.iconContainer}>
        {/* icon එක මෙහිදී කෙලින්ම භාවිතා කළ හැක */}
        <MaterialIcons name={icon} size={32} color="#1E3A8A" />
      </View>
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    margin: 8,
    width: '45%', 
    alignItems: 'center',
    elevation: 3, 
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  iconContainer: {
    backgroundColor: '#F0F4FF',
    padding: 12,
    borderRadius: 50,
    marginBottom: 10,
  },
  title: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
  },
});

export default ElephantInfoCard;
