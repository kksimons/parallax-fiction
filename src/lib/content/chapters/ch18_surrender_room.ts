import { findItemId } from "$lib/content/items";
import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

const ITEM_WORDS: Record<string, string> = {
  flashlight: "SEE",
  canteen: "GIVE",
  flame_vial: "PASS",
  dreamfire: "PASS",
  mirror: "REFLECT",
  light_orb: "SHINE",
  resonant_crystal: "HEAR",
  golden_chalice: "DROP",
  decoder_ring: "KNOW",
  iron_filing: "CUT",
  glass_shard: "BREAK",
  copper_wire: "CONNECT",
  poppy_petal: "DREAM",
  shell_fragment: "CRACK",
  signal_antenna: "LISTEN",
  resonance_lens: "REVEAL",
  voice_catcher: "HEAR",
  conch_shell: "BEGIN",
  blank_book: "WRITE",
  seeds: "PLANT",
  smooth_stone: "STAY",
};

export const CH18_ROOMS: Room[] = [
  {
    id: "18.0",
    part: 5,
    chapter: 18,
    name: "The Surrender Room",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const invCount = state.inventory.length;
      const empty = invCount === 0;
      const doorOpen = state.flags["ch18_door_open"] === true;

      let desc = "A room.\n\n";
      desc +=
        "Just a room. Stone walls. Stone floor. Stone ceiling. No windows. No inscriptions. Nothing carved, nothing written, nothing promised. The room has been stripped bare.\n\n";
      desc += "A wooden door. Old, plain, no visible lock.\n\n";
      desc +=
        "Near the center of the floor, the stone is smooth. Not polished — worn. Kneeling-worn. The kind of smooth that takes years of someone's weight in the same place. Around it, faint rings in the stone where objects rested, were lifted, were set down again. Over and over. By more than one pair of hands.\n\n";

      if (!empty && !doorOpen) {
        desc +=
          "The door has no handle. No hinges. No lock. You push. The wood takes your weight and gives nothing back.\n\n";
        desc += "Your hands are full.";
      } else if (empty && !doorOpen) {
        desc +=
          "Your hands are empty. The room is silent. Even the beep has paused. A breath. A held note.\n\n";
        desc += "On the door, newly visible:\n\n";
        desc += '> **"THE DOOR OPENS FOR NOTHING."**\n';
        desc += '> **"BECOME NOTHING."**';
      } else {
        desc +=
          "The door stands open. Wind pours through — rising wind. The same wind from when you fell. But this time it's not pulling you down.\n\n";
        desc += "It's lifting you up.";
      }

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("18.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part V  ·  Chapter 18: The Surrender Room",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const empty = state.inventory.length === 0;
      const doorOpen = state.flags["ch18_door_open"] === true;

      if (cmd.verb === "drop" || cmd.verb === "discard") {
        const itemId = findItemId(cmd.noun);
        if (!itemId || !state.inventory.includes(itemId)) {
          const nounText = cmd.noun || "that";
          return {
            text: [
              `You don't have ${nounText}.`,
              "",
              state.inventory.length > 0
                ? `You carry: ${state.inventory.join(", ")}.`
                : "Your hands are empty.",
            ],
          };
        }

        const word = ITEM_WORDS[itemId] ?? "LET GO";
        const wordList = (state.flags["ch18_words"] as string) ?? "";
        const updatedWords = wordList ? `${wordList} · ${word}` : word;
        const remaining = state.inventory.filter((id) => id !== itemId);

        const itemDescriptions: Record<string, string[]> = {
          flashlight: [
            "You set down the flashlight. The beam pours outward one last time — and doesn't come back. Only the shape of what it lit remains.",
            "",
            "> **SEE**",
          ],
          canteen: [
            "You set down the canteen. The water inside goes still, then clear, then gone. The metal holds a word:",
            "",
            "> **GIVE**",
          ],
          conch_shell: [
            "You set down the conch shell. It hums, Kalessin's beginning-note, and resolves into a word:",
            "",
            "> **BEGIN**",
            "",
            "The first sound. The first name.",
          ],
          golden_chalice: [
            "The golden chalice. It goes before you finish setting it down — the easiest surrender of the journey.",
            "",
            "> **DROP**",
          ],
          smooth_stone: [
            "You set down the smooth river stone. It doesn't shimmer or glow like the others.",
            "",
            "> **STAY**",
            "",
            "The stone settles. It stays.",
          ],
          mirror: [
            "You set down the mirror. The glass holds your face for one more breath — then lets it go. The surface goes blank. Not dark. Finished.",
            "",
            "> **REFLECT**",
          ],
          decoder_ring: [
            "You set down the decoder ring. The symbols on the band align one last time — every inscription you ever read, answered at once — then go still.",
            "",
            "> **KNOW**",
          ],
          resonant_crystal: [
            "You set down the resonant crystal. The hum doesn't fade. It sharpens to a single tone — the same three-second pulse — then resolves, clean, into a word.",
            "",
            "> **HEAR**",
          ],
          poppy_petal: [
            "You set down the poppy petal. It drifts — slower than it should, spinning once — and the sweetness goes out of it. What remains is the shape of a word.",
            "",
            "> **DREAM**",
          ],
          blank_book: [
            "You set down the blank book. The pages riffle once, as if breathing, then go flat. The cover held nothing for the whole journey. Now it holds one word.",
            "",
            "> **WRITE**",
          ],
          seeds: [
            "You set down the seeds. They don't scatter. They gather — close, closer — and for a moment you can feel the weight of what they'd become. Then that weight is a word.",
            "",
            "> **PLANT**",
          ],
          glass_shard: [
            "You set down the glass shard. The edges soften. The fracture-line through the middle runs clear, then seals. What's left is smooth, and holds a word.",
            "",
            "> **BREAK**",
          ],
          signal_antenna: [
            "You set down the signal antenna. The metal goes quiet — not dead, but finished receiving. The last pulse it catches is its own.",
            "",
            "> **LISTEN**",
          ],
          light_orb: [
            "You set down the light orb. The glow pulls inward — tighter, brighter — until the surface can't hold it. The last thing it does is name itself.",
            "",
            "> **SHINE**",
          ],
          flame_vial: [
            "You set down the flame vial. The fire doesn't die — it lifts, detaches, drifts free of the glass. A small, impossible warmth, uncontained.",
            "",
            "> **PASS**",
          ],
          dreamfire: [
            "You set down the dreamfire. The illusion-flame catches one last look — then burns away, leaving only the shape of what it consumed.",
            "",
            "> **PASS**",
          ],
          iron_filing: [
            "You set down the iron filing. The curled shaving aligns — edge-on, sharp, catching light along a line too fine to see.",
            "",
            "> **CUT**",
          ],
          copper_wire: [
            "You set down the copper wire. It unspools — reaching, finding the next length, and the next, until the whole coil is one circuit.",
            "",
            "> **CONNECT**",
          ],
          shell_fragment: [
            "You set down the shell fragment. The fracture-line runs through it, clean and bright — the place where something whole became something open.",
            "",
            "> **CRACK**",
          ],
          voice_catcher: [
            "You set down the voice catcher. The last frequency it holds plays once — your own breath, caught and given back — then goes silent.",
            "",
            "> **HEAR**",
          ],
          resonance_lens: [
            "You set down the resonance lens. The glass clears one last time — showing everything behind it sharply, then going opaque.",
            "",
            "> **REVEAL**",
          ],
        };

        const specificText = itemDescriptions[itemId];
        const genericText = [
          `You set down the ${itemId.replace(/_/g, " ")}. It leaves your hands lighter. The object thins, brightens, becomes letters:`,
          "",
          `> **${word}**`,
        ];

        const lines = specificText ?? genericText;

        if (remaining.length === 0) {
          lines.push("");
          lines.push("Your hands are empty.");
          lines.push("");
          lines.push("Not empty like missing. Empty like open.");
          lines.push("");
          lines.push(
            "The words hang where the objects were — the objects gone, the words staying, the air holding them where your hands used to be:",
          );
          lines.push("");
          lines.push(`> **${updatedWords.split(" · ").join("  ·  ")}**`);
          lines.push("");
          lines.push(
            "The room goes silent. Not dead-silent — listening-silent. The beep holds its breath.",
          );
          lines.push("");
          lines.push("And on the door, words surface in the wood:");
          lines.push("");
          lines.push('> **"THE DOOR OPENS FOR NOTHING. BECOME NOTHING."**');
        } else {
          lines.push("");
          lines.push(
            `The word joins the others. ${remaining.length} ${remaining.length === 1 ? "item remains" : "items remain"} in your hands.`,
          );
        }

        return {
          text: lines,
          removeItem: itemId,
          setFlag: { key: "ch18_words", value: updatedWords },
        };
      }

      if (
        !empty &&
        !doorOpen &&
        (cmd.verb === "use" ||
          cmd.raw.includes("open") ||
          cmd.raw.includes("push") ||
          cmd.raw.includes("pull") ||
          cmd.raw.includes("enter"))
      ) {
        return {
          text: [
            "You push the door. It doesn't move.",
            "",
            "Not locked. Not stuck. Just... closed. The way a hand closes around something it's holding.",
            "",
            `Your hands are full.`,
          ],
        };
      }

      if (
        empty &&
        !doorOpen &&
        (cmd.verb === "use" ||
          cmd.raw.includes("open") ||
          cmd.raw.includes("push") ||
          cmd.raw.includes("enter"))
      ) {
        return {
          text: [
            "You place your empty hand on the door.",
            "",
            "It opens.",
            "",
            "The way a hand opens when there's nothing left to hold.",
            "",
            "Warm wind. Rising wind. The same wind from the Void — but this time it lifts.",
          ],
          setFlag: { key: "ch18_door_open", value: true },
          audioCue: "stone_grind",
        };
      }

      if (
        doorOpen &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" ||
          cmd.direction === "through" ||
          cmd.direction === "north" ||
          cmd.direction === "out")
      ) {
        return {
          text: ["You step through the door. Into the wind. Into the white."],
          newRoom: "19.0",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("door") || cmd.noun.includes("wood")) {
          return {
            text: [
              "A plain wooden door. Old. No visible lock. No hinges. No handle.",
              "",
              empty ? "Your hands are empty." : "You're still carrying things.",
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("ceiling")
        ) {
          return {
            text: [
              "Bare stone. No inscriptions. No carvings.",
              "",
              "Near the center, the floor is smooth — kneeling-smooth, the kind that takes years. Around it, faint rings where objects were set down and picked up. Set down and picked up. By more than one pair of hands.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        if (empty) {
          return {
            text: [
              "Silence. Even the beep has paused — not dying, not gone, but waiting. Holding its breath.",
            ],
          };
        }
        return {
          text: [
            "The beep is muffled here. Each item you carry adds weight, adds noise, adds interference. The signal can't get through while you're holding on.",
          ],
        };
      }

      if (cmd.verb === "wait") {
        return {
          text: [
            "You lower yourself to the smooth stone. The groove fits — the same depth, the same width, worn by years of someone's weight. Your knees settle where theirs settled.",
            "",
            empty
              ? "The door doesn't move. But the room holds you differently now."
              : "Your hands are still full.",
          ],
        };
      }

      return null;
    },
  },
];
