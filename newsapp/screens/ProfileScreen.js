import {View, Text, Image, SafeAreaView, StyleSheet, Pressable} from 'react-native';
import { Feather } from '@expo/vector-icons';

const App = () => {
  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.card}>
        <Pressable style={styles.backBtn}>
          <Feather name="arrow-right" size={24} color={'#4682B4'}></Feather>
        </Pressable>
        <View style={styles.cardName}>
          <View>
            <Image style={styles.avatar} 
            source={{
                uri: 'https://i.pinimg.com/736x/8d/17/20/8d172059dce2d0cb4c9bb7340fdca819.jpg',
              }}
            />
          </View>
          <View>
            <Text style={styles.name}>Борис Романов</Text>
            <Text style={styles.title}>владелец поместья</Text>
          </View>
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.bio}>
            Он активно занимается охотой, и одинаково хорошо может справиться как с мелкой дичью, так и с более крупным зверем.
          </Text>
        </View>
        <View style={styles.skills}>
          <Text style={styles.skill}>Угостит настойкой</Text>
          <Text style={styles.skill}>Подарит ожерелье</Text>
          <Text style={styles.skill}>Играет в шахматы</Text>
        </View>
        <View>
          <Pressable style={styles.buttonBox}>
            <Text style={styles.button}>Навыки</Text>
          </Pressable>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F0F8FF',
  },
  card: {
    backgroundColor: '#F8FBFE',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    shadowColor: '#B0C4DE',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 5,
    margin: 20,
    borderWidth: 1,
    borderColor: '#D1E0F0',
  },
  backBtn: {
    position: 'absolute',
    top: '7%',
    right: '8%',
  },
  cardName: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 20,
    alignItems: 'center',
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#4682B4',
  },
  name: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#2F4F4F',
  },
  title: {
    fontSize: 16,
    color: '#708090',
    marginBottom: 8,
  },
  bio: {
    fontSize: 15,
    color: '#5D4037',
    textAlign: 'center',
  },
  skills: {
    flexDirection: 'row',
    gap: 9,
    flexWrap: 'wrap',
    marginTop: 15,
    justifyContent: 'center',
    maxWidth: '90%',
  },
  skill: {
    backgroundColor: '#E6F2FF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 5,
    color: '#4682B4',
    borderWidth: 1,
    borderColor: '#4682B4',
  },
  buttonBox: {
    backgroundColor: '#4682B4',
    borderRadius: 20,
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginTop: 16,
  },
  button: {
    color: 'white',
    fontWeight: '600',
  },
});

export default App;