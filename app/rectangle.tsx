import { View, Text, Button, StyleSheet, TextInput } from "react-native"
import { useState } from "react"

export default function Rectangle() {

    const [area, setArea] = useState(0)
    const [width, setWidth] = useState(0)
    const [length, setLength] = useState(0)
    function rectangleCal() {
        let result = width * length
        setArea(result)
    }
    return (
        <View style={styles.box}>
            <Text style={styles.textTitle}>คำนวณพื้นที่สี่เหลี่ยม</Text>

            <Text style={{ color: "white" }}>ความกว้าง คือ {width}</Text>
            <Text style={{ color: "white" }}>ความยาว คือ {length}</Text>
            <Text style={{ color: "white" }}>พื้นที่สี่เหลี่ยม คือ {area}</Text>

            <TextInput
                style={styles.textinput}
                placeholder="กรอกความกว้าง"
                placeholderTextColor="red"
                value={width.toString()}
                onChangeText={(w) => setWidth(Number(w))}
            />

            <TextInput
                style={styles.textinput}
                placeholder="กรอกความยาว"
                placeholderTextColor="red"
                value={length.toString()}
                onChangeText={(l) => setLength(Number(l))}
            />


            <Button title="คำนวณ" onPress={() => rectangleCal()} />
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
    }
})