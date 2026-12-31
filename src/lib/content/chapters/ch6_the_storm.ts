import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH6_ROOMS: Room[] = [
  {
    id: "6.0",
    part: 3,
    chapter: 6,
    name: "The Wall",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const heardMelody = state.flags["ch6_heard_melody"] === true;
      let desc =
        "The storm rises like a wall across the sky: black clouds, vertical rain, lightning that turns the world blue-white for a frame, then dark. The wind hits you before you reach it: a push that bends your knees and waters your eyes.\n\n";
      desc +=
        "The footprints from the cloud plain lead directly into the storm. The figure walked in without slowing.\n\n";
      if (!heardMelody) {
        desc +=
          "You can't go through that by force. The wind would strip your skin. The rain would blind you. You need another way.\n\n";
        desc +=
          "The beep is here, buried under the storm noise. Faint. Muffled. But present. And there's a sound beneath the wind and thunder.";
      } else {
        desc +=
          "You've heard the melody beneath the storm. Three notes, repeating. It comes from inside the wall of weather, from the eye.\n\n";
        desc += "The melody threads through the wind. It leads somewhere.";
      }

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("6.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part III  ·  Chapter 6: The Storm",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const heardMelody = state.flags["ch6_heard_melody"] === true;

      if (cmd.verb === "listen") {
        if (!heardMelody) {
          return {
            text: [
              "You listen past the wind, past the thunder, past the horizontal rain.",
              "",
              "There.",
              "",
              "Beneath the storm: a melody. Three notes — low, high, middle — repeating. Not the beep. Older.",
              "",
              "The melody comes from inside the storm. From the center.",
              "",
              "Three notes, repeating. A path drawn in sound, leading inward, toward the eye.",
            ],
            setFlag: { key: "ch6_heard_melody", value: true },
            audioCue: "chime",
          };
        }
        return {
          text: [
            "The melody — three notes, low-high-middle — pulses from inside the storm. It pulls inward. Toward the center.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("storm") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("cloud") ||
          cmd.noun.includes("rain") ||
          cmd.noun.includes("wind") ||
          cmd.noun.includes("lightning")
        ) {
          return {
            text: [
              "A wall of weather: vertical rain, sustained wind, lightning that strobes the sky. The storm is not natural. It's placed. Chosen. Someone built this storm the way someone builds a wall: to keep something out, or to keep something in.",
              "",
              heardMelody
                ? "The melody comes from inside. The storm has an eye."
                : "There must be another way through.",
            ],
          };
        }
        if (cmd.noun.includes("footprint") || cmd.noun.includes("track")) {
          return {
            text: [
              "The footprints from the cloud plain walk directly into the storm wall. The figure didn't go around. Didn't hesitate. Walked straight in.",
              "",
              "But the storm wall is solid. Wind that loud, that horizontal — you can't walk through it.",
            ],
          };
        }
      }

      if (
        heardMelody &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")
      ) {
        return {
          text: [
            "You step into the storm.",
            "",
            "The wind hits you like a moving wall. Rain drives into your face, horizontal, hard, blinding. Thunder shakes your chest.",
            "",
            "For a moment the melody is louder — three notes, low, high, middle. You follow it. The storm is arranged in concentric rings, and you pass through the first.",
            "",
            "Then the next ring closes behind you and the noise doubles. The wind screams. The rain is a wall. The melody is gone — buried under a wall of noise.",
            "",
            "You are inside the storm. Blind. Deafened. The melody that led you in is lost.",
          ],
          newRoom: "6.05",
        };
      }

      if (
        !heardMelody &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        return {
          text: [
            "You try to walk into the storm. The wind pushes you back. Rain blinds you. You can't force through.\n\nThe roar has layers. And deep within it, there's a sound beneath the noise.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "6.05",
    part: 3,
    chapter: 6,
    name: "Inside the Storm",
    illustration: undefined,
    audioMood: "tension",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      let desc =
        "You are inside the storm. The wind screams past your ears. Rain drives horizontal, blinding. Lightning strobes — blue-white, then dark, then blue-white again. The ground, if there is ground, is lost beneath your feet.\n\n";
      if (state.flags["ch6_refound_melody"] === true) {
        desc +=
          "Past the thunder, past your own pulse: the middle note. Faint. Steady. It pulls inward, toward the center. The eye is close — you feel it as a pressure drop, a thinning of the noise.\n\n";
        desc += "Follow the note inward.";
      } else {
        desc +=
          "The melody that led you in is gone — buried under a wall of noise. You turned toward it and the storm swallowed the sound.\n\n";
        desc +=
          "Somewhere in this roar, the three notes are still there. You have to find them again. You have to listen past the noise.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const refound = state.flags["ch6_refound_melody"] === true;

      if (cmd.verb === "listen") {
        if (refound) {
          return { text: ["The middle note holds. Faint, steady, pulling inward. Follow it."] };
        }
        return {
          text: [
            "You close your eyes. Useless — the rain is on your skin, the thunder is in your bones. You listen anyway.",
            "",
            "Past the wind. Past the thunder. Past your own pulse hammering in your ears.",
            "",
            "There.",
            "",
            "The middle note. Faint. But steady. It pulls inward, toward the center. The other two notes are gone — lost to the storm — but the middle holds. It is enough.",
            "",
            "The eye is close. Follow the note.",
          ],
          setFlag: { key: "ch6_refound_melody", value: true },
          audioCue: "chime",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("storm") ||
          cmd.noun.includes("wind") ||
          cmd.noun.includes("rain") ||
          cmd.noun.includes("lightning") ||
          cmd.noun.includes("thunder")
        ) {
          return {
            text: [
              "The storm is not weather. It is architecture. Rings of weather, nested, each louder than the last. You are between the rings.",
              "",
              refound
                ? "The middle note threads through the noise. Follow it inward."
                : "The melody is buried here. You need to listen — to find it again beneath the roar.",
            ],
          };
        }
      }

      if (cmd.verb === "go") {
        if (
          refound &&
          (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")
        ) {
          return {
            text: [
              "You follow the middle note. Each step toward it peels back a layer of storm — the wind drops, the rain thins, the thunder rolls away to a distant ring.",
              "",
              "You walk. The note grows. The storm screams its loudest, as if it knows you're almost through.",
              "",
              "And then —",
              "",
              "Silence.",
            ],
            newRoom: "6.1",
          };
        }
        if (
          !refound &&
          (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")
        ) {
          return {
            text: [
              "You stumble forward. Without the melody, the storm is featureless — every direction is wind, every step is blind. You make no progress. The roar pushes you back to where you started.",
              "",
              "The melody that led you in is gone. The roar fills the space it left.",
            ],
          };
        }
        if (cmd.direction === "back" || cmd.direction === "south" || cmd.direction === "out") {
          return {
            text: [
              "You turn and force your way back the way you came. The storm relents one ring, and you stumble out onto the cloud plain, soaked and shaking.",
              "",
              "The wall of weather looms before you. The melody is still in there. You'll have to go back in.",
            ],
            newRoom: "6.0",
          };
        }
      }

      return null;
    },
  },
  {
    id: "6.1",
    part: 3,
    chapter: 6,
    name: "The Eye",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc = "The eye of the storm.\n\n";
      desc +=
        "Absolute calm. The wind is gone. The rain is gone. The thunder rolls in a distant ring around a sphere of silence so complete your ears ring to fill it. The sky here is clear — a circle of dark blue, stars impossibly high.\n\n";
      desc +=
        "At the center of the eye: a structure. Small. Stone. Four walls, a roof, a doorway with no door. Old. The stone is worn smooth by a weather that shouldn't exist inside a hurricane's eye. The ground around it is dry and warm, sun-baked, though there is no sun here.\n\n";
      desc += "The melody is coming from inside.\n\n";
      desc +=
        "On the walls of the shelter, scratched in a child's hand: drawings. Crude, earnest, bright with faded pigment. Two adults, one tall, one shorter. A child between them. And in the child's arms: a thing. Small. Stuffed. Given a face and a voice.\n\n";
      desc +=
        "And one figure, walking away. The child drew themselves staying. The tall figure is leaving.\n\n";
      desc +=
        "On the floor: the stuffed thing. Small. Worn smooth at the ears where small hands held it. One button eye missing. Dust lies thick across it, undisturbed.\n\n";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const held = state.flags["ch6_held_toy"] === true;
      const understood = state.flags["ch6_understood_signal"] === true;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("shelter") ||
          cmd.noun.includes("structure") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("building") ||
          cmd.noun.includes("wall")
        ) {
          return {
            text: [
              "Small. Four stone walls, a stone roof, a doorway with no door. A structure a child builds from available materials, or the kind a parent builds for a child.",
              "",
              "The scratches on the interior walls are old. The pigment — red, yellow, blue — has faded but holds. Someone drew here. Someone young.",
            ],
          };
        }
        if (
          cmd.noun.includes("dust") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("ground")
        ) {
          return {
            text: [
              "Dust lies thick across the floor. Undisturbed. No one has been here in a long time.",
            ],
          };
        }
        if (
          cmd.noun.includes("draw") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("scrape") ||
          cmd.noun.includes("picture") ||
          cmd.noun.includes("paint")
        ) {
          return {
            text: [
              "A family scene, scratched in stone:",
              "",
              "Two adults. One tall, angular, drawn with sharp lines and a certainty that suggests the child knew them well. One shorter, softer, drawn with curves.",
              "A child between them. Small. Holding something.",
              "",
              "And one figure — the tall one — walking away. Separated from the group by a gap in the stone. The child drew this last. The lines are heavier here. Pressed hard.",
            ],
          };
        }
        if (
          cmd.noun.includes("thing") ||
          cmd.noun.includes("toy") ||
          cmd.noun.includes("stuffed") ||
          cmd.noun.includes("animal") ||
          cmd.noun.includes("doll") ||
          cmd.noun.includes("creature")
        ) {
          return {
            text: [
              "A small stuffed thing. Fabric, hand-sewn, patchwork — a toy made from scraps and intention. One button eye missing. The other is a dark thread X, sewn shut where it fell off and someone tried to fix it.",
              "",
              "Someone made this. Someone wiggled its head and gave it a voice and brought it to life for a child.",
            ],
          };
        }
      }

      if (
        (cmd.verb === "take" || cmd.verb === "get") &&
        (cmd.noun.includes("thing") ||
          cmd.noun.includes("toy") ||
          cmd.noun.includes("stuffed") ||
          cmd.noun.includes("animal") ||
          cmd.noun.includes("doll") ||
          cmd.noun.includes("creature"))
      ) {
        return {
          text: [
            "You pick up the stuffed thing. It's lighter than it looks. The remaining button eye watches you.",
            "",
            "When you hold it, the beep changes — warmer. Rounder. Like a memory of a sound rather than a sound itself.",
            "",
            "The melody in the shelter grows louder for a moment, then settles.",
          ],
          setFlag: { key: "ch6_held_toy", value: true },
          audioCue: "chime",
        };
      }

      if (
        (cmd.verb === "use" || cmd.verb === "drop" || cmd.verb === "give") &&
        held &&
        (cmd.noun.includes("draw") ||
          cmd.noun.includes("picture") ||
          cmd.noun2.includes("draw") ||
          cmd.noun2.includes("picture") ||
          cmd.raw.includes("draw") ||
          cmd.raw.includes("picture"))
      ) {
        return {
          text: [
            "You carry the stuffed thing to the scratched drawing on the shelter wall — the family. Two adults. A child between them. And in the child's drawn arms, a hollow where something was scratched out and left empty.",
            "",
            "You press the stuffed thing into that hollow. Fabric against stone. The remaining button eye meets the scratched eye.",
            "",
            "For a moment, nothing.",
            "",
            "Then the beep — the same three-second pulse you have heard since the Void — warms. Rounds. Becomes a voice. A child's voice.",
            "",
            '***"Are you there?"***',
            "",
            "Then it is a beep again. Three seconds. Three seconds. Three seconds.",
            "",
            "But you heard it.",
          ],
          setFlag: { key: "ch6_understood_signal", value: true },
          audioCue: "chime",
        };
      }

      if (
        !held &&
        (cmd.verb === "use" || cmd.verb === "drop" || cmd.verb === "give") &&
        (cmd.noun.includes("draw") ||
          cmd.noun.includes("picture") ||
          cmd.noun2.includes("draw") ||
          cmd.noun2.includes("picture") ||
          cmd.raw.includes("draw") ||
          cmd.raw.includes("picture"))
      ) {
        return {
          text: [
            "The stuffed thing is still on the floor of the shelter. You'd need to take it first.",
          ],
        };
      }

      if (
        held &&
        (cmd.verb === "use" || cmd.verb === "talk") &&
        (cmd.noun.includes("thing") ||
          cmd.noun.includes("toy") ||
          cmd.noun.includes("stuffed") ||
          cmd.noun.includes("animal") ||
          cmd.noun.includes("doll") ||
          cmd.noun.includes("creature") ||
          cmd.noun2.includes("toy") ||
          cmd.noun2.includes("thing") ||
          cmd.noun2.includes("stuffed"))
      ) {
        return {
          text: [
            "You hold the stuffed thing and wiggle its head the way someone once did.",
            "",
            "The button eye watches you. Nothing happens. The beep doesn't change.",
            "",
            "The toy wants to be somewhere specific. Not in your hands — somewhere drawn. Somewhere it was taken from.",
          ],
        };
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The melody fills the shelter. Three notes: low, high, middle. It's not the beep. It's older. The sound the beep came from.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "out")
      ) {
        if (!understood) {
          return {
            text: held
              ? [
                  "You turn to leave. The eye of the storm tightens — the walls of weather draw inward, the ring of thunder closing to a throat. The melody goes silent.",
                  "",
                  "You can't leave yet. The stuffed thing is warm in your hands, but something here isn't finished. The scratched drawings wait on the shelter walls — the family, the child, the empty arms.",
                  "",
                  "The stuffed thing is warm in your hands. On the shelter wall, the child's drawn arms are empty.",
                ]
              : [
                  "You turn to leave. The eye of the storm tightens — the walls of weather draw inward, the ring of thunder closing to a throat. The melody goes silent. The shelter goes cold.",
                  "",
                  "You can't leave yet. Something here isn't finished.",
                  "",
                  "On the floor of the shelter: the stuffed thing. Small. Worn. One button eye missing. Its button eye has filmed over, waiting to be picked up.",
                ],
          };
        }
        return {
          text: [
            "You leave the shelter. The eye of the storm is closing, the walls of weather contracting, tightening.",
            "",
            "You walk south, away from the storm, back onto the cloud plain. Behind you, the storm reassembles. The shelter vanishes into the eye.",
            "",
            "But the warmth of the stuffed thing stays with you. And the beep — when you hear it — sounds gentler now.",
          ],
          newRoom: "7.0",
        };
      }

      return null;
    },
  },
];
