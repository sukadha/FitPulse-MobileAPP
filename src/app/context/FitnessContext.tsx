import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  useEffect,
} from "react";
import { AppState, AppStateStatus } from "react-native";

// ─── Goals (same as index.tsx) ────────────────────────────────────────────────
export const STEP_GOAL      = 10000;
export const CALORIE_GOAL   = 600;
export const DISTANCE_GOAL  = 8.0;
export const INTENSITY_GOAL = 60;   // minutes
export const STEP_TO_CAL    = 0.04;
export const STEP_TO_KM     = 0.000762;

// BMI — user profile (hardcoded height/weight; swap with real profile later)
export const USER_WEIGHT_KG = 70;
export const USER_HEIGHT_M  = 1.72;
export const USER_BMI       = parseFloat(
  (USER_WEIGHT_KG / (USER_HEIGHT_M * USER_HEIGHT_M)).toFixed(1)
); // ≈ 23.7

export const BMI_MIN = 15;
export const BMI_MAX = 40;

// Days helper
export const DAYS = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];
export function getCurrentDayIndex() {
  const d = new Date().getDay();
  return d === 0 ? 6 : d - 1;
}

// ─── Types ────────────────────────────────────────────────────────────────────
export interface DayRecord {
  steps:    number;
  calories: number;
  distance: number; // km
  minutes:  number; // active minutes
}

interface FitnessContextType {
  // Live tracking
  steps:          number;
  isTracking:     boolean;
  toggleTracking: () => void;

  // Derived from steps (today)
  calories:    number;
  distance:    number;
  activeMinutes: number;

  // Progress ratios 0-1
  stepPct:      number;
  calPct:       number;
  distPct:      number;
  intensityPct: number;

  // BMI & analysis values
  bmi:            number;
  bmiCategory:    string;
  bmiPct:         number; // position on scale 0-1

  // Metabolism
  restingEnergy:  number; // kcal (static baseline)
  metabolismPct:  number; // 0-1 efficiency
  metabolismDisp: number; // display percentage 0-100

  // Intensity
  intensityDisp: number; // active minutes today

  // Weekly history (7 days, today = getCurrentDayIndex())
  dailySteps:   number[];
  dailyRecords: DayRecord[];
  workoutDays:  boolean[];
  toggleWorkoutDay: (i: number) => void;
  streakCount:  number;
  todayIndex:   number;
}

// ─── Context ──────────────────────────────────────────────────────────────────
const FitnessContext = createContext<FitnessContextType>({} as FitnessContextType);

export function FitnessProvider({ children }: { children: React.ReactNode }) {
  const todayIndex = getCurrentDayIndex();

  // ── Step tracking ────────────────────────────────────────────────────────
  const [steps, setSteps]           = useState(0);
  const [isTracking, setIsTracking] = useState(false);
  const intervalRef                 = useRef<ReturnType<typeof setInterval> | null>(null);
  const stepsRef                    = useRef(0);

  const toggleTracking = useCallback(() => {
    if (isTracking) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = null;
      setIsTracking(false);
    } else {
      setIsTracking(true);
      intervalRef.current = setInterval(() => {
        stepsRef.current += 1;
        setSteps(stepsRef.current);
      }, 800);
    }
  }, [isTracking]);

  useEffect(() => () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  useEffect(() => {
    const sub = AppState.addEventListener("change", (state: AppStateStatus) => {
      if (state !== "active" && intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        setIsTracking(false);
      }
    });
    return () => sub.remove();
  }, []);

  // ── Derived values ───────────────────────────────────────────────────────
  const calories      = Math.round(steps * STEP_TO_CAL);
  const distance      = parseFloat((steps * STEP_TO_KM).toFixed(2));
  const activeMinutes = Math.round(steps / 100); // ~100 steps/min walking

  const stepPct      = Math.min(steps / STEP_GOAL, 1);
  const calPct       = Math.min(calories / CALORIE_GOAL, 1);
  const distPct      = Math.min(distance / DISTANCE_GOAL, 1);
  const intensityPct = Math.min(activeMinutes / INTENSITY_GOAL, 1);

  // ── BMI (from user profile, not steps) ──────────────────────────────────
  const bmi = USER_BMI;
  function getBMICategory(b: number) {
    if (b < 18.5) return "Underweight";
    if (b < 25)   return "Normal Weight";
    if (b < 30)   return "Overweight";
    return "Obese";
  }
  const bmiCategory = getBMICategory(bmi);
  const bmiPct      = Math.max(0, Math.min((bmi - BMI_MIN) / (BMI_MAX - BMI_MIN), 1));

  // ── Metabolism — scales with today's activity ────────────────────────────
  // Base efficiency 55% at rest; each calorie burned adds to efficiency.
  // Formula: 55% + (calories_burned / calorie_goal) * 45%  → caps at 100%
  const restingEnergy  = 1850;
  const metabolismPct  = Math.min(0.55 + (calPct * 0.45), 1);
  const metabolismDisp = Math.round(metabolismPct * 100);

  // ── Weekly records ───────────────────────────────────────────────────────
  const [dailySteps, setDailySteps] = useState<number[]>(Array(7).fill(0));

  useEffect(() => {
    setDailySteps((prev) => {
      const next = [...prev];
      next[todayIndex] = steps;
      return next;
    });
  }, [steps, todayIndex]);

  const dailyRecords: DayRecord[] = dailySteps.map((s) => ({
    steps:    s,
    calories: Math.round(s * STEP_TO_CAL),
    distance: parseFloat((s * STEP_TO_KM).toFixed(2)),
    minutes:  Math.round(s / 100),
  }));

  // ── Workout streak ───────────────────────────────────────────────────────
  const [workoutDays, setWorkoutDays] = useState<boolean[]>(Array(7).fill(false));
  const streakCount = workoutDays.filter(Boolean).length;

  const toggleWorkoutDay = useCallback((i: number) => {
    if (i > todayIndex) return;
    setWorkoutDays((prev) => {
      const next = [...prev];
      next[i] = !next[i];
      return next;
    });
  }, [todayIndex]);

  // ─────────────────────────────────────────────────────────────────────────
  return (
    <FitnessContext.Provider value={{
      steps, isTracking, toggleTracking,
      calories, distance, activeMinutes,
      stepPct, calPct, distPct, intensityPct,
      bmi, bmiCategory, bmiPct,
      restingEnergy, metabolismPct, metabolismDisp,
      intensityDisp: activeMinutes,
      dailySteps, dailyRecords, workoutDays,
      toggleWorkoutDay, streakCount, todayIndex,
    }}>
      {children}
    </FitnessContext.Provider>
  );
}

export function useFitness() {
  return useContext(FitnessContext);
}