import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";
import { findItemId } from "$lib/content/items";

export const CH1_ROOMS: Room[] = [
  {
    id: "1.1",
    part: 1,
    chapter: 1,
    name: "The Void",
    illustration: undefined,
    audioMood: "exploration",
    exits: { down: "1.2" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const isFirstVisit = !state.visitedRooms.includes("1.1");
      let desc =
        "You are falling. The only direction is down — or what passes for down — through something thicker than air and thinner than water. Bands of color streak past: blue, green, red, yellow, each one humming a different note. Far below (or above?), a light. The kind of light someone leaves in a window.\n\n";
      desc +=
        "Your hand closes on metal. A **flashlight**, heavy and cold. You don't remember picking it up.";
      if (isFirstVisit) {
        desc += "\n\nThe only direction is down.";
      }
      return desc;
    },
    onEnter: (): string[] | null => {
      return [
        "",
        "╔══════════════════════════════════",
        "║         PARALLAX",
        "║  The Lost Early Chapters",
        "║  An unofficial fan game by Kyle Simons",
        "║",
        "║  Part I  ·  Chapter 1: The Falling",
        "╚══════════════════════════════════",
        "",
      ];
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "look" && !cmd.noun) {
        return {
          text: [
            "You are falling through bands of color. Each band has a sound: blue hums low, green vibrates, red crackles, yellow sings. The colors streak past like code scrolling on a screen.",
            "",
            "A faint beep. Barely perceptible beneath the wind. One pulse every few seconds. Steady. Constant. Like a satellite orbiting in the dark, calling.",
          ],
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (findItemId(cmd.noun) === "flashlight" || cmd.noun.includes("hand")) {
          return {
            text: [
              "A heavy metal flashlight. Old. A click-switch, rubber grip worn smooth by use. A hand held this before you, until the rubber took the shape of a palm. The hand left it in yours.",
            ],
          };
        }
        if (cmd.noun.includes("light") || cmd.noun.includes("band") || cmd.noun.includes("color")) {
          return {
            text: [
              "The bands of color are not paint or light. They feel like data, thick, humming, alive. Each one carries a different frequency. If you listened long enough, you might hear a pattern.",
            ],
          };
        }
        if (cmd.noun.includes("beep") || cmd.noun.includes("sound") || cmd.noun.includes("noise")) {
          return {
            text: [
              "A faint, periodic beep — one pulse every few seconds. Barely audible beneath the rushing wind. You can't tell if it's coming from below or from inside your own chest.",
              "",
              "Someone, somewhere, is transmitting.",
            ],
          };
        }
      }
      if (cmd.verb === "listen") {
        return {
          text: [
            "You listen. Beneath the wind, the beep sharpens. One pulse every three seconds. Steady as a metronome. Whatever is sending it has been sending it for a long time — the rhythm has the patience of something that doesn't expect an answer.",
          ],
        };
      }
      return null;
    },
  },
  {
    id: "1.2",
    part: 1,
    chapter: 1,
    name: "The Locked Door",
    illustration: undefined,
    audioMood: "exploration",
    exits: { down: "1.3" },
    items: ["iron_filing"],
    npcs: [],
    description: (): string => {
      return 'You land on pale stone. The impact is soft, muffled. The ground has caught travelers before. Before you is an iron door, rusted shut. Words are carved into it:\n\n**"YOU WILL RETURN."**\n\nThe door has no handle, no keyhole, no visible mechanism. It is fused shut. The rust has become the lock.\n\nBehind you, the stone floor slopes down, and the air rising from it tastes of cold stone and iron.\n\nAt the base of the door, rust has flaked away in curled shavings. **Iron filings** litter the stone.';
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (
        cmd.verb === "open" ||
        cmd.verb === "use" ||
        cmd.verb === "take" ||
        cmd.verb === "crack" ||
        cmd.verb === "close"
      ) {
        const noun = cmd.noun;
        if (noun.includes("door") || noun.includes("gate") || noun === "iron") {
          const attempts = (state.failedAttempts["1.2_door"] || 0) + 1;
          state.failedAttempts["1.2_door"] = attempts;
          if (attempts === 1) {
            return {
              text: [
                "You push the door. It doesn't budge. The iron is cold and immovable. Centuries of rust have fused it to the frame.",
                "",
                'The inscription catches the light: **"YOU WILL RETURN."**',
              ],
            };
          }
          if (attempts === 2) {
            return {
              text: [
                "You try again. The door groans, a deep, metallic sound, but holds fast. Something inside the mechanism is permanently seized.",
                "",
                '**"YOU WILL RETURN."** The words seem to pulse.',
              ],
            };
          }
          return {
            text: [
              "The door will not open. The rust, the weight, the absence of a handle. It was never meant to be opened.",
              "",
              'The inscription holds: **"YOU WILL RETURN."**',
            ],
          };
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("filing") ||
          cmd.noun.includes("rust") ||
          cmd.noun.includes("scraping")
        ) {
          return {
            text: [
              "Curled shavings of rusted iron, flaked from the door's surface. One edge of each is sharp enough to cut. The other is smooth — machine-smooth — something precise scraped them free.",
            ],
          };
        }
        if (cmd.noun.includes("door") || cmd.noun === "iron" || cmd.noun.includes("gate")) {
          return {
            text: [
              'The door is massive, ten feet tall, iron, rusted to the color of old blood. No handle. The keyhole, if there ever was one, is buried in the rust. No hinges either. The inscription is carved deep: **"YOU WILL RETURN."**',
              "",
              "The door has been here a long time. Longer than you. Longer than the rust.",
            ],
          };
        }
        if (
          cmd.noun.includes("floor") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("stone")
        ) {
          return {
            text: [
              "The stone floor slopes downward, away from the door. The slope is gentle but shaped, not worn. Chisel grooves still run lengthwise through the grain. Hands carved this descent.",
              "",
              "The grooves run one direction: down, away from the door.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("word") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              '**"YOU WILL RETURN."**\n\nThe words are carved with precision, not scratched, but cut. Whoever cut this wanted it to last. To be read by every traveler who stood before this door and pushed.',
            ],
          };
        }
      }
      if (
        cmd.verb === "take" &&
        (cmd.noun.includes("filing") ||
          cmd.noun.includes("rust") ||
          cmd.noun.includes("scraping") ||
          cmd.noun.includes("shaving"))
      ) {
        if (state.inventory.includes("iron_filing")) {
          return {
            text: [
              "You try to pick up another filing. It crumbles the moment your fingers close — rust flaking to dust.",
              "",
              "One is all you can carry. The rest belong to the door.",
            ],
          };
        }
        return {
          text: [
            "You reach for the iron filings. Most crumble at your touch — rust flaking to dust. But one curled shaving holds together. Sharp on one edge. Machine-smooth on the other. You pocket it carefully.",
          ],
          addItem: "iron_filing",
        };
      }
      if (cmd.raw.includes("knock")) {
        return {
          text: [
            "You knock on the iron door. The sound is swallowed — no echo, no resonance, nothing bouncing back. The iron drinks the knock whole.",
            "",
            'For a moment, the inscription pulses brighter: **"YOU WILL RETURN."** Then it dims. The door noticed you. That\'s all.',
          ],
        };
      }
      return null;
    },
  },
  {
    id: "1.3",
    part: 1,
    chapter: 1,
    name: "The Dark Passage",
    illustration: undefined,
    audioMood: "exploration",
    exits: { forward: "1.4", down: "1.4" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const turns = state.turnCount ?? 0;
      if (state.flags["1.3_lit"]) {
        let desc =
          "The beam of your flashlight cuts through the dark. The walls are damp stone, covered in tiny scratches, messages from travelers who passed before you.\n\n";
        desc += 'One reads: *"I can still smell the falling. Like ozone and old flowers."*\n\n';
        desc +=
          'Another: *"The heavy thing isn\'t the treasure. I learned that with my hands."*\n\n';
        desc += 'A third, in shaky handwriting: *"It was never about the egg."*\n\n';
        if (turns >= 25) {
          desc +=
            "Some of the scratches are thinner than they were, fading, as if the stone is slowly forgetting them. A few near the ceiling have vanished entirely.\n\n";
        }
        desc +=
          "Some of the scratches seem to fade where the beam is strongest — the light is washing something out rather than revealing it.\n\n";
        desc +=
          "The passage slopes down. Far ahead, something catches the beam and throws it back gold.";
        return desc;
      }
      if (state.flags["1.3_dark_phosphor"]) {
        return 'The flashlight is off. The passage is dark, but not empty.\n\nFaint blue-white text glows on the walls. Phosphorescent. It was invisible under the flashlight beam; the light washed it out. Only in darkness does it surface.\n\nIt reads: *"I found words down here that the light was hiding. They glow when the dark comes. They vanish when the beam hits. The dark has its own kind of sight."*\n\nAnd below: *"I walked through a wall once, in the deep cave. I\'m still not sure it was a wall."*';
      }
      return "The passage is pitch black. Null. You can't see your own hands. The air is cold and still. Somewhere ahead, water drips.";
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (!state.flags["1.3_lit"]) {
        if (cmd.verb === "use" || (cmd.verb === "look" && findItemId(cmd.noun) === "flashlight")) {
          if (findItemId(cmd.noun) === "flashlight" || cmd.noun === "") {
            return {
              text: [
                "You click the flashlight. The beam cuts through the dark — a white spear in the blackness.",
                "",
                "The walls are damp stone, scored with scratches. Hundreds of them, in different hands, different ages.",
                "",
                'One reads: *"I can still smell the falling. Like ozone and old flowers."*',
                "",
                'Another: *"The heavy thing isn\'t the treasure. I learned that with my hands."*',
                "",
                'A third, in shaky handwriting: *"It was never about the egg."*',
                "",
                "The passage slopes down. Far ahead, something catches the beam and throws it back gold.",
              ],
              setFlag: { key: "1.3_lit", value: true },
            };
          }
        }
        if (cmd.verb === "go" || cmd.verb === "walk" || cmd.verb === "run") {
          return {
            text: [
              "You stumble forward in the dark. Your hands find the walls, damp, cold stone.",
              "",
              "Your fingers catch a groove cut deep, shaped by many hands before yours.",
              "",
              '*"The gold thing nearly broke my hands. The room came down around me while I held it. When I let go, the shaking stopped."*',
              "",
              "You emerge in the next chamber. A gleam ahead.",
            ],
            newRoom: "1.4",
          };
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          return {
            text: ["It's too dark to see anything. The air is cold and still."],
          };
        }
      }
      if (state.flags["1.3_lit"]) {
        if (cmd.verb === "use" && findItemId(cmd.noun) === "flashlight") {
          return {
            text: [
              "You click the flashlight off. The beam dies.",
              "",
              "Darkness rushes back — total, complete. For a moment, nothing.",
              "",
              "Then: the walls begin to glow.",
              "",
              "Faint blue-white text, phosphorescent, emerges from the stone. It was always there, painted in a pigment that only surfaces in the absence of light. The flashlight's beam washed it out.",
              "",
              '*"I found words down here that the light was hiding. They glow when the dark comes. They vanish when the beam hits. The dark has its own kind of sight."*',
              "",
              '*"I walked through a wall once, in the deep cave. I\'m still not sure it was a wall."*',
            ],
            setFlags: [
              { key: "1.3_lit", value: false },
              { key: "1.3_dark_phosphor", value: true },
            ],
          };
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          const turns = state.turnCount ?? 0;
          if (
            turns >= 25 &&
            (cmd.noun.includes("scratch") ||
              cmd.noun.includes("message") ||
              cmd.noun.includes("wall") ||
              cmd.noun.includes("writing") ||
              cmd.noun.includes("faded") ||
              cmd.noun.includes("ceiling"))
          ) {
            return {
              text: [
                "You read the marks again. Something has changed.",
                "",
                "The familiar scratches are thinner — the stone is forgetting them. But where the surface marks have worn away, older text shows through. Printed into the stone itself — a third kind of mark, invisible until the newer ones faded enough to reveal it.",
                "",
                '*"The walker makes the path. The path makes the walker. I wrote this and it wrote me."*',
                "",
                'And below it, in handwriting you almost recognize — almost your own: *"If you are reading this, you have been here long enough. The stone remembers what the light forgets. The air is warmer ahead."*',
              ],
            };
          }
          if (
            cmd.noun.includes("scratch") ||
            cmd.noun.includes("message") ||
            cmd.noun.includes("wall") ||
            cmd.noun.includes("writing")
          ) {
            return {
              text: [
                "You read the traveler marks more carefully.",
                "",
                '*"I fell for hours. The bands of color were beautiful. I wish I had stopped falling."*',
                "",
                '*"I pushed on that door until my shoulders gave out. Then I noticed the floor sloped away into the dark."*',
                "",
                '*"The gold thing nearly broke my hands. I held on too long. The room was coming apart. Letting go was the only thing that worked."*',
                "",
                '*"The egg is heavy. The egg is warm. The egg is not what you think."*',
                "",
                'And near the floor, barely legible: *"She was alone when she made this. I think that was the point."*',
                "",
                'And one more, deeper than the rest — scratched with something sharper than a nail: *"He came through here before me. The stones remember his weight. He changed everything. I was different after. Different is its own kind of thing."*',
              ],
            };
          }
        }
      }
      if (cmd.verb === "listen") {
        return {
          text: [
            "You listen. The dripping water is steady. Three seconds between each drop. Exactly three.",
            "",
            "Three seconds. Exactly.",
          ],
        };
      }
      return null;
    },
  },
  {
    id: "1.4",
    part: 1,
    chapter: 1,
    name: "The False Treasure",
    illustration: undefined,
    audioMood: "exploration",
    exits: { down: "1.4b" },
    items: ["golden_chalice"],
    npcs: [],
    description: (state: GameStateData): string => {
      if (state.flags["1.4_solved"]) {
        return "The chamber is still. The pedestal where the chalice sat has slid aside, revealing a hidden panel. Inside the panel: a small metal ring etched with symbols.\n\nThe passage drops away, cooler now. The warmth left with the gold.";
      }
      if (state.flags["1.4_taken"]) {
        return "The chamber shudders. Cracks spread across the ceiling like lightning. Dust and small stones rain down. The golden chalice is in your hands — heavy, hot, wrong.\n\nThe ceiling is coming down.";
      }
      return "The passage opens into a small chamber. The air is warmer here than it has any right to be underground. In the center sits a **golden chalice**, and the flashlight beam finds it before your eyes do. The gold gives off heat, more than metal should. Inscriptions spiral the rim, too fine to read.\n\nBehind it, the passage drops into cooler dark.";
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (!state.flags["1.4_solved"]) {
        if (cmd.verb === "take" || cmd.verb === "get" || cmd.verb === "grab") {
          const itemId = findItemId(cmd.noun);
          if (
            itemId === "golden_chalice" ||
            cmd.noun.includes("chalice") ||
            cmd.noun.includes("cup") ||
            cmd.noun.includes("gold")
          ) {
            return {
              text: [
                "You lift the golden chalice. It pulses against your palms, heat that reaches the bone.",
                "",
                "A crack splits the ceiling. Then another. Dust rains down. The floor trembles. The chamber is collapsing, slowly, piece by piece, the weight of the chalice has broken whatever was holding the room together.",
                "",
                "Stones fall. The cracks widen. You are holding the thing that is destroying the room.",
              ],
              addItem: "golden_chalice",
              setFlag: { key: "1.4_taken", value: true },
            };
          }
        }
        if (state.flags["1.4_taken"]) {
          if (
            cmd.verb === "drop" ||
            cmd.verb === "put" ||
            cmd.verb === "leave" ||
            ["throw", "toss", "fling", "hurl"].some((v) => cmd.raw.startsWith(v))
          ) {
            return {
              text: [
                "You let go of the chalice.",
                "",
                "It falls. And the instant it leaves your hands, the shaking stops. The cracks freeze. The dust settles. The chalice hits the floor with a dull thud and goes cold.",
                "",
                "A panel slides open in the wall behind the pedestal. Inside: a small metal **ring** etched with symbols. A decoder ring.",
                "",
                "On the wall above it, no inscription. Just a handprint, small, each finger laid flat and pressed into the stone while it was still wet. A traveler stood here, after the shaking stopped, and left their mark.",
              ],
              removeItem: "golden_chalice",
              addItem: "decoder_ring",
              setFlag: { key: "1.4_solved", value: true },
            };
          }
          if (
            cmd.verb === "look" &&
            (cmd.noun.includes("ceiling") ||
              cmd.noun.includes("crack") ||
              cmd.noun.includes("roof"))
          ) {
            return {
              text: [
                "The ceiling is fracturing in real time. Stone splits along mineral veins. The cracks widen. Each one finds the next. The room is coming down around the thing in your hands.",
              ],
            };
          }
          if (
            cmd.verb === "look" &&
            (cmd.noun.includes("chalice") ||
              cmd.noun.includes("cup") ||
              cmd.noun.includes("gold") ||
              cmd.noun.includes("hand") ||
              cmd.noun.includes("treasure"))
          ) {
            return {
              text: [
                "The chalice burns now — genuinely burns. Your skin blisters where it touches gold. And above you, each crack in the ceiling traces the same spiral as the inscriptions on the rim.",
              ],
            };
          }
          if (
            cmd.verb === "go" ||
            cmd.verb === "run" ||
            cmd.verb === "flee" ||
            cmd.verb === "walk" ||
            cmd.verb === "descend" ||
            cmd.verb === "move" ||
            cmd.verb === "proceed" ||
            cmd.verb === "step"
          ) {
            return {
              text: [
                "You run for the exit. The cracks follow you; the collapse tracks the chalice, not your feet. The room is coming down around the thing in your hands, and it will follow you anywhere you carry it.",
              ],
            };
          }
          return {
            text: [
              "The chamber shakes. Stones fall around you. The chalice sears your palms, each pulse of heat synchronized with a new crack overhead.",
              "",
              "The chalice pulses in your hands. Overhead, another crack.",
            ],
          };
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          if (
            cmd.noun.includes("chalice") ||
            cmd.noun.includes("cup") ||
            cmd.noun.includes("gold") ||
            cmd.noun.includes("treasure")
          ) {
            return {
              text: [
                "Solid gold, or a metal that looks like gold. Hot to the touch — heat that means a current runs inside. Inscriptions spiral the rim in a pattern you can't read but can feel. The pattern says: take me.",
                "",
                "Everything about it says: take me.",
              ],
            };
          }
        }
      }
      return null;
    },
  },
  {
    id: "1.4b",
    part: 1,
    chapter: 1,
    name: "The Narrows",
    illustration: undefined,
    audioMood: "exploration",
    exits: {},
    items: [],
    npcs: ["keeper"],
    description: (state: GameStateData): string => {
      let desc =
        "The passage narrows to a crack in the stone, barely wide enough for a shoulder. Beyond the crack, you glimpse a still pool of water and the scent of flowers.\n\n";
      desc +=
        "But the crack is tightening. As you step closer, the stone shifts. The gap shrinks, pressing inward. The rock recoils from something. From you.\n\n";
      desc +=
        'An inscription above the crack: **"YOU CARRY THE SMELL OF WHERE YOU\'VE BEEN. THE WATER REMEMBERS. BATHE."**\n\n';
      desc +=
        "A shallow basin is carved into the stone beside the crack, fed by a thin trickle from above. The water is clear and cold.\n\n";
      if (!state.flags["1.4b_bathed"]) {
        desc +=
          "A figure sits at the basin's edge — made of water, or appearing to be. Its form shifts, translucent. It has no fixed face. The **Keeper** of the pool.";
      } else {
        desc += "The crack stands open. The air beyond smells of flowers and distance.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (state.flags["1.4b_bathed"]) {
        if (cmd.verb === "go" || cmd.verb === "enter") {
          if (
            cmd.direction === "forward" ||
            cmd.direction === "down" ||
            cmd.direction === "north" ||
            cmd.noun.includes("crack") ||
            cmd.noun.includes("pool") ||
            cmd.noun.includes("passage")
          ) {
            return {
              text: [
                "You slip through the crack. It holds open for you. The stone doesn't flinch. Whatever it was rejecting is gone now.",
                "",
                "You smell like clean water.",
              ],
              newRoom: "1.5",
            };
          }
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          if (
            cmd.noun.includes("reflect") ||
            cmd.noun.includes("pool") ||
            cmd.noun.includes("water") ||
            cmd.noun.includes("basin") ||
            cmd.noun.includes("face") ||
            cmd.noun.includes("self") ||
            cmd.noun.includes("keeper")
          ) {
            return {
              text: [
                "You look into the basin again. The water is still. Your reflection stares back — yours, familiar, ordinary.",
                "",
                "But for a moment, between one blink and the next, the eyes are different. Older. Not the shape or the color — the weight behind them. The eyes of someone who has walked the whole path and come back to this basin to wash the journey off their skin.",
                "",
                "Then the water settles. The face is yours again. Just yours.",
                "",
                "The Keeper's voice rises once from the surface: *\"I showed you the same face I showed the other one. The water doesn't distinguish. But the face does. It chooses what to show.\"*",
              ],
            };
          }
          if (
            cmd.noun.includes("crack") ||
            cmd.noun.includes("gap") ||
            cmd.noun.includes("stone")
          ) {
            return {
              text: [
                "The crack stands open, wide enough to pass. The stone is calm. Whatever repelled it has been washed away.",
              ],
            };
          }
        }
      } else {
        if (cmd.verb === "go" || cmd.verb === "enter") {
          if (
            cmd.direction === "forward" ||
            cmd.direction === "down" ||
            cmd.direction === "north" ||
            cmd.noun.includes("crack") ||
            cmd.noun.includes("pool") ||
            cmd.noun.includes("passage")
          ) {
            return {
              text: [
                "You press toward the crack. The stone tightens. The gap shrinks before your skin touches it. The rock recoils from a stench.",
                "",
                "You pull back. The crack relaxes, just slightly.",
                "",
                'Inscription: **"YOU CARRY THE SMELL OF WHERE YOU\'VE BEEN."**',
                "",
                "The basin of water sits beside the crack. The Keeper watches without eyes.",
              ],
            };
          }
        }
        if (
          cmd.verb === "bathe" ||
          cmd.verb === "wash" ||
          cmd.verb === "use" ||
          cmd.verb === "fill"
        ) {
          if (
            cmd.noun.includes("water") ||
            cmd.noun.includes("basin") ||
            cmd.noun.includes("pool") ||
            cmd.noun.includes("self") ||
            cmd.noun.includes("face") ||
            cmd.noun.includes("hand") ||
            cmd.noun === "" ||
            cmd.noun.includes("body")
          ) {
            return {
              text: [
                "You lower yourself into the basin. The water is shockingly cold, clear, mineral, old.",
                "",
                "It closes over your skin. The smell lifts. Ozone and old flowers dissolve from your hands, your neck, the back of your skull. The Void's residue, the falling, washes away.",
                "",
                "And in the water, a face looks back.",
                "",
                "Yours. But the expression is one you've never worn. Older. Heavier. The mouth is set in a line you haven't learned yet.",
                "",
                "Then the water settles. The face is yours again.",
                "",
                "You step out. The air feels different on your skin, neutral, unmarked. The crack in the stone relaxes. Opens.",
                "",
                'The Keeper speaks from the water: *"The other one smelled like that too. The water showed them the same face. Or a different one. The water doesn\'t distinguish."*',
              ],
              setFlag: { key: "1.4b_bathed", value: true },
            };
          }
        }
        if (
          cmd.verb === "talk" ||
          cmd.verb === "speak" ||
          cmd.verb === "ask" ||
          cmd.verb === "say"
        ) {
          const talkCount = (state.failedAttempts["1.4b_keeper_talk"] || 0) + 1;
          state.failedAttempts["1.4b_keeper_talk"] = talkCount;
          if (talkCount === 1) {
            return {
              text: [
                "The Keeper's voice rises from the water — not from a mouth, but from the surface, like bubbles becoming words.",
                "",
                '"You smell like the falling. Like ozone and old flowers. The other one smelled like that too."',
                "",
                "A pause. The water stills.",
                "",
                "\"Bathe. The water will take the smell. It will take something else too — something you're carrying that isn't yours. You'll see.\"",
              ],
            };
          }
          if (talkCount === 2) {
            return {
              text: [
                '"The other one," the Keeper says. "Or the one who comes after. Before and after are the same water. I see what I see."',
                "",
                '"They were certain. Like standing next to a furnace with the door open. Warm and dangerous. I remember that more than the face."',
                "",
                "\"I've been here since the water started. I'll be here when it stops. You won't remember me. That's fine. The water will.\"",
              ],
            };
          }
          return {
            text: [
              'The Keeper ripples. "Bathe," it says. "The crack won\'t open while you wear the falling\'s scent. The water knows what to keep and what to release."',
            ],
          };
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          if (
            cmd.noun.includes("keeper") ||
            cmd.noun.includes("figure") ||
            (cmd.noun.includes("water") && cmd.noun.includes("figure")) ||
            cmd.noun.includes("person")
          ) {
            return {
              text: [
                "The Keeper is not solid. It is water given a shape, or a shape that water fills. Limbs, a torso, the suggestion of a head. But no face. No fixed features. The form shifts with every ripple.",
                "",
                "It sits at the basin's edge as if it has always been sitting there. It grew from the stone the way moss grows — slowly, inevitably.",
              ],
            };
          }
          if (
            cmd.noun.includes("basin") ||
            cmd.noun.includes("water") ||
            cmd.noun.includes("trickle")
          ) {
            return {
              text: [
                "The basin is carved directly into the stone — not built, but cut. A single channel feeds it from above: a thin, steady trickle, sourceless. The water is clear, cold, faintly luminous.",
                "",
                "You can smell it from here — clean. Neutral. The opposite of the ozone-and-flowers scent you carry.",
              ],
            };
          }
          if (
            cmd.noun.includes("crack") ||
            cmd.noun.includes("gap") ||
            cmd.noun.includes("stone")
          ) {
            return {
              text: [
                "The crack in the stone is alive — or at least responsive. When you move closer, it tightens. When you step back, it relaxes. The stone is reacting to you. To your smell.",
                "",
                'Inscription: **"YOU CARRY THE SMELL OF WHERE YOU\'VE BEEN. THE WATER REMEMBERS. BATHE."**',
              ],
            };
          }
          if (
            cmd.noun.includes("inscription") ||
            cmd.noun.includes("writing") ||
            cmd.noun.includes("word") ||
            cmd.noun.includes("carv")
          ) {
            return {
              text: [
                '**"YOU CARRY THE SMELL OF WHERE YOU\'VE BEEN. THE WATER REMEMBERS. BATHE."**\n\nThe words are cut clean, each stroke placed with a steady hand. A hand carved this instruction for every traveler who would arrive smelling of the Void.',
              ],
            };
          }
        }
      }
      return null;
    },
  },
  {
    id: "1.5",
    part: 1,
    chapter: 1,
    name: "The Mirror Pool",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: ["glass_shard"],
    npcs: [],
    description: (state: GameStateData): string => {
      const phase = state.worldPhase ?? 1;
      let desc =
        "The passage descends to a still pool of water, perfectly reflective. The surface doesn't ripple. It holds like glass.\n\nIn the water, you see yourself, but the reflection is wrong. It's standing in a field of red flowers under a strange sky. It's waving at you.\n\nThe air here smells sweet, flowers and distance. Something is on the other side of the water.\n\nAt the pool's edge, a shard of mirrored glass catches the light.";
      if (phase >= 3) {
        desc +=
          "\n\nThe water looks thinner than it should. The reflection flickers. For a moment, the field behind it resolves into characters. Lines of text. Then it's flowers again.";
      }
      if (phase >= 4) {
        desc +=
          "\n\nThe pool is barely holding. The reflection is there, but the field behind it is white now. Featureless. The flowers are gone.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "go" || cmd.verb === "enter" || cmd.verb === "use") {
        if (
          cmd.noun.includes("pool") ||
          cmd.noun.includes("water") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("reflection") ||
          cmd.direction === "in" ||
          cmd.direction === "down"
        ) {
          return {
            text: [
              "You step into the pool.",
              "",
              "The water holds you. It parts around your ankles, your knees, your waist, but you don't sink. You walk through it, the way you walk through a door.",
              "",
              "The reflection reaches for your hand. You take it.",
              "",
              "The world tilts. The cave drops out. You're somewhere else — standing in a field of red flowers under a cyan sky.",
            ],
            newRoom: "2.1",
          };
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("pool") ||
          cmd.noun.includes("water") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("reflection")
        ) {
          const phase = state.worldPhase ?? 1;
          const lines: string[] = [
            "The pool shows not a cave but a field, vast, red-flowered, under a sky the color of a faded postcard. Colorful shapes drift in the upper distance — too far to identify, too regular to be natural.",
            "",
            "Your reflection stands in that field. It mirrors your movements — except when it doesn't. It waved a half-second before you raised your hand. It's ahead of you. It's waiting.",
            "",
            "And the expression — for a moment, it's not yours. Focused. Hard. Like it's already three rooms ahead of you. Then it's your face again.",
            "",
          ];
          if (phase >= 3) {
            lines.push(
              "The reflection flickers. Behind it, the field dims, for a frame, you see lines of code where the flowers should be. Then it stabilizes. But you saw it. The world behind the water is getting thin.",
            );
            lines.push("");
          }
          return { text: lines };
        }
        if (cmd.noun.includes("shard") || cmd.noun.includes("glass")) {
          return {
            text: [
              "A piece of mirrored glass, resting at the pool's edge where the water meets stone. One side reflects: your face, the cave, the light. The other side takes the light and gives nothing back. You can't see yourself in it at all.",
            ],
          };
        }
      }
      if (cmd.verb === "take" && (cmd.noun.includes("shard") || cmd.noun.includes("glass"))) {
        return {
          text: [
            "You pick up the glass shard. It's lighter than it looks, and cold.",
            "",
            "One side reflects: your face, pale, the cave behind you. The other side drinks the light — you can't see yourself in it at all. Only dark looks back.",
          ],
          addItem: "glass_shard",
        };
      }
      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is clearer here. Closer. It sounds like it's coming from the water — or from the other side of it.",
          ],
        };
      }
      return null;
    },
  },
];
