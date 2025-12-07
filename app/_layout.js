import { Stack, useRouter, useSegments, SplashScreen } from "expo-router";
import { useEffect, useState } from "react";
import { AuthProvider, useAuth } from "../context/auth";
import { View, ActivityIndicator, Text, StyleSheet, Animated, Easing, TouchableOpacity } from "react-native";
import { Ionicons } from "@expo/vector-icons";

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

// Custom Loading Component
function AppLoading() {
    const [rotation] = useState(new Animated.Value(0));
    const [scale] = useState(new Animated.Value(1));

    useEffect(() => {
        // Rotation animation
        Animated.loop(
            Animated.timing(rotation, {
                toValue: 1,
                duration: 2000,
                easing: Easing.linear,
                useNativeDriver: true,
            })
        ).start();

        // Pulse animation
        Animated.loop(
            Animated.sequence([
                Animated.timing(scale, {
                    toValue: 1.1,
                    duration: 800,
                    useNativeDriver: true,
                }),
                Animated.timing(scale, {
                    toValue: 1,
                    duration: 800,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    const rotate = rotation.interpolate({
        inputRange: [0, 1],
        outputRange: ["0deg", "360deg"],
    });

    return (
        <View style={styles.loadingContainer}>
            <Animated.View
                style={[
                    styles.logoContainer,
                    {
                        transform: [
                            { rotate },
                            { scale }
                        ]
                    }
                ]}
            >
                <Ionicons name="compass" size={48} color="#4f46e5" />
            </Animated.View>
            <Text style={styles.loadingTitle}>Travel Planner</Text>
            <Text style={styles.loadingSubtitle}>Planning your perfect journey...</Text>

            <View style={styles.loadingDots}>
                {[0, 1, 2].map((i) => (
                    <Animated.View
                        key={i}
                        style={[
                            styles.dot,
                            {
                                opacity: scale.interpolate({
                                    inputRange: [1, 1.1],
                                    outputRange: [0.3, 1]
                                }),
                                transform: [{ scale }]
                            }
                        ]}
                    />
                ))}
            </View>
        </View>
    );
}

// Custom Error Component
function AppError({ message, onRetry }) {
    return (
        <View style={styles.errorContainer}>
            <View style={styles.errorIconContainer}>
                <Ionicons name="alert-circle" size={48} color="#ef4444" />
            </View>
            <Text style={styles.errorTitle}>Oops!</Text>
            <Text style={styles.errorMessage}>{message}</Text>
            <TouchableOpacity style={styles.retryButton} onPress={onRetry}>
                <Ionicons name="refresh" size={20} color="#fff" />
                <Text style={styles.retryButtonText}>Try Again</Text>
            </TouchableOpacity>
        </View>
    );
}

function RootLayoutNav() {
    const { user, loading, initialized, error } = useAuth();
    const segments = useSegments();
    const router = useRouter();
    const [isSplashVisible, setIsSplashVisible] = useState(true);

    // Handle splash screen
    useEffect(() => {
        if (initialized && !loading) {
            setTimeout(() => {
                SplashScreen.hideAsync();
                setIsSplashVisible(false);
            }, 1000); // Show splash for at least 1 second
        }
    }, [initialized, loading]);

    // Handle routing based on auth state
    useEffect(() => {
        if (loading || !initialized || isSplashVisible) return;

        const inAuthGroup = segments[0] === "auth";
        const inTabsGroup = segments[0] === "tabs";
        const inPublicGroup = segments[0] === "public"; // Optional: for public pages
        const isRoot = segments.length === 0;

        console.log("Auth State:", { user, segments, inAuthGroup, inTabsGroup, isRoot });

        if (error) {
            // Don't redirect if there's an error
            return;
        }

        if (!user) {
            if (!inAuthGroup && !inPublicGroup) {
                // Redirect unauthenticated users to login
                router.replace("/auth/login");
            }
        } else {
            if (inAuthGroup || isRoot) {
                // Redirect authenticated users away from auth pages and root
                router.replace("/tabs/Home");
            }
            // Allow other routes like TripPlan, shared, etc. to exist without redirection
        }
    }, [user, loading, initialized, segments, isSplashVisible, error]);

    // Show splash screen
    if (isSplashVisible) {
        return <AppLoading />;
    }

    // Show loading state
    if (loading) {
        return <AppLoading />;
    }

    // Show error state
    if (error) {
        return (
            <AppError
                message="Unable to load application. Please check your connection."
                onRetry={() => {
                    // Add retry logic here if needed
                    router.replace("/auth/login");
                }}
            />
        );
    }

    return (
        <Stack
            screenOptions={{
                headerStyle: {
                    backgroundColor: "#ffffff",
                },
                headerTintColor: "#1e293b",
                headerTitleStyle: {
                    fontWeight: "600",
                    fontSize: 18,
                },
                headerShadowVisible: true,
                headerBackTitle: "Back",
                animation: "slide_from_right",
            }}
        >
            {/* Index/Home */}
            <Stack.Screen
                name="index"
                options={{
                    headerShown: false,
                    animation: "fade",
                }}
            />

            {/* Main App Tabs */}
            <Stack.Screen
                name="tabs"
                options={{
                    headerShown: false,
                    animation: "slide_from_bottom",
                }}
            />

            {/* Auth Screens */}
            <Stack.Screen
                name="auth/login"
                options={{
                    headerShown: false,
                    animation: "slide_from_right",
                }}
            />
            <Stack.Screen
                name="auth/register"
                options={{
                    headerShown: false,
                    animation: "slide_from_right",
                }}
            />

            {/* Public Screens (Optional) */}
            <Stack.Screen
                name="public/about"
                options={{
                    title: "About Us",
                    presentation: "modal",
                }}
            />
            <Stack.Screen
                name="public/terms"
                options={{
                    title: "Terms & Conditions",
                    presentation: "modal",
                }}
            />

            {/* App Screens */}
            <Stack.Screen
                name="TripPlan"
                options={{
                    title: "Your Trip",
                    headerBackTitle: "Back",
                    headerRight: () => (
                        <TouchableOpacity style={styles.headerButton}>
                            <Ionicons name="share-outline" size={24} color="#4f46e5" />
                        </TouchableOpacity>
                    ),
                }}
            />

            {/* Modal Screens */}
            <Stack.Group screenOptions={{ presentation: "modal" }}>
                <Stack.Screen
                    name="modal/settings"
                    options={{
                        title: "Settings",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={styles.headerButton}
                            >
                                <Ionicons name="close" size={24} color="#4f46e5" />
                            </TouchableOpacity>
                        ),
                    }}
                />
                <Stack.Screen
                    name="modal/profile"
                    options={{
                        title: "Profile",
                        headerLeft: () => (
                            <TouchableOpacity
                                onPress={() => router.back()}
                                style={styles.headerButton}
                            >
                                <Ionicons name="close" size={24} color="#4f46e5" />
                            </TouchableOpacity>
                        ),
                    }}
                />
            </Stack.Group>

            {/* Deep Links/Shared Content */}
            <Stack.Screen
                name="shared/[id]"
                options={{
                    title: "Shared Trip",
                    headerBackTitle: "Back",
                }}
            />
        </Stack>
    );
}

export default function RootLayout() {
    return (
        <AuthProvider>
            <RootLayoutNav />
        </AuthProvider>
    );
}

const styles = StyleSheet.create({
    loadingContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
    },
    logoContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#e0e7ff",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
        shadowColor: "#4f46e5",
        shadowOffset: {
            width: 0,
            height: 4,
        },
        shadowOpacity: 0.2,
        shadowRadius: 8,
        elevation: 8,
    },
    loadingTitle: {
        fontSize: 28,
        fontWeight: "800",
        color: "#1e293b",
        marginBottom: 8,
    },
    loadingSubtitle: {
        fontSize: 16,
        color: "#64748b",
        marginBottom: 30,
    },
    loadingDots: {
        flexDirection: "row",
        marginTop: 20,
    },
    dot: {
        width: 12,
        height: 12,
        borderRadius: 6,
        backgroundColor: "#4f46e5",
        marginHorizontal: 4,
    },
    errorContainer: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
        backgroundColor: "#ffffff",
        paddingHorizontal: 24,
    },
    errorIconContainer: {
        width: 100,
        height: 100,
        borderRadius: 50,
        backgroundColor: "#fee2e2",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 20,
    },
    errorTitle: {
        fontSize: 28,
        fontWeight: "800",
        color: "#1e293b",
        marginBottom: 12,
    },
    errorMessage: {
        fontSize: 16,
        color: "#64748b",
        textAlign: "center",
        marginBottom: 30,
        lineHeight: 24,
    },
    retryButton: {
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: "#4f46e5",
        paddingHorizontal: 24,
        paddingVertical: 12,
        borderRadius: 12,
        shadowColor: "#4f46e5",
        shadowOffset: {
            width: 0,
            height: 2,
        },
        shadowOpacity: 0.2,
        shadowRadius: 4,
        elevation: 4,
    },
    retryButtonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        marginLeft: 8,
    },
    headerButton: {
        padding: 8,
        marginRight: 8,
    },
}); 