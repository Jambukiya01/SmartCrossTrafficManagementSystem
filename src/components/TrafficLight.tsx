import React from "react";
import { View, StyleSheet, Text } from "react-native";
import { LightColor } from "../types/traffic";

interface Props {
    color: LightColor;
    label: string;
    timer: number;
}

const TrafficLight: React.FC<Props> = ({ color, label, timer }) => {
    const timerColor =
        color === "GREEN"
            ? "green"
            : color === "YELLOW"
                ? "orange"
                : "red";

    return (
        <View style={styles.wrapper}>
            <Text style={styles.label}>{label}</Text>

            <View style={styles.container}>
                <View style={[styles.light, color === "RED" && styles.red]} />
                <View style={[styles.light, color === "YELLOW" && styles.yellow]} />
                <View style={[styles.light, color === "GREEN" && styles.green]} />
            </View>

            <Text style={[styles.timer, { color: timerColor }]}>
                {timer}s
            </Text>
        </View>
    );
};

export default TrafficLight;

const styles = StyleSheet.create({
    wrapper: {
        alignItems: "center",
    },
    label: {
        fontSize: 16,
        fontWeight: "bold",
        marginBottom: 6,
        color: "#ffffff"
    },
    container: {
        backgroundColor: "#222",
        padding: 10,
        borderRadius: 10,
    },
    light: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: "#444",
        marginVertical: 5,
    },
    red: { backgroundColor: "red" },
    yellow: { backgroundColor: "yellow" },
    green: { backgroundColor: "green" },
    timer: {
        marginTop: 6,
        fontSize: 16,
        fontWeight: "600",
    },
});