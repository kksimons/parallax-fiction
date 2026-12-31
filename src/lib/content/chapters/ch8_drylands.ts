import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

function isWaterAnswer(cmd: ParsedCommand): boolean {
  if (cmd.verb === "talk" && cmd.noun.includes("water")) return true;
  if (cmd.raw === "water") return true;
  if (cmd.raw === "answer water" || cmd.raw === "the answer is water") return true;
  return false;
}

export const CH8_ROOMS: Room[] = [
  {
    id: "8.0",
    part: 4,
    chapter: 8,
    name: "The Desert Edge",
    illustration: undefined,
    audioMood: "explore",
    exits: { north: "8.1" },
    items: [],
    npcs: ["dying_traveler"],
    description: (state: GameStateData): string => {
      const hasCanteen = state.inventory.includes("canteen");
      const filled = state.flags["canteen_filled"] === true;
      const tookCanteen = state.flags["ch8_canteen_taken"] === true;

      let desc =
        "Sand. Sand in every direction: gold dunes rolling under a white sky, heat shimmer bending the horizon into liquid. The air is dry. Your lips crack the moment you breathe it. Sun-bleached bones of structures jut from the dunes like ribs: walls, pillars, the corners of rooms that no longer exist.\n\n";

      desc +=
        "The beep is here, but thin. Stretched. The heat warps it the way heat warps the horizon; you hear it, but it sounds like it's coming from the bottom of a well.\n\n";

      desc +=
        "Against a sun-split boulder, a body. A traveler, long dead, desiccated by the dry air into leather and bone. Still clutching";
      if (tookCanteen) {
        desc +=
          " nothing. Their hands are curled around the shape of something they no longer hold.\n\n";
      } else {
        desc += " an empty canteen.\n\n";
      }

      desc += "Scratched into the boulder, in weak letters:\n\n";
      desc += '> **"I solved it. I just didn\'t have water."**\n\n';

      if (hasCanteen) {
        desc += filled
          ? "Your canteen is full. The weight of it is reassuring.\n\n"
          : "Your canteen is empty. The desert doesn't care.\n\n";
      }

      desc +=
        "A thin crack in the boulder weeps: a slow, steady trickle of water, barely a thread. It pools in a depression the size of your palm, then evaporates. But it refills. Always refills.\n\n";

      desc += "North: dunes, and a shimmer that might be stone.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("8.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 8: The Drylands",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (
        (cmd.verb === "take" || cmd.verb === "get") &&
        (cmd.noun.includes("canteen") || cmd.noun.includes("flask"))
      ) {
        if (state.flags["ch8_canteen_taken"] === true) {
          return {
            text: ["You already took the canteen. The traveler's hands stay curled, empty."],
          };
        }
        if (state.inventory.includes("canteen")) {
          return {
            text: [
              "You pry the canteen from the traveler's fingers. The leather is stiff, the metal dented.",
              "",
              "But you already have one. This canteen is the same battered model — same dents, same scratches. Yours. Or... someone else's. The same.",
              "",
              "You set it back in the traveler's hands. They shouldn't die holding nothing.",
            ],
          };
        }
        return {
          text: [
            "You pry the canteen from the traveler's fingers. The leather is stiff, the metal dented. You unscrew the cap and tilt it —",
            "",
            "Nothing. Bone dry. Not a drop. The cap was on tight.",
            "",
            "You have a canteen now. It's empty.",
          ],
          addItem: "canteen",
          setFlags: [
            { key: "ch8_canteen_taken", value: true },
            { key: "canteen_filled", value: false },
          ],
          audioCue: "item_get",
        };
      }

      if (cmd.verb === "fill" || cmd.verb === "refill") {
        if (!state.inventory.includes("canteen")) {
          return {
            text: [
              "Fill what? You have no container. The trickle pools and evaporates, indifferent.",
            ],
          };
        }
        if (state.flags["canteen_filled"] === true) {
          return { text: ["Your canteen is already full. The water sits heavy and cool."] };
        }
        return {
          text: [
            "You hold the canteen under the trickle. The water is thin but unrelenting. You count the drops. You lose count. The canteen grows heavy. The water is cold, tasting of stone.",
          ],
          setFlag: { key: "canteen_filled", value: true },
          audioCue: "water_drip",
        };
      }

      if ((cmd.verb === "drink" || cmd.verb === "sip") && !cmd.noun) {
        if (state.inventory.includes("canteen") && state.flags["canteen_filled"] === true) {
          return {
            text: [
              "You drink from your canteen. The water is cold and clean. The heat steps back — not gone, just waiting.",
            ],
            setFlag: { key: "canteen_filled", value: false },
          };
        }
        return {
          text: [
            "You cup the trickle in your hands and drink. It's barely a mouthful, the water warm from stone, tasting of mineral and time.",
            "",
            "It takes the edge off. But this trickle isn't enough for a journey. You need a full canteen.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("traveler") ||
          cmd.noun.includes("body") ||
          cmd.noun.includes("dead")
        ) {
          return {
            text: [
              "Sand has drifted to their knees. The dry air has preserved them, skin like old leather, drawn tight over bone. Their clothes were once fine: sturdy boots, a pack (empty now, everything useful long since stripped by wind or desperation).",
              "",
              "Their face is turned toward the north, toward the dunes. They got this far.",
              "",
              "You wonder if anyone reported the bug.",
            ],
          };
        }
        if (
          cmd.noun.includes("boulder") ||
          cmd.noun.includes("rock") ||
          cmd.noun.includes("seep") ||
          cmd.noun.includes("trickle") ||
          cmd.noun.includes("water")
        ) {
          return {
            text: [
              "A crack in the boulder, thin as a finger. Water seeps from it, not flowing, not dripping. Seeping. One molecule at a time, it feels like.",
              "",
              "But it never stops. The pool refills as fast as it evaporates. Someone could survive here indefinitely, sipping from this seep.",
              "",
              "Survive. Not travel.",
            ],
          };
        }
        if (cmd.noun.includes("bone") || cmd.noun.includes("struct") || cmd.noun.includes("ruin")) {
          return {
            text: [
              "The structures are old. Older than the traveler, older than the bones. Walls of mud brick, half-melted back to earth. A pillar with a notch cut into it — a doorframe? A sundial?",
              "",
              "Someone lived here once. When the oasis was wet. Before the water went away — or before the water was taken.",
            ],
          };
        }
        if (cmd.noun.includes("sand") || cmd.noun.includes("dune") || cmd.noun.includes("desert")) {
          return {
            text: [
              "Sand. Dunes. Heat. The horizon shimmers and bends. Somewhere north, a shape catches the light: stone, maybe. Or a mirage of stone.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("sign")
        ) {
          return {
            text: [
              "The scratched letters are uneven, carved with a fingernail, or a stone, in the last hours:",
              "",
              '> **"I solved it. I just didn\'t have water."**',
            ],
          };
        }
      }

      if (
        cmd.verb === "talk" &&
        (cmd.noun.includes("traveler") || cmd.noun.includes("dead") || cmd.noun.includes("body"))
      ) {
        return {
          text: [
            "The traveler does not respond. They are beyond words, beyond thirst, beyond riddles. They solved the puzzle and died anyway.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "8.1",
    part: 4,
    chapter: 8,
    name: "The Riddle Arch",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "8.0" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const opened = state.flags["ch8_arch_opened"] === true;

      let desc =
        "A stone arch spans the narrow path between dunes. It is old, older than the desert, maybe. The stone is a different color than the sand: dark, basalt, smooth. It doesn't belong here. It was placed.\n\n";

      desc += "Carved into the arch, in letters cut deep:\n\n";
      desc +=
        '> **"I am the thing you carry that weighs nothing until you need it. What am I?"**\n\n';

      if (opened) {
        desc +=
          "The arch glows faintly. The stone has shifted. A passage leads north, a long corridor of shimmering heat. The air beyond the arch vibrates. It is very, very hot.\n\n";
        desc += "The air beyond the arch ripples like a furnace door.";
      } else {
        desc +=
          "The arch is solid. The stone is seamless. No passage. Just the riddle, waiting for an answer.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const opened = state.flags["ch8_arch_opened"] === true;

      if (!opened && (isWaterAnswer(cmd) || (cmd.verb === "talk" && cmd.noun.includes("water")))) {
        return {
          text: [
            "You speak the word: **WATER**.",
            "",
            "The arch groans. Stone grinds against stone. Deep in the structure, something heavy shifts. A seam appears in the solid face of the arch, widening into a passage.",
            "",
            "Beyond: a corridor stretching north, shimmering with heat. The air ripples. The temperature differential hits you like a wall.",
            "",
            "The riddle is solved. But the passage is the test.",
          ],
          setFlag: { key: "ch8_arch_opened", value: true },
          audioCue: "stone_grind",
        };
      }

      if (!opened && cmd.verb === "talk" && cmd.noun && !cmd.noun.includes("traveler")) {
        return {
          text: [
            `You say: "${cmd.noun}."`,
            "",
            "The arch doesn't respond. The stone holds. The riddle waits.",
          ],
        };
      }

      if (
        opened &&
        cmd.verb === "go" &&
        (cmd.direction === "north" || cmd.direction === "forward")
      ) {
        const hasCanteen = state.inventory.includes("canteen");
        const filled = state.flags["canteen_filled"] === true;

        if (!hasCanteen) {
          return {
            text: [
              "You step into the passage. The heat closes around you like a fist.",
              "",
              "Within minutes, your vision narrows. Your legs buckle. You crawl back to the shade of the arch, gasping.",
              "",
              "The heat pushes you out.",
            ],
          };
        }

        if (!filled) {
          return {
            text: [
              "You step into the passage. The heat finds the moisture in your mouth and takes it.",
              "",
              "You reach for your canteen and tilt it back. A drop. Nothing more.",
              "",
              "Your knees hit sand. You crawl back to the arch, lungs burning. Empty canteen. Empty passage. The desert doesn't care that you solved the riddle.",
              "",
              "Somewhere behind you: a trickle of water, seeping from a crack in a boulder. Refilling. Always refilling.",
            ],
          };
        }

        return {
          text: [
            "You step into the heat.",
            "",
            "The passage is brutal. The heat tastes of metal. The air scrapes the back of your throat raw.",
            "",
            "But you have water.",
            "",
            "You drink. The canteen grows lighter. The heat presses in. You drink again. The canteen grows lighter still.",
            "",
            "Somewhere in the crossing, the canteen runs dry. But by then you can see the end: a widening, a clearing, cracked earth where water used to be.",
            "",
            "You stumble out of the passage and into the oasis. Your canteen is empty. You are alive.",
          ],
          setFlags: [
            { key: "canteen_filled", value: false },
            { key: "ch8_arch_crossed", value: true },
          ],
          newRoom: "8.2",
          audioCue: "water_drip",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("arch") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("riddle") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("inscrip")
        ) {
          return {
            text: [
              "The arch is basalt — volcanic stone, dark and fine-grained. There is no volcanic stone for a hundred miles. This was quarried somewhere else and carried here, stone by stone, and assembled with a precision that suggests purpose.",
              "",
              "The riddle is the only marking. No other inscriptions, no other clues. Just the question.",
              "",
              "Not everyone has water.",
            ],
          };
        }
        if (
          cmd.noun.includes("passage") ||
          cmd.noun.includes("corridor") ||
          cmd.noun.includes("heat")
        ) {
          return {
            text: [
              "The passage beyond the arch stretches north. The air shimmers, heat so intense it bends light. Without water, a person would last minutes. With water, maybe an hour. The passage looks to be about an hour long.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "8.2",
    part: 4,
    chapter: 8,
    challenge: 4,
    name: "The Dried Oasis",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "8.1" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const solved = state.flags["ch8_oasis_solved"] === true;
      const filled = state.flags["canteen_filled"] === true;
      const hasCanteen = state.inventory.includes("canteen");

      let desc =
        "A clearing in the dunes. The sand gives way to cracked earth: a lakebed, long dry. Mud baked to ceramic by decades of sun. In the center: four wells, arranged in a square.\n\n";

      desc += "Each well is stone, each dry as bone. Each bears a carved symbol on its rim:\n\n";
      desc += "- **Key** — a skeleton key, toothed and complex\n";
      desc += "- **Flame** — a fire glyph, tongues curling upward\n";
      desc += "- **Mirror** — an oval, reflective even in dry stone\n";
      desc += "- **Heart** — an anatomical heart, chambers visible, cracked down the center\n\n";

      desc +=
        "Each well has a mechanism: a counterweight, a lever, a system of stone gears. Dry. Motionless. Waiting for what will activate them. Water. Weight.\n\n";

      if (solved) {
        desc +=
          "The heart well is open. Its counterweight has shifted, gears grinding into new positions. A passage leads north: carved steps descending into cool dark.\n\n";
      } else {
        if (hasCanteen && filled) {
          desc += "You have water. The wells need water to activate.\n\n";
        } else if (hasCanteen && !filled) {
          desc +=
            "Your canteen is empty. The wells are dry. They are waiting for something you don't have.\n\n";
        } else {
          desc += "You have no water. The wells wait.\n\n";
        }

        desc +=
          "Pour water into the wrong well and the mechanism jams, the water absorbed by dry stone, wasted. Pour it into the right well and the counterweight shifts, the gears turn, the passage opens.\n\n";
        desc += "Which is right?";
      }

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("8.2")) {
        return ["--- Part IV  ·  Chapter 8, Challenge 4 ---", "The Dried Oasis", ""];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const solved = state.flags["ch8_oasis_solved"] === true;
      const hasCanteen = state.inventory.includes("canteen");
      const filled = state.flags["canteen_filled"] === true;

      if (
        solved &&
        cmd.verb === "go" &&
        (cmd.direction === "north" || cmd.direction === "forward")
      ) {
        return {
          text: [
            "You descend the steps carved by the heart well's mechanism. The air cools. The sand is behind you.",
          ],
          newRoom: "8.3",
        };
      }

      if ((cmd.verb === "use" || cmd.verb === "pour" || cmd.verb === "fill") && !solved) {
        const target = cmd.noun2 || cmd.noun;
        const wantsWell =
          target.includes("well") ||
          target.includes("key") ||
          target.includes("flame") ||
          target.includes("mirror") ||
          target.includes("heart");

        if (!wantsWell && !(cmd.raw.includes("pour") && cmd.raw.includes("well"))) {
          return null;
        }

        if (!hasCanteen) {
          return { text: ["You have no water. No canteen. The wells wait, dry and still."] };
        }

        if (!filled) {
          return {
            text: [
              "You tilt the canteen. Nothing. The well's mechanism doesn't respond to empty metal. Behind you, south: the passage you crossed to get here. The heat in it, remembered.",
            ],
          };
        }

        const isHeart = target.includes("heart") || cmd.raw.includes("heart");
        const isKey = target.includes("key");
        const isFlame = target.includes("flame") || target.includes("fire");
        const isMirror = target.includes("mirror");

        if (isHeart) {
          return {
            text: [
              "You pour the water into the heart well.",
              "",
              "The water disappears into dry stone — and the mechanism responds. The counterweight shifts, heavy and slow. Gears grind, engaging for the first time in decades. The well's base descends, revealing carved steps leading down into cool, dark air.",
              "",
              "A heart, cracked down the middle, carved in stone.",
              "",
              "You chose right.",
            ],
            setFlags: [
              { key: "ch8_oasis_solved", value: true },
              { key: "canteen_filled", value: false },
            ],
            audioCue: "stone_grind",
          };
        }

        if (isKey || isFlame || isMirror) {
          const symbolName = isKey ? "key" : isFlame ? "flame" : "mirror";
          return {
            text: [
              `You pour the water into the ${symbolName} well.`,
              "",
              "The mechanism engages, gears turning, counterweight straining. For a moment, it seems to work.",
              "",
              "Then: a grind. A crack. The gears seize. The counterweight drops back. The water is gone — absorbed by stone so dry it drinks without swallowing.",
              "",
              `Wrong well. The ${symbolName} was not the answer.`,
              "",
              "Your canteen is empty. The mechanism is jammed.",
            ],
            setFlag: { key: "canteen_filled", value: false },
          };
        }

        return {
          text: [
            "Which well? The four wells stand in their square, each bearing its symbol: key, flame, mirror, heart.",
            "",
            "The wells wait. Four mechanisms. Four symbols.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("well") ||
          cmd.noun.includes("key") ||
          cmd.noun.includes("flame") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("heart")
        ) {
          if (cmd.noun.includes("heart")) {
            return {
              text: [
                "The heart well. The carved symbol is anatomical, not a valentine heart, but a real one. Chambers, valves, vessels. And a crack, running down the center, splitting the heart in two.",
                "",
                "The mechanism is a counterweight: a bucket system. Water fills the bucket, the bucket descends, the counterweight rises, and the gears engage.",
                "",
                "This well has never been activated. The bucket is dry. The gears are ready.",
              ],
            };
          }
          if (cmd.noun.includes("key")) {
            return {
              text: [
                "The key well. A skeleton key carved in stone, complex, toothed, ornamental. The mechanism looks functional but the gears are slightly misaligned.",
              ],
            };
          }
          if (cmd.noun.includes("flame") || cmd.noun.includes("fire")) {
            return {
              text: [
                "The flame well. A fire glyph, tongues of flame curling upward. The mechanism's counterweight is too heavy, no amount of water would fill the bucket enough to shift it.",
              ],
            };
          }
          if (cmd.noun.includes("mirror")) {
            return {
              text: [
                "The mirror well. An oval, polished smooth, still faintly reflective. The mechanism is intact, but the gears lead nowhere. They turn and turn, opening nothing.",
              ],
            };
          }
          return {
            text: [
              "Four wells in a square. Each stone, each dry, each bearing a symbol:",
              "",
              "- **Key**: a skeleton key carved in stone",
              "- **Flame**: a fire glyph, tongues curling upward",
              "- **Mirror**: an oval, polished smooth, faintly reflective",
              "- **Heart**: an anatomical heart, cracked down the center",
              "",
              "Each has a counterweight mechanism activated by water. Only one opens a passage. The others waste water.",
            ],
          };
        }
        if (
          cmd.noun.includes("mechanism") ||
          cmd.noun.includes("gears") ||
          cmd.noun.includes("counterweight") ||
          cmd.noun.includes("lever") ||
          cmd.noun.includes("bucket") ||
          cmd.noun.includes("chain")
        ) {
          return {
            text: [
              "Each well hides the same system: a stone bucket on a chain, balanced against a counterweight. When the bucket fills, it descends; the counterweight rises; gears engage and turn. Dry stone gears, dry stone chains. The engineering is precise — too precise for the desert. Someone built these to move.",
            ],
          };
        }
        if (
          cmd.noun.includes("earth") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("lake") ||
          cmd.noun.includes("bed") ||
          cmd.noun.includes("mud")
        ) {
          return {
            text: [
              "Cracked earth. A lakebed, baked to ceramic. This was an oasis once: water, shade, life. The cracks in the mud are deep enough to fit your hand. Dead roots trace them, brittle as bone.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "8.3",
    part: 4,
    chapter: 8,
    name: "The Shimmering Horizon",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "8.2", west: "8.3" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const resolved = state.flags["ch8_mirage_resolved"] === true;
      const attempts = (state.flags["ch8_mirage_attempts"] as number) ?? 0;
      const heardWater = state.flags["ch8_heard_water"] === true;

      if (resolved) {
        return 'The shimmering has resolved. Where the mirage-city stood, a single structure: a cistern. Round, stone, waist-high. The lid is already open. Inside: water — dark, still, cold. Not a trickle. Not a seep. A reservoir.\n\nThe air here is cooler. The heat has pulled back, as if the cistern commands it.\n\nOn the cistern\'s rim, an inscription:\n\n> **"What shines may deceive. What echoes does not."**\n\nIn the dust around the cistern: footprints. Burned. Not sun-scorched — charred, each print set toe-deep, the stance of someone already running before they arrived. They lead north, away from the water, into the deeper desert.\n\nNorth: the footprints fade into sand.';
      }

      let desc =
        "The steps from the oasis open onto a vast plain of sand and heat shimmer. The horizon stretches in every direction, flat, featureless, empty.\n\n";

      desc +=
        "Except to the north. There: a city. Towers and walls and gardens, shimmering in the heat haze. Beautiful. Impossibly beautiful. Greenery where there should be none. Water glinting between buildings. Shade.\n\n";

      if (heardWater) {
        desc +=
          "To the west — not north, west — a faint sound carries across the sand. Dripping. Echoing off stone. The heat shimmer obscures whatever makes it, but the sound is real. It doesn't retreat.\n\n";
      }

      if (attempts === 0) {
        desc +=
          "It calls to you. Every parched fiber of your body leans toward it. But something about it is wrong. The towers stand in perfect silence. No wind moves through them.";
      } else if (attempts === 1) {
        desc +=
          "You walked toward it. It retreated. And now that you've stopped, the silence is louder: no wind through those towers, no water in those gardens, no birds. A whole city, and not a whisper from it.";
      } else if (attempts === 2) {
        desc +=
          "Twice now. The city retreats every time. And every time, the same contrast: silence from the city, sound from the desert. Sand shifts. The beep pulses. And somewhere, faintly, something is dripping.";
      } else {
        desc += `${attempts} times. The city stays where it is, beautiful and soundless. The desert around it is not silent. Something out here is real, and it has a sound.`;
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const resolved = state.flags["ch8_mirage_resolved"] === true;
      const attempts = (state.flags["ch8_mirage_attempts"] as number) ?? 0;

      if (resolved) {
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          if (
            cmd.noun.includes("cistern") ||
            cmd.noun.includes("water") ||
            cmd.noun.includes("reservoir")
          ) {
            return {
              text: [
                "The cistern is old, old stone, fitted without mortar, watertight despite centuries. The water inside is dark and still, reflecting the white sky. Cold air rises from it.",
                "",
                "This is the real water. Not a seep, not a trickle. A reservoir, fed from deep underground. The desert is a shell over an ocean.",
              ],
            };
          }
          if (
            cmd.noun.includes("footprint") ||
            cmd.noun.includes("burn") ||
            cmd.noun.includes("track")
          ) {
            return {
              text: [
                "The stone is charred in the shape of feet. Whoever walked here didn't need water — they carried their own fire. The prints lead north, away from the cistern. They don't come back.",
              ],
            };
          }
          if (
            cmd.noun.includes("inscrip") ||
            cmd.noun.includes("rim") ||
            cmd.noun.includes("carv")
          ) {
            return {
              text: ['> **"What shines may deceive. What echoes does not."**'],
            };
          }
        }

        if (cmd.verb === "fill" || cmd.verb === "refill") {
          if (!state.inventory.includes("canteen")) {
            return { text: ["You have no container. The water sits, dark and still."] };
          }
          if (state.flags["canteen_filled"] === true) {
            return { text: ["Your canteen is already full."] };
          }
          return {
            text: [
              "You lower the canteen into the cistern. Water rushes in, cold, dark, heavy. The canteen fills in seconds, not the slow minutes of the seep. This is abundance.",
            ],
            setFlag: { key: "canteen_filled", value: true },
            audioCue: "water_drip",
          };
        }

        if ((cmd.verb === "drink" || cmd.verb === "sip") && !cmd.noun) {
          return {
            text: [
              "You cup the cistern water in your hands and drink. It is cold — shockingly cold, after the desert. It tastes like stone and depth and time. The heat retreats from your body. You feel it let go, muscle by muscle.",
            ],
          };
        }

        if (cmd.verb === "go" && (cmd.direction === "north" || cmd.direction === "forward")) {
          return {
            text: [
              "You follow the burned footprints north. They lead across the sand, growing fainter, until they vanish entirely.",
              "",
              "The sand gives way to stone. Corridors rise around you: smooth walls, close, covered in markings that seem to shift when you look away.",
              "",
              "The heat is gone. The air is still. The beep multiplies, bouncing off stone, returning as echoes.",
            ],
            newRoom: "9.0",
          };
        }

        return null;
      }

      if (cmd.verb === "listen") {
        const heard = state.flags["ch8_heard_water"] === true;
        if (heard) {
          return {
            text: [
              "You listen again. The silence from the north is total. The mirage city makes no sound: no wind through towers, no water in those glinting pools, no birds in those impossible gardens. Beautiful and mute.",
              "",
              "To the west: dripping. Echoing off stone. The sound of water finding a hollow in cool rock. Faint, but steady. Real.",
            ],
          };
        }
        return {
          text: [
            "You listen.",
            "",
            "The desert is full of sound. Sand shifting. Wind. The beep, thin and warped by heat.",
            "",
            "But the city to the north... it's silent. No wind through those towers. No water in those gardens. No birds. No life. The most beautiful thing on the horizon, and it makes no sound at all.",
            "",
            "And somewhere else — west, maybe — dripping. Faint. Echoing off stone. The sound of water. Real water.",
          ],
          setFlag: { key: "ch8_heard_water", value: true },
        };
      }

      if (cmd.verb === "go" && cmd.direction === "west") {
        const heard = state.flags["ch8_heard_water"] === true;
        if (!heard) {
          return {
            text: [
              "You walk west. Sand. Heat shimmer. Nothing. The mirage city shimmers to the north, pulling your eyes back.",
              "",
              "There's nothing here. But the desert is full of sounds you haven't listened for.",
            ],
          };
        }
        return {
          text: [
            "You turn away from the mirage. You walk west, toward the sound.",
            "",
            "The dripping grows louder. The sand gives way to stone. The heat shimmer parts —",
            "",
            "A cistern. Round, stone, simple. A lid, already open. Inside: water. Dark. Still. Cold.",
            "",
            "The city to the north dissolves behind you.",
            "",
            "The thing you chased retreated. The thing you heard was real.",
            "",
            '> **"What shines may deceive. What echoes does not."**',
            "",
            "Around the cistern: footprints. Burned into the ground. They lead north, away from the water.",
          ],
          setFlags: [
            { key: "ch8_mirage_resolved", value: true },
            { key: "ch8_mirage_attempts", value: attempts },
          ],
          audioCue: "water_drip",
        };
      }

      if (
        cmd.verb === "wait" ||
        (cmd.verb === "go" && cmd.direction === "north") ||
        (cmd.verb === "go" && cmd.direction === "forward")
      ) {
        if (cmd.verb === "wait") {
          return {
            text: [
              "You stop.",
              "",
              "You stand in the heat and you stop. You don't walk. You don't chase. You plant your feet in the sand and you wait.",
              "",
              "The city shimmers on the horizon. It doesn't retreat.",
              "",
              "It wavers. It distorts. The towers bend, the walls melt, the gardens dissolve — and the mirage comes apart like a reflection in disturbed water.",
              "",
              "What remains is not a city. It is a cistern. Round, stone, simple. A lid, already open. Inside: water. Dark. Still. Cold.",
              "",
              '> **"What shines may deceive. What echoes does not."**',
              "",
              "Around the cistern: footprints. Burned into the ground. They lead north, away from the water.",
            ],
            setFlags: [
              { key: "ch8_mirage_resolved", value: true },
              { key: "ch8_mirage_attempts", value: attempts },
            ],
            audioCue: "water_drip",
          };
        }

        const newAttempts = attempts + 1;
        return {
          text: [
            newAttempts === 1
              ? "You walk toward the city. It shimmers. It looks closer with every step: shade, water, rest. You can almost feel the cool air on your skin."
              : `You ${newAttempts === 2 ? "walk faster" : "break into a run"}. The city ${newAttempts === 2 ? "retreats" : "retreats faster"}, matching your pace. It stays the same distance away. Always ahead. Always just out of reach.`,
            "",
            "You stop, gasping. The city is where it always was. Distant. Shimmering. Never closer.",
            "",
            newAttempts >= 2
              ? "Walking toward it doesn't work. Running doesn't work. The city will not be caught."
              : "The city will not be caught by pursuit.",
          ].filter((l) => l !== ""),
          setFlag: { key: "ch8_mirage_attempts", value: newAttempts },
        };
      }

      return null;
    },
  },
];
