import React from "react";
import { View, Text, StyleSheet } from "react-native";
import Animated, { FadeInDown } from "react-native-reanimated";
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from "@expo/vector-icons";

export default function TripCard({ title, icon, gradient, children, index = 0 }) {
    return (
        <Animated.View
            entering={FadeInDown.delay(index * 100).springify()}
            style={styles.cardContainer}
        >
            <LinearGradient
                colors={['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
                style={styles.card}
            >
                <View style={styles.header}>
                    <LinearGradient
                        colors={gradient || ['#4f46e5', '#818cf8']}
                        style={styles.iconContainer}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                    >
                        <Ionicons name={icon || "star"} size={20} color="#fff" />
                    </LinearGradient>
                    <Text style={styles.title}>{title}</Text>
                </View>

                <View style={styles.content}>
                    {children}
                </View>
            </LinearGradient>
        </Animated.View>
    );
}

const styles = StyleSheet.create({
    cardContainer: {
        marginBottom: 20,
        borderRadius: 24,
        overflow: 'hidden',
    },
    card: {
        padding: 20,
        borderRadius: 24,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 16,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 12,
    },
    title: {
        fontSize: 18,
        fontWeight: "700",
        color: "#fff",
        letterSpacing: 0.5,
    },
    content: {
        marginLeft: 4,
    }
});
