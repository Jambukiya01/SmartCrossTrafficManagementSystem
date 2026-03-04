export type Direction = "NORTH" | "EAST" | "SOUTH" | "WEST";

export type LightColor = "RED" | "YELLOW" | "GREEN";

export interface SignalState {
    activeDirection: Direction;
    direction: Direction;
    color: LightColor;
}