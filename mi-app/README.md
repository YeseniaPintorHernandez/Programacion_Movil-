# Investigación de Programación Móvil
## 1. ¿Qué es React Native?
Es un framework de código abierto creado por Meta (Facebook) que permite desarrollar aplicaciones móviles nativas para Android e iOS utilizando JavaScript y React. A diferencia de las apps híbridas web convencionales, React Native no renderiza una vista web interna, sino que traduce los componentes de JavaScript en componentes de la interfaz de usuario nativa de cada sistema operativo, ofreciendo un rendimiento y fluidez idénticos a los de una app nativa pura.

## 2. Buenas Prácticas
* **Modularización de Componentes:** Mantener los componentes pequeños y con una sola responsabilidad. Reutilizar botones, tarjetas y campos de texto guardándolos en la carpeta `components`.
* **Uso correcto de Tipado (TypeScript):** Definir explícitamente los tipos de datos para las propiedades (`props`) y estados (`state`) para evitar errores en tiempo de ejecución.
* **Organización de Estilos:** Utilizar `StyleSheet.create` de manera ordenada al final del archivo, o implementar soluciones modernas como Tailwind CSS (NativeWind) para evitar estilos en línea repetitivos.
* **Manejo eficiente del Estado:** No sobrecargar el estado de un componente con variables innecesarias que fuercen re-renderizados innecesarios; usar `useState` y `useEffect` de forma consciente.

## 3. Estructura de Proyecto (Expo Router)
La estructura de nuestro proyecto sigue el patrón moderno basado en archivos dentro de la carpeta `src`:

* **`src/app/`**: Contiene las pantallas y rutas de la aplicación.
  * `_layout.tsx`: Define la estructura global de navegación (Tabs o Stack).
  * `index.tsx`: Es la pantalla principal o de inicio (Home).
* **`src/components/`**: Aloja los componentes visuales reutilizables de la app (botones, textos temáticos, íconos).
* **`src/constants/`**: Archivo para guardar valores fijos globales, como paletas de colores o configuraciones.
* **`package.json`**: Lista las dependencias del proyecto y los comandos de ejecución (scripts).

## 4. Tipos de Datos en React Native
A continuación se ejemplifica cómo declarar diferentes tipos de datos comunes en TypeScript utilizando constantes (`const`) o estados, y cómo se imprimen adecuadamente dentro del contenedor visual (`View`) mediante componentes de texto:

```tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TiposDeDatosScreen() {
  // 1. Tipo de dato: Cadena de texto (String)
  const nombreEstudiante: string = "Juan Pérez";

  // 2. Tipo de dato: Número (Number)
  const edad: number = 21;

  // 3. Tipo de dato: Booleano (Boolean)
  const esActivo: boolean = true;

  // 4. Tipo de dato: Objeto (Object)
  const materia = {
    nombre: "Programación Móvil",
    semestre: 6
  };

  return (
    <View style={styles.container}>
      {/* Línea en View para mostrar el String */}
      <Text style={styles.texto}>Estudiante: {nombreEstudiante}</Text>

      {/* Línea en View para mostrar el Number */}
      <Text style={styles.texto}>Edad: {edad} años</Text>

      {/* Línea en View para mostrar el Boolean (Se requiere operador condicional) */}
      <Text style={styles.texto}>Estado: {esActivo ? "Inscrito" : "Baja"}</Text>

      {/* Líneas en View para mostrar las propiedades del Objeto */}
      <Text style={styles.texto}>Asignatura: {materia.nombre}</Text>
      <Text style={styles.texto}>Semestre: {materia.semestre}°</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  texto: {
    fontSize: 18,
    marginBottom: 10,
    color: '#333',
  },
});