const story = {
    beach: {
        title: "The Mysterious Beach",
        text: "You wake up on a tropical beach. Your boat is gone, your backpack is missing, and a tiny crab appears to be guarding your only shoe. What do you do?",
        choices: [
            {
                text: "Search the beach for supplies",
                nextScene: "beachSearch"
            },
            {
                text: "Explore the jungle",
                nextScene: "jungle"
            },
            {
                text: "Follow the suspicious crab",
                nextScene: "cave"
            }
        ]
    },

    beachSearch: {
        title: "A Lucky Discovery!",
        text: "You search through the wreckage and discover a damaged emergency radio. It might come in handy!",
        item: "radio",
        choices: [
            {
                text: "Head into the jungle",
                nextScene: "jungle"
            },
            {
                text: "Follow the crab toward the cave",
                nextScene: "cave"
            },
            {
                text: "Look for an abandoned campsite",
                nextScene: "campsite"
            },
            {
                text: "Try to find a way off the island",
                nextScene: "escape"
            }
        ]
    },

    jungle: {
        title: "Into the Jungle",
        text: "You leave the beach behind and push through the thick tropical vegetation. After a few minutes of wandering, you stumble upon a small freshwater spring. Finally, something is going your way! You take a moment to drink and refill your water supply before deciding where to explore next.",
        item: "water",
        choices: [
            {
                text: "Explore the mysterious cave",
                nextScene: "cave"
            },
            {
                text: "Investigate an abandoned campsite",
                nextScene: "campsite"
            },
            {
                text: "Return to the beach",
                nextScene: "beach"
            },
            {
                text: "Try to find a way off the island",
                nextScene: "escape"
            }
        ]
    },

    cave: {
        title: "The Secret Cave",
        text: "Inside the cave, you discover an old map showing a hidden campsite somewhere deeper on the island. It might lead you to something useful that could help you escape!",
        item: "map",
        choices: [
            {
                text: "Follow the map toward the campsite",
                nextScene: "campsite"
            },
            {
                text: "Head toward the jungle",
                nextScene: "jungle"
            },
            {
                text: "Return to the beach",
                nextScene: "beach"
            },
            {
                text: "Try to find a way off the island",
                nextScene: "escape"
            }
        ]
    },

    campsite: {
        title: "The Abandoned Campsite",
        text: "You discover an abandoned campsite hidden among the trees. An old backpack lies beside a collapsed tent. Inside, you find a working battery! It might come in handy if you find something that needs power.",
        item: "battery",
        choices: [
            {
                text: "Return to the beach",
                nextScene: "beach"
            },
            {
                text: "Explore the jungle",
                nextScene: "jungle"
            },
            {
                text: "Follow the map toward the cave",
                nextScene: "cave"
            },
            {
                text: "Try to find a way off the island",
                nextScene: "escape"
            }
        ]
    },

    escape: {
        title: "The Great Escape",
        text: "You've explored the island and gathered what you could. It's time to make a decision. How will you get off this island?",
        choices: [
            {
                text: "Use the emergency radio",
                nextScene: "radioEnding"
            },
            {
                text: "Follow the old map",
                nextScene: "mapEnding"
            },
            {
                text: "Escape on an inflatable flamingo",
                nextScene: "flamingoEnding"
            },
            {
                text: "Forget escaping and stay on the island",
                nextScene: "islandEnding"
            }
        ]
    },

    radioEnding: {
        title: "Perfect Rescue!",
        text: "You connect the battery to the emergency radio and send a distress signal. A rescue boat responds! You're going home. Gerald the crab watches from the beach, clearly disappointed that his new human friend is leaving.",
        choices: [
            {
                text: "Play Again",
                nextScene: "beach"
            }
        ]
    },

    mapEnding: {
        title: "The Great Escape!",
        text: "You follow the old map to a hidden escape route. After making your way through the island, a passing fishing boat spots you. Freedom! Gerald waves one tiny claw goodbye.",
        choices: [
            {
                text: "Play Again",
                nextScene: "beach"
            }
        ]
    },

    flamingoEnding: {
        title: "The Flamingo Incident",
        text: "You climb onto a giant inflatable flamingo and paddle into the ocean. Somehow, a passing tourist boat spots your ridiculous pink vessel and rescues you. You'll never live this down.",
        choices: [
            {
                text: "Play Again",
                nextScene: "beach"
            }
        ]
    },

    islandEnding: {
        title: "Island Resident",
        text: "You decide civilization is overrated. You build a tiny hut, become best friends with Gerald the crab, and officially become the island's newest resident. Gerald is now your landlord.",
        choices: [
            {
                text: "Play Again",
                nextScene: "beach"
            }
        ]
    }
};

const gameState = {
    currentScene: "beach",
    hasRadio: false,
    hasBattery: false,
    hasWater: false,
    hasMap: false,
    visitedLocations: []
};


function displayScene() {

    const scene = story[gameState.currentScene];

    if (scene.item && !gameState.visitedLocations.includes(gameState.currentScene)) {
        collectItem(scene.item);
        gameState.visitedLocations.push(gameState.currentScene);
    }

    const sceneTitle = document.getElementById("scene-title");
    const storyText = document.getElementById("story-text");

    sceneTitle.textContent = scene.title;
    storyText.textContent = scene.text;

    displayChoices(scene);
}

function displayChoices(scene) {
    
    const choicesContainer = document.getElementById("choices");

    choicesContainer.innerHTML = "";

    scene.choices.forEach(function(choice) {
        const button = document.createElement("button");

        button.textContent = choice.text;

        button.addEventListener("click", function() {

    if (choice.text === "Play Again") {
        
        gameState.currentScene = "beach";
        gameState.hasRadio = false;
        gameState.hasBattery = false;
        gameState.hasWater = false;
        gameState.hasMap = false;
        gameState.visitedLocations = [];

        updateInventory();

    } else {
        
        gameState.currentScene = choice.nextScene;
    }

    displayScene();
    });

        choicesContainer.appendChild(button);
    });
}

function updateInventory() {
   
    const inventoryList = document.getElementById("inventory-list");

    inventoryList.innerHTML = "";

    const discoveries = [];

    if (gameState.hasRadio) {
        discoveries.push("Emergency radio");
    }

    if (gameState.hasBattery) {
        discoveries.push("Radio battery");
    }

    if (gameState.hasWater) {
        discoveries.push("Freshwater");
    }

    if (gameState.hasMap) {
        discoveries.push("Old map");
    }

    if (discoveries.length === 0) {
        inventoryList.innerHTML = "<li>No discoveries yet!</li>";
        return;
    }

    discoveries.forEach(function(item) {
        const listItem = document.createElement("li");
        listItem.textContent = item;
        inventoryList.appendChild(listItem);
    });
}

function collectItem(item) {
    
    if (item === "radio") {
        gameState.hasRadio = true;
    } else if (item === "battery") {
        gameState.hasBattery = true;
    } else if (item === "water") {
        gameState.hasWater = true;
    } else if (item === "map") {
        gameState.hasMap = true;
    }

    updateInventory();
}

displayScene();
updateInventory();