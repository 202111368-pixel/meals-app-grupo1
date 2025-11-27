import { View, StyleSheet } from "react-native";
import Subtitle from "./Subtitle";
import List from "./List";

function StepsSection({ steps }) {
  return (
    <View style={styles.sectionContainer} testID="steps-section-container">
      <Subtitle>Pasos de Preparación</Subtitle>
      <List data={steps} type="steps" />
    </View>
  );
}

export default StepsSection;

const styles = StyleSheet.create({
  sectionContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
});
