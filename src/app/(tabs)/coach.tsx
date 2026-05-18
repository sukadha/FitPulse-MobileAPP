import React, { useState, useRef, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
  SafeAreaView,
  Platform,
  TextInput,
  ScrollView,
  KeyboardAvoidingView,
  ActivityIndicator,
  Animated,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";

const COLORS = {
  primary: "#B5F23D",
  dark: "#1A1A1A",
  white: "#FFFFFF",
  streakGreen: "#3A5A0F",
  cardBg: "#F7F7F5",
  inputBg: "#F0F0EE",
  gray: "#999999",
  bubbleUser: "#3A5A0F",
  bubbleCoach: "#FFFFFF",
};

// ── Types ────────────────────────────────────────────────
type Role = "coach" | "user";

interface Message {
  id: string;
  role: Role;
  text: string;
  time: string;
}

// ── Helpers ──────────────────────────────────────────────
function nowTime() {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function uid() {
  return Math.random().toString(36).slice(2);
}

// ── Google Gemini API Key ─────────────────────────────────
const GEMINI_API_KEY = "AIzaSyADz9kpxjuYIGkV7mWCsK4bx5GaTHI6K6Q";
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_API_KEY}`;

// ── System prompt focused ONLY on walking, calories, weight loss ──
const SYSTEM_PROMPT = `You are FitPulse AI Coach — a friendly, motivating fitness assistant.
You ONLY discuss:
- Daily step count & walking goals
- Calories burned through walking/exercise
- Weekly fitness challenges (steps, distance, active days)
- Weight loss tips through movement & calorie deficit
- Motivating the user to stay consistent with their weekly streak

You do NOT discuss sleep, nutrition plans, diet food, supplements, medical advice, or anything outside walking-based fitness.

Keep replies short (2-4 sentences max), warm, and action-oriented.
Always end with a motivating push or a small challenge.
Use emojis sparingly (1-2 per message).`;

// ── Initial greeting ──────────────────────────────────────
const INITIAL_MESSAGES: Message[] = [
  {
    id: "0",
    role: "coach",
    text: "Good morning! 👟 You've hit 3 active days this week — that's great momentum! Your step goal is 10,000/day. Want me to give you a walking challenge to hit your weekly streak?",
    time: nowTime(),
  },
];

// ── Quick suggestion chips ────────────────────────────────
const SUGGESTIONS = [
  "Give me today's challenge 💪",
  "How many steps to lose weight?",
  "Motivate me!",
  "How many calories did I burn?",
];

// ── Gemini API call ───────────────────────────────────────
async function fetchCoachReply(
  history: { role: Role; text: string }[]
): Promise<string> {
  try {
    // Build Gemini contents array — map coach→model, user→user
    const contents = history.map((m) => ({
      role: m.role === "coach" ? "model" : "user",
      parts: [{ text: m.text }],
    }));

    const body = {
      system_instruction: {
        parts: [{ text: SYSTEM_PROMPT }],
      },
      contents,
      generationConfig: {
        maxOutputTokens: 300,
        temperature: 0.8,
      },
    };

    const response = await fetch(GEMINI_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini error:", JSON.stringify(data));
      return "I'm having trouble connecting right now. Try again in a moment! 💪";
    }

    const text =
      data?.candidates?.[0]?.content?.parts?.[0]?.text ??
      "Keep pushing — you've got this! 🔥";

    return text.trim();
  } catch (err) {
    console.error("Fetch error:", err);
    return "Connection issue. Check your internet and try again!";
  }
}

// ── Component ─────────────────────────────────────────────
export default function CoachScreen() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput]       = useState("");
  const [loading, setLoading]   = useState(false);
  const scrollRef               = useRef<ScrollView>(null);
  const inputRef                = useRef<TextInput>(null);
  const fadeAnim                = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();
  }, []);

  useEffect(() => {
    setTimeout(() => scrollRef.current?.scrollToEnd({ animated: true }), 100);
  }, [messages, loading]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    const userMsg: Message = {
      id: uid(),
      role: "user",
      text: trimmed,
      time: nowTime(),
    };

    const updatedMsgs = [...messages, userMsg];
    setMessages(updatedMsgs);
    setInput("");
    setLoading(true);

    // Pass full history to Gemini
    const reply = await fetchCoachReply(
      updatedMsgs.map((m) => ({ role: m.role, text: m.text }))
    );

    const coachMsg: Message = {
      id: uid(),
      role: "coach",
      text: reply,
      time: nowTime(),
    };

    setMessages((prev) => [...prev, coachMsg]);
    setLoading(false);
  };

  return (
    <View style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor={COLORS.white} />

      {/* ── Header ── */}
      <SafeAreaView style={styles.safeHeader}>
        <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
          <Text style={styles.headerTitle}>Coach Conversations</Text>
        </Animated.View>
      </SafeAreaView>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 20}
      >
        {/* ── Messages ── */}
        <ScrollView
          ref={scrollRef}
          style={styles.messageList}
          contentContainerStyle={styles.messageContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {messages.map((msg) => (
            <MessageBubble key={msg.id} msg={msg} />
          ))}

          {/* Typing indicator */}
          {loading && (
            <View style={styles.typingRow}>
              <View style={styles.coachAvatar}>
                <MaterialCommunityIcons
                  name="robot-outline"
                  size={16}
                  color={COLORS.streakGreen}
                />
              </View>
              <View style={styles.typingBubble}>
                <ActivityIndicator size="small" color={COLORS.streakGreen} />
                <Text style={styles.typingText}>Coach is thinking...</Text>
              </View>
            </View>
          )}
        </ScrollView>

        {/* ── Suggestion chips (shown only at start) ── */}
        {messages.length <= 2 && !loading && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.suggestionsRow}
          >
            {SUGGESTIONS.map((s) => (
              <TouchableOpacity
                key={s}
                style={styles.chip}
                activeOpacity={0.75}
                onPress={() => sendMessage(s)}
              >
                <Text style={styles.chipText}>{s}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* ── Input bar ── */}
        <View style={styles.inputBar}>
          <TextInput
            ref={inputRef}
            style={styles.textInput}
            placeholder="Ask your AI Coach anything..."
            placeholderTextColor={COLORS.gray}
            value={input}
            onChangeText={setInput}
            multiline
            returnKeyType="send"
            onSubmitEditing={() => sendMessage(input)}
            cursorColor={COLORS.primary}
            selectionColor={COLORS.primary}
          />
          <TouchableOpacity
            style={[
              styles.sendBtn,
              (!input.trim() || loading) && styles.sendBtnDisabled,
            ]}
            activeOpacity={0.8}
            onPress={() => sendMessage(input)}
            disabled={!input.trim() || loading}
          >
            <Ionicons name="send" size={18} color={COLORS.white} />
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

// ── Message Bubble Component ──────────────────────────────
function MessageBubble({ msg }: { msg: Message }) {
  const isCoach = msg.role === "coach";

  return (
    <View
      style={[
        styles.bubbleRow,
        isCoach ? styles.bubbleRowCoach : styles.bubbleRowUser,
      ]}
    >
      {isCoach && (
        <View style={styles.coachAvatar}>
          <MaterialCommunityIcons
            name="robot-outline"
            size={16}
            color={COLORS.streakGreen}
          />
        </View>
      )}

      <View
        style={[
          styles.bubble,
          isCoach ? styles.bubbleCoach : styles.bubbleUser,
        ]}
      >
        <Text
          style={[
            styles.bubbleText,
            isCoach ? styles.bubbleTextCoach : styles.bubbleTextUser,
          ]}
        >
          {msg.text}
        </Text>
        <Text
          style={[
            styles.bubbleTime,
            isCoach ? styles.timeCoach : styles.timeUser,
          ]}
        >
          {msg.time}
        </Text>
      </View>

      {!isCoach && (
        <View style={styles.userAvatar}>
          <Ionicons name="person" size={16} color={COLORS.white} />
        </View>
      )}
    </View>
  );
}

// ── Styles ────────────────────────────────────────────────
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.cardBg },

  safeHeader: { backgroundColor: COLORS.white },
  header: {
    paddingHorizontal: 20,
    paddingTop:
      Platform.OS === "android" ? (StatusBar.currentHeight ?? 0) + 10 : 10,
    paddingBottom: 16,
    backgroundColor: COLORS.white,
    borderBottomWidth: 1,
    borderBottomColor: "#EFEFEF",
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "800",
    color: COLORS.dark,
    letterSpacing: -0.5,
    textAlign: "center",
  },

  // Messages
  messageList: { flex: 1 },
  messageContent: {
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
    gap: 14,
  },

  bubbleRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  bubbleRowCoach: { justifyContent: "flex-start" },
  bubbleRowUser: { justifyContent: "flex-end" },

  coachAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.primary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },
  userAvatar: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: "#7C6B5A",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 2,
  },

  bubble: {
    maxWidth: "72%",
    borderRadius: 18,
    paddingHorizontal: 16,
    paddingTop: 12,
    paddingBottom: 8,
  },
  bubbleCoach: {
    backgroundColor: COLORS.white,
    borderBottomLeftRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  bubbleUser: {
    backgroundColor: COLORS.bubbleUser,
    borderBottomRightRadius: 4,
  },

  bubbleText: { fontSize: 15, lineHeight: 22 },
  bubbleTextCoach: { color: COLORS.dark },
  bubbleTextUser: { color: COLORS.white, fontWeight: "500" },

  bubbleTime: { fontSize: 10, marginTop: 6 },
  timeCoach: { color: "#AAAAAA", textAlign: "left" },
  timeUser: { color: "rgba(255,255,255,0.6)", textAlign: "right" },

  // Typing
  typingRow: { flexDirection: "row", alignItems: "flex-end", gap: 8 },
  typingBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: COLORS.white,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  typingText: { fontSize: 13, color: COLORS.gray, fontStyle: "italic" },

  // Suggestions
  suggestionsRow: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 8,
  },
  chip: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderWidth: 1.5,
    borderColor: COLORS.primary,
  },
  chipText: { fontSize: 13, fontWeight: "600", color: COLORS.streakGreen },

  // Input
  inputBar: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    paddingBottom: Platform.OS === "ios" ? 28 : 16,
    backgroundColor: COLORS.white,
    borderTopWidth: 1,
    borderTopColor: "#EFEFEF",
  },
  textInput: {
    flex: 1,
    backgroundColor: COLORS.inputBg,
    borderRadius: 24,
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 12,
    fontSize: 15,
    color: COLORS.dark,
    maxHeight: 100,
  },
  sendBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: COLORS.streakGreen,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: COLORS.streakGreen,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 6,
  },
  sendBtnDisabled: {
    backgroundColor: "#CCCCCC",
    shadowOpacity: 0,
    elevation: 0,
  },
});