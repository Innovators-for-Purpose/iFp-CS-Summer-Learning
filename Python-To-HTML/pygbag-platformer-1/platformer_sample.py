import asyncio
import pygame


async def main(window):
    # Game initialization
    clock = pygame.time.Clock()
    running = True

    # Game variables
    player_pos = [100, 100]
    player_speed = 5

    while running:
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False

        keys = pygame.key.get_pressed()
        if keys[pygame.K_LEFT]:
            player_pos[0] -= player_speed
        if keys[pygame.K_RIGHT]:
            player_pos[0] += player_speed
        if keys[pygame.K_UP]:
            player_pos[1] -= player_speed
        if keys[pygame.K_DOWN]:
            player_pos[1] += player_speed

        # Fill the window with a color
        window.fill((0, 0, 0))

        # Draw the player (a simple rectangle for now)
        pygame.draw.rect(window, (255, 0, 0), (*player_pos, 50, 50))

        pygame.display.flip()
        clock.tick(60)
        await asyncio.sleep(0)

    pygame.quit()