import { useEffect, useState } from "react";
import { Direction, LightColor } from "../types/traffic";
import { Alert, ToastAndroid } from "react-native";

const directions: Direction[] = ["NORTH", "EAST", "SOUTH", "WEST"];

interface Config {
    defaultCycleTime: number;
    yellowTime: number;
}

export const useTrafficController = ({
    defaultCycleTime,
    yellowTime,
}: Config) => {
    const [cycleTime, setCycleTime] = useState(defaultCycleTime);
    const slotTime = cycleTime / 4;

    const [activeIndex, setActiveIndex] = useState(0);
    const [timer, setTimer] = useState(slotTime);
    const [isPaused, setIsPaused] = useState(false);

    // MARK: Main useEffect
    useEffect(() => {
        if (isPaused) return;

        const interval = setInterval(() => {
            setTimer((prev) => {
                if (prev === 1) {
                    setActiveIndex((i) => {
                        const next = (i + 1) % directions.length;
                        if (next === 0) {
                            ToastAndroid.show("One Signal Cycle Completed 🚦", ToastAndroid.SHORT);
                        }
                        return next;
                    });
                    return slotTime;
                }
                return prev - 1;
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [isPaused, slotTime]);

    // MARK: getColor
    const getColor = (direction: Direction): LightColor => {
        const index = directions.indexOf(direction);

        if (index !== activeIndex) return "RED";

        if (timer <= yellowTime) return "YELLOW";

        return "GREEN";
    };

    // MARK: getTimer
    const getTimer = (direction: Direction) => {
        const index = directions.indexOf(direction);

        if (index === activeIndex) return timer;

        let diff = index - activeIndex;
        if (diff < 0) diff += directions.length;

        return diff * slotTime + timer;
    };

    // MARK: Push and Reset 
    const pauseResume = () => {
        setIsPaused((prev) => !prev);
    };

    const reset = () => {
        setActiveIndex(0);
        setTimer(slotTime);
        setIsPaused(false);
    };

    const updateCycleTime = (value: number) => {
        const minCycle = (yellowTime + 1) * 4;

        if (value < minCycle) {
            console.warn(
                `Minimum cycle time should be ${minCycle} seconds`
            );
            Alert.alert("Minimum cycle time should be 24 seconds");
            return;
        }

        setCycleTime(value);
        setActiveIndex(0);
        setTimer(value / 4);
    };

    // MARK: return 
    return {
        getColor,
        getTimer,
        pauseResume,
        reset,
        updateCycleTime,
        isPaused,
        cycleTime,
    };
};