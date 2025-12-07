import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { auth } from "../../firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "../../context/auth";
import { router } from "expo-router";

export default function Profile() {
    const { user } = useAuth();

    async function handleLogout() {
        await signOut(auth);
        router.replace("/auth/login");
    }

    return (
        <View style={styles.container}>
            <View style={styles.header}>
                <View style={styles.avatar}>
                    <Text style={styles.avatarText}>{user?.email?.[0].toUpperCase()}</Text>
                </View>
                <Text style={styles.email}>{user?.email}</Text>
            </View>

            <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
                <Text style={styles.logoutText}>Log Out</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        padding: 20,
        backgroundColor: "#fff",
        alignItems: "center",
        justifyContent: "center",
    },
    header: {
        alignItems: "center",
        marginBottom: 40,
    },
    avatar: {
        width: 80,
        height: 80,
        borderRadius: 40,
        backgroundColor: "#e0e7ff",
        justifyContent: "center",
        alignItems: "center",
        marginBottom: 15,
    },
    avatarText: {
        fontSize: 32,
        fontWeight: "700",
        color: "#4f46e5",
    },
    email: {
        fontSize: 18,
        fontWeight: "600",
        color: "#333",
    },
    logoutBtn: {
        paddingVertical: 12,
        paddingHorizontal: 30,
        backgroundColor: "#fee2e2",
        borderRadius: 8,
    },
    logoutText: {
        color: "#dc2626",
        fontWeight: "600",
        fontSize: 16,
    },
});
