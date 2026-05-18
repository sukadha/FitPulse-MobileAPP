import { Tabs } from "expo-router";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { View, Text, StyleSheet } from "react-native";
import { FitnessProvider } from "../context/FitnessContext";

const COLORS = {
  primary: "#B5F23D",
  dark: "#1A1A1A",
  white: "#FFFFFF",
  gray: "#999999",
};

export default function TabsLayout() {
  return (
    <FitnessProvider>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarActiveTintColor: COLORS.dark,
          tabBarInactiveTintColor: COLORS.gray,
          tabBarLabelStyle: styles.tabLabel,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ focused, color }) => (
              <View style={[styles.iconWrapper, focused && styles.iconWrapperActive]}>
                <Ionicons name="grid" size={20} color={focused ? COLORS.dark : color} />
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="analysis"
          options={{
            title: "Analysis",
            tabBarIcon: ({ color }) => (
              <Ionicons name="bar-chart-outline" size={22} color={color} />
            ),
          }}
        />
        <Tabs.Screen
          name="coach"
          options={{
            title: "Coach",
            tabBarIcon: ({ color }) => (
              <MaterialCommunityIcons name="robot-outline" size={22} color={color} />
            ),
          }}
        />
      </Tabs>
    </FitnessProvider>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: "#FFFFFF",
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
    height: 72,
    paddingBottom: 12,
    paddingTop: 8,
    elevation: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -3 },
    shadowOpacity: 0.06,
    shadowRadius: 10,
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  iconWrapper: {
    width: 40,
    height: 28,
    borderRadius: 14,
    alignItems: "center",
    justifyContent: "center",
  },
  iconWrapperActive: {
    backgroundColor: "#B5F23D",
  },
});