import { View, Text, FlatList, StyleSheet } from "react-native";
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import { collection, query, where, getDocs, orderBy } from "firebase/firestore";
import { useAuth } from "../../context/auth";
import TripCard from "../../components/TripCard";

export default function Saved() {
    const { user } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!user) return;

        async function fetchHistory() {
            try {
                const q = query(
                    collection(db, "trips"),
                    where("userId", "==", user.uid),
                    orderBy("createdAt", "desc")
                );
                const snapshot = await getDocs(q);
                const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
                setHistory(data);
            } catch (e) {
                console.log("Error fetching history: ", e);
            } finally {
                setLoading(false);
            }
        }

        fetchHistory();
    }, [user]);

    if (loading) {
        return (
            <View style={styles.center}>
                <Text>Loading saved trips...</Text>
            </View>
        );
    }

    return (
        <View style={styles.container}>
            {history.length === 0 ? (
                <View style={styles.center}>
                    <Text style={styles.emptyText}>No saved trips yet.</Text>
                </View>
            ) : (
                <FlatList
                    data={history}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                        <TripCard title={item.destination}>
                            <Text>{item.overview}</Text>
                        </TripCard>
                    )}
                    contentContainerStyle={{ paddingBottom: 20 }}
                />
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, backgroundColor: "#f8f9fa" },
    center: { flex: 1, justifyContent: "center", alignItems: "center" },
    emptyText: { fontSize: 16, color: "#666" },
});
