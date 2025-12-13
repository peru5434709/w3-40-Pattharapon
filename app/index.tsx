import {View, Text, Button, StyleSheet, Imag} from "react-native"
import { useRouter } from "expo-router"

export default function App(){
    
    const router = useRouter()
    
    return(

        

        <View style={styles.box1}>
            <View style={styles.box2} >
            <Text style={styles.textTitle}>HOME</Text>
            <Button title="ไปหน้าคำนวณพื้นที่สี่เหลี่ยม" onPress={() => router.navigate('/rectangle')} />
            <Button title="ไปหน้าคำนวณเปลี่ยนกิโลกรัมเป็นปอนด์" onPress={() => router.navigate('/pounds')} />
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    box1:{
        flex: 1,
        backgroundImage:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgKiKXaaPZHGy_n19F9uVJQHK_Np5-Be4scA&s",
    },
    textTitle:{
        fontSize: 22,
        fontWeight:"700",
        color:"salmon"
    },
    box2:{
        backgroundColor:"#345373",
        justifyContent:"center",
        alignItems:"center",
        gap:20
    }
})