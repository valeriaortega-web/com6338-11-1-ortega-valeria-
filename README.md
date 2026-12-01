# Castaway Chaos

## Game Concept

Castaway Chaos is a text-based survival adventure game where the player becomes stranded on a mysterious tropical island after an unexpected vacation disaster.

The player explores different locations, discovers useful supplies, and makes decisions that lead to different outcomes. Along the way, they may encounter a suspicious crab named Gerald!

The goal is to explore the island, collect discoveries, and find a way to escape.

## How to Play

1. Start your adventure on the beach.
2. Select an action using the buttons on the screen.
3. Explore different locations, including the beach, jungle, cave, and abandoned campsite.
4. Discover useful items such as an emergency radio, battery, freshwater, and an old map.
5. Find a way to escape and discover which ending you get.
6. Select **Play Again** to restart the adventure.

## Game Features

- Interactive, button-based gameplay.
- Multiple locations to explore.
- Branching story paths based on player choices.
- Inventory system that tracks discovered items.
- Four possible endings.
- Play Again option that resets the game.

## Technologies Used

- HTML5
- CSS3
- JavaScript

The game uses vanilla JavaScript without external libraries or game engines.

## Pseudocode

```text
START GAME

Initialize the game state.
Set the current scene to the beach.
Initialize the player's inventory.
Initialize visited locations.

DISPLAY SCENE
    Get the current scene from the story object.
    Check whether the scene contains an undiscovered item.
    If an item is found:
        Add the item to the inventory.
        Mark the location as visited.
    Display the scene title and story text.
    Display the available choices.

WHEN PLAYER SELECTS A CHOICE
    If the choice is Play Again:
        Reset the game state.
        Clear the inventory and visited locations.
        Return to the beach.
    Otherwise:
        Update the current scene.
    Display the new scene.

WHEN PLAYER REACHES AN ENDING
    Display the ending.
    Allow the player to play again.

END GAME
```

## Implementation Notes

### Modularity and Code Organization

The JavaScript code is organized into separate functions, each responsible for a specific task:

- `displayScene()` retrieves and displays the current story scene.
- `displayChoices()` creates the choice buttons and handles player selections.
- `updateInventory()` updates the inventory displayed on the page.
- `collectItem()` adds discovered items to the player's inventory.

Separating the game logic into functions makes the code easier to understand, maintain, and update.

### Data Structures

The game uses JavaScript objects and arrays to organize information and track player progress:

- The `story` object stores the scenes, descriptions, available choices, and items.
- The `gameState` object tracks the current scene, discovered items, and visited locations.
- The `visitedLocations` array keeps track of locations the player has already explored.
- The `discoveries` array stores the items displayed in the player's inventory.

These structures help keep the story content separate from the functions that control gameplay.

## Project Structure

- `index.html` – Contains the structure and elements of the game.
- `style.css` – Controls the visual design and layout.
- `script.js` – Contains the story, game state, inventory system, and gameplay logic.