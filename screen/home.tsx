import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

export default function HomeScreen({ navigation, route }: any) {
  const token = route.params?.token;

  return (
    <LinearGradient colors={['#A0E3FF', '#6EC1E4']} style={styles.container}>
      <Text style={styles.title}>Selamat Datang!</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Profile', { token })}>
        <Text style={styles.btnText}>Lihat Profil</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#fff' },
  btn: { backgroundColor: '#fff', padding: 12, borderRadius: 10, marginTop: 20 },
  btnText: { color: '#6EC1E4', fontWeight: 'bold' },
});
