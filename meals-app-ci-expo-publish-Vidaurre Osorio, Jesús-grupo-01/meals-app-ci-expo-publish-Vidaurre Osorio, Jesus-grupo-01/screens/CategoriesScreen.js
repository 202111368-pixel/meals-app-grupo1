import { FlatList, StyleSheet, View, Text, Animated } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useCallback, useRef, useEffect } from "react";
import CategoryGridItem from "../components/CategoryGridItem";
import { fetchCategories } from "../util/http";
import { useTheme } from "../store/context/theme-context";
import { useState } from "react"

const CategoriesScreen = () => {
  const navigation = useNavigation();
  const { theme } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(-20)).current;
  const [categories, setCategories] = useState([]);


  useEffect(() => {

    async function loadCategories() {
      const categoriesData = await fetchCategories();
      setCategories(categoriesData);
    }
    loadCategories();

    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const renderCategoryItem = useCallback((categoryItem) => {
    const pressHandler = () => {
      navigation.navigate("MealsOverview", {
        categoryId: categoryItem.item.id,
        categoryTitle: categoryItem.item.title,
      });
    };

    return (
      <CategoryGridItem
        title={categoryItem.item.title}
        color={categoryItem.item.color}
        iconName={categoryItem.item.iconName}
        onPress={pressHandler}
      />
    );
  }, [navigation]);

  const renderHeader = () => (
    <View style={[styles.headerContainer, { backgroundColor: theme.backgroundLight }]}>
      <Text style={[styles.headerTitle, { color: theme.textDark }]}>Categorías de Comida</Text>
      <View style={styles.dividerContainer}>
        <View style={[styles.divider, { backgroundColor: theme.primary }]} />
      </View>
      <Text style={[styles.headerSubtitle, { color: theme.textGray }]}>
        Descubre deliciosas recetas peruanas
      </Text>
    </View>
  );

  return (
    <Animated.View
      style={[
        styles.container,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          backgroundColor: theme.backgroundLight,
        },
      ]}
    >
      <FlatList
        data={categories}
        keyExtractor={(item) => item.id}
        renderItem={renderCategoryItem}
        numColumns={2}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.listContainer}
        showsVerticalScrollIndicator={false}
        initialNumToRender={6}
        maxToRenderPerBatch={4}
        windowSize={5}
        removeClippedSubviews={true}
      />
    </Animated.View>
  );
};

export default CategoriesScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    //backgroundColor: Colors.backgroundLight,
  },
  listContainer: {
    paddingBottom: 20,
  },
  headerContainer: {
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 12,
    //backgroundColor: Colors.backgroundLight,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '800',
    //color: Colors.textDark,
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 8,
  },
  divider: {
    width: 60,
    height: 4,
    //backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  headerSubtitle: {
    fontSize: 17,
    //color: Colors.textGray,
    fontWeight: '400',
    letterSpacing: 0.2,
    lineHeight: 24,
    marginTop: 4,
  },
});
