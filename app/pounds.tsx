import { View, Text, Button, StyleSheet, TextInput } from "react-native"
import { useState } from "react"
import { FontAwesome6 } from "@expo/vector-icons"

export default function Pounds() {

    const [pounds, setPounds] = useState(0)
    const [kilogram, setKilogram] = useState(0)
    function poundsCal() {
        let result = kilogram / 0.4536
        setPounds(result)
    }
    return (
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวณกิโลกรัมเป็นปอนด์</Text>

            <View style={styles.textanswer}>
                <FontAwesome6 name="hand-point-right" color="white" />
                <Text style={{ color: "white" }}>{kilogram} กิโลกรัม เท่ากับ {pounds} ปอนด์</Text>
            </View>

            <TextInput
                style={styles.textinput}
                placeholder="กรอกกิโลกรัม"
                placeholderTextColor="red"
                value={kilogram.toString()}
                onChangeText={(kg) => setKilogram(Number(kg))}
            />

            <Button title="คำนวณ" onPress={() => poundsCal()} />
        </View>
    )
}

const styles = StyleSheet.create({
    box: {
        flex: 1,
        backgroundColor: "#354363",
        justifyContent: "center",
        alignItems: "center",
        gap: 20
    },
    textTitle: {
        fontSize: 22,
        fontWeight: "700",
        color: "salmon"
    },
    textinput: {
        borderWidth: 3,
        borderColor: "skyblue",
        width: "80%",
        borderRadius: 20
    },
    textanswer: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10
    }
})