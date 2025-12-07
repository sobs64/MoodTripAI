import { useLocalSearchParams, router } from "expo-router";
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, Share, RefreshControl, Platform, ActivityIndicator, Dimensions } from "react-native";
import LottieView from "lottie-react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";
import { useEffect, useState, useRef } from "react";
import Animated, { FadeInUp, FadeInDown } from "react-native-reanimated";
import { db, auth } from "../firebase";
import { collection, serverTimestamp, doc, setDoc } from "firebase/firestore";
import * as Print from "expo-print";
import * as Sharing from "expo-sharing";
import { generateTrip } from "../services/aiClient";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from 'expo-linear-gradient';

import TripCard from "../components/TripCard";

const { width } = Dimensions.get('window');

const LOADING_FACTS = [
  "Did you know? The Eiffel Tower can be 15 cm taller during the summer.",
  "Canada has the most lakes of any country on Earth.",
  "Travel boosts creativity and lowers stress levels!",
  "There are more than 6,000 languages spoken in the world.",
  "Antarctica is the only continent without a time zone.",
  "A flight from Singapore to New York is the longest in the world."
];

export default function TripPlan() {
  const { mood, duration, people } = useLocalSearchParams();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [trip, setTrip] = useState(null);
  const [saving, setSaving] = useState(false);
  const [shareLoading, setShareLoading] = useState(false);
  const [tripSaved, setTripSaved] = useState(false);
  const [currentFact, setCurrentFact] = useState(0);

  const mapRef = useRef(null);
  const scrollRef = useRef(null);

  useEffect(() => {
    fetchTrip();
  }, []);

  // Cycle through loading facts
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setCurrentFact(prev => (prev + 1) % LOADING_FACTS.length);
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  const fetchTrip = async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    try {
      console.log("Fetching trip with params:", { mood, duration, people });
      const result = await generateTrip({ mood, duration, people });

      if (result.error || !result.destination) {
        throw new Error(result.error || "Invalid response structure from server");
      }

      setTrip(result);

      // Auto-save in background
      if (!isRefresh) {
        saveTripToHistory(result, true);
      }
    } catch (error) {
      console.error("Trip Generation Error:", error);
      Alert.alert(
        "Generation Failed",
        `Details: ${error.message}\n\nPlease check the backend console.`,
        [{ text: "Go Back", onPress: () => router.back() }, { text: "Retry", onPress: () => fetchTrip() }]
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const saveTripToHistory = async (tripData, isAutoSave = false) => {
    if (!auth.currentUser) return;
    if (tripSaved && !isAutoSave) return;

    if (!isAutoSave) setSaving(true);

    try {
      const timeoutPromise = new Promise((_, reject) =>
        setTimeout(() => reject(new Error("Save timeout")), 10000)
      );

      const savePromise = (async () => {
        const tripRef = doc(collection(db, "trips"));
        await setDoc(tripRef, {
          ...tripData,
          id: tripRef.id,
          userId: auth.currentUser.uid,
          createdAt: serverTimestamp(),
          mood: mood || "relaxed",
          duration: duration || "3",
          people: people || "2",
          isFavorite: false,
          status: "planned"
        });
        return true;
      })();

      await Promise.race([savePromise, timeoutPromise]);

      setTripSaved(true);
      if (!isAutoSave) Alert.alert("Success", "Trip saved to your history!");

    } catch (e) {
      console.log("Error saving trip to Firestore", e);
      if (!isAutoSave) Alert.alert("Error", "Failed to save trip. Please try again.");
    } finally {
      if (!isAutoSave) setSaving(false);
    }
  };

  const generatePDF = async () => {
    setShareLoading(true);
    try {
      const html = `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="UTF-8">
            <style>
              body { font-family: sans-serif; padding: 30px; }
              h1 { color: #4f46e5; }
            </style>
          </head>
          <body>
            <h1>Trip to ${trip.destination}</h1>
            <p>${trip.overview}</p>
          </body>
        </html>
      `;
      const { uri } = await Print.printToFileAsync({ html });
      if (Platform.OS === 'ios') {
        await Sharing.shareAsync(uri, { UTI: 'com.adobe.pdf', mimeType: 'application/pdf' });
      } else {
        await Share.share({ title: 'Trip PDF', url: uri });
      }
    } catch (e) {
      Alert.alert("Error", "Failed to share PDF");
    } finally {
      setShareLoading(false);
    }
  };

  const zoomToLocation = () => {
    if (mapRef.current && trip.coordinates) {
      mapRef.current.animateToRegion({
        latitude: trip.coordinates.latitude,
        longitude: trip.coordinates.longitude,
        latitudeDelta: 0.05,
        longitudeDelta: 0.05,
      }, 1000);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <LottieView source={require("../assets/loading.json")} autoPlay loop style={styles.loadingAnimation} />
        <Text style={styles.loadingTitle}>Crafting Your Journey...</Text>
        <Text style={styles.loadingSubtitle}>Designing a {mood} trip for {duration} days</Text>

        <Animated.View
          key={currentFact}
          entering={FadeInUp.duration(500)}
          style={styles.factContainer}
        >
          <Ionicons name="bulb-outline" size={20} color="#fbbf24" style={{ marginBottom: 8 }} />
          <Text style={styles.factText}>{LOADING_FACTS[currentFact]}</Text>
        </Animated.View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView
        ref={scrollRef}
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => fetchTrip(true)} tintColor="#fff" />}
      >
        {/* Immersive Header */}
        <Animated.View entering={FadeInDown.delay(100).springify()} style={styles.imageHeader}>
          <LinearGradient colors={['rgba(0,0,0,0.1)', 'rgba(0,0,0,0.8)']} style={styles.gradientOverlay} />
          <TouchableOpacity style={styles.backButtonAbsolute} onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="#fff" />
          </TouchableOpacity>

          <View style={styles.headerContent}>
            <Text style={styles.tripDestination}>{trip.destination}</Text>
            <View style={styles.tagsRow}>
              <View style={styles.tag}><Text style={styles.tagText}>{duration} Days</Text></View>
              <View style={styles.tag}><Text style={styles.tagText}>{people} People</Text></View>
              <View style={styles.tag}><Text style={styles.tagText}>{mood}</Text></View>
            </View>
          </View>
        </Animated.View>

        <View style={styles.contentContainer}>
          {/* Overview Section */}
          <Animated.View entering={FadeInDown.delay(200).springify()} style={styles.section}>
            <Text style={styles.sectionTitle}>Overview</Text>
            <Text style={styles.overviewText}>{trip.overview}</Text>
          </Animated.View>

          {/* Map Preview */}
          {trip.coordinates && (
            <Animated.View entering={FadeInDown.delay(300).springify()} style={styles.mapCard}>
              <MapView
                ref={mapRef}
                style={styles.map}
                provider={PROVIDER_GOOGLE}
                initialRegion={{
                  latitude: trip.coordinates.latitude,
                  longitude: trip.coordinates.longitude,
                  latitudeDelta: 0.05,
                  longitudeDelta: 0.05,
                }}
                scrollEnabled={false}
                zoomEnabled={false}
              >
                <Marker coordinate={trip.coordinates} />
              </MapView>
              <TouchableOpacity style={styles.mapOverlayButton} onPress={zoomToLocation}>
                <Text style={styles.mapButtonText}>Explore Map</Text>
              </TouchableOpacity>
            </Animated.View>
          )}

          {/* Itinerary Cards */}
          <TripCard index={1} title="Weather" icon="partly-sunny" gradient={['#3b82f6', '#06b6d4']}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Forecast</Text>
              <Text style={styles.infoValue}>{trip.weather.summary}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Temp</Text>
              <Text style={styles.infoValue}>{trip.weather.temperature}</Text>
            </View>
          </TripCard>

          <TripCard index={2} title="Top Activities" icon="star" gradient={['#8b5cf6', '#d946ef']}>
            {trip.activities.map((act, i) => (
              <View key={i} style={styles.listItem}>
                <Ionicons name="checkmark-circle" size={20} color="#8b5cf6" />
                <Text style={styles.listText}>{act}</Text>
              </View>
            ))}
          </TripCard>

          <TripCard index={3} title="Where to Stay" icon="bed" gradient={['#f59e0b', '#f97316']}>
            <Text style={styles.subHeader}>Budget</Text>
            {trip.hotels.budget.map((h, i) => <Text key={i} style={styles.hotelText}>• {h}</Text>)}
            <View style={{ height: 10 }} />
            <Text style={styles.subHeader}>Luxury</Text>
            {trip.hotels.luxury.map((h, i) => <Text key={i} style={styles.hotelText}>• {h}</Text>)}
          </TripCard>

          <TripCard index={4} title="Budget" icon="cash" gradient={['#10b981', '#34d399']}>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Daily Est.</Text>
              <Text style={styles.infoValue}>{trip.budget.comfortable}</Text>
            </View>
            <Text style={styles.noteText}>{trip.budget.notes}</Text>
          </TripCard>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Floating Action Bar */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fabButton} onPress={() => saveTripToHistory(trip)} disabled={saving || tripSaved}>
          {saving ? <ActivityIndicator color="#fff" /> :
            <Ionicons name={tripSaved ? "checkmark-circle" : "heart"} size={24} color="#fff" />
          }
        </TouchableOpacity>
        <TouchableOpacity style={styles.fabButton} onPress={generatePDF} disabled={shareLoading}>
          {shareLoading ? <ActivityIndicator color="#fff" /> : <Ionicons name="share-social" size={24} color="#fff" />}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#111827" },
  loadingContainer: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#111827', padding: 20 },
  loadingAnimation: { width: 200, height: 200 },
  loadingTitle: { color: '#fff', fontSize: 24, fontWeight: 'bold', marginTop: 20 },
  loadingSubtitle: { color: '#9ca3af', fontSize: 16, marginTop: 8 },
  factContainer: { marginTop: 40, alignItems: 'center', paddingHorizontal: 30 },
  factText: { color: '#fbbf24', fontSize: 16, textAlign: 'center', fontStyle: 'italic', lineHeight: 24 },

  scrollView: { flex: 1 },
  imageHeader: { height: 300, backgroundColor: '#4f46e5', justifyContent: 'flex-end' },
  gradientOverlay: { ...StyleSheet.absoluteFillObject },
  backButtonAbsolute: { position: 'absolute', top: 50, left: 20, zIndex: 10, padding: 10, backgroundColor: 'rgba(0,0,0,0.3)', borderRadius: 20 },
  headerContent: { padding: 20, paddingBottom: 30 },
  tripDestination: { color: '#fff', fontSize: 36, fontWeight: '800', marginBottom: 10 },
  tagsRow: { flexDirection: 'row', gap: 10 },
  tag: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 20 },
  tagText: { color: '#fff', fontWeight: '600', fontSize: 14 },

  contentContainer: { padding: 20, marginTop: -20, backgroundColor: '#111827', borderTopLeftRadius: 30, borderTopRightRadius: 30 },
  section: { marginBottom: 25 },
  sectionTitle: { color: '#fff', fontSize: 22, fontWeight: '700', marginBottom: 10 },
  overviewText: { color: '#d1d5db', fontSize: 16, lineHeight: 24 },

  mapCard: { height: 200, borderRadius: 20, overflow: 'hidden', marginBottom: 25, position: 'relative' },
  map: { ...StyleSheet.absoluteFillObject },
  mapOverlayButton: { position: 'absolute', bottom: 15, right: 15, backgroundColor: '#4f46e5', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 20 },
  mapButtonText: { color: '#fff', fontWeight: 'bold' },

  infoRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 },
  infoLabel: { color: '#9ca3af', fontSize: 16 },
  infoValue: { color: '#f3f4f6', fontSize: 16, fontWeight: '600' },

  listItem: { flexDirection: 'row', gap: 10, marginBottom: 12 },
  listText: { color: '#e5e7eb', fontSize: 16, flex: 1 },

  subHeader: { color: '#fff', fontWeight: '700', marginTop: 10, marginBottom: 5 },
  hotelText: { color: '#d1d5db', marginLeft: 10, marginBottom: 4 },
  noteText: { color: '#9ca3af', fontStyle: 'italic', marginTop: 5 },

  fabContainer: { position: 'absolute', bottom: 30, right: 30, flexDirection: 'column', gap: 15 },
  fabButton: { width: 56, height: 56, borderRadius: 28, backgroundColor: '#4f46e5', justifyContent: 'center', alignItems: 'center', shadowColor: '#4f46e5', shadowOffset: { width: 0, height: 4 }, shadowOpacity: 0.3, shadowRadius: 8, elevation: 5 }
});