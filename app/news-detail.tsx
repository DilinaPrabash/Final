import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';

export default function NewsDetail() {
  const router = useRouter();
  // Getting data passed from the NewsCard list
  const { title, img, time, description } = useLocalSearchParams();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      
      {/* White Header to match your Resources Style */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={26} color="#1D4ED8" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>News Details</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Full Image from Screenshot */}
        <Image source={{ uri: img as string }} style={styles.mainImage} />

        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          
          <View style={styles.meta}>
             <Text style={styles.time}>🕒 {time}</Text>
             <Text style={styles.stats}>👍 137 Likes</Text>
          </View>

          <View style={styles.divider} />

          {/* Full News Description */}
          <Text style={styles.description}>
            {description}
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#FFFFFF' },
  header: { 
    height: 100, 
    backgroundColor: 'white', 
    flexDirection: 'row', 
    alignItems: 'center', 
    paddingTop: 40,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6'
  },
  backBtn: { marginLeft: 20 },
  headerTitle: { 
    flex: 1, 
    textAlign: 'center', 
    marginRight: 45, 
    fontSize: 18, 
    fontWeight: 'bold', 
    color: '#1D4ED8' 
  },
  mainImage: { width: '100%', height: 250, backgroundColor: '#E5E7EB' },
  content: { padding: 20 },
  title: { fontSize: 20, color: '#1F2937', fontWeight: 'bold', lineHeight: 28 },
  meta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 15 },
  time: { color: '#6B7280', fontSize: 14 },
  stats: { color: '#6B7280', fontSize: 14 },
  divider: { height: 1, backgroundColor: '#F3F4F6', marginVertical: 20 },
  description: { color: '#4B5563', fontSize: 16, lineHeight: 26, textAlign: 'justify' },
});