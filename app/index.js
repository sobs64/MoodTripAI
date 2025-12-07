import { View, ActivityIndicator, Text, StyleSheet, Animated, Easing, Image } from "react-native";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import * as SplashScreen from "expo-splash-screen";

// Keep splash screen visible while loading
SplashScreen.preventAutoHideAsync();

export default function Index() {
  const router = useRouter();
  const [showLoadingText, setShowLoadingText] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Animations
  const rotateAnim = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const loadingMessages = [
    "Preparing your travel experience...",
    "Loading destinations...",
    "Setting up itineraries...",
    "Almost there...",
    "Ready to explore!"
  ];
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);

  // Rotate animation
  useEffect(() => {
    Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 2000,
        easing: Easing.linear,
        useNativeDriver: true,
      })
    ).start();

    // Fade in animation
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();

    // Scale animation
    Animated.timing(scaleAnim, {
      toValue: 1,
      duration: 800,
      easing: Easing.out(Easing.back(1.2)),
      useNativeDriver: true,
    }).start();

    // Progress animation
    Animated.timing(progressAnim, {
      toValue: 100,
      duration: 3000,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        SplashScreen.hideAsync();
        router.replace("/tabs/Home");
      }
    });

    // Listen to progress animation
    progressAnim.addListener(({ value }) => {
      setLoadingProgress(Math.round(value));
    });

    // Loading text delay
    const textTimer = setTimeout(() => {
      setShowLoadingText(true);
    }, 500);

    // Cycle through loading messages
    const messageInterval = setInterval(() => {
      setCurrentMessageIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 1500);

    return () => {
      clearTimeout(textTimer);
      clearInterval(messageInterval);
      progressAnim.removeAllListeners();
    };
  }, []);

  const rotate = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  // Travel-themed fun facts
  const travelFacts = [
    "There are over 7,000 islands in the Caribbean",
    "The Eiffel Tower grows 6 inches in summer",
    "France is the most visited country in the world",
    "The world's busiest airport is in Atlanta",
    "Japan has over 5 million vending machines"
  ];

  const randomFact = travelFacts[Math.floor(Math.random() * travelFacts.length)];

  return (
    <View style={styles.container}>
      {/* Background decorative elements */}
      <View style={styles.decorationCircle1} />
      <View style={styles.decorationCircle2} />
      <View style={styles.decorationCircle3} />

      <View style={styles.content}>
        {/* Animated Logo */}
        <Animated.View
          style={[
            styles.logoContainer,
            {
              opacity: fadeAnim,
              transform: [
                { rotate },
                { scale: scaleAnim }
              ]
            }
          ]}
        >
          <Ionicons name="airplane" size={48} color="#4f46e5" />
          <View style={styles.logoRing} />
        </Animated.View>

        {/* App Name */}
        <Animated.View style={{ opacity: fadeAnim }}>
          <Text style={styles.appName}>TravelPlanner</Text>
          <Text style={styles.appTagline}>Plan Your Perfect Journey</Text>
        </Animated.View>

        {/* Loading Progress */}
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <Animated.View
              style={[
                styles.progressFill,
                {
                  width: progressAnim.interpolate({
                    inputRange: [0, 100],
                    outputRange: ["0%", "100%"]
                  })
                }
              ]}
            />
          </View>
          <Text style={styles.progressText}>{loadingProgress}%</Text>
        </View>

        {/* Loading Messages */}
        {showLoadingText && (
          <Animated.View
            style={[
              styles.messageContainer,
              { opacity: fadeAnim }
            ]}
          >
            <Text style={styles.loadingMessage}>
              {loadingMessages[currentMessageIndex]}
            </Text>
          </Animated.View>
        )}

        {/* Fun Travel Fact */}
        <View style={styles.funFactContainer}>
          <Ionicons name="sparkles" size={16} color="#f59e0b" style={styles.factIcon} />
          <Text style={styles.funFactText}>Did you know? {randomFact}</Text>
        </View>

        {/* Loading Indicator */}
        <View style={styles.loadingIndicator}>
          <ActivityIndicator size="small" color="#4f46e5" />
          <Text style={styles.loadingText}>Loading application...</Text>
        </View>

        {/* Footer Info */}
        <View style={styles.footer}>
          <Text style={styles.version}>Version 1.0.0</Text>
          <View style={styles.dot} />
          <Text style={styles.copyright}>© 2024 TravelPlanner</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden",
  },
  decorationCircle1: {
    position: "absolute",
    width: 300,
    height: 300,
    borderRadius: 150,
    backgroundColor: "#e0e7ff",
    top: -150,
    right: -100,
    opacity: 0.3,
  },
  decorationCircle2: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#fef3c7",
    bottom: -100,
    left: -50,
    opacity: 0.2,
  },
  decorationCircle3: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#dbeafe",
    top: "50%",
    right: -75,
    opacity: 0.2,
  },
  content: {
    alignItems: "center",
    paddingHorizontal: 24,
    width: "100%",
    maxWidth: 400,
    zIndex: 1,
  },
  logoContainer: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#ffffff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
    shadowColor: "#4f46e5",
    shadowOffset: {
      width: 0,
      height: 8,
    },
    shadowOpacity: 0.2,
    shadowRadius: 16,
    elevation: 10,
    borderWidth: 2,
    borderColor: "#e0e7ff",
  },
  logoRing: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    borderWidth: 2,
    borderColor: "#e0e7ff",
  },
  appName: {
    fontSize: 36,
    fontWeight: "800",
    color: "#1e293b",
    marginBottom: 4,
    textAlign: "center",
    letterSpacing: -0.5,
  },
  appTagline: {
    fontSize: 16,
    color: "#64748b",
    marginBottom: 40,
    textAlign: "center",
  },
  progressContainer: {
    width: "100%",
    marginBottom: 32,
    alignItems: "center",
  },
  progressBar: {
    width: "100%",
    height: 8,
    backgroundColor: "#e2e8f0",
    borderRadius: 4,
    marginBottom: 12,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: "#4f46e5",
    borderRadius: 4,
  },
  progressText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#4f46e5",
  },
  messageContainer: {
    marginBottom: 24,
    minHeight: 24,
  },
  loadingMessage: {
    fontSize: 14,
    color: "#64748b",
    textAlign: "center",
    fontWeight: "500",
  },
  funFactContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fffbeb",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: "#fef3c7",
  },
  factIcon: {
    marginRight: 8,
  },
  funFactText: {
    fontSize: 12,
    color: "#92400e",
    flex: 1,
    lineHeight: 16,
  },
  loadingIndicator: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 24,
  },
  loadingText: {
    fontSize: 14,
    color: "#64748b",
    marginLeft: 8,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    position: "absolute",
    bottom: 40,
  },
  version: {
    fontSize: 12,
    color: "#94a3b8",
  },
  dot: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: "#cbd5e1",
    marginHorizontal: 8,
  },
  copyright: {
    fontSize: 12,
    color: "#94a3b8",
  },
});