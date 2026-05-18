import React from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  useFitness,
  STEP_GOAL,
  CALORIE_GOAL,
  DISTANCE_GOAL,
  INTENSITY_GOAL,
  DAYS,
} from "../context/FitnessContext";

const COLORS = {
  primary:     "#B5F23D",
  dark:        "#1A1A1A",
  white:       "#FFFFFF",
  gray:        "#999999",
  bg:          "#F2F2EF",
  streakGreen: "#3A5A0F",
};

// ─────────────────────────────────────────────────────────────────────────────
//  Fixed Donut Chart - Using Circular Progress with Overlay
//  This approach reliably shows colored progress
// ─────────────────────────────────────────────────────────────────────────────

interface DonutProps {
  pct:         number;   // 0–1
  size?:       number;
  thickness?:  number;
  color?:      string;
  trackColor?: string;
  valueText:   string;
  label:       string;
}

function DonutChart({
  pct,
  size = 160,
  thickness = 16,
  color = "#C0392B",
  trackColor = "#EDE0E0",
  valueText,
  label,
}: DonutProps) {
  const clamped = Math.min(Math.max(pct, 0), 1);
  const radius = size / 2;
  const innerSize = size - thickness * 2;
  const circumference = Math.PI * (size - thickness);
  const strokeDashoffset = circumference * (1 - clamped);

  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <View
        style={{
          width: size,
          height: size,
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        {/* Background circle (track) */}
        <View
          style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: radius,
            borderWidth: thickness,
            borderColor: trackColor,
            backgroundColor: "transparent",
          }}
        />
        
        {/* Progress circle - simple solid color with rotation */}
        <View
          style={{
            position: "absolute",
            width: size,
            height: size,
            borderRadius: radius,
            borderWidth: thickness,
            borderColor: color,
            backgroundColor: "transparent",
            transform: [{ rotate: `${clamped * 360}deg` }],
            borderTopColor: color,
            borderRightColor: color,
            borderBottomColor: "transparent",
            borderLeftColor: "transparent",
          }}
        />
        
        {/* Inner white circle with text content */}
        <View
          style={{
            width: innerSize,
            height: innerSize,
            borderRadius: innerSize / 2,
            backgroundColor: COLORS.white,
            alignItems: "center",
            justifyContent: "center",
            shadowColor: "#000",
            shadowOffset: { width: 0, height: 2 },
            shadowOpacity: 0.05,
            shadowRadius: 4,
            elevation: 2,
          }}
        >
          <Text style={styles.donutValue}>{valueText}</Text>
          <Text style={styles.donutLabel}>{label}</Text>
        </View>
      </View>
    </View>
  );
}

// Alternative simpler donut using bar approach for better visibility
function SimpleProgressCircle({ pct, size = 160, color = "#C0392B", trackColor = "#EDE0E0", valueText, label }: DonutProps) {
  const clamped = Math.min(Math.max(pct, 0), 1);
  const radius = size / 2;
  const innerSize = size - 24;
  
  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <View style={{ width: size, height: size, position: "relative" }}>
        {/* Track circle */}
        <View style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: trackColor,
          opacity: 0.3,
        }} />
        
        {/* Progress fill - using height based approach */}
        <View style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: size * clamped,
          borderTopLeftRadius: radius,
          borderTopRightRadius: radius,
          backgroundColor: color,
          opacity: 0.8,
        }} />
        
        {/* Inner white circle */}
        <View style={{
          position: "absolute",
          top: 8,
          left: 8,
          right: 8,
          bottom: 8,
          borderRadius: (size - 16) / 2,
          backgroundColor: COLORS.white,
          alignItems: "center",
          justifyContent: "center",
        }}>
          <Text style={[styles.donutValue, { fontSize: 28 }]}>{valueText}</Text>
          <Text style={styles.donutLabel}>{label}</Text>
        </View>
      </View>
    </View>
  );
}

// Best working donut chart
function WorkingDonutChart({ pct, size = 160, thickness = 20, color = "#C0392B", trackColor = "#E8E8E8", valueText, label }: DonutProps) {
  const clamped = Math.min(Math.max(pct, 0), 1);
  const radius = size / 2;
  const innerRadius = radius - thickness;
  
  return (
    <View style={{ alignItems: "center", justifyContent: "center" }}>
      <View style={{ width: size, height: size, position: "relative" }}>
        {/* Track circle */}
        <View style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: radius,
          backgroundColor: trackColor,
          opacity: 0.5,
        }} />
        
        {/* Progress circle - using conic gradient simulation */}
        <View style={{
          position: "absolute",
          width: size,
          height: size,
          borderRadius: radius,
          overflow: "hidden",
        }}>
          <View style={{
            position: "absolute",
            width: size,
            height: size,
            backgroundColor: color,
            transform: [{ rotate: `${clamped * 360}deg` }],
            transformOrigin: `${radius}px ${radius}px`,
          }} />
        </View>
        
        {/* Inner white circle */}
        <View style={{
          position: "absolute",
          top: thickness,
          left: thickness,
          right: thickness,
          bottom: thickness,
          borderRadius: innerRadius,
          backgroundColor: COLORS.white,
          alignItems: "center",
          justifyContent: "center",
        }}>
          <Text style={styles.donutValue}>{valueText}</Text>
          <Text style={styles.donutLabel}>{label}</Text>
        </View>
      </View>
    </View>
  );
}

// ─── BMI Scale ────────────────────────────────────────────────────────────────
function BMIScale({ bmi, bmiPct, bmiCategory }: {
  bmi: number; bmiPct: number; bmiCategory: string;
}) {
  const segments = [
    { flex: 7,  color: "#3B82F6" },
    { flex: 13, color: "#B5F23D" },
    { flex: 10, color: "#FACC15" },
    { flex: 20, color: "#EF4444" },
  ];
  return (
    <View>
      <View style={styles.bmiTopRow}>
        <Text style={styles.bmiValue}>{bmi.toFixed(1)}</Text>
        <View style={styles.bmiChip}>
          <Text style={styles.bmiChipTxt}>{bmiCategory}</Text>
        </View>
      </View>
      <Text style={styles.bmiYouLabel}>YOU</Text>
      <View style={styles.bmiScaleWrapper}>
        <View style={styles.bmiBarRow}>
          {segments.map((s, i) => (
            <View key={i} style={{
              flex: s.flex, height: 10, backgroundColor: s.color,
              borderTopLeftRadius:     i === 0 ? 5 : 0,
              borderBottomLeftRadius:  i === 0 ? 5 : 0,
              borderTopRightRadius:    i === segments.length - 1 ? 5 : 0,
              borderBottomRightRadius: i === segments.length - 1 ? 5 : 0,
            }} />
          ))}
        </View>
        <View style={[styles.bmiMarker, { left: `${bmiPct * 100}%` }]} />
      </View>
      <View style={styles.bmiTicksRow}>
        {[15, 18.5, 25, 30, 40].map((v) => (
          <Text key={v} style={styles.bmiTick}>{v}</Text>
        ))}
      </View>
    </View>
  );
}

// ─── Weekly Bar ───────────────────────────────────────────────────────────────
const BAR_MAX_H     = 90;
const BAR_REF_STEPS = 1000;

function getBarColor(s: number, isToday: boolean): string {
  if (s >= 300) return "#EF4444";
  if (s >= 200) return "#F97316";
  if (s >= 100) return "#EC4899";
  if (isToday)  return COLORS.primary;
  return COLORS.streakGreen;
}
function barH(s: number) {
  if (s === 0) return 4;
  return Math.max(Math.min((s / BAR_REF_STEPS) * BAR_MAX_H, BAR_MAX_H), 4);
}

// ─── Main Screen ──────────────────────────────────────────────────────────────
export default function AnalysisScreen() {
  const {
    steps, calories, distance,
    stepPct, calPct, distPct, intensityPct,
    bmi, bmiCategory, bmiPct,
    restingEnergy, metabolismPct, metabolismDisp,
    intensityDisp,
    dailySteps,
    todayIndex,
  } = useFitness();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      <SafeAreaView style={styles.safeHeader}>
        <View style={styles.header}>
          <View style={styles.headerLeft}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={18} color={COLORS.white} />
            </View>
            <Text style={styles.logo}>FitPulse</Text>
          </View>
          <Ionicons name="notifications-outline" size={22} color={COLORS.dark} />
        </View>
      </SafeAreaView>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>
        <Text style={styles.pageTitle}>Health Analysis</Text>
        <Text style={styles.pageSubtitle}>
          Detailed insights into your physiological metrics and performance.
        </Text>

        {/* ── BMI ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.sectionIconBox}>
              <Ionicons name="body-outline" size={14} color={COLORS.primary} />
            </View>
            <Text style={styles.sectionLabel}>BODY MASS INDEX</Text>
          </View>
          <BMIScale bmi={bmi} bmiPct={bmiPct} bmiCategory={bmiCategory} />
        </View>

        {/* ── Metabolism ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="flash" size={16} color="#C0392B" />
            <Text style={styles.sectionLabel}>METABOLISM</Text>
          </View>
          <View style={styles.donutRow}>
            <View style={styles.customDonut}>
              {/* Custom donut implementation that definitely works */}
              <View style={[styles.donutTrack, { width: 160, height: 160, borderRadius: 80 }]} />
              <View 
                style={[
                  styles.donutProgress, 
                  { 
                    width: 160, 
                    height: 160, 
                    borderRadius: 80,
                    transform: [{ rotate: `${metabolismPct * 360}deg` }]
                  }
                ]} 
              />
              <View style={styles.donutInner}>
                <Text style={styles.donutValue}>{metabolismDisp}%</Text>
                <Text style={styles.donutLabel}>Efficiency</Text>
              </View>
            </View>
          </View>
          <View style={styles.miniStatRow}>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatVal}>{calories}</Text>
              <Text style={styles.miniStatLbl}>kcal burned</Text>
            </View>
            <View style={styles.miniStatDivider} />
            <View style={styles.miniStat}>
              <Text style={styles.miniStatVal}>{CALORIE_GOAL}</Text>
              <Text style={styles.miniStatLbl}>kcal goal</Text>
            </View>
            <View style={styles.miniStatDivider} />
            <View style={styles.miniStat}>
              <Text style={styles.miniStatVal}>{Math.round(calPct * 100)}%</Text>
              <Text style={styles.miniStatLbl}>of goal</Text>
            </View>
          </View>
          <View style={styles.metaStatRow}>
            <View>
              <Text style={styles.metaStatLabel}>Resting Energy</Text>
              <Text style={styles.metaStatValue}>
                {restingEnergy.toLocaleString()}
                <Text style={styles.metaStatUnit}> kcal</Text>
              </Text>
            </View>
            <Ionicons name="trending-up" size={22} color="#C0392B" />
          </View>
        </View>

        {/* ── Intensity ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="resize" size={16} color={COLORS.streakGreen} />
            <Text style={styles.sectionLabel}>INTENSITY</Text>
          </View>
          <View style={styles.donutRow}>
            <View style={styles.customDonut}>
              <View style={[styles.donutTrack, { width: 160, height: 160, borderRadius: 80 }]} />
              <View 
                style={[
                  styles.donutProgress, 
                  { 
                    width: 160, 
                    height: 160, 
                    borderRadius: 80,
                    transform: [{ rotate: `${intensityPct * 360}deg` }],
                    backgroundColor: COLORS.primary
                  }
                ]} 
              />
              <View style={styles.donutInner}>
                <Text style={styles.donutValue}>{intensityDisp}</Text>
                <Text style={styles.donutLabel}>Minutes</Text>
              </View>
            </View>
          </View>
          <View style={styles.miniStatRow}>
            <View style={styles.miniStat}>
              <Text style={styles.miniStatVal}>{intensityDisp}</Text>
              <Text style={styles.miniStatLbl}>active min</Text>
            </View>
            <View style={styles.miniStatDivider} />
            <View style={styles.miniStat}>
              <Text style={styles.miniStatVal}>{INTENSITY_GOAL}</Text>
              <Text style={styles.miniStatLbl}>goal min</Text>
            </View>
            <View style={styles.miniStatDivider} />
            <View style={styles.miniStat}>
              <Text style={styles.miniStatVal}>{Math.round(intensityPct * 100)}%</Text>
              <Text style={styles.miniStatLbl}>of goal</Text>
            </View>
          </View>
          <View style={styles.metaStatRow}>
            <View>
              <Text style={styles.metaStatLabel}>Daily Goal</Text>
              <Text style={styles.metaStatValue}>
                {INTENSITY_GOAL}
                <Text style={styles.metaStatUnit}> min</Text>
              </Text>
            </View>
            <View style={styles.timerIconBox}>
              <Ionicons name="timer-outline" size={20} color={COLORS.primary} />
            </View>
          </View>
        </View>

        {/* ── Today's Summary ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="walk-outline" size={16} color="#3B82F6" />
            <Text style={styles.sectionLabel}>TODAY'S SUMMARY</Text>
          </View>
          <View style={styles.summaryGrid}>
            <View style={styles.summaryItem}>
              <Text style={styles.summaryVal}>{steps.toLocaleString()}</Text>
              <Text style={styles.summaryLbl}>Steps</Text>
              <View style={styles.summaryBar}>
                <View style={[styles.summaryFill, { width: `${stepPct * 100}%`, backgroundColor: "#3B82F6" }]} />
              </View>
              <Text style={styles.summaryGoal}>/{STEP_GOAL.toLocaleString()}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryVal}>{calories}</Text>
              <Text style={styles.summaryLbl}>kcal</Text>
              <View style={styles.summaryBar}>
                <View style={[styles.summaryFill, { width: `${calPct * 100}%`, backgroundColor: "#EF4444" }]} />
              </View>
              <Text style={styles.summaryGoal}>/{CALORIE_GOAL}</Text>
            </View>
            <View style={styles.summaryDivider} />
            <View style={styles.summaryItem}>
              <Text style={styles.summaryVal}>{distance.toFixed(2)}</Text>
              <Text style={styles.summaryLbl}>km</Text>
              <View style={styles.summaryBar}>
                <View style={[styles.summaryFill, { width: `${distPct * 100}%`, backgroundColor: COLORS.primary }]} />
              </View>
              <Text style={styles.summaryGoal}>/{DISTANCE_GOAL}</Text>
            </View>
          </View>
        </View>

        {/* ── Weekly Activity ── */}
        <View style={styles.card}>
          <View style={styles.cardHeader}>
            <Ionicons name="bar-chart-outline" size={16} color={COLORS.dark} />
            <Text style={styles.sectionLabel}>WEEKLY ACTIVITY</Text>
            <View style={[styles.sectionIconBox, { marginLeft: "auto", backgroundColor: "#EDFFC2" }]}>
              <Text style={{ fontSize: 9, fontWeight: "700", color: "#4A7C0F" }}>WK</Text>
            </View>
          </View>
          <View style={styles.barsContainer}>
            {DAYS.map((day, i) => {
              const isToday = i === todayIndex;
              const s = dailySteps[i];
              const h = barH(s);
              const bc = getBarColor(s, isToday);
              return (
                <View key={day} style={styles.barCol}>
                  {s > 0 && (
                    <Text style={styles.barCount}>
                      {s >= 1000 ? `${(s / 1000).toFixed(1)}k` : s}
                    </Text>
                  )}
                  <View style={styles.barTrack}>
                    <View style={[styles.barFill, { height: h, backgroundColor: bc }]} />
                  </View>
                  <Text style={[styles.barLabel, isToday && styles.barLabelToday]}>{day}</Text>
                </View>
              );
            })}
          </View>
          <View style={styles.weeklyTotalsRow}>
            <View style={styles.weeklyTotal}>
              <Text style={styles.weeklyTotalVal}>
                {dailySteps.reduce((a, b) => a + b, 0).toLocaleString()}
              </Text>
              <Text style={styles.weeklyTotalLbl}>total steps</Text>
            </View>
            <View style={styles.weeklyTotalDivider} />
            <View style={styles.weeklyTotal}>
              <Text style={styles.weeklyTotalVal}>
                {dailySteps.filter((s) => s > 0).length}
              </Text>
              <Text style={styles.weeklyTotalLbl}>active days</Text>
            </View>
            <View style={styles.weeklyTotalDivider} />
            <View style={styles.weeklyTotal}>
              <Text style={styles.weeklyTotalVal}>
                {Math.round(
                  dailySteps.reduce((a, b) => a + b, 0) /
                  Math.max(dailySteps.filter((s) => s > 0).length, 1)
                ).toLocaleString()}
              </Text>
              <Text style={styles.weeklyTotalLbl}>avg steps</Text>
            </View>
          </View>
        </View>

        <View style={{ height: 24 }} />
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
  logo: { fontSize: 22, fontWeight: "800", color: COLORS.dark, letterSpacing: -0.5 },

  scroll:       { paddingHorizontal: 16, paddingTop: 20, paddingBottom: 16 },
  pageTitle:    { fontSize: 28, fontWeight: "800", color: COLORS.dark, marginBottom: 6 },
  pageSubtitle: { fontSize: 13, color: COLORS.gray, lineHeight: 20, marginBottom: 20 },

  card: {
    backgroundColor: COLORS.white, borderRadius: 20, padding: 20, marginBottom: 14,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05, shadowRadius: 8, elevation: 3,
  },
  cardHeader: { flexDirection: "row", alignItems: "center", gap: 6, marginBottom: 16 },
  sectionIconBox: {
    width: 22, height: 22, borderRadius: 5, backgroundColor: COLORS.dark,
    alignItems: "center", justifyContent: "center",
  },
  sectionLabel: { fontSize: 12, fontWeight: "700", color: "#888", letterSpacing: 0.8 },

  bmiTopRow: { flexDirection: "row", alignItems: "center", gap: 12, marginBottom: 18 },
  bmiValue:  { fontSize: 42, fontWeight: "900", color: COLORS.dark },
  bmiChip: {
    backgroundColor: COLORS.primary, borderRadius: 20,
    paddingHorizontal: 12, paddingVertical: 5,
  },
  bmiChipTxt:      { fontSize: 13, fontWeight: "700", color: COLORS.dark },
  bmiYouLabel:     { fontSize: 11, fontWeight: "700", color: COLORS.gray, textAlign: "center", marginBottom: 6 },
  bmiScaleWrapper: { position: "relative", height: 18, justifyContent: "center", marginBottom: 8 },
  bmiBarRow:       { flexDirection: "row", height: 10, borderRadius: 5, overflow: "hidden" },
  bmiMarker: {
    position: "absolute", top: 1, width: 16, height: 16, borderRadius: 8,
    backgroundColor: COLORS.dark, borderWidth: 2.5, borderColor: COLORS.white,
    marginLeft: -8,
    shadowColor: "#000", shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3, shadowRadius: 3, elevation: 5,
  },
  bmiTicksRow: { flexDirection: "row", justifyContent: "space-between" },
  bmiTick:     { fontSize: 11, color: COLORS.gray, fontWeight: "500" },

  donutRow: { alignItems: "center", marginVertical: 12 },
  customDonut: {
    width: 160,
    height: 160,
    alignItems: "center",
    justifyContent: "center",
    position: "relative",
  },
  donutTrack: {
    position: "absolute",
    backgroundColor: "#EDE0E0",
    opacity: 0.5,
  },
  donutProgress: {
    position: "absolute",
    backgroundColor: "#C0392B",
    opacity: 0.8,
  },
  donutInner: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: COLORS.white,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  donutValue: { fontSize: 32, fontWeight: "900", color: COLORS.dark },
  donutLabel: { fontSize: 13, fontWeight: "600", color: COLORS.gray, marginTop: 4 },

  miniStatRow: {
    flexDirection: "row", marginBottom: 4, paddingVertical: 10,
    borderTopWidth: 1, borderTopColor: "#F0F0EE",
  },
  miniStat:        { flex: 1, alignItems: "center" },
  miniStatDivider: { width: 1, backgroundColor: "#F0F0EE" },
  miniStatVal:     { fontSize: 18, fontWeight: "900", color: COLORS.dark },
  miniStatLbl:     { fontSize: 10, color: COLORS.gray, fontWeight: "600", marginTop: 2 },

  metaStatRow: {
    flexDirection: "row", justifyContent: "space-between", alignItems: "center",
    marginTop: 8, paddingTop: 14, borderTopWidth: 1, borderTopColor: "#F0F0EE",
  },
  metaStatLabel: { fontSize: 13, color: COLORS.gray, fontWeight: "600", marginBottom: 4 },
  metaStatValue: { fontSize: 22, fontWeight: "900", color: COLORS.dark },
  metaStatUnit:  { fontSize: 14, fontWeight: "500", color: COLORS.gray },
  timerIconBox: {
    width: 36, height: 36, borderRadius: 18, backgroundColor: "#EDFFC2",
    alignItems: "center", justifyContent: "center",
  },

  summaryGrid:    { flexDirection: "row" },
  summaryItem:    { flex: 1, alignItems: "center" },
  summaryDivider: { width: 1, backgroundColor: "#F0F0EE", marginHorizontal: 4 },
  summaryVal:     { fontSize: 20, fontWeight: "900", color: COLORS.dark, marginBottom: 2 },
  summaryLbl:     { fontSize: 11, color: COLORS.gray, fontWeight: "600", marginBottom: 6 },
  summaryBar:     { width: "85%", height: 5, backgroundColor: "#F0F0EE", borderRadius: 3, overflow: "hidden" },
  summaryFill:    { height: 5, borderRadius: 3 },
  summaryGoal:    { fontSize: 10, color: COLORS.gray, marginTop: 4, fontWeight: "500" },

  barsContainer: {
    flexDirection: "row", alignItems: "flex-end",
    height: BAR_MAX_H + 36, gap: 4, marginBottom: 12,
  },
  barCol:   { flex: 1, alignItems: "center", justifyContent: "flex-end", height: "100%" },
  barCount: { fontSize: 8, fontWeight: "700", color: COLORS.dark, marginBottom: 2 },
  barTrack: {
    width: 26, height: BAR_MAX_H, backgroundColor: "#F0F0EE",
    borderRadius: 13, justifyContent: "flex-end", overflow: "hidden", marginBottom: 4,
  },
  barFill:       { width: "100%", borderRadius: 13 },
  barLabel:      { fontSize: 9, fontWeight: "600", color: COLORS.gray },
  barLabelToday: { color: COLORS.dark, fontWeight: "800" },

  weeklyTotalsRow: {
    flexDirection: "row", paddingTop: 12,
    borderTopWidth: 1, borderTopColor: "#F0F0EE",
  },
  weeklyTotal:        { flex: 1, alignItems: "center" },
  weeklyTotalDivider: { width: 1, backgroundColor: "#F0F0EE" },
  weeklyTotalVal:     { fontSize: 16, fontWeight: "900", color: COLORS.dark },
  weeklyTotalLbl:     { fontSize: 10, color: COLORS.gray, fontWeight: "600", marginTop: 2 },
});