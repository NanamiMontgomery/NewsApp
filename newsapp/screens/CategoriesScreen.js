import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
} from 'react-native';

const CategoriesScreen = ({ navigation }) => {
  const categories = [
    { id: '1', name: 'Разломы и аномалии', count: 35, color: '#4682B4' },
    { id: '2', name: 'Бессмертные', count: 18, color: '#6A5ACD' },
    { id: '3', name: 'Древний Орден', count: 13, color: '#2F4F4F' },
    { id: '4', name: 'Научные открытия', count: 21, color: '#20B2AA' },
    { id: '5', name: 'Военные операции', count: 7, color: '#4169E1' },
    { id: '6', name: 'Пророчества', count: 29, color: '#483D8B' },
    { id: '7', name: 'Патоген', count: 14, color: '#008B8B' },
    { id: '8', name: 'База "Адам"', count: 24, color: '#5F9EA0' },
    { id: '9', name: 'Личные истории', count: 10, color: '#7B68EE' },
    { id: '10', name: 'Артефакты', count: 28, color: '#00CED1' },
    { id: '11', name: 'Культисты', count: 666, color: '#191970' },
  ];

  const renderCategory = ({ item }) => (
    <TouchableOpacity
      style={[styles.categoryItem, { borderLeftColor: item.color }]}
      onPress={() => {
        alert(`Открыть категорию: ${item.name}`);
      }}
    >
      <View style={styles.categoryInfo}>
        <Text style={styles.categoryName}>{item.name}</Text>
        <Text style={styles.categoryCount}>{item.count} материалов</Text>
      </View>
      <View style={styles.iconWrapper}>
        <View style={[styles.iconCircle, { 
          backgroundColor: `${item.color}15`,
          borderColor: item.color,
        }]}>
          <Text style={[styles.iconText, { color: item.color }]}>
            {item.name.charAt(0)}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={categories}
        renderItem={renderCategory}
        keyExtractor={item => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F0F8FF', // Alice Blue - холодный светлый фон
  },
  listContent: {
    padding: 12,
  },
  categoryItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8FBFE', // Почти белый с голубым оттенком
    marginHorizontal: 4,
    marginVertical: 6,
    borderRadius: 10,
    borderLeftWidth: 4,
    shadowColor: '#B0C4DE',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#D1E0F0', // Светло-голубая граница
  },
  categoryInfo: {
    flex: 1,
  },
  categoryName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#2F4F4F', // Темный серо-синий
    marginBottom: 4,
  },
  categoryCount: {
    fontSize: 14,
    color: '#708090', // Slate Gray
    fontStyle: 'italic',
  },
  iconWrapper: {
    marginLeft: 12,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
  },
  iconText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default CategoriesScreen;