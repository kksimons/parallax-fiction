import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";
import { findItemId } from "$lib/content/items";

const CRAFTED_ITEMS = new Set(["signal_antenna", "resonance_lens", "dreamfire", "voice_catcher"]);

const INTEGRATION_TEXT: Record<string, string[]> = {
  signal_antenna: [
    "You hold the signal antenna out over the basket. But it doesn't fall.",
    "",
    "It hums in your hand, the same frequency as the forge, the same rhythm as the beep. And then the hum moves. Into your wrist. Up your arm. Into the bones of your chest.",
    "",
    "You don't drop the antenna. You become it. The signal is part of you now. You feel it the way you feel your own heartbeat. Directional. Constant.",
    "",
    "And you feel two pulses. Two signals, slightly out of phase. Like two stations broadcasting on the same frequency. The antenna can isolate them. Can pull them apart.",
  ],
  resonance_lens: [
    "You hold the resonance lens over the basket. But your hand won't open.",
    "",
    "The glass catches the light — and then the light catches you. The lens fuses to your grip, and then past your grip, into the way you see. The angles of the world shift.",
    "",
    "You don't drop the lens. You see through it now, always. The hidden text, the real geometry, the things that pretend to be walls. All of it, visible.",
    "",
    "And you see a double image. Two presences where there should be one. Two outlines, slightly misaligned. The lens can separate them.",
  ],
  dreamfire: [
    "You tilt the dreamfire over the basket. The blue flame licks the air.",
    "",
    "But instead of falling, the fire turns inward. It pours into your open palm — cool, impossible, alive — and spreads through your blood like ink through water.",
    "",
    "You don't drop the dreamfire. You carry it behind your eyes.",
    "",
    "And a shape leans in the fire. Two figures fused at the edges. The dreamfire licks the seam between them and it loosens. Not burning — separating.",
  ],
  voice_catcher: [
    "You hold the voice catcher over the basket. The antenna-lens-shell construct trembles — then opens.",
    "",
    "It unfolds like a flower, like a hand, like a circuit completing. The components separate, antenna, lens, shell, and each one sinks into your skin at a different point. Your palm. Your temple. Your sternum.",
    "",
    "You don't drop the voice catcher. You ARE the receiver now. Every frequency, every signal, every voice transmitted into the dark, you hear it. Not as sound. As knowing.",
    "",
    "And you hear a voice that isn't one voice. Two, tangled, trying to speak through the same throat. The catcher can hold one while the other pulls free.",
  ],
};

function balloonRide(symbol: string, itemDropped: string, view: string[]): CommandResult {
  return {
    text: [
      `You drop the ${itemDropped} into the ${symbol} balloon's basket. The burner catches — a throat of blue flame — and the tether pays out slack.`,
      "",
      "The balloon rises. The field drops away beneath you.",
      "",
      ...view,
      "",
      `The balloon settles back to the cliff. The burner dims to a coal. The ${symbol} mark on the envelope fades, its purpose spent.`,
    ],
    mood: "breakthrough",
  };
}

export const CH4_ROOMS: Room[] = [
  {
    id: "4.1",
    part: 3,
    chapter: 4,
    name: "The Balloon Field",
    illustration: undefined,
    audioMood: "breakthrough",
    exits: { south: "3.13" },
    items: [],
    npcs: [],
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("4.1")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part III  ·  Chapter 4: The Balloons",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    description: (state: GameStateData): string => {
      const released = [
        state.flags["4.1_key"] ? "✓" : "○",
        state.flags["4.1_flame"] ? "✓" : "○",
        state.flags["4.1_mirror"] ? "✓" : "○",
        state.flags["4.1_heart"] ? "✓" : "○",
      ];
      let desc =
        "You emerge from the cave onto the cliff top. The wind is thin up here and tastes of stone dust and altitude. The poppy fields drop away below, impossibly far — a red stain bleeding into haze.\n\n";
      desc +=
        "The balloons you saw from the fields are here — fully inflated, burners lit, straining at their tethers with a low taut hum. Four balloons, each bearing a symbol:\n\n";
      if (!state.flags["4.1_key"])
        desc += `[${released[0]}] **Key balloon**. Blue envelope, cold burner. The basket holds a slot shaped like a book.\n`;
      if (!state.flags["4.1_flame"])
        desc += `[${released[1]}] **Flame balloon**. Red and yellow, burner unlit. The basket holds a glass-shaped depression.\n`;
      if (!state.flags["4.1_mirror"])
        desc += `[${released[2]}] **Mirror balloon**. White fabric, pristine. The basket holds a mirror-shaped impression.\n`;
      if (!state.flags["4.1_heart"])
        desc += `[${released[3]}] **Heart balloon**. Green, patched and re-patched. The basket holds a canteen-shaped holder.\n`;
      const count = [
        state.flags["4.1_key"],
        state.flags["4.1_flame"],
        state.flags["4.1_mirror"],
        state.flags["4.1_heart"],
      ].filter(Boolean).length;
      if (count > 0 && count < 4) {
        desc += `\n${count} of 4 balloons have risen. The remaining balloons strain harder.\n`;
      }
      if (count === 4) {
        desc +=
          "\nAll four balloons have risen. They drift above you, four colored shapes against the cyan sky.\n\n";
        desc +=
          'A fifth balloon sits apart from the others. It is larger, darker, older. Its basket is empty. Its burner is cold. A single word is painted on its envelope: **"EVERYTHING."**\n\n';
        desc +=
          'A note, weighted with a stone at its base: *"I couldn\'t get off the ground. I kept looking at my hands. Everything I was holding — I put it down. Then the wind took me."*';
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "drop" || cmd.verb === "put" || cmd.verb === "use" || cmd.verb === "give") {
        const itemId = findItemId(cmd.noun);
        if (!itemId || !state.inventory.includes(itemId)) {
          return {
            text: [
              `You don't have a ${cmd.noun} to drop.`,
              "",
              "Your inventory feels lighter than it was. The balloons are waiting.",
            ],
          };
        }

        if (itemId === "blank_book" && !state.flags["4.1_key"]) {
          return {
            ...balloonRide("key", "blank book", [
              "The balloon lifts you above the field. Below, the poppy fields spread like a red stain. The cave entrance is a dark dot.",
              "",
              "You sit in the basket with the blank book. It's still blank. You don't open it. You don't need to.",
            ]),
            removeItem: "blank_book",
            setFlag: { key: "4.1_key", value: true },
          };
        }
        if (itemId === "flame_vial" && !state.flags["4.1_flame"]) {
          return {
            ...balloonRide("flame", "flame vial", [
              "The balloon rises on a column of warm air. Below, the chasm is a dark wound in the earth. The rope bridge spans it, thin as thread from up here.",
              "",
              "The vial is empty now.",
            ]),
            removeItem: "flame_vial",
            setFlag: { key: "4.1_flame", value: true },
          };
        }
        if (itemId === "mirror" && !state.flags["4.1_mirror"]) {
          return {
            ...balloonRide("mirror", "mirror", [
              "The white balloon rises. Below, the endless hallway is visible from above for the first time.",
            ]),
            removeItem: "mirror",
            setFlag: { key: "4.1_mirror", value: true },
          };
        }
        if (itemId === "canteen" && !state.flags["4.1_heart"]) {
          return {
            ...balloonRide("heart", "canteen", [
              "The green balloon rises slowly. It's old. Patched. Someone repaired this balloon many times.",
              "",
              "Below, the full path of your journey: the Void, the door, the dark passage, the fields, the cave, the chasm, the wizard's chamber.",
              "",
              "The canteen was empty by the time you got here. You drank from it when you needed to. That's what it was for.",
            ]),
            removeItem: "canteen",
            setFlag: { key: "4.1_heart", value: true },
          };
        }
        return {
          text: [
            `You lower the ${cmd.noun} into the basket. The burner flickers, a brief, hopeful ignition, then dies. The item falls back into your hands.`,
            "",
            "A scorch mark in the basket weave. The shape of what should have been here.",
          ],
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("sign")) {
          return {
            text: [
              'A weathered board, bolted to the tether post: **"BALLAST HERE. DROP WEIGHT TO RISE."**',
              "",
              'Below, in smaller text, someone has written: *"Everything from below is heavy. The sky doesn\'t want it."*',
            ],
          };
        }
        if (cmd.noun.includes("key") || cmd.noun.includes("blue")) {
          if (state.flags["4.1_key"]) {
            return {
              text: [
                "The key balloon is gone — a dark shape rising far to the east, shrinking into the cyan. But the memory stays:",
                "",
                "The poppy fields spread below like a red stain. The cave entrance was a dark dot. You sat in the basket with the blank book. It was still blank. You didn't open it.",
              ],
            };
          }
          return {
            text: [
              "The key balloon's basket holds a slot shaped like a book. Rectangular, flat, the size of the blank book from the First Wizard's library.",
            ],
          };
        }
        if (cmd.noun.includes("flame") || cmd.noun.includes("red") || cmd.noun.includes("yellow")) {
          if (state.flags["4.1_flame"]) {
            return {
              text: [
                "The flame balloon is high above now, rising on remembered heat. The memory stays:",
                "",
                "The chasm was a dark wound in the earth. The rope bridge spanned it, thin as thread from above. The vial was empty.",
              ],
            };
          }
          return {
            text: [
              "The flame balloon's basket holds a glass-shaped depression, the exact size of the flame vial from the Second Wizard's reward.",
            ],
          };
        }
        if (cmd.noun.includes("mirror") || cmd.noun.includes("white")) {
          if (state.flags["4.1_mirror"]) {
            return {
              text: [
                "The mirror balloon catches the sun above, scattering light. The memory stays:",
                "",
                "The endless hallway was visible from above for the first time. It was a spiral, not a line.",
              ],
            };
          }
          return {
            text: [
              "The mirror balloon's basket holds a mirror-shaped impression, the Third Wizard's mirror, showing the garden.",
            ],
          };
        }
        if (cmd.noun.includes("heart") || cmd.noun.includes("green")) {
          if (state.flags["4.1_heart"]) {
            return {
              text: [
                "The heart balloon drifts slowest of all, patched and patient. The memory stays:",
                "",
                "The full path of your journey was visible below: the Void, the door, the dark passage, the fields, the cave, the chasm, the wizard's chamber. Every step.",
                "",
                "The canteen was empty by the time you got here. You drank from it when you needed to. That's what it was for.",
              ],
            };
          }
          return {
            text: [
              "The heart balloon's basket holds a canteen-shaped holder, battered, dented, the size of the one from the wishing well.",
            ],
          };
        }
        if (
          cmd.noun.includes("fifth") ||
          cmd.noun.includes("everything") ||
          cmd.noun.includes("dark")
        ) {
          return {
            text: [
              'The fifth balloon sits apart. Larger. Darker. Its envelope bears one word: **"EVERYTHING."** The basket is empty. The burner is cold.',
            ],
          };
        }
        if (
          cmd.noun.includes("note") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("journal") ||
          cmd.noun.includes("mark") ||
          cmd.noun.includes("post") ||
          cmd.noun.includes("tether")
        ) {
          const lines: string[] = [
            "The tether posts are covered in marks, not traveler scratches like the cave. Journal entries, written in a steady hand that grows less steady over time.",
          ];
          lines.push("");
          lines.push("On the key balloon's post, in precise handwriting:");
          lines.push("");
          lines.push(
            "*\"Day 1. I found the cave. Four passages. Four minds, locked in loops. They don't know they're loops yet. I do — and I can't decide if that makes me lucky or just lonelier. I can see the whole pattern from out here.\"*",
          );
          lines.push("");
          lines.push("On the flame balloon's post, slightly less precise:");
          lines.push("");
          lines.push(
            "*\"I told the one in armor that the fire was real. It wasn't. I checked. But the fear was real. I showed him the door and he put more armor on instead. I can't make someone walk through. I can only show them where it is.\"*",
          );
          lines.push("");
          lines.push(
            "On the mirror balloon's post, the handwriting has changed, faster, pressed harder:",
          );
          lines.push("");
          lines.push(
            "*\"She won't stop walking. I stood in the hallway and watched her pass me forty times. She didn't see me. Or she saw me and didn't recognize that I was standing still. Maybe that's the same thing.\"*",
          );
          lines.push("");
          lines.push("On the heart balloon's post, the hand is shaking:");
          lines.push("");
          lines.push(
            "*\"The signal is coming from inside him. I told the Mechanic. I told her to build the receiver. I told her the frequency was real. All true. What I didn't tell her was what it would cost. I didn't know yet. Or I did, and I chose not to think about it until it was too late to think honestly.\"*",
          );
          return { text: lines };
        }
      }
      if (
        cmd.verb === "go" &&
        cmd.direction === "up" &&
        state.flags["4.1_key"] &&
        state.flags["4.1_flame"] &&
        state.flags["4.1_mirror"] &&
        state.flags["4.1_heart"]
      ) {
        return {
          text: [
            'You approach the fifth balloon. Its basket is empty. Its burner is cold. The word "EVERYTHING" stretches across the envelope.',
          ],
          newRoom: "4.2",
        };
      }
      if (
        cmd.verb === "go" &&
        cmd.noun &&
        (cmd.noun.includes("balloon") || cmd.noun.includes("basket"))
      ) {
        return {
          text: [
            "You step toward the nearest balloon's basket. The burner is cold. The envelope sags, half-inflated, waiting.",
            "",
            "The balloon doesn't lift. It isn't ready. It won't carry you — not yet.",
            "",
            'The sign on the tether post reads: **"BALLAST HERE. DROP WEIGHT TO RISE."**',
            "",
            "The balloons don't want passengers. They want offerings.",
          ],
        };
      }
      if (
        (cmd.raw.includes("cut") || cmd.raw.includes("untie")) &&
        cmd.noun &&
        (cmd.noun.includes("tether") ||
          cmd.noun.includes("rope") ||
          cmd.noun.includes("stake") ||
          cmd.noun.includes("line"))
      ) {
        return {
          text: [
            "You pull at the tether. It's iron-thick, braided tight, staked into the bedrock with a spike driven deep.",
            "",
            "The rope doesn't budge. The stake doesn't loosen.",
            "",
            "The balloons don't want to be freed by force. They rise on ballast, not on blades. Drop what you're carrying. That's the only way up.",
          ],
        };
      }
      return null;
    },
  },
  {
    id: "4.2",
    part: 3,
    chapter: 4,
    name: "The Fifth Balloon",
    illustration: undefined,
    audioMood: "emotional",
    exits: { down: "4.1" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const count = state.inventory.length;
      let desc =
        'The fifth balloon sits apart from the others. It is larger, older, its fabric dark and weathered. Its basket is empty. Its burner is cold. A single word is painted on its envelope: **"EVERYTHING."**\n\n';
      desc +=
        'A note, weighted with a stone at its base: *"I couldn\'t get off the ground. I kept looking at my hands. Everything I was holding — I put it down. Then the wind took me."*\n\n';
      if (count === 0) {
        desc +=
          "Your hands are empty. The air is still. The beep, the signal you've heard since the Void, pulses clearly. One beat every three seconds.\n\n";
        desc += "The balloon's burner flickers. Waiting.";
      } else {
        desc += `You are still carrying ${count} item${count === 1 ? "" : "s"}. The balloon strains at its tether but doesn't lift.\n\n`;
        desc +=
          "Each item dropped strips a sound from the world. Each release makes the silence deeper. And in the silence, something waits.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "drop" || cmd.verb === "put" || cmd.verb === "release") {
        const itemId = findItemId(cmd.noun);
        if (itemId && state.inventory.includes(itemId)) {
          const remaining = state.inventory.filter((i) => i !== itemId);
          const isCrafted = CRAFTED_ITEMS.has(itemId);

          if (remaining.length === 0) {
            const integration = isCrafted ? INTEGRATION_TEXT[itemId] : null;
            return {
              text: [
                ...(integration || [
                  "You let go of the last thing in your hands.",
                  "",
                  "Your fingers stay open. The wind threads through them. There is nothing left to close around.",
                ]),
                "",
                ...(integration
                  ? [
                      "In the silence that follows — the silence of carrying nothing at all — the burner catches on its own. No fuel. No offering. Only the absence of weight.",
                    ]
                  : [
                      "The balloon's burner ignites. No fuel. No offering. Only the absence of weight.",
                    ]),
                "",
                "The tether goes slack. The balloon lifts.",
                "",
                "And in that silence — the whole, held silence — you hear something beneath the wind.",
                "",
                "A voice.",
                "",
                "Thin. Human. Filtering up through old speakers, a modem's hiss, a phone line's hum, years of distance:",
                "",
                '*"You\'re almost there."*',
                "",
                "The balloon climbs. The voice stays. The sky opens.",
              ],
              removeItem: itemId,
              newRoom: "4.3",
              ...(isCrafted ? { setFlags: [{ key: `integrated_${itemId}`, value: true }] } : {}),
            };
          }
          if (isCrafted) {
            return {
              text: [
                ...INTEGRATION_TEXT[itemId],
                "",
                `The silence deepens. ${remaining.length} item${remaining.length === 1 ? "" : "s"} remaining.`,
                "",
                "The beep is clearer now. Closer. The silence around it is wider.",
              ],
              removeItem: itemId,
              setFlags: [{ key: `integrated_${itemId}`, value: true }],
            };
          }
          return {
            text: [
              `You let go of the ${cmd.noun}. It falls into the basket and dissolves, weight released.`,
              "",
              `The silence deepens. ${remaining.length} item${remaining.length === 1 ? "" : "s"} remaining.`,
              "",
              "The beep is clearer now. Closer. The silence around it is wider.",
            ],
            removeItem: itemId,
          };
        }
        return {
          text: [
            "You don't have that to drop.",
            "",
            "Your hands hold what they hold. Let go of what you carry.",
          ],
        };
      }
      if (cmd.verb === "inventory") {
        return null;
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("note") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("journal") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("mark")
        ) {
          return {
            text: [
              "The note at the base of the fifth balloon is the latest entry. Beneath it, older marks, the same hand, different days.",
              "",
              '*"I built the trials. I shaped the egg. I carved the cave. I showed them all the door. And then I left."*',
              "",
              '*"I came through here before everyone. I designed the path. I gave them water. I gave them names. I took everything else."*',
              "",
              "*\"That's the part I keep coming back to. I showed them the door and I walked away. I told myself it was their choice. I told myself I couldn't stay for the cost. Both true. Neither kind.\"*",
              "",
              "*\"The balloons were my idea. I thought — if they let go of what they're carrying, they'll rise. I was right. I was always right about what was there to find.\"*",
              "",
              '*"I just never got in the basket myself."*',
              "",
              "The last entry is the one weighted with the stone, the one you already read:",
              "",
              '*"I couldn\'t get off the ground. I kept looking at my hands. Everything I was holding — I put it down. Then the wind took me."*',
            ],
          };
        }
        if (
          cmd.noun.includes("balloon") ||
          cmd.noun.includes("everything") ||
          cmd.noun.includes("envelope")
        ) {
          return {
            text: [
              'The fifth balloon. Dark fabric, weathered by wind and time. The word "EVERYTHING" stretches across the envelope in paint that was once bright.',
              "",
              "The basket is empty. The burner is cold. It has been waiting for someone with empty hands.",
            ],
          };
        }
      }
      if (
        cmd.verb === "wait" ||
        cmd.verb === "pause" ||
        cmd.verb === "rest" ||
        cmd.verb === "sit" ||
        cmd.verb === "stay"
      ) {
        const count = state.inventory.length;
        if (count === 0) {
          return {
            text: [
              "You stand in the fifth balloon's basket with empty hands. The wind moves through your fingers. There is nothing left to hold.",
              "",
              "And in the silence — the total silence of carrying nothing — you hear it clearly for the first time.",
              "",
              "A voice. Human. Filtered through old speakers, through a modem, through a phone line, through years. It hasn't spoken yet. But it's right there, on the other side of the static.",
              "",
              "Waiting for you to let go of the last thing. Which is nothing. Which is everything.",
              "",
              "The burner flickers. Almost ready.",
            ],
          };
        }
        return {
          text: [
            `You stand in the fifth balloon's basket. The wind moves around you. You are still carrying ${count} item${count === 1 ? "" : "s"}.`,
            "",
            "You wait. The silence grows wider. Without the weight of what you've already released, the world is quieter than it has ever been.",
            "",
            "And in the quiet, you hear it more clearly: the beep. Three seconds apart. But underneath it, like a current beneath still water, something else. A voice. Far away. Filtered through speakers and wires and years.",
            "",
            "It hasn't said anything yet. It's waiting for you to stop holding on.",
            "",
            `The balloon's burner flickers. Not yet. ${count} item${count === 1 ? "" : "s"} still anchor you.`,
          ],
        };
      }
      return null;
    },
  },
  {
    id: "4.3",
    part: 3,
    chapter: 4,
    name: "Above the World",
    illustration: undefined,
    audioMood: "emotional",
    exits: { forward: "5.0" },
    items: [],
    npcs: [],
    description: (): string => {
      return "You float above everything. The poppy fields are a red smear. The cave is a dark dot. The chasm is a hairline fracture from here. The four balloons drift below you, their tethers cut, floating free.\n\nThe world below is shaped like an egg.\n\nAhead, in the clouds: a door.";
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("world") ||
          cmd.noun.includes("below") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("pattern") ||
          cmd.noun.includes("egg")
        ) {
          return {
            text: [
              "From above, the geography of the Shifted Land is visible as a single shape: an egg. The Void at the top, the cave at the bottom, the fields in the middle. The path you walked traces the curve of the shell.",
              "",
              "The world below is egg-shaped. Seen whole, from above, the path makes sense.",
            ],
          };
        }
        if (cmd.noun.includes("door")) {
          return {
            text: [
              "A door, floating in the clouds. Simple, wooden, warm light spilling through the crack at its edge.",
              "",
              "It is the door from the very beginning. The locked iron door from the crossroads. But it has changed.",
            ],
          };
        }
        if (
          cmd.noun.includes("self") ||
          cmd.noun.includes("me") ||
          cmd.noun.includes("hand") ||
          cmd.noun.includes("palm") ||
          cmd.noun.includes("body")
        ) {
          return {
            text: [
              "You look at your hands. They are empty.",
              "",
              "They have never been empty before. Since the Void, you were always holding something — a key, a book, a flame, a lens. Weight you chose. Weight you were given.",
              "",
              "The signal antenna is in your bones — you feel the direction of the beep without thinking. The resonance lens is behind your eyes — the hidden text and the true geometry show themselves. The dreamfire burns behind your teeth — illusion catches fire when you speak. The voice catcher hums in your chest — every frequency, every voice, you hear as knowing.",
            ],
          };
        }
        if (
          cmd.noun.includes("balloon") ||
          cmd.noun.includes("four") ||
          cmd.noun.includes("below") ||
          cmd.noun.includes("color")
        ) {
          return {
            text: [
              "Below you, the four balloons drift free. Their tethers are cut, their baskets empty, their burners cold. They climb on what you gave them.",
              "",
              "The blue balloon — the key balloon — is far to the east now, small. The red-and-yellow flame balloon rises on its own remembered heat. The white mirror balloon catches the sun and scatters it. The green heart balloon, patched and patient, drifts slowest of all.",
              "",
              "Each one carried a piece of you upward and set it free. They did what they were made to do.",
              "",
              "They are drifting apart. None of them will land. They will climb until the air thins and the fabric cools and they become four small colors against the dark.",
            ],
          };
        }
      }
      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "up")
      ) {
        return {
          text: [
            "You drift toward the door. But the door recedes, held back, waiting. Not yet. You're not done.",
            "",
            "The balloon descends. Clouds close around you, white, dense, blinding. The silk folds. The burner sighs.",
            "",
            "You're standing on cloud.",
          ],
          newRoom: "5.0",
        };
      }
      if (cmd.raw.includes("breathe") || (cmd.raw.includes("close") && cmd.raw.includes("eye"))) {
        return {
          text: [
            "You close your eyes. You breathe.",
            "",
            "The wind is warm against your face, steady and high. For the first time since the Void, there is no beep. No signal counting down. No voice telling you where to go next.",
            "",
            "Just your own pulse. Slow. Yours.",
            "",
            "You never noticed the silence between the signals before. It was always there. You just couldn't hear it over the noise.",
          ],
        };
      }
      return null;
    },
  },
];
