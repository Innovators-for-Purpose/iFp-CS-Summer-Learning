# Pygbag: Python to HTML tutorial

This project will help you connect your platformer game built using python with an HTML file that will allow people play it throught a web browser.

## File Structure

- `main.py`: Initializes the Pygame library, sets up the display window, and runs the main function from `platformer.py`.
- `platformer_sample.py`: A simpler version of platformer game you created. Contains the game logic and functionality for the platformer game, including game states, player controls, and rendering.
- `index.html`: The main webpage that integrates the platformer game using Pygbag.
- `assets`: Directory for game assets such as images, sounds, and other resources.

## Setup Instructions

1. Make sure Python is installed in your machine:

Run the following in your terminal:
```python
python --version
```
If that code does not work try `pyhton3 --version`

If Python ouputs the version number, for example: `Python 3.12.1`. You have python ready to work on!

2. Make sure you are in the correct directory

Every time you open a terminal, it starts in a specific directory (folder). You can check which folder you're currently working in by looking at the path displayed in your terminal.
In the image below you can see my terminal opens by default on the iFp-CS-Summer-Learning folder:

![Terminal Sample](img/terminal-sample.png)

Before running our game, we need to make sure the terminal is pointing to the correct project folder. First, locate the project folder you want to work on. Right-click on the folder and select "Copy Path".

![Copy path of a folder](img/copy-path.png)

Once you have copied the folder path, go back to your terminal and type `cd`, followed by a space and paste the copied path. 
The **cd command** stands for **change directory**. It allows us to navigate between folders in the terminal. Your command should look something like this:

![Change path in terminal](img/change-path-in-terminal.png)

Now you should be able to see the new path in the terminal!

![New Path](img/new-path.png)

3. Make sure Pybag and Pygame are install in your machine:

Now that you are in your project directory, let's install the libraries needed for this tutorial: Pygame and Pygbag.

If you have already worked on the Pong and Platformer tutorials, you probably have Pygame installed. However, if you are working on a new computer or using your personal laptop, you might need to install Pygame again. Pygbag is a new library introduce in this tutorial. **Pygbag** is the bridge between our python files and the web browser!

We created `requirements.txt` file containing both libraries. You can install them by running the following command in your terminal:
```python
pip install -r requirements.txt
```
If that code does not work, try: `pip3 install -r requirements.txt`

5. Run the game locally using the command:

```python
python main.py
```
If that code does not work, try: `python3 main.py`

Now you should be able to see a simple version of platformer game!

## Connecting Main.py to *your* platformer game

Now that we have all the tools ready to make the connection between a python file and HTML. Let's bring our personal platformer game!

First of all, go to **the platformer python game** file you created in a past tutorial. Now follow these steps:

1. Right-click your platformer game file and select Copy.
2. Navigate back to the pygbag-platformer-1 folder.
3. Right-click inside the folder and select Paste.

IMPORTANT: Make sure the name of your file game is different to the other files in the folder!

Now that both files are inside the same folder, let's open the `main.py` file.
At the beginning of the file, you'll see several imported libraries and modules, such as `asyncio`, `pygame`, and `sys`. Look for the following line:
```python
from platformer_sample import main
```
This line imports the main function from another Python file called `platformer_sample.py`. This is how our tutorial's `main.py` file accesses the game we developed!

Now let's edit this line to connect your own game. Replace `platformer_sample` with the name of **your** platformer game file. 
Remember:
- Do not include the .py extension.
- Make sure the filename matches exactly.

For example, if your game file is named `myplatformer.py`, your import statement should look like this:
```python
from myplatformer import main
```
IMPORTANT: Your platformer game must contain a function called main, because that is the function our tutorial's `main.py` will call.

## Connecting *your* platformer game to Main.py

Now let's go to your platfomer game and let's prepare it so it can run in a web browser using Pygbag!

We need to make 3 changes to your original Python game.

1. Add the necessary imports

At the top of your platformer game file, make sure you have the following imports:
```python
import asyncio
import pygame
```
These imports allow us to use `asyncio` module, Python's asynchronous programming tools and `pygame` library. If your project requires additional libraries or modules, feel free to keep those too!

2. Update your main function

Now we need to make our main function asynchronous. Find the beginning of your main function and add `async` before `def`.
Your function should look like this:
```python
async def main(window):
```
This change allows our game loop to work with Pygbag's asynchronous execution which is necessary for running our game in a browser.

3. Give control to the browser

Now we need to add the following line inside our game loop:
```python
await asyncio.sleep(0)
```
This line allows the browser to process other tasks while our game is running. I recommend placing it right after your `clock.tick()` statement, like this:
```python
        clock.tick(60)
        await asyncio.sleep(0)
```
That's it! Your platformer game is now prepared for the next step: run it on a web browser!

## Running in Browser

To do this, we'll use Pygbag's local web server. The root `index.html` displays the game in an iframe. Pygbag prepares our Python game and provides the resources needed to run it inside a browser. Pygbag must serve the game itself because it provides the `/cdn/` route used to download the browser version of pygame-ce; a plain `python -m http.server` cannot serve that route. 

1. In the terminal, start Pygbag:

Open your terminal in the directory containing your `pygbag-platformer-1` folder and run the following command:
```python
pygbag main.py
```
If that one does not work try: `python3 -m pygbag main.py`
This will package your game and start Pygbag's work to run it in a web browser. **Keep this terminal open!** We need it run it while we serve the title page.

2. Test your platformer game: 

Before connecting our game to the title page, let's make sure it works! Open the `index.html` file and select "Open in Integrated Browser" in VScode.
If you can see and play your platformer game, congratulations! Your game is successfully running in the browser, and we're ready to connect it to our title page!

3. Start a second terminal:

Now, open a second terminal in your pygbag-platformer-1 project directory. We need this second terminal to serve our title page. Run the following command:
```python
python -m http.server 8001
```
If that command doesn't work, try: `python3 -m http.server 8001` Keep this terminal **open too!**

Open `http://localhost:8001`. The iframe connects to Pygbag at `http://localhost:8000` !!!

If the build command reports that it cannot find main.py, check that your two terminals are working on the right directory:`Python-To-HTML/pygbag-platformer-1`.

## References:

[Pybag Documentation](https://pypi.org/project/pygbag/)
[Asyncio build in library](https://realpython.com/async-io-python/)