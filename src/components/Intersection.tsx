import React from "react";
import { View, StyleSheet } from "react-native";
import TrafficLight from "./TrafficLight";

export default function Intersection({ controller }: any) {
    const { getColor, getTimer } = controller;

    return (
        <View style={styles.container}>

            {/* MARK: Roads */}
            <View style={styles.verticalRoad} />
            <View style={styles.horizontalRoad} />

            {/* MARK: Trafic Signals  */}
            <View style={[styles.signal, styles.north]}>
                <TrafficLight
                    label="North"
                    color={getColor("NORTH")}
                    timer={getTimer("NORTH")}
                />
            </View>

            <View style={[styles.signal, styles.east]}>
                <TrafficLight
                    label="East"
                    color={getColor("EAST")}
                    timer={getTimer("EAST")}
                />
            </View>

            <View style={[styles.signal, styles.south]}>
                <TrafficLight
                    label="South"
                    color={getColor("SOUTH")}
                    timer={getTimer("SOUTH")}
                />
            </View>

            <View style={[styles.signal, styles.west]}>
                <TrafficLight
                    label="West"
                    color={getColor("WEST")}
                    timer={getTimer("WEST")}
                />
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#2f2f2f",
        justifyContent: "center",
        alignItems: "center",
    },

    verticalRoad: {
        position: "absolute",
        width: 120,
        height: "100%",
        backgroundColor: "#444",
    },

    horizontalRoad: {
        position: "absolute",
        height: 120,
        width: "100%",
        backgroundColor: "#444",
    },

    signal: {
        position: "absolute",
    },

    north: { top: 80 },
    south: { bottom: 80 },
    east: { right: 20 },
    west: { left: 20 },
});