import { View, Text, Button, Alert } from 'react-native';

export default function App() {
  return (
    <View>
      <Text>Mi Institución Educativa</Text>
      <Text>Bienvenido a nuestra comunidad educativa</Text>
      <Button
        title="Oferta académica"
        onPress={() =>
          Alert.alert('Oferta académica', 'Bachillerato en Ciencias y Desarrollo de Software')
        }
      />
      <Button
        title="Horarios"
        onPress={() =>
          Alert.alert('Horarios', 'Jornada matutina de 07:00 a 13:00')
        }
      />
      <Button
        title="Contacto"
        onPress={() =>
          Alert.alert('Contacto', 'Secretaría y atención estudiantil disponible')
        }
      />
    </View>
  );
}