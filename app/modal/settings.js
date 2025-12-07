import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';

export default function Settings() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Settings</Text>
            <Text>User preferences and configuration options will appear here.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, alignItems: 'center', paddingTop: 50 },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 }
});
