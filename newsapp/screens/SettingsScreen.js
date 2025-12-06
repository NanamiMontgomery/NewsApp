import { View, Text, StyleSheet } from 'react-native';
import Ionicons from '@expo/vector-icons/Ionicons';

const SettingsScreen = ({ navigation }) => {
  return (
    <View style={styles.container}>

      <View style={styles.content}>
        <View style={styles.iconContainer}>
          <Ionicons name="settings-outline" size={64} color="#B0C4DE" />
        </View>

        <Text style={styles.mainText}>
          Здесь могли быть <Text style={styles.strikeText}>ваша реклама</Text>{' '}
          настройки
        </Text>

        <Text style={styles.subText}>
          Раздел настроек находится в разработке
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF',
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  iconContainer: {
    marginBottom: 24,
  },
  mainText: {
    fontSize: 18,
    color: '#2F4F4F',
    textAlign: 'center',
    marginBottom: 12,
    lineHeight: 28,
  },
  strikeText: {
    textDecorationLine: 'line-through',
    color: '#708090',
    fontStyle: 'italic',
  },
  subText: {
    fontSize: 14,
    color: '#708090',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default SettingsScreen;
