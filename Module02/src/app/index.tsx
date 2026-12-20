import { Text, View, StyleSheet, FlatList, SectionList, StatusBar } from "react-native";

const DATA = [
  {
    id: 'bd7acbea-c1b1-46c2-aed5-3ad53abb28ba',
    title: 'First Item',
  },
  {
    id: '3ac68afc-c605-48d3-a4f8-fbd91aa97f63',
    title: 'Second Item',
  },
  {
    id: '58694a0f-3da1-471f-bd96-145571e29d72',
    title: 'Third Item',
  },
];


const SECTIONDATA = [
  {
    title: 'Main dishes',
    data: ['Pizza', 'Burger', 'Risotto'],
  },
  {
    title: 'Sides',
    data: ['French Fries', 'Onion Rings', 'Fried Shrimps'],
  },
  {
    title: 'Drinks',
    data: ['Water', 'Coke', 'Beer'],
  },
  {
    title: 'Desserts',
    data: ['Cheese Cake', 'Ice Cream'],
  },
];

export default function Index() {
  return (
    <View style={styles.container}>
      <Text>Flat Lists</Text>
      <FlatList 
        data={DATA}
        keyExtractor={(item) => (item.id)}
        renderItem={({item}) => (
            <Text style={styles.title}>{item.title}</Text>
        )}
      />


      <Text>Section List</Text>
      <SectionList 
        sections={SECTIONDATA}
        keyExtractor={(item, index) => (item + index)}
        renderItem={({item}) => (
          <View style={styles.item}>
            <Text style={styles.title}>{item}</Text>
          </View>
          )}
        renderSectionHeader={({section: {title}})=>(
          <Text style={styles.header}>{title}</Text>
        )}
      />
    </View>

    
    
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: StatusBar.currentHeight,
    marginHorizontal: 16,
  },
  item: {
    backgroundColor: '#f9c2ff',
    padding: 20,
    marginVertical: 8,
  },
  header: {
    fontSize: 32,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
  },
});
