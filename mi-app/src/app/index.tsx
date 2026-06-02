import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ScrollView, TouchableOpacity } from 'react-native';

// ── Tus Variables de Datos ──
const nombre: string = "Yesenia Pintor Hernandez";
const carrera: string = "Ing. en Sistemas Computacionales";
const cuatrimestre: number = 9;
const promedio: number = 8.9;
const titulado: boolean = false;

export default function HomeScreen() {
  return (
    <ScrollView style={styles.scrollContainer} contentContainerStyle={styles.contentContainer}>
      
      {/* 1. BANNER DE FONDO (LANDING PAGE) */}
      <Image 
        source={{ uri: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=500' }} 
        style={styles.banner} 
      />

      {/* 2. CONTENEDOR DE LA TARJETA DE PERFIL */}
      <View style={styles.profileCard}>
        
        {/* Foto de Perfil Circular Flotante */}
        <Image
          source={{ uri: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500' }}
          style={styles.avatar}
        />

        {/* Información Principal */}
        <Text style={styles.titulo}>{nombre}</Text>
        <Text style={styles.subtitulo}>{carrera}</Text>

        {/* Línea Divisoria */}
        <View style={styles.separador} />

        {/* Detalles Académicos */}
        <View style={styles.infoRow}>
          <Text style={styles.label}>Cuatrimestre:</Text>
          <Text style={styles.valor}>{cuatrimestre}°</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Promedio General:</Text>
          <Text style={styles.valor}>{promedio}</Text>
        </View>

        <View style={styles.infoRow}>
          <Text style={styles.label}>Estado de Titulación:</Text>
          <Text style={styles.valor}>{titulado ? "Titulado" : "En Proceso"}</Text>
        </View>

        {/* 3. BOTONES DE ACCIÓN */}
        <TouchableOpacity style={styles.botonPrincipal} activeOpacity={0.8}>
          <Text style={styles.textoBoton}>Contactar por Correo</Text>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.botonPrincipal, styles.botonSecundario]} activeOpacity={0.8}>
          <Text style={[styles.textoBoton, styles.textoBotonSecundario]}>Ver Portafolio de Proyectos</Text>
        </TouchableOpacity>

      </View>

      <StatusBar style="light" />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollContainer: {
    flex: 1,
    backgroundColor: '#f4f6f9',
  },
  contentContainer: {
    paddingBottom: 30,
  },
  banner: {
    width: '100%',
    height: 180,
  },
  profileCard: {
    backgroundColor: '#ffffff',
    borderRadius: 20,
    marginHorizontal: 16,
    marginTop: -60,
    paddingHorizontal: 20,
    paddingBottom: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
  },
  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    borderWidth: 4,
    borderColor: '#ffffff',
    marginTop: -55,
    marginBottom: 12,
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#1a1a1a',
    textAlign: 'center',
  },
  subtitulo: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginTop: 4,
    marginBottom: 16,
  },
  separador: {
    width: '100%',
    height: 1,
    backgroundColor: '#eaeaea',
    marginBottom: 16,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between', // <- Aquí estaba el error corregido
    width: '100%',
    marginBottom: 12,
  },
  label: {
    fontSize: 15,
    color: '#727272',
  },
  valor: {
    fontSize: 15,
    fontWeight: '600',
    color: '#2c3e50',
  },
  botonPrincipal: {
    backgroundColor: '#007AFF',
    width: '100%',
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 20,
  },
  textoBoton: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  botonSecundario: {
    backgroundColor: 'transparent',
    borderWidth: 1,
    borderColor: '#007AFF',
    marginTop: 10,
  },
  textoBotonSecundario: {
    color: '#007AFF',
  },
});