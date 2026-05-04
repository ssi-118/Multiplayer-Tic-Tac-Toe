# 🎮 Neon XO – Multiplayer Tic-Tac-Toe

Neon XO is a modern, visually engaging **multiplayer Tic-Tac-Toe web game** built using **HTML, CSS, and JavaScript**. Designed with a neon-inspired UI and smooth animations, it offers an interactive two-player experience on a single device with score tracking and dynamic gameplay feedback. 

---

## ✨ Features

### Core Gameplay

* Classic **3x3 Tic-Tac-Toe** game logic
* Two-player mode (Player X vs Player O)
* Turn-based system with real-time status updates
* Automatic **win and draw detection**

---

### Player Customization

* Editable player names (inline editing)
* Dynamic turn display using player names
* Personalized win messages

---

### Score Tracking

* Live scoreboard for both players
* Scores persist across rounds until reset
* Separate **match reset** and **full reset**

---

### Modern UI/UX

* Neon-themed interface with **Tailwind CSS**
* Smooth animations (fade-in, slide-up)
* Glow effects for X and O moves
* Interactive hover and click feedback
* Fully responsive design

---

### Winning Experience

* Animated **strike line** across winning combination
* Overlay popup showing:

  * Winner name
  * Draw match message
* Options to:

  * Play again
  * Quit to main menu

---

###  Game Controls

* **Start Battle** button to begin
* **Reset Match** to replay current game
* **Quit** option to return to home screen
* Full reset clears scores and player names

---

##  Tech Stack

* **HTML5** – Structure and layout
* **CSS3** – Styling, animations, neon effects
* **Tailwind CSS** – Utility-first styling framework
* **JavaScript (Vanilla)** – Game logic and interactivity

---

## Project Structure

```
Neon-XO/
│── index.html     # Main UI structure
│── style.css      # Custom styles & animations
│── script.js      # Game logic and interactions
```

---

## How It Works

1. User clicks **Start Battle**
2. Game board is displayed
3. Players take turns placing X and O
4. System checks:

   * Winning combinations
   * Draw condition
5. On win:

   * Strike line animation is shown
   * Score updates
   * Winner overlay appears
6. Player can:

   * Restart match
   * Quit to menu

---

## Game Logic Highlights

* Uses an array to track board state:

  ```js
  let gameState = ["", "", "", "", "", "", "", "", ""];
  ```

* Winning conditions:

  ```js
  const winningConditions = [
      [0,1,2], [3,4,5], [6,7,8],
      [0,3,6], [1,4,7], [2,5,8],
      [0,4,8], [2,4,6]
  ];
  ```

* Dynamic turn switching:

  ```js
  currentPlayer = currentPlayer === "X" ? "O" : "X";
  ```

---

## UI Highlights

* Neon glow effects for moves
* Animated strike line for wins
* Smooth transitions between screens
* Overlay modal for results

---

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/neon-xo.git
```

### 2. Open the Project

```bash
cd neon-xo
```

### 3. Run the App

Simply open `index.html` in your browser.

---

## 🌐 Live Demo

```
http://multiplayer-tic-tac-toe-nine.vercel.app/
```

## 📄 License

This project is open-source and available under the **MIT License**.

