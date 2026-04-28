import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Modal, FlatList, Linking, Image, Platform } from 'react-native';
import { MaterialIcons, FontAwesome5, Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useRouter } from 'expo-router';

// ElephantInfoCard එක Import කරගන්න
import ElephantInfoCard from '../components/ElephantInfoCard';

const ResourcesScreen = () => {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const [selectedType, setSelectedType] = useState('Select Type');
  
  // Form state
  const [name, setName] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [location, setLocation] = useState('');
  const [description, setDescription] = useState('');
  const [photoUrl, setPhotoUrl] = useState('');

  const incidentTypes = [
    'Property Damage',
    'Elephant Sighting',
    'Poaching Activity',
    'Fire/Smoke',
    'Injured Animal',
    'Other'
  ];

  const handleEmergencyCall = () => {
    const phoneNumber = '1992';
    Linking.openURL(`tel:${phoneNumber}`);
  };

  const handleAttachPhoto = async () => {
    const permissionResult = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (permissionResult.granted === false) {
      alert("You've refused to allow this app to access your photos!");
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: false,
      quality: 1,
    });

    if (!result.canceled) {
      setPhotoUrl(result.assets[0].uri);
    }
  };

  const handleSubmitReport = () => {
    const reportData = { name, contactNumber, incidentType: selectedType, location, description, photoUrl };
    console.log("Submitting Report:", reportData);
    alert("Report submitted successfully!");
    
    setName('');
    setContactNumber('');
    setSelectedType('Select Type');
    setLocation('');
    setDescription('');
    setPhotoUrl('');
  };

  return (
    <View style={styles.container}>
      
      {/* FIXED HEADER: Profile screen එකේ header එකට සමානයි */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="chevron-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Resources & Support</Text>
        <View style={{ width: 24 }} /> 
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <TouchableOpacity style={styles.emergencyButton} onPress={handleEmergencyCall}>
          <View style={styles.emergencyIconCircle}>
            <MaterialIcons name="phone" size={40} color="white" />
          </View>
          <Text style={styles.emergencyText}>1992 EMERGENCY</Text>
        </TouchableOpacity>

        <View style={styles.contactRow}>
          <ContactItem icon="pets" label="Wildlife Dept" color="#1E3A8A" isMaterial={true} />
          <ContactItem icon="shield-alt" label="Local Police" color="#1E3A8A" />
          <ContactItem icon="user-tie" label="Forest Official" color="#1E3A8A" />
        </View>

        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Report Incident</Text>
          
          <Text style={styles.label}>Name</Text>
          <TextInput 
            style={styles.inputField} 
            placeholder="Enter Your Name" 
            value={name}
            onChangeText={setName}
          />

          <Text style={styles.label}>Contact Number</Text>
          <TextInput 
            style={styles.inputField} 
            placeholder="Enter Your Contact Number" 
            keyboardType="phone-pad" 
            value={contactNumber}
            onChangeText={setContactNumber}
          />
          
          <Text style={styles.label}>Incident Type</Text>
          <TouchableOpacity 
            style={styles.inputField} 
            onPress={() => setModalVisible(true)}
          >
            <Text style={{ color: selectedType === 'Select Type' ? '#666' : '#000' }}>
              {selectedType}
            </Text>
            <MaterialIcons name="arrow-drop-down" size={24} color="#666" />
          </TouchableOpacity>

          <Text style={styles.label}>Location</Text>
          <TextInput 
            style={styles.inputField} 
            placeholder="Enter Location" 
            value={location}
            onChangeText={setLocation}
          />

          <Text style={styles.label}>Description</Text>
          <TextInput 
            style={[styles.inputField, { height: 80, textAlignVertical: 'top' }]} 
            placeholder="Describe the incident..." 
            multiline 
            value={description}
            onChangeText={setDescription}
          />

          <TouchableOpacity style={styles.attachButton} onPress={handleAttachPhoto}>
            <MaterialIcons name={photoUrl ? "check-circle" : "attach-file"} size={20} color={photoUrl ? "green" : "#1E3A8A"} />
            <Text style={[styles.attachText, photoUrl && { color: 'green' }]}>
              {photoUrl ? "Photo Selected" : "Attach Photo"}
            </Text>
          </TouchableOpacity>
          
          {photoUrl ? (
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: photoUrl }} style={styles.imagePreview} />
              <TouchableOpacity 
                style={styles.removeImageButton} 
                onPress={() => setPhotoUrl('')}
              >
                <MaterialIcons name="cancel" size={24} color="#EF4444" />
              </TouchableOpacity>
            </View>
          ) : null}

          <TouchableOpacity style={styles.submitButton} onPress={handleSubmitReport}>
            <Text style={styles.submitText}>Submit Report</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.sectionTitle}>Government Support Items</Text>
        
        {/* FIXED: මෙතන 'div' එක 'View' එකක් ලෙස වෙනස් කළා */}
        <View style={styles.supportGrid}>
          <ElephantInfoCard title="Compensation Scheme" icon="payments" onPress={() => {}} />
          <ElephantInfoCard title="Deterrent Kits" icon="build" onPress={() => {}} />
          <ElephantInfoCard title="Insurance Info" icon="verified-user" onPress={() => {}} />
          <ElephantInfoCard title="Safety Guidelines" icon="menu-book" onPress={() => {}} />
        </View>

        <View style={{ height: 120 }} />
      </ScrollView>

      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity style={styles.modalOverlay} activeOpacity={1} onPress={() => setModalVisible(false)}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Select Incident Type</Text>
            <FlatList
              data={incidentTypes}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity 
                  style={styles.modalItem} 
                  onPress={() => {
                    setSelectedType(item);
                    setModalVisible(false);
                  }}
                >
                  <Text style={styles.modalItemText}>{item}</Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
};

const ContactItem = ({ icon, label, color, isMaterial }: any) => (
  <TouchableOpacity style={styles.contactItem}>
    <View style={[styles.contactIconCircle, { backgroundColor: color }]}>
      {isMaterial ? <MaterialIcons name={icon} size={20} color="white" /> : <FontAwesome5 name={icon} size={20} color="white" />}
    </View>
    <Text style={styles.contactLabel}>{label}</Text>
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  scrollContent: { padding: 16, paddingTop: 10 },

  // Profile page එකේ header එකට සමාන styles
  header: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'space-between', 
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40, 
    paddingBottom: 15,
    backgroundColor: '#F3F4F6', 
  },
  backButton: { padding: 5 },
  headerTitle: { fontSize: 18, fontWeight: '700', color: '#111827' },

  emergencyButton: {
    backgroundColor: '#EF4444',
    borderRadius: 100,
    padding: 20,
    alignItems: 'center',
    marginBottom: 24,
    alignSelf: 'center',
    width: 130, 
    height: 130,
    justifyContent: 'center',
    elevation: 5,
  },
  emergencyIconCircle: { marginBottom: 4 },
  emergencyText: { color: 'white', fontWeight: 'bold', fontSize: 11, textAlign: 'center' },
  contactRow: { flexDirection: 'row', justifyContent: 'space-around', marginBottom: 24 },
  contactItem: { alignItems: 'center' },
  contactIconCircle: { padding: 15, borderRadius: 50, marginBottom: 8 },
  contactLabel: { fontSize: 12, color: '#374151', textAlign: 'center' },
  formCard: { backgroundColor: 'white', borderRadius: 12, padding: 16, marginBottom: 24, elevation: 2 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 16, color: '#111827' },
  label: { fontSize: 14, color: '#4B5563', marginBottom: 4, marginTop: 12 },
  inputField: { 
    borderWidth: 1, borderColor: '#D1D5DB', borderRadius: 8, padding: 12, 
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    backgroundColor: '#F9FAFB'
  },
  attachButton: { flexDirection: 'row', alignItems: 'center', marginTop: 16 },
  attachText: { color: '#1E3A8A', marginLeft: 8, fontWeight: '500' },
  imagePreviewContainer: { marginTop: 12, position: 'relative', width: 100, height: 100 },
  imagePreview: { width: 100, height: 100, borderRadius: 8 },
  removeImageButton: { position: 'absolute', top: -10, right: -10, backgroundColor: 'white', borderRadius: 12 },
  submitButton: { backgroundColor: '#1E3A8A', borderRadius: 8, padding: 16, alignItems: 'center', marginTop: 20 },
  submitText: { color: 'white', fontWeight: 'bold', fontSize: 16 },
  supportGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.5)', justifyContent: 'center', alignItems: 'center' },
  modalContent: { backgroundColor: 'white', width: '80%', borderRadius: 12, padding: 20, maxHeight: '50%' },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15, textAlign: 'center' },
  modalItem: { paddingVertical: 15, borderBottomWidth: 1, borderBottomColor: '#EEE' },
  modalItemText: { fontSize: 16, color: '#333' }
});

export default ResourcesScreen;