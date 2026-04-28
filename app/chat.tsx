import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import Ionicons from '@expo/vector-icons/Ionicons';
import NewsCard from '../components/NewsCard';

// සටහන: BottomNav මෙතැනින් ඉවත් කළා, එය home.tsx මඟින් පාලනය වේ.

export default function ChatNewsPage() {
  const router = useRouter();

  const newsList = [
    { 
      id: '1', 
      title: 'ප්‍රදේශ කිහිපයකට ප්‍රබල අකුණු පිළිබඳ අනතුරු ඇඟවීමක්', 
      time: '1h ago', 
      img: 'https://picsum.photos/id/10/400',
      description: 'අද සවස් කාලයේ දිවයිනේ ප්‍රදේශ කිහිපයකට ගිගුරුම් සහිත වැසි සමඟ ප්‍රබල අකුණු ඇතිවිය හැකි බව කාලගුණ විද්‍යා දෙපාර්තමේන්තුව පවසයි.'
    },
    { 
      id: '2', 
      title: 'හැකර්වරුන් විසින් ලබාගත් මුදල් යළි ලබා ගැනීමේ අවස්ථාවක්', 
      time: '1h ago', 
      img: 'https://picsum.photos/id/20/400',
      description: 'හැකර්වරුන් විසින් ලබාගත් මුදල් යළි ලබා ගැනීමේ අවස්ථාවක් ඇති බව විශේෂඥයින් පවසයි.'
    },
    { 
      id: '3', 
      title: 'අද ඩොලරයේ විකුණුම් මිල රුපියල් 321 ක් ලෙස සටහන් වෙයි', 
      time: '2h ago', 
      img: 'https://picsum.photos/id/30/400',
      description: 'ශ්‍රී ලංකා මහ බැංකුවේ නවතම වාර්තා අනුව ඩොලරයේ මිල රුපියල් 321 ක් දක්වා ස්ථාවර වී ඇත.'
    },
    { 
      id: '4', 
      title: 'පරිසර දූෂණය වැලැක්වීමට නව නීති පද්ධතියක්', 
      time: '3h ago', 
      img: 'https://picsum.photos/id/40/400',
      description: 'පරිසර ආරක්ෂණය වෙනුවෙන් නව දැඩි නීති රීති පද්ධතියක් හඳුන්වා දීමට රජය තීරණය කර ඇත.'
    },
    { 
      id: '5', 
      title: 'තාක්ෂණික අංශයේ රැකියා අවස්ථා ඉහළට', 
      time: '4h ago', 
      img: 'https://picsum.photos/id/50/400',
      description: 'දේශීය හා විදේශීය තාක්ෂණික සමාගම් වල රැකියා ඉල්ලුම සීඝ්‍රයෙන් ඉහළ ගොස් ඇත.'
    },
    { id: '6', title: 'වනජීවී දෙපාර්තමේන්තුවේ හදිසි මෙහෙයුමක්', time: '5h ago', img: 'https://picsum.photos/id/60/400', description: 'වන අලි ගම්වැදීම පාලනය සඳහා නව මෙහෙයුමක් ආරම්භ වේ.' },
    { id: '7', title: 'නව අධ්‍යාපන ප්‍රතිසංස්කරණ ලබන මස සිට', time: '6h ago', img: 'https://picsum.photos/id/70/400', description: 'පාසල් දරුවන්ගේ පහසුව වෙනුවෙන් නව විෂය මාලාවක් හඳුන්වා දේ.' },
    { id: '8', title: 'ලෝක වෙළඳපොලේ රන් මිල පහත වැටේ', time: '7h ago', img: 'https://picsum.photos/id/80/400', description: 'ජාත්‍යන්තර වෙළඳපොල වෙනස්කම් නිසා රන් මිලෙහි අඩුවීමක් දක්නට ලැබේ.' },
    { id: '9', title: 'ක්‍රීඩා ක්ෂේත්‍රයේ දියුණුවට නව ව්‍යාපෘතියක්', time: '8h ago', img: 'https://picsum.photos/id/90/400', description: 'තරුණ ක්‍රීඩකයින් දිරිමත් කිරීම සඳහා නව ක්‍රීඩා සංකීර්ණ ඉදිකරයි.' },
    { id: '10', title: 'සෞඛ්‍ය අංශවලින් විශේෂ නිවේදනයක්', time: '9h ago', img: 'https://picsum.photos/id/100/400', description: 'සෞඛ්‍යාරක්ෂිත ක්‍රමවේද අනුගමනය කරන ලෙස ජනතාවගෙන් ඉල්ලා සිටී.' },
  ];

  return (
    <View style={styles.container}>
      {/* Header කොටස */}
      <View style={styles.blueHeader}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Ionicons name="arrow-back" size={26} color="white" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Latest News</Text>
      </View>

      {/* News List එක සහිත කොටස */}
      <View style={styles.whiteContainer}>
        <FlatList
          data={newsList}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <NewsCard 
              title={item.title} 
              time={item.time} 
              imageUrl={item.img} 
              description={item.description}
            />
          )}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1D4ED8' },
  blueHeader: { 
    height: 110, 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    paddingTop: 40 
  },
  backBtn: { position: 'absolute', left: 20, top: 55 },
  headerTitle: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  whiteContainer: { 
    flex: 1, 
    backgroundColor: '#FFFFFF', 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 35, 
    marginTop: 5, 
    overflow: 'hidden' 
  },
  // පතුලට වැඩිපුර padding එකතු කළා එවිට navigation bar එකට යට වෙන්නේ නැහැ
  listContent: { 
    paddingTop: 10, 
    paddingBottom: 100 
  },
});