import React, { useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useFitness,
  STEP_GOAL,
  CALORIE_GOAL,
  DISTANCE_GOAL,
  DAYS,
  getCurrentDayIndex,
} from "../context/FitnessContext";

// ─── Constants ────────────────────────────────────────────────────────────────
const COLORS = {
  primary:     "#B5F23D",
  dark:        "#1A1A1A",
  white:       "#FFFFFF",
  streakGreen: "#3A5A0F",
  gray:        "#999999",
  bg:          "#F2F2EF",
};

const BAR_MAX_H           = 110;
const BAR_REFERENCE_STEPS = 1000;

function getBarColor(steps: number, isToday: boolean): string {
  if (steps >= 300) return "#EF4444";
  if (steps >= 200) return "#F97316";
  if (steps >= 100) return "#EC4899";
  if (isToday)      return COLORS.primary;
  return COLORS.streakGreen;
}

function calculateBarHeight(steps: number): number {
  if (steps === 0) return 4;
  const calculatedHeight = (steps / BAR_REFERENCE_STEPS) * BAR_MAX_H;
  return Math.max(Math.min(calculatedHeight, BAR_MAX_H), 4);
}

// ─── Component ────────────────────────────────────────────────────────────────
export default function HomeScreen() {
  const todayIndex = getCurrentDayIndex();

  // ── All fitness state from shared context ────────────────────────────────
  const {
    steps, isTracking, toggleTracking,
    calories, distance,
    stepPct, calPct, distPct,
    dailySteps,
    workoutDays, toggleWorkoutDay, streakCount,
  } = useFitness();

  // ── Animations ───────────────────────────────────────────────────────────
  const headerFade   = useRef(new Animated.Value(0)).current;
  const contentFade  = useRef(new Animated.Value(0)).current;
  const contentSlide = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.stagger(100, [
      Animated.timing(headerFade,  { toValue: 1, duration: 400, useNativeDriver: true }),
      Animated.parallel([
        Animated.timing(contentFade,  { toValue: 1, duration: 500, useNativeDriver: true }),
        Animated.timing(contentSlide, { toValue: 0, duration: 500, useNativeDriver: true }),
      ]),
    ]).start();
  }, []);



  const barHeights = dailySteps.map((s) => calculateBarHeight(s));

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <SafeAreaView style={styles.safeHeader}>
        <Animated.View style={[styles.header, { opacity: headerFade }]}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={18} color={COLORS.white} />
            </View>
            <Text style={styles.logo}>FitPulse</Text>
          </View>
          <TouchableOpacity style={styles.bellBtn} activeOpacity={0.75}>
            <Ionicons name="notifications-outline" size={22} color={COLORS.dark} />
          </TouchableOpacity>
        </Animated.View>
      </SafeAreaView>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scroll}
      >
        <Animated.View
          style={{ opacity: contentFade, transform: [{ translateY: contentSlide }] }}
        >
          {/* ── Track Button ── */}
          <TouchableOpacity
            style={[styles.trackBtn, isTracking && styles.trackBtnActive]}
            activeOpacity={0.85}
            onPress={toggleTracking}
          >
            <Ionicons
              name={isTracking ? "stop-circle" : "play-circle"}
              size={22}
              color={isTracking ? COLORS.white : COLORS.dark}
            />
            <Text style={[styles.trackBtnTxt, isTracking && styles.trackBtnTxtActive]}>
              {isTracking ? "Stop Tracking" : "Start Walking Tracking"}
            </Text>
            {isTracking && <View style={styles.liveDot} />}
          </TouchableOpacity>

          {/* ── Daily Activity ── */}
          <Text style={styles.sectionTitle}>Daily Activity</Text>

          <View style={styles.stepsCard}>
            <View style={styles.stepsRow}>
              <View style={styles.stepsLeft}>
                <Ionicons name="walk-outline" size={18} color={COLORS.dark} />
                <Text style={styles.stepsValue}>{steps.toLocaleString()}</Text>
                <Text style={styles.stepsLabel}> Steps</Text>
              </View>
              <Text style={styles.stepsGoal}>Goal: {STEP_GOAL.toLocaleString()}</Text>
            </View>
            <View style={styles.progressBg}>
              <View style={[styles.progressFill, { width: `${stepPct * 100}%` as any }]} />
            </View>
            <Text style={styles.progressPct}>{Math.round(stepPct * 100)}% of daily goal</Text>
          </View>

          <View style={styles.metricsRow}>
            <View style={styles.metricCard}>
              <View style={styles.metricHeader}>
                <Ionicons name="flame-outline" size={16} color="#3B82F6" />
                <Text style={styles.metricName}>Calories</Text>
              </View>
              <Text style={styles.metricValue}>
                {calories}{" "}
                <Text style={styles.metricSub}>/{CALORIE_GOAL} kcal</Text>
              </Text>
              <View style={styles.metricProgressBg}>
                <View
                  style={[
                    styles.metricProgressFill,
                    { width: `${calPct * 100}%` as any, backgroundColor: "#3B82F6" },
                  ]}
                />
              </View>
            </View>

            <View style={styles.metricCard}>
              <View style={styles.metricHeader}>
                <Ionicons name="location-outline" size={16} color="#EF4444" />
                <Text style={styles.metricName}>Distance</Text>
              </View>
              <Text style={styles.metricValue}>
                {distance.toFixed(2)}{" "}
                <Text style={styles.metricSub}>/{DISTANCE_GOAL} km</Text>
              </Text>
              <View style={styles.metricProgressBg}>
                <View
                  style={[
                    styles.metricProgressFill,
                    { width: `${distPct * 100}%` as any, backgroundColor: "#EF4444" },
                  ]}
                />
              </View>
            </View>
          </View>

          {/* ── Weekly Streak ── */}
          <View style={styles.streakCard}>
            <View style={styles.streakTopRow}>
              <View>
                <Text style={styles.streakTitle}>Weekly Streak</Text>
                <View style={styles.streakCountRow}>
                  <Text style={styles.streakNumber}>{streakCount}</Text>
                  <Text style={styles.streakOf}> / 7 Days</Text>
                </View>
                <Text style={styles.streakMessage}>
                  {streakCount === 0
                    ? "Start your week strong! 💪"
                    : streakCount < 3
                    ? "Good start! Keep going 🌱"
                    : streakCount < 5
                    ? "You're on fire! Keep it up 🔥"
                    : streakCount < 7
                    ? "Almost a perfect week! 🏆"
                    : "Perfect week! You crushed it! 🎉"}
                </Text>
              </View>
              <Ionicons name="flame" size={52} color="rgba(181,242,61,0.25)" />
            </View>

            <View style={styles.dayBubblesRow}>
              {DAYS.map((day, i) => {
                const done   = workoutDays[i];
                const today  = i === todayIndex;
                const future = i > todayIndex;
                return (
                  <TouchableOpacity
                    key={day}
                    style={[
                      styles.dayBubble,
                      done  && styles.dayBubbleActive,
                      today && !done && styles.dayBubbleToday,
                    ]}
                    activeOpacity={future ? 1 : 0.7}
                    onPress={() => toggleWorkoutDay(i)}
                  >
                    <Text
                      style={[
                        styles.dayBubbleTxt,
                        done   && styles.dayBubbleTxtActive,
                        future && styles.dayBubbleTxtFuture,
                      ]}
                    >
                      {day}
                    </Text>
                    {done  && <Ionicons name="checkmark" size={10} color={COLORS.streakGreen} />}
                    {today && !done && <View style={styles.todayDot} />}
                  </TouchableOpacity>
                );
              })}
            </View>

            <View style={styles.streakProgressBg}>
              <View
                style={[
                  styles.streakProgressFill,
                  { width: `${(streakCount / 7) * 100}%` as any },
                ]}
              />
            </View>
            <Text style={styles.streakHint}>Tap a day to mark as worked out</Text>
          </View>

          {/* ── Weekly Activity Bar Chart ── */}
          <View style={styles.weeklyCard}>
            <View style={styles.weeklyHeader}>
              <Text style={styles.weeklyTitle}>Weekly Activity</Text>
              <View style={styles.weeklyBadge}>
                <Text style={styles.weeklyBadgeTxt}>This week</Text>
              </View>
            </View>

            <View style={styles.chartLegend}>
              <Text style={styles.chartLegendTxt}>0</Text>
              <Text style={styles.chartLegendTxt}>500</Text>
              <Text style={styles.chartLegendTxt}>1000</Text>
            </View>

            <View style={styles.barsContainer}>
              {DAYS.map((day, i) => {
                const isToday  = i === todayIndex;
                const barH     = barHeights[i];
                const barColor = getBarColor(dailySteps[i], isToday);
                const stepValue = dailySteps[i];
                return (
                  <View key={day} style={styles.barColumn}>
                    {stepValue > 0 && (
                      <Text style={styles.barStepCount}>
                        {stepValue >= 1000
                          ? `${(stepValue / 1000).toFixed(1)}k`
                          : stepValue}
                      </Text>
                    )}
                    <View style={styles.barTrack}>
                      <View
                        style={[
                          styles.barFill,
                          { height: barH, backgroundColor: barColor },
                        ]}
                      />
                    </View>
                    <Text style={[styles.barLabel, isToday && styles.barLabelToday]}>
                      {day}
                    </Text>
                  </View>
                );
              })}
            </View>

            <View style={styles.referenceNote}>
              <Text style={styles.referenceNoteTxt}>📊 1000 steps = full bar height</Text>
            </View>

            <View style={styles.colorLegendRow}>
              <View style={styles.colorLegendItem}>
                <View style={[styles.colorLegendDot, { backgroundColor: COLORS.streakGreen }]} />
                <Text style={styles.colorLegendTxt}>{"< 100"}</Text>
              </View>
              <View style={styles.colorLegendItem}>
                <View style={[styles.colorLegendDot, { backgroundColor: "#EC4899" }]} />
                <Text style={styles.colorLegendTxt}>100+ Pink</Text>
              </View>
              <View style={styles.colorLegendItem}>
                <View style={[styles.colorLegendDot, { backgroundColor: "#F97316" }]} />
                <Text style={styles.colorLegendTxt}>200+ Orange</Text>
              </View>
              <View style={styles.colorLegendItem}>
                <View style={[styles.colorLegendDot, { backgroundColor: "#EF4444" }]} />
                <Text style={styles.colorLegendTxt}>300+ Red</Text>
              </View>
            </View>
          </View>

          <View style={{ height: 20 }} />
        </Animated.View>
      </ScrollView>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────
const styles = StyleSheet.create({
  container:  { flex: 1, backgroundColor: COLORS.bg },
  safeHeader: { backgroundColor: COLORS.white },
  header: {
    flexDirection: "row", alignItems: "center", justifyContent: "space-between",
    paddingHorizontal: 20, paddingTop: 10, paddingBottom: 14,
    backgroundColor: COLORS.white,
  },
  headerLeft: { flexDirection: "row", alignItems: "center", gap: 10 },
  avatar: {
    width: 36, height: 36, borderRadius: 18,
    backgroundColor: "#7C6B5A", alignItems: "center", justifyContent: "center",
  },
  logo:    { fontSize: 22, fontWeight: "800", color: COLORS.dark, letterSpacing: -0.5 },
  bellBtn: { padding: 6 },

  scroll: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 16 },

  trackBtn: {
    flexDirection: "row", alignItems: "center", justifyContent: "center",
    gap: 8, backgroundColor: COLORS.primary, borderRadius: 14, height: 52,
    marginBottom: 18, shadowColor: COLORS.primary,
    shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.35,
    shadowRadius: 10, elevation: 6,
  },
  trackBtnActive:    { backgroundColor: COLORS.dark },
  trackBtnTxt:       { fontSize: 15, fontWeight: "800", color: COLORS.dark },
  trackBtnTxtActive: { color: COLORS.white },
  liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: COLORS.primary },

  sectionTitle: { fontSize: 16, fontWeight: "700", color: COLORS.dark, marginBottom: 12 },

  stepsCard:    { backgroundColor: COLORS.white, borderRadius: 16, padding: 16, marginBottom: 12 },
  stepsRow:     { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 10 },
  stepsLeft:    { flexDirection: "row", alignItems: "center", gap: 6 },
  stepsValue:   { fontSize: 18, fontWeight: "800", color: COLORS.dark },
  stepsLabel:   { fontSize: 15, fontWeight: "500", color: "#555" },
  stepsGoal:    { fontSize: 13, fontWeight: "600", color: COLORS.primary },
  progressBg:   { height: 8, backgroundColor: "#EFEFEF", borderRadius: 4, overflow: "hidden" },
  progressFill: { height: 8, backgroundColor: COLORS.primary, borderRadius: 4 },
  progressPct:  { fontSize: 11, color: COLORS.gray, marginTop: 6, textAlign: "right" },

  metricsRow:         { flexDirection: "row", gap: 12, marginBottom: 12 },
  metricCard:         { flex: 1, backgroundColor: COLORS.white, borderRadius: 16, padding: 14 },
  metricHeader:       { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 6 },
  metricName:         { fontSize: 13, fontWeight: "600", color: "#555" },
  metricValue:        { fontSize: 16, fontWeight: "800", color: COLORS.dark, marginBottom: 8 },
  metricSub:          { fontSize: 12, fontWeight: "500", color: "#999" },
  metricProgressBg:   { height: 5, backgroundColor: "#EFEFEF", borderRadius: 3, overflow: "hidden" },
  metricProgressFill: { height: 5, borderRadius: 3 },

  streakCard:        { backgroundColor: COLORS.streakGreen, borderRadius: 20, padding: 18, marginBottom: 12 },
  streakTopRow:      { flexDirection: "row", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 16 },
  streakTitle:       { fontSize: 14, fontWeight: "700", color: "rgba(255,255,255,0.75)", marginBottom: 4 },
  streakCountRow:    { flexDirection: "row", alignItems: "baseline" },
  streakNumber:      { fontSize: 38, fontWeight: "900", color: COLORS.white },
  streakOf:          { fontSize: 16, fontWeight: "600", color: "rgba(255,255,255,0.65)" },
  streakMessage:     { fontSize: 13, color: "rgba(255,255,255,0.8)", marginTop: 4, lineHeight: 18 },
  dayBubblesRow:     { flexDirection: "row", justifyContent: "space-between", marginBottom: 14 },
  dayBubble:         { alignItems: "center", justifyContent: "center", width: 38, height: 44, borderRadius: 10, backgroundColor: "rgba(255,255,255,0.12)", gap: 2 },
  dayBubbleActive:   { backgroundColor: COLORS.primary },
  dayBubbleToday:    { borderWidth: 1.5, borderColor: COLORS.primary, backgroundColor: "rgba(181,242,61,0.15)" },
  dayBubbleTxt:      { fontSize: 9, fontWeight: "700", color: "rgba(255,255,255,0.7)", letterSpacing: 0.5 },
  dayBubbleTxtActive:{ color: COLORS.streakGreen },
  dayBubbleTxtFuture:{ color: "rgba(255,255,255,0.3)" },
  todayDot:          { width: 5, height: 5, borderRadius: 3, backgroundColor: COLORS.primary },
  streakProgressBg:  { height: 5, backgroundColor: "rgba(255,255,255,0.15)", borderRadius: 3, overflow: "hidden", marginBottom: 8 },
  streakProgressFill:{ height: 5, backgroundColor: COLORS.primary, borderRadius: 3 },
  streakHint:        { fontSize: 10, color: "rgba(255,255,255,0.45)", textAlign: "center" },

  weeklyCard:     { backgroundColor: COLORS.white, borderRadius: 20, padding: 18, marginBottom: 12 },
  weeklyHeader:   { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 6 },
  weeklyTitle:    { fontSize: 18, fontWeight: "800", color: COLORS.dark },
  weeklyBadge:    { backgroundColor: "#EDFFC2", borderRadius: 20, paddingHorizontal: 10, paddingVertical: 4 },
  weeklyBadgeTxt: { fontSize: 12, fontWeight: "700", color: "#4A7C0F" },
  chartLegend:    { flexDirection: "row", justifyContent: "space-between", marginBottom: 8 },
  chartLegendTxt: { fontSize: 10, color: COLORS.gray },

  barsContainer: {
    flexDirection: "row", alignItems: "flex-end",
    height: BAR_MAX_H + 32, gap: 4,
  },
  barColumn: { flex: 1, alignItems: "center", justifyContent: "flex-end", height: "100%" },
  barStepCount: { fontSize: 9, fontWeight: "700", color: COLORS.dark, marginBottom: 2 },
  barTrack: {
    width: 28, height: BAR_MAX_H, backgroundColor: "#F0F0EE", borderRadius: 14,
    justifyContent: "flex-end", overflow: "hidden", marginBottom: 4,
  },
  barFill:       { width: "100%", borderRadius: 14 },
  barLabel:      { fontSize: 10, fontWeight: "600", color: COLORS.gray },
  barLabelToday: { color: COLORS.dark, fontWeight: "800" },

  referenceNote: { marginTop: 8, marginBottom: 4, alignItems: "center" },
  referenceNoteTxt: { fontSize: 10, color: COLORS.gray, fontWeight: "500" },

  colorLegendRow: {
    flexDirection: "row", justifyContent: "space-between", marginTop: 12,
    paddingTop: 10, borderTopWidth: 1, borderTopColor: "#F0F0EE",
  },
  colorLegendItem: { flexDirection: "row", alignItems: "center", gap: 4 },
  colorLegendDot:  { width: 8, height: 8, borderRadius: 4 },
  colorLegendTxt:  { fontSize: 10, fontWeight: "600", color: COLORS.gray },
});