import { View, StyleSheet } from "react-native";
import Subtitle from "./Subtitle";
import List from "./List";

function IngredientsSection({ ingredients }) {
  return (
    <View style={styles.sectionContainer} testID="ingredients-section-container">
      <Subtitle>Ingredientes</Subtitle>
      <List data={ingredients} type="ingredients" />
    </View>
  );
}

export default IngredientsSection;

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
});
