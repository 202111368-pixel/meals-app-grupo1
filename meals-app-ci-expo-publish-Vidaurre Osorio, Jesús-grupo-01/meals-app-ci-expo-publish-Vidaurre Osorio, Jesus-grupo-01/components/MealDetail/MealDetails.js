import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/Colors';

function MealDetails({
  duration,
  complexity,
  affordability,
  style,
  textStyle,
}) {
  const getComplexityLabel = (complexity) => {
    const labels = {
      simple: 'Fácil',
      challenging: 'Medio',
      hard: 'Difícil',
    };
    return labels[complexity] || complexity;
  };

  const getAffordabilityLabel = (affordability) => {
    const labels = {
      affordable: 'Económico',
      pricey: 'Moderado',
      luxurious: 'Premium',
    };
    return labels[affordability] || affordability;
  };

  const getComplexityColor = (complexity) => {
    const colors = {
      simple: Colors.complexitySimple,
      challenging: Colors.complexityChallenging,
      hard: Colors.complexityHard,
    };
    return colors[complexity] || Colors.grayMedium;
  };

  const getAffordabilityColor = (affordability) => {
    const colors = {
      affordable: Colors.complexitySimple,
      pricey: Colors.affordabilityPricey,
      luxurious: Colors.affordabilityLuxurious,
    };
    return colors[affordability] || Colors.grayMedium;
  };

  return (
    <View style={[styles.details, style]} testID="meal-details-container">
      <View style={[styles.badge, { backgroundColor: Colors.badgeBlueLight }]} testID="meal-detail-badge">
        <Ionicons name="time-outline" size={16} color={Colors.badgeBlue} />
        <Text style={[styles.badgeText, { color: Colors.badgeBlue }]}>
          {duration} min
        </Text>
      </View>

      <View
        style={[
          styles.badge,
          { backgroundColor: `${getComplexityColor(complexity)}20` },
        ]}
        testID="meal-detail-badge"
      >
        <Ionicons
          name="bar-chart-outline"
          size={16}
          color={getComplexityColor(complexity)}
        />
        <Text
          style={[
            styles.badgeText,
            { color: getComplexityColor(complexity) },
          ]}
        >
          {getComplexityLabel(complexity)}
        </Text>
      </View>

      <View
        style={[
          styles.badge,
          { backgroundColor: `${getAffordabilityColor(affordability)}20` },
        ]}
        testID="meal-detail-badge"
      >
        <Ionicons
          name="wallet-outline"
          size={16}
          color={getAffordabilityColor(affordability)}
        />
        <Text
          style={[
            styles.badgeText,
            { color: getAffordabilityColor(affordability) },
          ]}
        >
          {getAffordabilityLabel(affordability)}
        </Text>
      </View>
    </View>
  );
}

export default MealDetails;

const styles = StyleSheet.create({
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 12,
    gap: 8,
    flexWrap: 'wrap',
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  badgeText: {
    fontSize: 13,
    fontWeight: '600',
  },
});
