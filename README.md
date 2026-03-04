# 🚦 Traffic Signal Management System (React Native)

A **React Native + TypeScript** application that simulates a **4-way traffic signal system** at a cross-road intersection.
The system automatically manages traffic lights with configurable cycle timing, pause/resume functionality, and reset controls.

This project was created as a **practical implementation of traffic signal logic** often asked in React Native technical interviews.

---

## 📱 Features

* 🚦 **4-Way Traffic Signal Simulation**

  * North
  * East
  * South
  * West

* ⏱ **Automatic Signal Control**

  * Only **one direction can be GREEN at a time**
  * Signal sequence follows:

  ```
  NORTH → EAST → SOUTH → WEST → repeat
  ```

* 🟢 **Green → Yellow → Red Logic**

  * Yellow signal time is fixed
  * Green time adjusts based on cycle time

* ⏳ **Live Countdown Timer**

  * Active signal shows remaining time
  * Red signals show countdown until they turn green

* ⏸ **Pause / Resume**

  * Temporarily stop the traffic system

* 🔄 **Reset Signals**

  * Restart the system from the first signal

* ⚙ **Dynamic Cycle Time**

  * User can set the **traffic cycle duration (in seconds)**

* 🔔 **Cycle Completion Notification**

  * Toast/alert shown when one full traffic cycle completes

* 🛣 **Cross-Road Visual Layout**

  * Signals are placed visually like a real intersection

---

## 🧠 Traffic Logic

Each traffic cycle is divided across **4 directions**.

```
Cycle Time = User Input
Slot Time = Cycle Time / 4
```

Example:

```
Cycle Time = 60 sec

Slot per direction = 60 / 4 = 15 sec

Green = 10 sec
Yellow = 5 sec
```

Signal flow:

```
NORTH
  GREEN (10s)
  YELLOW (5s)

EAST
  GREEN (10s)
  YELLOW (5s)

SOUTH
  GREEN (10s)
  YELLOW (5s)

WEST
  GREEN (10s)
  YELLOW (5s)
```

Then the cycle repeats.

---

## 🧱 Project Structure

```
src
│
├── components
│   ├── Intersection.tsx
│   └── TrafficLight.tsx
│
├── hooks
│   └── useTrafficController.ts
│
├── screens
│   └── TrafficScreen.tsx
│
├── types
│   └── traffic.ts
│
└── App.tsx
```

### Components

**TrafficLight**

* Renders signal lights (Red, Yellow, Green)
* Displays countdown timer

**Intersection**

* Displays signals in cross-road layout
* Connects traffic logic with UI

**TrafficScreen**

* Main screen
* Controls:

  * Cycle time input
  * Apply
  * Pause / Resume
  * Reset

**useTrafficController**

* Handles complete traffic signal logic
* Manages timers and signal state

---

## ⚙️ Installation

### 1. Clone the Repository

```
git clone https://github.com/your-username/traffic-signal-management-system.git
```

### 2. Navigate to Project

```
cd traffic-signal-management-system
```

### 3. Install Dependencies

```
npm install
```

or

```
yarn install
```

### 4. Run the Application

#### Android

```
npx react-native run-android
```

#### iOS

```
npx react-native run-ios
```

---

## 🛠 Tech Stack

* **React Native**
* **TypeScript**
* React Hooks
* Custom Hooks Architecture

---

## 📸 Screens

Main features include:

* Cross-road traffic simulation
* Signal timer countdown
* Cycle time control
* Pause / Resume system

*(You can add screenshots here after running the app)*

---

## 🧩 Edge Case Handling

The system validates minimum cycle time.

Since **yellow signal is fixed at 5 seconds**, cycle time must allow at least **1 second green signal**.

Minimum allowed cycle time:

```
(yellowTime + 1) × 4
```

Example:

```
(5 + 1) × 4 = 24 seconds
```

Cycle time below this value is rejected.

---

## 🚀 Possible Improvements

Future enhancements could include:

* Emergency vehicle priority
* Traffic density based signal timing
* Real-time vehicle simulation
* Animated traffic lights
* Web dashboard monitoring

---

## 👨‍💻 Author

**Ashish Jambukiya**

React Native Developer

---

## 📄 License

This project is licensed under the **MIT License**.

---

⭐ If you found this project helpful, consider giving it a **star** on GitHub!
