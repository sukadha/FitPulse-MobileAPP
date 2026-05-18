import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
  ScrollView,
  TextInput,
  SafeAreaView,
  Platform,
  KeyboardAvoidingView,
  Alert,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#B5F23D",
  dark: "#1A1A1A",
  white: "#FFFFFF",
  inputBg: "#F5F5F5",
  border: "#E8E8E8",
  placeholder: "#AAAAAA",
  cardBg: "#FAFAFA",
  green: "#22C55E",
};

const GENDERS = [
  { id: "male", label: "Male", icon: "gender-male" as const },
  { id: "female", label: "Female", icon: "gender-female" as const },
  { id: "other", label: "Other", icon: "gender-non-binary" as const },
];

export default function DetailsScreen() {
  const router = useRouter();

  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [weight, setWeight] = useState("");
  const [height, setHeight] = useState("");
  const [selectedGender, setSelectedGender] = useState("male");

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(40)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 450, useNativeDriver: true }),
    ]).start();
  }, []);

  const handleNextStep = () => {
    if (!fullName.trim()) {
      Alert.alert("Validation Error", "Please enter your full name");
      return;
    }
    if (!age.trim()) {
      Alert.alert("Validation Error", "Please enter your age");
      return;
    }
    if (parseInt(age) < 13 || parseInt(age) > 120) {
      Alert.alert("Validation Error", "Please enter a valid age (13-120)");
      return;
    }
    if (!weight.trim()) {
      Alert.alert("Validation Error", "Please enter your weight");
      return;
    }
    if (!height.trim()) {
      Alert.alert("Validation Error", "Please enter your height");
      return;
    }

    const userDetails = {
      fullName,
      age: parseInt(age),
      weight: parseInt(weight),
      height: parseInt(height),
      gender: selectedGender,
    };
    
    // Navigate to main app after saving details
    router.replace("/(tabs)");
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <SafeAreaView style={styles.safeTop}>
        <TouchableOpacity style={styles.backBtn} activeOpacity={0.7} onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={22} color={COLORS.dark} />
        </TouchableOpacity>
      </SafeAreaView>

      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === "ios" ? "padding" : undefined}>
        <ScrollView
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          <Animated.View style={{ opacity: fadeAnim, transform: [{ translateY: slideAnim }] }}>
            <Text style={styles.heading}>Let's build your pulse</Text>
            <Text style={styles.subheading}>
              We use these details to calculate your personalized daily metrics and workout intensity.
            </Text>

            {/* Card 1: Full Name */}
            <View style={styles.card}>
              <Text style={styles.label}>Full Name</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your name"
                placeholderTextColor={COLORS.placeholder}
                value={fullName}
                onChangeText={setFullName}
                returnKeyType="next"
                cursorColor={COLORS.primary}
                selectionColor={COLORS.primary}
              />
            </View>

            {/* Card 2: Age and Gender */}
            <View style={styles.card}>
              <Text style={styles.label}>Age</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your age"
                placeholderTextColor={COLORS.placeholder}
                keyboardType="numeric"
                value={age}
                onChangeText={setAge}
                maxLength={3}
                cursorColor={COLORS.primary}
                selectionColor={COLORS.primary}
              />

              <Text style={[styles.label, { marginTop: 12 }]}>Gender</Text>
              <View style={styles.genderContainer}>
                {GENDERS.map((gender) => (
                  <TouchableOpacity
                    key={gender.id}
                    style={[
                      styles.genderOption,
                      selectedGender === gender.id && styles.genderOptionActive,
                    ]}
                    onPress={() => setSelectedGender(gender.id)}
                    activeOpacity={0.7}
                  >
                    <MaterialCommunityIcons
                      name={gender.icon}
                      size={24}
                      color={selectedGender === gender.id ? COLORS.primary : COLORS.dark}
                    />
                    <Text
                      style={[
                        styles.genderText,
                        selectedGender === gender.id && styles.genderTextActive,
                      ]}
                    >
                      {gender.label}
                    </Text>
                    {selectedGender === gender.id && (
                      <View style={styles.genderCheck}>
                        <Ionicons name="checkmark" size={12} color={COLORS.white} />
                      </View>
                    )}
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Card 3: Weight and Height */}
            <View style={styles.card}>
              <View style={styles.row}>
                {/* Weight */}
                <View style={styles.metricCard}>
                  <View style={styles.metricHeader}>
                    <View style={[styles.metricIcon, { backgroundColor: "#F0FDF4" }]}>
                      <Ionicons name="fitness-outline" size={18} color="#22C55E" />
                    </View>
                    <Text style={styles.metricLabel}>Weight</Text>
                  </View>
                  <View style={styles.metricInputWrapper}>
                    <TextInput
                      style={styles.metricInput}
                      placeholder="70"
                      placeholderTextColor={COLORS.placeholder}
                      keyboardType="numeric"
                      value={weight}
                      onChangeText={setWeight}
                      maxLength={4}
                      cursorColor={COLORS.primary}
                      selectionColor={COLORS.primary}
                    />
                    <Text style={styles.metricUnit}>kg</Text>
                  </View>
                </View>

                {/* Height */}
                <View style={styles.metricCard}>
                  <View style={styles.metricHeader}>
                    <View style={[styles.metricIcon, { backgroundColor: "#EFF6FF" }]}>
                      <MaterialCommunityIcons name="human-male-height" size={18} color="#3B82F6" />
                    </View>
                    <Text style={styles.metricLabel}>Height</Text>
                  </View>
                  <View style={styles.metricInputWrapper}>
                    <TextInput
                      style={styles.metricInput}
                      placeholder="175"
                      placeholderTextColor={COLORS.placeholder}
                      keyboardType="numeric"
                      value={height}
                      onChangeText={setHeight}
                      maxLength={4}
                      cursorColor={COLORS.primary}
                      selectionColor={COLORS.primary}
                    />
                    <Text style={styles.metricUnit}>cm</Text>
                  </View>
                </View>
              </View>
            </View>

            <View style={{ height: 20 }} />
          </Animated.View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* Fixed Footer */}
      <View style={styles.footer}>
        <TouchableOpacity style={styles.nextBtn} activeOpacity={0.88} onPress={handleNextStep}>
          <Text style={styles.nextBtnTxt}>Next Step</Text>
          <Ionicons name="arrow-forward" size={20} color={COLORS.dark} style={{ marginLeft: 6 }} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.white },

  safeTop: {
    backgroundColor: COLORS.white,
    paddingTop: Platform.OS === "android" ? (StatusBar.currentHeight ?? 24) : 0,
  },
  backBtn: {
    marginLeft: 16,
    marginTop: 10,
    marginBottom: 4,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#F3F3F3",
    alignItems: "center",
    justifyContent: "center",
  },

  scroll: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 16 },

  heading: {
    fontSize: 26,
    fontWeight: "800",
    color: COLORS.dark,
    textAlign: "center",
    letterSpacing: -0.5,
    marginBottom: 10,
  },
  subheading: {
    fontSize: 14,
    color: "#666",
    textAlign: "center",
    lineHeight: 21,
    marginBottom: 22,
    paddingHorizontal: 10,
  },

  card: {
    backgroundColor: COLORS.cardBg,
    borderRadius: 16,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  label: { fontSize: 13, fontWeight: "700", color: COLORS.dark, marginBottom: 8 },

  input: {
    backgroundColor: COLORS.white,
    borderRadius: 10,
    height: 46,
    paddingHorizontal: 14,
    fontSize: 15,
    color: COLORS.dark,
    borderWidth: 1,
    borderColor: COLORS.border,
  },

  row: { flexDirection: "row", gap: 12 },

  genderContainer: {
    flexDirection: "row",
    gap: 12,
    marginTop: 4,
  },
  genderOption: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    position: "relative",
  },
  genderOptionActive: {
    borderColor: COLORS.primary,
    backgroundColor: "#FAFFF0",
  },
  genderText: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.dark,
  },
  genderTextActive: {
    color: COLORS.primary,
  },
  genderCheck: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: COLORS.green,
    alignItems: "center",
    justifyContent: "center",
  },

  metricCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: COLORS.border,
  },
  metricHeader: { 
    flexDirection: "row", 
    alignItems: "center", 
    marginBottom: 10, 
    gap: 8 
  },
  metricIcon: { 
    width: 30, 
    height: 30, 
    borderRadius: 8, 
    alignItems: "center", 
    justifyContent: "center" 
  },
  metricLabel: { 
    fontSize: 13, 
    fontWeight: "700", 
    color: COLORS.dark 
  },
  metricInputWrapper: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.white,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: COLORS.border,
    paddingHorizontal: 10,
    height: 44,
  },
  metricInput: { 
    flex: 1, 
    fontSize: 16, 
    color: COLORS.dark, 
    fontWeight: "600",
    padding: 0,
    margin: 0,
  },
  metricUnit: { 
    fontSize: 13, 
    color: "#999", 
    fontWeight: "600", 
    marginLeft: 4 
  },

  footer: {
    paddingHorizontal: 20,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    paddingTop: 12,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: "#F0F0F0",
  },
  nextBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14,
    height: 56,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 8,
  },
  nextBtnTxt: { 
    fontSize: 17, 
    fontWeight: "800", 
    color: COLORS.dark, 
    letterSpacing: -0.2 
  },
});