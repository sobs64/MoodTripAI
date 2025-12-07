import { View, Text, StyleSheet } from 'react-native';

export default function Terms() {
    return (
        <View style={styles.container}>
            <Text style={styles.title}>Terms & Conditions</Text>
            <Text style={styles.text}>Here are our terms and conditions.</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, padding: 20, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 24, fontWeight: 'bold', marginBottom: 10 },
    text: { textAlign: 'center', fontSize: 16 }
});
