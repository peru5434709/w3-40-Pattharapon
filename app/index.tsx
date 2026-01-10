import { View, Text, Button, StyleSheet, ImageBackground } from "react-native"
import { useRouter } from "expo-router"
import { SafeAreaView } from "react-native-safe-area-context"

export default function App() {

    const router = useRouter()

    return (
        <View style={styles.box2}>
            <Text style={styles.textTitle}>HOME</Text>
            <Button title="ไปหน้าคำนวณพื้นที่สี่เหลี่ยม" onPress={() => router.navigate('/rectangle')} />
            <Button title="ไปหน้าคำนวณเปลี่ยนกิโลกรัมเป็นปอนด์" onPress={() => router.navigate('/pounds')} />
        </View>
    )
}

const styles = StyleSheet.create({
    textTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "salmon"
    },
    box2: {
        flex: 1,
        backgroundColor: "#345373",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    background: {
        flex: 1
    }
})