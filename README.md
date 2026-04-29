# Pong vs AI

A browser-based Pong game built with HTML5 Canvas, vanilla JavaScript, and CSS.
You play against an AI-controlled paddle, and the first side to reach 7 points wins.

## Features

- Classic Pong gameplay rendered on a canvas.
- Player vs AI opponent.
- Smooth AI movement with reaction and speed limits.
- Score tracking for both sides.
- Game-over overlay when either side reaches 7 points.
- Restart button to reset scores and begin a new match.
- Responsive layout that scales to desktop and mobile screens.

## Controls

- Move paddle up: W or Arrow Up
- Move paddle down: S or Arrow Down
- Restart game: Click Restart Game

## Win Condition

- First to 7 points wins.
- When a player reaches 7, gameplay pauses and a game-over message is shown:
  - "You win!" if the player reaches 7 first
  - "AI wins!" if the AI reaches 7 first

## Project Structure

- [index.html](http://_vscodecontentref_/0): Page layout, HUD, canvas, and script/style links
- [style.css](http://_vscodecontentref_/1): Visual styling, layout, colors, button and canvas design
- [script.js](http://_vscodecontentref_/2): Game logic, input handling, AI behavior, collision, scoring, rendering loop

## How to Run

1. Open [index.html](http://_vscodecontentref_/3) in any modern browser.
2. Start playing immediately using keyboard controls.

## Gameplay Logic Overview

- The player paddle responds to keyboard input each animation frame.
- The AI paddle tracks the ball using:
  - A target position based on ball location and velocity
  - A reaction factor to prevent perfect, robotic movement
  - A maximum movement speed to keep gameplay fair
- Ball collisions:
  - Top and bottom walls invert vertical velocity
  - Paddle collisions alter bounce angle based on impact point
  - Ball speed gradually increases on paddle hits (up to a cap)
- Scoring:
  - If the ball exits left, AI scores
  - If the ball exits right, player scores
  - Ball resets to center after each score (unless game over)

## Possible Improvements

- Add touch controls for mobile paddle movement
- Add sound effects for paddle hits and scoring
- Add difficulty levels by tuning AI speed/reaction
- Add pause/resume and start screen
- Persist high scores using local storage
