import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  Animated,
  ImageBackground,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";

const COLORS = {
  primary: "#B5F23D",
  dark: "#1A1A1A",
  white: "#FFFFFF",
};

export default function HomeScreen() {
  const router = useRouter();

  const badgeFade  = useRef(new Animated.Value(0)).current;
  const badgeSlide = useRef(new Animated.Value(-20)).current;
  const titleFade  = useRef(new Animated.Value(0)).current;
  const titleSlide = useRef(new Animated.Value(30)).current;
  const subFade    = useRef(new Animated.Value(0)).current;
  const btn1Scale  = useRef(new Animated.Value(0.85)).current;
  const btn1Fade   = useRef(new Animated.Value(0)).current;
  const btn2Scale  = useRef(new Animated.Value(0.85)).current;
  const btn2Fade   = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.stagger(120, [
      Animated.parallel([
        Animated.timing(badgeFade,  { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.timing(badgeSlide, { toValue: 0, duration: 400, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(titleFade,  { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(titleSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
      Animated.timing(subFade, { toValue: 1, duration: 450, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(btn1Fade,  { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.spring(btn1Scale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
      ]),
      Animated.parallel([
        Animated.timing(btn2Fade,  { toValue: 1, duration: 350, useNativeDriver: true }),
        Animated.spring(btn2Scale, { toValue: 1, friction: 6, tension: 80, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />

      {/* ── Header ── */}
      <SafeAreaView style={styles.header}>
        <Text style={styles.logo}>FitPulse</Text>
        <View style={styles.headerIcons}>
          <TouchableOpacity style={styles.iconBtn} activeOpacity={0.75}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.dark} />
          </TouchableOpacity>
          <TouchableOpacity activeOpacity={0.8}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={18} color={COLORS.white} />
            </View>
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      {/* ── Hero ── */}
      <View style={styles.heroWrapper}>
        <ImageBackground
          source={{
            uri: "https://plus.unsplash.com/premium_photo-1670002336899-889f048fa2de?q=80&w=1632&auto=format&fit=crop",
          }}
          style={styles.heroImage}
          resizeMode="cover"
        >
          <View style={styles.heroOverlay} />

          <Animated.View
            style={[styles.badge, { opacity: badgeFade, transform: [{ translateY: badgeSlide }] }]}
          >
            <Text style={styles.badgeText}>✦  NEW: AI COACHING 2.0</Text>
          </Animated.View>

          <Animated.View
            style={[styles.titleBox, { opacity: titleFade, transform: [{ translateY: titleSlide }] }]}
          >
            <Text style={styles.titleWhite}>Your Journey to a</Text>
            <Text style={styles.titleGreen}>Healthier You</Text>
            <Text style={styles.titleWhite}>Starts Here</Text>
          </Animated.View>

          <Animated.Text style={[styles.subtitle, { opacity: subFade }]}>
            Track every step, monitor calories burned, and reach your walking
            milestones with the world's most encouraging fitness community.
          </Animated.Text>
        </ImageBackground>
      </View>

      {/* ── CTA ── */}
      <View style={styles.cta}>
        <Animated.View style={{ opacity: btn1Fade, transform: [{ scale: btn1Scale }] }}>
          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.88}
            onPress={() => router.push("/details")}
          >
            <Text style={styles.primaryBtnTxt}>Get Started</Text>
            <Ionicons name="arrow-forward" size={20} color={COLORS.dark} style={{ marginLeft: 6 }} />
          </TouchableOpacity>
        </Animated.View>

        <Animated.View style={{ opacity: btn2Fade, transform: [{ scale: btn2Scale }] }}>
          <TouchableOpacity 
            style={styles.secondaryBtn} 
            activeOpacity={0.85}
            onPress={() => router.replace("/(tabs)")}
          >
            <Text style={styles.secondaryBtnTxt}>I already have an account</Text>
          </TouchableOpacity>
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.white },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingTop: (StatusBar.currentHeight ?? 0) + 10,
    paddingBottom: 12,
    backgroundColor: COLORS.white,
    zIndex: 10,
  },
  logo: { fontSize: 28, fontWeight: "800", color: COLORS.dark, letterSpacing: -0.5 },
  headerIcons: { flexDirection: "row", alignItems: "center", gap: 10 },
  iconBtn: { padding: 6 },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#7C6B5A",
    alignItems: "center", justifyContent: "center",
  },

  heroWrapper: { flex: 1, overflow: "hidden" },
  heroImage: {
    flex: 1, justifyContent: "flex-start",
    alignItems: "center", paddingTop: 28, paddingHorizontal: 24,
  },
  heroOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.28)",
  },

  badge: {
    backgroundColor: COLORS.primary,
    borderRadius: 100,
    paddingHorizontal: 16, paddingVertical: 7,
    marginBottom: 22,
  },
  badgeText: {
    fontSize: 11, fontWeight: "800",
    color: COLORS.dark, letterSpacing: 1.2, textTransform: "uppercase",
  },

  titleBox: { alignItems: "center", marginBottom: 18 },
  titleWhite: {
    fontSize: 30, fontWeight: "800", color: COLORS.white,
    textAlign: "center", lineHeight: 38,
  },
  titleGreen: {
    fontSize: 30, fontWeight: "800", color: COLORS.primary,
    textAlign: "center", lineHeight: 38,
  },

  subtitle: {
    fontSize: 14.5, color: "rgba(255,255,255,0.88)",
    textAlign: "center", lineHeight: 22, paddingHorizontal: 10,
  },

  cta: {
    backgroundColor: COLORS.white,
    paddingHorizontal: 20, paddingTop: 20, paddingBottom: 36, gap: 12,
  },

  primaryBtn: {
    backgroundColor: COLORS.primary,
    borderRadius: 14, height: 58,
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.45, shadowRadius: 14, elevation: 8,
  },
  primaryBtnTxt: { fontSize: 17, fontWeight: "800", color: COLORS.dark },

  secondaryBtn: {
    backgroundColor: COLORS.dark,
    borderRadius: 14, height: 58,
    alignItems: "center", justifyContent: "center",
  },
  secondaryBtnTxt: { fontSize: 16, fontWeight: "700", color: COLORS.white },
});