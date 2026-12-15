# filepath: /pygbag-platformer/pygbag-platformer/main.py
import asyncio
import pygame
import sys
from platformer_sample import main

async def run_game():
    pygame.init()
    window = pygame.display.set_mode((960, 600))
    await main(window)

if __name__ == "__main__":
    asyncio.run(run_game())


#hey