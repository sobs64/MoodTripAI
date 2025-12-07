import { useLocalSearchParams } from 'expo-router';
import { View, Text, StyleSheet } from 'react-native';

export default function SharedTrip() {
    const { id } = useLocalSearchParams();
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Shared Trip</Text>
            <Text>Viewing trip ID: {id}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, alignItems: 'center', justifyContent: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 }
});
