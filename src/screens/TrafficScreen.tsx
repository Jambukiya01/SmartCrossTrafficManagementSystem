import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    TextInput,
    TouchableOpacity,
} from "react-native";
import Intersection from "../components/Intersection";
import { useTrafficController } from "../hooks/useTrafficController";
import { SafeAreaView } from "react-native-safe-area-context";

export default function TrafficScreen() {

    // MARK: Custom Hook Initialize
    const controller = useTrafficController({
        defaultCycleTime: 60,
        yellowTime: 5,
    });

    const [cycleInput, setCycleInput] = useState("60");

    const applyCycle = () => {
        const value = Number(cycleInput);
        controller.updateCycleTime(value);
    };

    return (
        <SafeAreaView style={styles.container}>
            <Text style={styles.title}>
                🚦 Traffic Signal Management System
            </Text>

            {/* MARK: Button Controles */}
            <View style={styles.controls}>

                <View style={styles.row}>
                    <TextInput
                        value={cycleInput}
                        onChangeText={setCycleInput}
                        keyboardType="numeric"
                        style={styles.input}
                        placeholder="Cycle Time"
                        placeholderTextColor="#888"
                    />

                    <TouchableOpacity style={styles.button} onPress={applyCycle}>
                        <Text style={styles.btnText}>Apply</Text>
                    </TouchableOpacity>
                </View>

                <View style={styles.row}>
                    <TouchableOpacity
                        style={styles.button}
                        onPress={controller.pauseResume}
                    >
                        <Text style={styles.btnText}>
                            {controller.isPaused ? "Resume" : "Pause"}
                        </Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={styles.button} onPress={controller.reset}>
                        <Text style={styles.btnText}>Reset</Text>
                    </TouchableOpacity>
                </View>

            </View>

            {/* MARK: Signel UI */}
            <Intersection controller={controller} />
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#1e1e1e",
    },

    title: {
        textAlign: "center",
        fontSize: 20,
        fontWeight: "bold",
        color: "white",
        marginVertical: 12,
    },

    controls: {
        paddingHorizontal: 16,
        marginBottom: 10,
    },

    row: {
        flexDirection: "row",
        justifyContent: "center",
        alignItems: "center",
        marginVertical: 5,
    },

    input: {
        width: "80%",
        height: 40,
        borderWidth: 1,
        borderColor: "#555",
        borderRadius: 6,
        color: "white",
        textAlign: "right",
        marginRight: 10,
    },

    button: {
        backgroundColor: "#3a6df0",
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 6,
        marginHorizontal: 5,
    },

    btnText: {
        color: "white",
        fontWeight: "600",
    },
});