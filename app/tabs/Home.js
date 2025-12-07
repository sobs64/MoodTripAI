import { useState, useRef, useEffect } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Animated, Dimensions } from "react-native";
import { LinearGradient } from 'expo-linear-gradient';
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import MoodButton from "../../components/MoodButton";
import { moods } from "../../constants/moods";
import { useAuth } from "../../context/auth";

const { width } = Dimensions.get('window');

export default function HomeScreen() {
    const { user } = useAuth();
    const [selectedMood, setSelectedMood] = useState(null);
    const [duration, setDuration] = useState("3 days");
    const [people, setPeople] = useState("solo");

    // Greeting time calculation
    const hour = new Date().getHours();
    const greeting = hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening";

    // Animated header
    const slideAnim = useRef(new Animated.Value(-50)).current;
    const fadeAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
        Animated.parallel([
            Animated.timing(slideAnim, { toValue: 0, duration: 800, useNativeDriver: true }),
            Animated.timing(fadeAnim, { toValue: 1, duration: 800, useNativeDriver: true })
        ]).start();
    }, []);

    const SelectPill = ({ label, selected, onPress }) => (
        <TouchableOpacity onPress={onPress} activeOpacity={0.8} style={styles.pillContainer}>
            <LinearGradient
                colors={selected ? ['#4f46e5', '#6366f1'] : ['rgba(255,255,255,0.05)', 'rgba(255,255,255,0.02)']}
                style={[styles.pill, selected && styles.pillSelected]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
            >
                <Text style={[styles.pillText, selected && styles.pillTextSelected]}>{label}</Text>
            </LinearGradient>
        </TouchableOpacity>
    );

    return (
        <View style={styles.mainContainer}>
            <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
                {/* Header Section */}
                <Animated.View style={[styles.header, { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }]}>
                    <View>
                        <Text style={styles.greeting}>{greeting},</Text>
                        <Text style={styles.userName}>{user?.displayName ? user.displayName.split(' ')[0] : 'Traveler'}</Text>
                    </View>
                    <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/modal/profile')}>
                        <LinearGradient colors={['#4f46e5', '#818cf8']} style={styles.profileIcon}>
                            <Text style={styles.profileInitial}>{user?.email ? user.email[0].toUpperCase() : 'T'}</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>

                <View style={styles.introContainer}>
                    <Text style={styles.mainTitle}>How are you feeling today?</Text>
                    <Text style={styles.subTitle}>Select your mood to discover your perfect getaway.</Text>
                </View>

                {/* Mood Grid */}
                <View style={styles.moodGrid}>
                    {moods.map((item, index) => (
                        <MoodButton
                            key={item.id}
                            index={index}
                            emoji={item.emoji}
                            label={item.label}
                            selected={selectedMood === item.id}
                            onPress={() => setSelectedMood(item.id)}
                        />
                    ))}
                </View>

                {/* Filters Section */}
                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="time-outline" size={20} color="#818cf8" />
                        <Text style={styles.sectionLabel}>Duration</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                        {["2 days", "3 days", "5 days", "1 week"].map((d) => (
                            <SelectPill key={d} label={d} selected={duration === d} onPress={() => setDuration(d)} />
                        ))}
                    </ScrollView>
                </View>

                <View style={styles.sectionContainer}>
                    <View style={styles.sectionHeader}>
                        <Ionicons name="people-outline" size={20} color="#818cf8" />
                        <Text style={styles.sectionLabel}>Who's coming?</Text>
                    </View>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.horizontalScroll}>
                        {["solo", "couple", "friends", "family"].map((p) => (
                            <SelectPill key={p} label={p.charAt(0).toUpperCase() + p.slice(1)} selected={people === p} onPress={() => setPeople(p)} />
                        ))}
                    </ScrollView>
                </View>

                <View style={{ height: 100 }} />
            </ScrollView>

            {/* Floating Generate Button */}
            <LinearGradient
                colors={['transparent', '#111827']}
                style={styles.floatingButtonContainer}
                pointerEvents="box-none"
            >
                <TouchableOpacity
                    style={[styles.generateBtn, !selectedMood && styles.generateBtnDisabled]}
                    disabled={!selectedMood}
                    onPress={() =>
                        router.push({
                            pathname: "TripPlan",
                            params: { mood: selectedMood, duration, people },
                        })
                    }
                    activeOpacity={0.8}
                >
                    <LinearGradient
                        colors={selectedMood ? ['#4f46e5', '#7c3aed'] : ['#374151', '#4b5563']}
                        style={styles.generateGradient}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 0 }}
                    >
                        <Text style={styles.generateText}>Generate Trip Plan</Text>
                        <Ionicons name="sparkles" size={20} color="white" style={{ marginLeft: 8 }} />
                    </LinearGradient>
                </TouchableOpacity>
            </LinearGradient>
        </View>
    );
}

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: "#111827",
    },
    scrollContent: {
        padding: 20,
        paddingTop: 60,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 30,
    },
    greeting: {
        color: '#9ca3af',
        fontSize: 16,
        fontWeight: '500',
    },
    userName: {
        color: '#fff',
        fontSize: 24,
        fontWeight: 'bold',
    },
    profileButton: {
        borderRadius: 25,
        shadowColor: "#4f46e5",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
    },
    profileIcon: {
        width: 44,
        height: 44,
        borderRadius: 22,
        justifyContent: 'center',
        alignItems: 'center',
    },
    profileInitial: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    introContainer: {
        marginBottom: 25,
    },
    mainTitle: {
        color: '#fff',
        fontSize: 28,
        fontWeight: '800',
        marginBottom: 8,
    },
    subTitle: {
        color: '#9ca3af',
        fontSize: 16,
        lineHeight: 24,
    },
    moodGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        justifyContent: "space-between",
        marginBottom: 30,
    },
    sectionContainer: {
        marginBottom: 25,
    },
    sectionHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 15,
        gap: 8,
    },
    sectionLabel: {
        color: '#fff',
        fontSize: 18,
        fontWeight: '600',
    },
    horizontalScroll: {
        marginHorizontal: -20,
        paddingHorizontal: 20,
    },
    pillContainer: {
        marginRight: 12,
    },
    pill: {
        paddingHorizontal: 20,
        paddingVertical: 12,
        borderRadius: 25,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
    },
    pillSelected: {
        borderColor: '#6366f1',
    },
    pillText: {
        color: '#9ca3af',
        fontSize: 14,
        fontWeight: '600',
    },
    pillTextSelected: {
        color: '#fff',
    },
    floatingButtonContainer: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        height: 120,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: 20,
        paddingBottom: 20,
    },
    generateBtn: {
        width: '100%',
        borderRadius: 16,
        overflow: 'hidden',
        shadowColor: "#4f46e5",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.4,
        shadowRadius: 12,
        elevation: 8,
    },
    generateBtnDisabled: {
        shadowOpacity: 0,
        elevation: 0,
    },
    generateGradient: {
        paddingVertical: 18,
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
    },
    generateText: {
        color: "white",
        fontSize: 18,
        fontWeight: "bold",
        letterSpacing: 0.5,
    },
});
