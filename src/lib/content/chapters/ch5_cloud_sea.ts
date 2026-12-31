import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH5_ROOMS: Room[] = [
  {
    id: "5.0",
    part: 3,
    chapter: 5,
    name: "The Fog",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      return "Cloud. Not above you. Around you. Under your feet. A sea of white vapor, solid enough to stand on, dense enough to blind. You can't see your hands. You can't see the ground (if there is a ground). You can see three feet in any direction, and then: white.\n\nThe beep is different here. Stronger. Directional. It doesn't just pulse. It pulls. Louder ahead, fainter behind. The signal is showing the way.\n\nA compass needle made of sound.";
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("5.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part III  ·  Chapter 5: The Cloud Sea",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is a compass here. Ahead: louder. Behind: fainter. Left and right: equal, a half-beat echo.",
            "",
            "The signal is pulling you forward. It has been pulling you since the Void. Here, in the fog, you can finally feel the direction.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("fog") || cmd.noun.includes("cloud") || cmd.noun.includes("white")) {
          return {
            text: [
              "White. Dense. Featureless. The cloud sea stretches in every direction. You can feel it under your feet, solid as packed earth, but you can't see it. The fog swallows everything except the beep.",
            ],
          };
        }
      }

      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "You walk into the fog, following the beep.",
            "",
            "The cloud holds under each foot — dense, cold, damp through your soles. The beep swells. The fog presses against your face, wet at the lips, tasting of nothing.",
            "",
            "Then the fog shifts. The solid cloud under your feet splits into three ridges, branching ahead like fingers of packed vapor. Three paths. All forward. All white. All silent except the beep.",
            "",
            "You can't see where any of them lead.",
          ],
          newRoom: "5.0b",
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "The beep fades behind you. You stop. Turn around. The fog is featureless. You've already lost the direction. You follow the beep back to where it's loudest and start again.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "5.0b",
    part: 3,
    chapter: 5,
    name: "The Fork",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const attempts = (state.flags["ch5_fork_attempts"] as number) ?? 0;
      let desc =
        "Three ridges of packed cloud branch ahead of you. Forward-center, left, right. They diverge into white fog and vanish within ten feet.\n\n";
      desc +=
        "The beep pulses from somewhere ahead. But the fog plays tricks with sound here. The signal bounces off cloud walls, scatters through vapor, arrives from directions that don't match its source. You can't trust direction alone.\n\n";
      if (attempts > 0) {
        desc +=
          "You've already tried a path that didn't work. The fog put you back here. The sound is different on each ridge — the cloud walls shape the beep in ways the fog hides from your eyes.\n\n";
      }
      desc +=
        "The cloud changes the beep differently on each path. Three ridges. Three sounds. The fog eats detail, but sound survives where sight fails.";
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const attempts = (state.flags["ch5_fork_attempts"] as number) ?? 0;

      if (cmd.verb === "listen") {
        return {
          text: [
            "You close your eyes. The fog doesn't matter when you listen.",
            "",
            "Forward-center: the beep is thin. Reedy. It whistles through a gap and chokes. The path narrows.",
            "",
            "Left: the beep is loud. Booming. The cloud walls on that ridge curve inward — concave, smooth — and the sound bounces between them and amplifies with every pulse. It returns to you doubled, tripled, a wall of noise that demands to be followed.",
            "",
            "Right: the beep has a different quality. It doesn't boom. It rings — clear, coherent, each pulse arriving whole and unwarped. The resonance holds.",
            "",
            "Three paths. Three sounds. Louder is not the same as closer.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("path") ||
          cmd.noun.includes("ridge") ||
          cmd.noun.includes("fork") ||
          cmd.noun.includes("forward")
        ) {
          return {
            text: [
              "Three ridges of packed cloud, each leading into white fog. They look identical. The fog eats detail. But sound survives where sight fails.",
            ],
          };
        }
        if (cmd.noun.includes("fog") || cmd.noun.includes("cloud")) {
          return {
            text: [
              "White vapor, dense and featureless. It plays tricks with the beep. Sound arrives from the wrong direction, scattered and reflected. You can't navigate by direction alone. You need to listen for quality, not location.",
            ],
          };
        }
      }

      if (cmd.verb === "go" && (cmd.direction === "right" || cmd.direction === "east")) {
        return {
          text: [
            "You take the right ridge.",
            "",
            "The beep swells. The cloud walls on either side form a corridor. Smooth. Curved. The signal bounces between them and comes back louder. The fog brightens.",
            "",
            "And then your foot finds an edge. Not a cliff. A change in texture. The cloud here is denser. Packed. A bridge.",
          ],
          newRoom: "5.1",
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        const newAttempts = attempts + 1;
        const centerTexts = [
          [
            "You take the center ridge. The beep whistles ahead of you, thin and reedy.",
            "",
            "Ten steps. Twenty. The ridge narrows. The cloud walls close in. The beep chokes to a whisper. The packed cloud under your feet thins, softens, gives way.",
            "",
            "You sink. Not far. The fog catches you, dense and forgiving, and deposits you back where the three ridges meet.",
            "",
            "The center path chokes the signal. The gap is too narrow.",
          ],
          [
            "The center ridge again. The same thin whistling. The same narrowing.",
            "",
            "You make it further this time — twenty-five steps — before the cloud gives way. The fog deposits you back at the fork. You're learning the texture of failure.",
            "",
            "The signal chokes here. It always will. The gap is wrong.",
          ],
          [
            "Center. Again. The fog doesn't even bother to catch you gently anymore. It simply puts you back.",
            "",
            "Three ridges. Three sounds. You've proven this one chokes. Try a different path — or listen to compare all three before choosing.",
          ],
        ];
        const idx = Math.min(attempts, centerTexts.length - 1);
        return {
          text: centerTexts[idx],
          setFlag: { key: "ch5_fork_attempts", value: newAttempts },
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "left" || cmd.direction === "west")) {
        const newAttempts = attempts + 1;
        const leftTexts = [
          [
            "You take the left ridge. The beep booms around you — loud, insistent, pulling you forward.",
            "",
            "The cloud walls curve inward here, concave and smooth. The sound bounces between them and amplifies with each step. You walk faster. It has to be close.",
            "",
            "Then you round the curve and the ridge ends. Not in a gap — in a wall. A curved face of dense cloud, the apex of a bowl. The boom is loudest here. Deafening. And it's coming from behind you.",
            "",
            "You turn back. The fog deposits you where the three ridges meet.",
            "",
            "The boom was a wall of cloud throwing the signal back at you. Reflection, not source. The louder path is the liar.",
          ],
          [
            "The left ridge again. The boom swells the moment you step onto it, filling the concave walls.",
            "",
            "You know this one now. You walk to the curve, press your palm to the dead-end wall, feel the sound slam into you and reverse direction. The liar, again.",
            "",
            "The fog puts you back. Three ridges, three sounds — you've proven two of them wrong. Listen, or try the one you haven't walked.",
          ],
        ];
        const idx = Math.min(attempts, leftTexts.length - 1);
        return {
          text: leftTexts[idx],
          setFlag: { key: "ch5_fork_attempts", value: newAttempts },
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "You step back. The fog behind you has closed. There's only forward. Three paths forward. You need to choose.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "5.1",
    part: 3,
    chapter: 5,
    name: "The Cloud Bridge",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const crossed = state.flags["ch5_bridge_crossed"] === true;
      if (crossed) {
        return "The cloud bridge stretches behind you and ahead. The fog is thinner here. You can see ten feet, maybe fifteen. The path is visible: a ridge of denser cloud, packed hard, winding through the vapor.\n\nThe beep is strong. Close. You're almost through.";
      }
      return "A ridge of denser cloud. Packed, firm, a bridge through the fog sea. You can see it under your feet: white on white, but textured. The bridge is narrow. Arms-width. On either side: softer cloud. You stepped into the soft cloud at the edge and your foot sank. Ankle-deep, then nothing. Hollow.\n\nThe bridge is safe. The edges are not.\n\nThe beep pulses steadily ahead. The bridge leads forward.";
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("bridge") ||
          cmd.noun.includes("path") ||
          cmd.noun.includes("ridge") ||
          cmd.noun.includes("cloud")
        ) {
          return {
            text: [
              "The bridge is dense cloud. Packed by wind or time or intention. It holds your weight. The edges, where the cloud softens, are hollow beneath. One wrong step and you'd fall into what? More cloud? Nothing?\n\nThe beep comes from ahead. The bridge leads forward.",
            ],
          };
        }
        if (cmd.noun.includes("edge") || cmd.noun.includes("side")) {
          return {
            text: [
              "The edges of the bridge are soft. Cloud unwinding, losing density. You can't see what's below. The vapor swallows everything. Only the ridge beneath your feet holds.",
            ],
          };
        }
      }

      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "You walk the bridge.",
            "",
            "One foot. Then the other. The cloud holds. The fog presses. The beep grows.",
            "",
            "Somewhere in the crossing, the fog begins to thin. Light seeps through. Not sunlight, exactly, but brightness. Warmth. The air clarifies.",
            "",
            "You walk faster. The bridge holds. The fog peels back. The light finds you.",
          ],
          setFlag: { key: "ch5_bridge_crossed", value: true },
          newRoom: "5.2",
        };
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is ahead. Strong. You're on the right path. The bridge hums faintly under your feet. The signal has seeped into the cloud itself.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "5.2",
    part: 3,
    chapter: 5,
    name: "The Clearing",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc = "The fog is gone.\n\n";
      desc +=
        "You stand on a flat plain of cloud under an open sky. Sunlight — real, golden, warm on your upturned face for the first time since the Void. The cloud sea stretches below and around you, a white ocean. And through gaps in the cloud, far below: the world.\n\n";
      desc +=
        "You can see everything. The poppy fields. A red smear. The cave entrance. A dark dot. The cliff where the balloons rose. The chasm, the bridge, the egg. All of it, laid out below you. It was bigger when you were inside it.\n\n";
      desc += "And on the cloud ahead of you: footprints.\n\n";
      desc +=
        "They are pressed deep into the cloud — the heel biting in where each stride began, the toe clean where it left the surface. No drag marks. No stutter step. The spacing holds even where the path narrows toward the storm.\n\n";
      desc +=
        "The footprints lead north, toward a dark mass on the horizon. Storm clouds. Towering, black, crackling with lightning.\n\n";
      desc += "The beep is clear and directional here. It points straight into the storm.";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("footprint") ||
          cmd.noun.includes("print") ||
          cmd.noun.includes("track")
        ) {
          return {
            text: [
              "The prints are pressed deep — the heel digging in where each stride began, the toe clean where it left the surface. No drag. No hesitation mark. The spacing holds steady, even as the path draws toward the storm wall.",
              "",
              "Your own prints sit beside theirs. Shallower. The spacing uneven where you tested each step before committing your weight.",
            ],
          };
        }
        if (
          cmd.noun.includes("world") ||
          cmd.noun.includes("below") ||
          cmd.noun.includes("down") ||
          cmd.noun.includes("map")
        ) {
          return {
            text: [
              "Below the cloud sea, the geography of your journey is visible:",
              "",
              "The Void. A dark column at the center.",
              "The poppy fields. Red and gold, still drifting.",
              "The cave. A wound in the earth.",
              "The cliff and the balloons. Tethers cut, envelopes drifting.",
              "",
              "It looks smaller from here. It looks like something you could hold in your hand.",
            ],
          };
        }
        if (
          cmd.noun.includes("storm") ||
          cmd.noun.includes("cloud") ||
          cmd.noun.includes("dark") ||
          cmd.noun.includes("black") ||
          cmd.noun.includes("horizon")
        ) {
          return {
            text: [
              "Storm clouds mass on the northern horizon. Black, towering, flashing with internal lightning. The footprints lead straight toward them. The beep points into the heart of the storm.",
              "",
              "The figure didn't go around. The figure went through.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is clear, unobstructed by fog. It points north. Into the storm. The signal isn't avoiding the weather. It's heading into it.",
          ],
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "You follow the footprints toward the storm.",
            "",
            "The cloud plain darkens. The sun vanishes behind the massing clouds. The wind picks up. Cold, sharp, carrying the smell of rain and ozone.",
            "",
            "The footprints ahead don't waver. Neither do you.",
          ],
          newRoom: "6.0",
        };
      }

      return null;
    },
  },
];
