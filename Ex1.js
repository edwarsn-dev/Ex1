import React from 'react';
import { StyleSheet, Text, View, Image } from 'react-native';

export default function MiPerfil() {
  return (
    <View style={styles.card}>
      <Image
        source={{
          uri: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/Flag_of_Honduras_%282022%E2%80%93present%29.svg/330px-Flag_of_Honduras_%282022%E2%80%93present%29.svg.png',
        }}
        style={styles.image}
      />
      <Text style={styles.name}>Edwar Leonel Sánchez Banegas</Text>
      <Text style={styles.detail}>Certificado en Desarrollo y Diseño Web</Text>
      <Text style={styles.detail}>Distrito Central, Honduras</Text>
      <Text style={styles.welcome}>¡Bienvenido a mi perfil en React Native!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#e3f2fd',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    margin: 20,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 5,
  },
  image: {
    width: 120,
    height: 120,
    borderRadius: 60,
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0d47a1',
    marginBottom: 5,
    textAlign: 'center',
  },
  detail: {
    fontSize: 16,
    color: '#1a237e',
    marginBottom: 3,
    textAlign: 'center',
  },
  welcome: {
    fontSize: 16,
    color: '#ffffff',
    backgroundColor: '#1976d2',
    padding: 8,
    borderRadius: 6,
    marginTop: 10,
    textAlign: 'center',
  },
});
