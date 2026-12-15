# Pygbag Platformer Game

This project is a platformer game built using Pygame and designed to run in a web browser using Pygbag.

## Project Structure

- `main.py`: Initializes the Pygame library, sets up the display window, and runs the main function from `platformer.py`.
- `platformer.py`: Contains the game logic and functionality for the platformer game, including game states, player controls, and rendering.
- `index.html`: The main webpage that integrates the platformer game using Pygbag.
- `assets`: Directory for game assets such as images, sounds, and other resources.

## Setup Instructions

1. Ensure you have Python and Pygame installed on your machine.
2. Clone this repository or download the project files.
3. Navigate to the project directory in your terminal.
4. Run the game locally using the command:
   ```
   python main.py
   ```

## Game Controls

- Use the arrow keys to move the player.
- Press the spacebar to jump.
- Additional controls may be defined in `platformer.py`.

## Running in a Browser

The root `index.html` displays the game in an iframe. Pygbag must serve the game itself because it provides the `/cdn/` route used to download the browser version of pygame-ce; a plain `python -m http.server` cannot serve that route.

1. In a terminal at this project directory, start Pygbag:

   ```bash
   pygbag main.py
   ```

2. In a second terminal at this project directory, serve the title page:

   ```bash
   python -m http.server 8001
   ```

3. Open `http://localhost:8001`. The iframe connects to Pygbag at `http://localhost:8000`.

If the build command reports that it cannot find `main.py`, first change into the `Python-To-HTML/pygbag-platformer-1` directory.

## Contributing

Feel free to submit issues or pull requests if you have suggestions or improvements for the game!