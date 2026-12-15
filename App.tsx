import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi agenda</Text>
      <Text>Mateo Carrión</Text>
      <Button
        title="Clases"
        onPress={() =>
          Alert.alert('Clases', 'Programación Móvil, Física y Química')
        }
      />
      <Button
        title="Actividades"
        onPress={() =>
          Alert.alert('Actividades', 'Práctica de componentes y entrega en GitHub')
        }
      />
      <Button
        title="Recordatorios"
        onPress={() =>
          Alert.alert('Recordatorios', 'Probar todas las alertas en Expo Go')
        }
      />
    </View>
  );
}