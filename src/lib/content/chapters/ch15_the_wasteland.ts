import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

interface StoneInfo {
  name: string;
  gap: string;
  offers: string;
  examine: string;
}

interface GapInfo {
  name: string;
  flag: string;
  secondFlag: string;
  stone: string;
  needs: string;
  examine: string;
  memory: string;
  secondWear: string;
}

const STONES: Record<string, StoneInfo> = {
  sky: {
    name: "sky-stone",
    gap: "window",
    offers: "height, light, a view from above",
    examine: "A stone that remembers height. Light. A view from above.",
  },
  step: {
    name: "step-stone",
    gap: "doorway",
    offers: "footfall, weight passing over it, again and again",
    examine: "A stone worn by footfall. By weight passing over it, again and again.",
  },
  ember: {
    name: "ember-stone",
    gap: "hearth",
    offers: "heat, the black of sustained fire",
    examine: "A stone that remembers heat. The black of sustained fire on one side.",
  },
  meeting: {
    name: "meeting-stone",
    gap: "corner",
    offers: "a corner, where two walls meet, where two directions become one",
    examine:
      "A corner stone. Shaped where two walls meet — where two directions become one structure.",
  },
};

const GAPS: Record<string, GapInfo> = {
  window: {
    name: "window gap",
    flag: "ch15_window_done",
    secondFlag: "ch15_window_second",
    secondWear:
      "You examine the filled window gap again. The sky-stone sits flush. But the mortar around it — you see it now — is not the original. Someone re-pointed these joints. Careful work. The old mortar crumbled and someone pressed new mortar in, matching the color, hiding the repair.",
    stone: "sky",
    needs: "brightness, views, sky",
    examine:
      "A gap high in the wall, shaped for light. The stone around it is lighter — sun-bleached — where something filtered through for years. This gap remembers brightness, views, sky.",
    memory:
      "The stone settles into the window gap. Light floods through — and with it, a memory: looking out through this opening at something vast. A sky full of color. A fall. The beginning. Someone stood here, at the start, and looked out at what they were about to build.",
  },
  doorway: {
    name: "doorway",
    flag: "ch15_door_done",
    secondFlag: "ch15_doorway_second",
    secondWear:
      "The step-stone in the doorway. Set properly. But the threshold beneath it — you almost missed it — has been replaced. The old one cracked, and someone fitted a new threshold, stained to match the age of the surrounding stone. Invisible unless you look twice.",
    stone: "step",
    needs: "footsteps, the rhythm of arriving and leaving",
    examine:
      "A gap at floor level, wide, flat-bottomed. The threshold stone is worn smooth — a path of entry and exit, of arriving and leaving. This gap remembers footsteps.",
    memory:
      "The stone settles into the doorway. The threshold is whole again. A memory: feet crossing this threshold. Entering and leaving. The rhythm of a life lived inside these walls. Someone was here every day, walking in and out, carrying things, building things.",
  },
  hearth: {
    name: "hearth gap",
    flag: "ch15_hearth_done",
    secondFlag: "ch15_hearth_second",
    secondWear:
      "The ember-stone in the hearth. Warm to the touch — or you imagine it. Beneath the soot, your fingers find sweep-marks. Layered. Old. Someone swept this hearth clean, again and again, long after the builder left. The soot came back each time. They swept anyway.",
    stone: "ember",
    needs: "fire, heat, the center of a room",
    examine:
      "A gap darkened by soot, in the wall's center. The stone around it is warm to the touch — or remembers being warm. This gap remembers fire, heat, the center of a room.",
    memory:
      "The stone settles into the hearth gap. Warmth — or the memory of warmth — pulses from the wall. A memory: a fire here, in the center. Hands working late. The smell of solder, of heated metal, of creation in progress. Someone built things here, by firelight, with steady hands.",
  },
  corner: {
    name: "corner gap",
    flag: "ch15_corner_done",
    secondFlag: "ch15_corner_second",
    secondWear:
      "The meeting-stone in the corner. You look closer. Hidden in the joint where two walls meet: a steel brace. Rusted. Bolted into both walls. Someone installed structural support — bracing the corner against collapse. The most important joint in the structure, and someone reinforced it without telling anyone.\n\nAnd on the brace — scratched into the rust with something sharp, the way you scratch when you want to leave proof you were here — two marks:\n\n> **D.**\n\nThe same initial as the hands in the sunken temple. The same person who braced the structure underwater braced it here too — quietly, in the joint where no one looks. Holding up what was built, long after the builder stopped looking back.",
    stone: "meeting",
    needs: "joining, the lock where two directions become one",
    examine:
      "A gap where two walls meet. L-shaped, structural, load-bearing. The keystone position — where two directions lock into one. This gap remembers joining.",
    memory:
      "The L-shaped stone locks into the corner. Two walls become one structure. A memory: two people meeting at this junction. One tall, one shorter. Voices overlapping, arguing, laughing, planning. A partnership. The structure was built by two — and the corner remembers both.",
  },
};

function matchStone(noun: string): string | null {
  if (noun.includes("sky")) return "sky";
  if (noun.includes("step")) return "step";
  if (noun.includes("ember")) return "ember";
  if (noun.includes("meeting")) return "meeting";
  return null;
}

function matchGap(noun: string): string | null {
  if (noun.includes("window")) return "window";
  if (noun.includes("door")) return "doorway";
  if (noun.includes("hearth")) return "hearth";
  if (noun.includes("fire")) return "hearth";
  if (noun.includes("corner")) return "corner";
  return null;
}

function remainingStones(state: GameStateData): string[] {
  return (["sky", "step", "ember", "meeting"] as const)
    .filter((k) => state.flags[GAPS[STONES[k].gap].flag] !== true)
    .map((k) => STONES[k].name);
}

export const CH15_ROOMS: Room[] = [
  {
    id: "15.0",
    part: 5,
    chapter: 15,
    name: "The Wasteland",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const correct = (state.flags["ch15_correct"] as number) ?? 0;

      if (correct >= 4) {
        let d = "The wall stands. Four stones in four gaps, each where it belongs.\n\n";
        d +=
          'The inscription on the wall, newly legible where the stones have closed the gaps: "I took everything apart to understand it. I understood it. I couldn\'t put it back together."\n\n';
        d += "But you could. And you did.\n\n";
        d +=
          "The wasteland stretches in every direction, gray, quiet — but less empty than before. The beep, faint but steady, no longer drains away.\n\n";
        d += "Further in: the bench. It waits.";
        return d;
      }

      let desc = "Ruins.\n\n";
      desc +=
        "Not violently broken — DISMANTLED. Stone walls knocked down, each block set neatly beside the next. Bridges collapsed, but the supports were unscrewed, not smashed. Gardens uprooted, the roots cleanly severed. Everything taken apart methodically. Carefully. Screw by screw. Stone by stone. As if someone needed to know how each piece met the next.\n\n";
      desc +=
        "The wasteland stretches in every direction, gray, quiet, empty. No wind. No birds. No threat. Just the silence and the pieces, each one laid beside the hole it came from.\n\n";
      desc += "The beep is fading here. Weak. Distant. The wasteland drains it.\n\n";

      const left = remainingStones(state);
      desc +=
        "The nearest wall is half-standing, dismantled — four gaps wait in it. Among the rubble at its base: ";
      if (left.length === 1) {
        desc += left[0] + ".\n\n";
      } else if (left.length > 0) {
        const descs: string[] = [];
        if (state.flags["ch15_window_done"] !== true)
          descs.push("a sky-stone, smooth, faintly blue-gray");
        if (state.flags["ch15_door_done"] !== true) descs.push("a step-stone, flat, worn on top");
        if (state.flags["ch15_hearth_done"] !== true)
          descs.push("an ember-stone, dark, soot-stained");
        if (state.flags["ch15_corner_done"] !== true)
          descs.push("a meeting-stone, L-shaped, fitted for a corner");
        desc += descs.join("; ") + ".\n\n";
      } else {
        desc += "loose stone, none of it waiting.\n\n";
      }

      if (left.length > 0) {
        desc +=
          "Each stone remembers something. Each gap is missing its something. Stay with either long enough and they'll tell you which is which.\n\n";
      } else {
        desc += "Each stone remembers something. Each gap needs something specific.\n\n";
      }

      desc += "Further in: a structure still standing, small, low, a bench shape.\n\n";
      desc += "Scattered in the debris: SEEDS. Small, dry, dormant. Waiting.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("15.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part V  ·  Chapter 15: The Wasteland",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const correct = (state.flags["ch15_correct"] as number) ?? 0;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        const stoneKey = matchStone(cmd.noun);
        if (stoneKey) {
          const stone = STONES[stoneKey];
          if (state.flags[GAPS[stone.gap].flag] === true) {
            return {
              text: [
                `The ${stone.name} is locked into the ${GAPS[stone.gap].name}. It has found its place. The memory it carried has been returned to the wall.`,
              ],
            };
          }
          return { text: [stone.examine] };
        }

        const gapKey = matchGap(cmd.noun);
        if (gapKey) {
          const gap = GAPS[gapKey];
          if (state.flags[gap.flag] === true) {
            if (state.flags[gap.secondFlag] !== true) {
              return {
                text: [gap.secondWear],
                setFlag: { key: gap.secondFlag, value: true },
              };
            }
            return {
              text: [
                `The ${gap.name} is filled. The ${STONES[gap.stone].name} sits flush against the wall, locked in place. The gap no longer aches for what it lost.`,
              ],
            };
          }
          return { text: [gap.examine] };
        }

        if (
          cmd.noun.includes("rubble") ||
          cmd.noun.includes("ruin") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("block") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("wreck") ||
          cmd.noun.includes("gap") ||
          cmd.noun.includes("carving") ||
          cmd.noun.includes("marks") ||
          cmd.noun.includes("groove") ||
          cmd.noun.includes("maintainer")
        ) {
          if (
            (cmd.noun.includes("wall") ||
              cmd.noun.includes("carving") ||
              cmd.noun.includes("marks") ||
              cmd.noun.includes("groove") ||
              cmd.noun.includes("maintainer")) &&
            state.flags["ch15_maintainer_revealed"] !== true &&
            state.flags["ch15_window_second"] === true &&
            state.flags["ch15_doorway_second"] === true &&
            state.flags["ch15_hearth_second"] === true &&
            state.flags["ch15_corner_second"] === true
          ) {
            return {
              text: [
                "The wall stands. Rebuilt. But you see it differently now.",
                "",
                "The figure took everything apart and couldn't put it back. But before the taking-apart — between the building and the breaking — someone was here. Re-pointing mortar. Replacing thresholds. Sweeping soot. Bracing the corner against collapse.",
                "",
                "And it was dismantled anyway.",
              ],
              setFlag: { key: "ch15_maintainer_revealed", value: true },
            };
          }
          const lines: string[] = [
            "The ruins are meticulous. Each wall dismantled block by block, each screw removed and placed beside its hole. No rage in this. No violence. Just the relentless curiosity of someone who had to know how everything fit together.",
            "",
          ];

          if (correct >= 4) {
            lines.push(
              "The nearest wall stands whole. Four stones in four gaps, each in its rightful place.",
            );
            lines.push("");
            lines.push(
              'The inscription, newly legible: "I took everything apart to understand it. I understood it. I couldn\'t put it back together."',
            );
            lines.push("");
            lines.push("But you could. And you did.");
          } else {
            lines.push(
              'On a stone block, faint writing, incomplete: "I took everything apart to understand it. I understood it." The rest has worn away — or was never finished.',
            );
            lines.push("");
            lines.push("The nearest wall has four gaps, each shaped for a different purpose:");
            lines.push("  • the WINDOW gap — high, shaped for light");
            lines.push("  • the DOORWAY gap — at floor level, worn by entry");
            lines.push("  • the HEARTH gap — darkened by soot, in the center");
            lines.push("  • the CORNER gap — where two walls meet");
            lines.push("");
            const left = remainingStones(state);
            if (left.length > 0) {
              lines.push(`In the rubble: ${left.join(", ")}.`);
              lines.push("");
              lines.push(
                "Each gap holds its purpose in its shape. Each stone carries something of its own. Somewhere between them is the match.",
              );
            }
          }

          const playerMessage = state.flags["ch11_player_message"] as string | undefined;
          if (playerMessage) {
            lines.push(
              "",
              `And there — half-buried in the rubble, a shard of crystal that doesn't belong here — your own handwriting, scratched into it: "${playerMessage}" It traveled further than you did. Through the geode, through the water, through the ice, into the wreckage. The caves kept their promise. Your voice is still reaching forward.`,
            );
          }
          return { text: lines };
        }
        if (cmd.noun.includes("seed")) {
          return {
            text: [
              "Small, dry seeds scattered in the rubble. Dormant — not dead. They've been waiting in the wreckage for someone to plant them. Someone to remember what they're for.",
            ],
          };
        }
        if (
          cmd.noun.includes("bench") ||
          cmd.noun.includes("structure") ||
          cmd.noun.includes("memorial")
        ) {
          return {
            text: [
              "Ahead: a small stone bench. The only intact structure in the wasteland. Carved from a single block of smooth river stone, its edges rounded by weather and long use. It sits at the center of the ruins, surrounded by dismantled walls and scattered blocks. Someone left it standing on purpose.",
              "",
              "At the base: a smooth river stone, worn round by water and time.",
              "",
              "",
            ],
          };
        }
      }

      if (cmd.verb === "take" && cmd.noun.includes("seed")) {
        return {
          text: [
            "You pick up a handful of seeds. Small, hard, warm in your palm. They've been sitting in the rubble through seasons of dust, but they're not dead.",
          ],
          addItem: "seeds",
          audioCue: "chime",
        };
      }

      if (cmd.verb === "take" && (cmd.noun.includes("smooth") || cmd.noun.includes("river"))) {
        return {
          text: [
            "You scan the rubble. Nothing catches your eye — not yet.",
            "",
            "The only intact stone lies further in, at the bench.",
          ],
        };
      }

      if ((cmd.verb === "use" || cmd.verb === "drop") && matchStone(cmd.noun)) {
        const stoneKey = matchStone(cmd.noun)!;
        const stone = STONES[stoneKey];
        const gapKey = matchGap(cmd.noun2 || "");

        if (state.flags[GAPS[stone.gap].flag] === true) {
          return {
            text: [
              `The ${stone.name} has already found its place. It is locked in the ${GAPS[stone.gap].name}.`,
            ],
          };
        }

        if (!gapKey) {
          return {
            text: [
              `You lift the ${stone.name} from the rubble. But where will you place it? The wall has four gaps: window, doorway, hearth, corner.`,
              "",
              "Try: PLACE " + stone.name + " IN window.",
            ],
          };
        }

        const gap = GAPS[gapKey];

        if (state.flags[gap.flag] === true) {
          return {
            text: [
              `The ${gap.name} is already filled. The ${STONES[gap.stone].name} is locked in place there.`,
            ],
          };
        }

        if (stone.gap === gapKey) {
          const newCorrect = correct + 1;
          const lines: string[] = [gap.memory, ""];

          if (newCorrect >= 4) {
            lines.push("The wall stands. Four stones in four gaps, each where it belongs.");
            lines.push("");
            lines.push(
              'The inscription on the wall, newly legible where the stones have closed the gaps: "I took everything apart to understand it. I understood it. I couldn\'t put it back together."',
            );
            lines.push("");
            lines.push("But you could. And you did.");
            lines.push("");
            lines.push(
              "The last gap fills. The wall feels different now — complete, somehow. But complete isn't the same as finished. Something is still waiting under the surface.",
            );
          } else {
            const remaining = 4 - newCorrect;
            lines.push(
              `${remaining} ${remaining === 1 ? "gap" : "gaps"} remain. Each one waits for the stone that remembers it.`,
            );
          }

          return {
            text: lines,
            setFlags: [
              { key: gap.flag, value: true },
              { key: "ch15_correct", value: newCorrect },
            ],
            audioCue: newCorrect >= 4 ? "chime" : undefined,
          };
        }

        return {
          text: [
            `You place the ${stone.name} in the ${gap.name}. It sits for a moment — then slides free. The gap remembers ${gap.needs}. This stone carries ${stone.offers}. They don't match.`,
          ],
        };
      }

      if (
        (cmd.verb === "use" || cmd.verb === "drop") &&
        (cmd.noun.includes("stone") || cmd.noun.includes("block"))
      ) {
        return {
          text: [
            "You set the stone down in the rubble. It settles among the others — loose, unmatched.",
            "Four stones, and only four. Each cut for one home:",
            "  sky-stone, step-stone, ember-stone, meeting-stone.",
            "",
            "The wall knows what it's missing. So does each stone, if you look.",
          ],
        };
      }

      if (
        state.inventory.includes("seeds") &&
        (cmd.verb === "use" || cmd.verb === "plant") &&
        cmd.noun.includes("seed")
      ) {
        if (state.flags["ch15_sat"] === true) {
          return {
            text: [
              "You press the dry seeds into the rubble. Nothing. They crumble to dust. These have been dormant too long. Dead long before you found them.",
              "",
              "The seeds crumble. The ground has nothing for them.",
            ],
          };
        }
        return {
          text: [
            "You press a seed into the cracked earth between the stones.",
            "",
            "Nothing happens. Not immediately. But the ground accepts it, the dry soil closing around the seed like a hand.",
            "",
            "You plant another. And another. The wasteland receives them. Silent. Still. Ready.",
          ],
          setFlag: { key: "ch15_planted", value: true },
          removeItem: "seeds",
        };
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is almost gone here. Faint. Thin. The wasteland absorbs it. For the first time since the Void, the signal feels fragile — not steady, not persistent, but barely surviving.",
            "",
            "You strain to hear it. There. A single pulse. Faint as the last pulse before a machine goes quiet.",
          ],
        };
      }

      if (cmd.verb === "wait") {
        return {
          text: [
            "You settle onto a crumbled wall. The stone is dead beneath you — no warmth, no give. Nothing changes here. Nothing grows.",
            "",
            "The wasteland is patient. It can outwait you.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "center")
      ) {
        return {
          text: [
            "You walk through the ruins toward the bench. The rubble parts around you, not blocking your path, just... present. Witnessing.",
          ],
          newRoom: "15.1",
        };
      }

      return null;
    },
  },
  {
    id: "15.1",
    part: 5,
    chapter: 15,
    name: "The Memorial",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const sat = state.flags["ch15_sat"] === true;
      const grew = state.flags["ch15_grew"] === true;
      let desc =
        "The center of the wasteland. A small stone bench, the only intact structure in the ruins. Simple. Low. Old.\n\n";

      desc += "An inscription on the bench:\n\n";
      desc += '> **"I took everything apart to understand it."**\n';
      desc += '> **"I understood it."**\n';
      desc += '> **"I couldn\'t put it back together."**\n';
      desc += '> **"Understanding isn\'t the same as keeping."**\n';
      desc += "\n\n";

      if (sat && grew) {
        desc +=
          "A green shoot grows at the base of the bench. Others have followed: tiny green threads pushing through the gray stone. The wasteland is waking up.\n\n";
        desc += "The beep has returned. Faint. Gentle. Like it's waking up too.\n\n";
        desc += "North: a structure rises against the gray sky. Thin. Tall. An antenna. A tower.";
      } else if (sat) {
        const cracked = state.flags["ch15_cracked"] === true;
        if (cracked) {
          desc +=
            "The smooth stone sits split on the bench. Inside: viable seeds, dark and dense with moisture. The rubble-seeds you planted are dust. These are not.\n\n";
          desc += "The north is closed. The wasteland waits for what survives.";
        } else {
          desc +=
            "You sat. The silence came. The beep stopped. Nothing grows — the seeds in the rubble are dormant, dead long before you found them.\n\n";
          desc += "The smooth stone rests warm in your palm. The north is closed.";
        }
      } else {
        desc += "The bench hasn't moved. It's the one thing here that was never taken apart.\n\n";
        desc += "Near the center, the bench.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const sat = state.flags["ch15_sat"] === true;
      const grew = state.flags["ch15_grew"] === true;
      const cracked = state.flags["ch15_cracked"] === true;

      if (
        cmd.verb === "look" &&
        cmd.noun &&
        (cmd.noun.includes("smooth") ||
          cmd.noun.includes("foundation") ||
          cmd.noun.includes("river") ||
          (cmd.noun.includes("stone") && state.inventory.includes("smooth_stone")) ||
          (cracked &&
            (cmd.noun.includes("stone") || cmd.noun.includes("seed") || cmd.noun.includes("pod"))))
      ) {
        if (cracked) {
          return {
            text: [
              "The foundation stone is split open. Inside: viable seeds, dark and dense, heavy with moisture. The dry rubble-seeds crumbled. These did not.",
              "",
              "They are waiting for soil — for the cracks between rebuilt stones.",
            ],
          };
        }
        if (sat && !grew) {
          return {
            text: [
              "The smooth stone, warm in your palm. You turn it.",
              "",
              "And you see — hairline fractures. A seam. This stone isn't solid. It's been cracked once already, and sealed. Something is inside.",
              "",
              "The foundation stone. The one thing the figure never dismantled. The piece everything was built around.",
              "",
              "It's not a stone. It's a vessel.",
            ],
          };
        }
        return {
          text: [
            "The smooth river stone, warm in your palm. Heavier than it looks. The foundation piece — the one thing in the wasteland that was never taken apart.",
          ],
        };
      }

      if (cmd.verb === "take" && (cmd.noun.includes("smooth") || cmd.noun.includes("river"))) {
        if (cracked) {
          return {
            text: [
              "The smooth stone is split open. Its hollow halves rest where the viable seeds were. There is nothing left to take.",
            ],
          };
        }
        return {
          text: [
            "You lift the smooth river stone from the bench's base. It fits your palm, warm, solid, heavier than it looks.",
          ],
          addItem: "smooth_stone",
          audioCue: "chime",
        };
      }

      if (!sat && cmd.verb === "crack") {
        return {
          text: [
            "The stone feels distant from here. Unheld.",
          ],
        };
      }

      if (
        sat &&
        !grew &&
        cracked &&
        cmd.verb === "crack" &&
        (cmd.noun.includes("stone") ||
          cmd.noun.includes("smooth") ||
          cmd.noun.includes("foundation") ||
          cmd.noun.includes("rock"))
      ) {
        return {
          text: [
            "The foundation stone is already split. The viable seeds sit dark inside, waiting.",
          ],
          audioCue: "stone_grind",
        };
      }

      if (
        sat &&
        !grew &&
        !cracked &&
        cmd.verb === "crack" &&
        (cmd.noun.includes("stone") ||
          cmd.noun.includes("smooth") ||
          cmd.noun.includes("foundation") ||
          cmd.noun.includes("rock"))
      ) {
        return {
          text: [
            "You bring the smooth stone down against the rebuilt wall.",
            "",
            "It splits — clean, along a seam that was always there.",
            "",
            "Inside: seeds. Not the dry, dormant things you scraped from the rubble. These are dark. Dense. Heavy with moisture. The kernel of each one is alive under its shell.",
            "",
            "The foundation was never a foundation. It was a seed-pod — the one thing the figure couldn't bring themselves to take apart.",
          ],
          setFlags: [
            { key: "ch15_cracked", value: true },
            { key: "ch15_viable_seeds", value: true },
          ],
          removeItem: "smooth_stone",
          audioCue: "stone_grind",
        };
      }

      if (
        state.inventory.includes("seeds") &&
        !cracked &&
        (cmd.verb === "use" || cmd.verb === "plant") &&
        (cmd.noun.includes("seed") || cmd.noun.includes("rubble"))
      ) {
        return {
          text: [
            "You press them into the earth. They crumble. Whatever grew here once, these fragments won't grow again.",
          ],
        };
      }

      if (
        !grew &&
        cracked &&
        state.flags["ch15_viable_seeds"] === true &&
        cmd.verb === "use" &&
        cmd.noun.includes("seed")
      ) {
        return {
          text: [
            "You press the viable seeds into the cracks between the rebuilt stones. Into the joints someone braced. Into the mortar someone re-pointed. Into the hearth someone swept.",
            "",
            "And this time — they take.",
            "",
            "Green. Unbelievable green against the grey. Pushing through stone. Through mortar. Through the rusted steel brace in the corner, roots splitting the rust as they go. You can almost hear them — a faint sound like mortar giving, like a held breath releasing. They find the old foundations and grip.",
          ],
          setFlags: [
            { key: "ch15_grew", value: true },
            { key: "ch15_viable_seeds", value: false },
          ],
          audioCue: "chime",
        };
      }

      if (sat && !grew && !cracked && cmd.verb === "crack") {
        if (state.inventory.includes("smooth_stone")) {
          return {
            text: [
              "Crack what? The wall is rebuilt — leave it standing. But the smooth stone in your palm... you could break that.",
            ],
          };
        }
        return {
          text: [
            "Crack what? Your hands are empty. The smooth river stone rests at the base of the bench — warm, you think, even from here.",
            "",
            "You haven't picked it up yet.",
          ],
        };
      }

      if (cmd.verb === "wait") {
        if (!sat) {
          const correct = (state.flags["ch15_correct"] as number) ?? 0;

          if (correct < 4) {
            return {
              text: [
                "You sit on the bench. The silence comes. But it feels incomplete — as if something in the ruins is still unfinished. The wall behind you has gaps. Memories not yet returned to their places.",
                "",
                "The wasteland waits for you to rebuild before it can rest.",
              ],
            };
          }

          const hasStone = state.inventory.includes("smooth_stone");
          const planted = state.flags["ch15_planted"] === true;
          const sitText: string[] = [
            "The silence comes. The beep stops. For the first time since the Void, you hear nothing. No pulse. No signal. Just the wind across the ruins and the settling of stone against stone.",
            "",
          ];
          if (hasStone) {
            sitText.push(
              "The smooth stone sits warm in your palm. The foundation. The piece everything was built around.",
            );
            sitText.push("");
          }
          if (planted) {
            sitText.push(
              "Nothing grows. The seeds you planted in the rubble have been dormant too long. The silence holds. The wind settles. The wasteland waits.",
            );
          } else {
            sitText.push(
              "Nothing grows. The earth between the rebuilt stones is bare — you haven't planted anything. The silence holds. The wind settles. The wasteland waits.",
            );
          }
          sitText.push("");
          if (hasStone) {
            sitText.push(
              "But the smooth stone is warm. And you've been holding it without really looking at it.",
            );
          } else {
            sitText.push(
              "But the smooth river stone rests at the base of the bench — warm, you think, even from here. You haven't picked it up.",
            );
          }
          return {
            text: sitText,
            setFlags: [{ key: "ch15_sat", value: true }],
          };
        }
        if (grew) {
          return {
            text: [
              "You sit again. The silence isn't as absolute this time, the beep pulses faintly, and the green shoots rustle in a wind that shouldn't exist.",
              "",
              "But the bench still holds the memory. The figure sat here. Took everything apart. Understood it. Couldn't put it back together.",
              "",
              "You can. Not the way it was. Something new.",
            ],
          };
        }
        if (cracked) {
          return {
            text: [
              "You sit again. The split foundation stone rests in your hands. Inside: viable seeds, dark and dense, heavy with the moisture the rubble-seeds lost long ago.",
              "",
              "The seeds sit in your hand. Heavy. Waiting.",
            ],
          };
        }
        if (state.inventory.includes("smooth_stone")) {
          return {
            text: [
              "You sit again. The silence holds. The smooth stone is warm in your palm — but you haven't really looked at it.",
            ],
          };
        }
        return {
          text: [
            "You sit again. The silence holds. The smooth river stone rests at the base of the bench — warm, you think, even from here. You haven't picked it up.",
          ],
        };
      }

      if (cmd.verb === "listen") {
        if (grew) {
          return {
            text: [
              "The beep is back. Faint. Steady. Present. Different from before — warmer.",
            ],
          };
        }
        if (sat) {
          return {
            text: [
              "The silence is total. The beep is gone. Nothing pulses.",
              "",
              "And in the nothing — you hear it. A knock. Distant. Rhythmic. Not the beep, not the signal. Something else entirely. Someone knocking on something. Three knocks, a pause, three knocks.",
              "",
              "The rhythm is steady. Patient. It has been knocking since before you sat down. You just couldn't hear it over the signal.",
              "",
              "It comes from the north. From wherever the wasteland leads next. Someone is at a door — and they have been knocking for a very long time.",
            ],
          };
        }
        return {
          text: [
            "Almost nothing. The faintest pulse, dying. The wasteland drains the signal. What remains is thin. Fragile.",
          ],
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "You step back from the bench into the spreading ruins. The dismantled walls and scattered blocks open around you again.",
            "",
            "Seeds wait in the rubble. Stone blocks wait to be set back into place. The wasteland is patient.",
          ],
          newRoom: "15.0",
        };
      }

      if (
        !grew &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        return {
          text: [
            "The path forward is ash and silence.",
          ],
        };
      }

      if (grew && cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "You rise from the bench. The green shoots bend toward you as you pass.",
            "",
            "North: a tower. Thin against the gray sky. An antenna at its peak, catching nothing — yet. The beep grows louder as you approach. The signal is coming from there.",
            "",
            "The tower has been waiting too.",
          ],
          newRoom: "16.0",
        };
      }

      if (cmd.verb === "look" && cmd.noun) {
        const n = cmd.noun;

        if (
          n.includes("stone") &&
          !n.includes("bench") &&
          !n.includes("memorial") &&
          !state.inventory.includes("smooth_stone") &&
          !cracked
        ) {
          return {
            text: [
              "The stones around you are gray and dismantled — each block set neatly beside the next. The bench is the only whole stone, carved from a single block.",
              "",
              "At its base, half-buried in the dust: a smooth river stone, separate from the rest. You haven't picked it up yet.",
            ],
          };
        }

        if (n.includes("bench") || n.includes("memorial") || n.includes("stone")) {
          return {
            text: [
              "The bench. Simple, low, carved from a single block of smooth river stone. Its edges are rounded by weather and long use — this stone has been sat on for years. Decades. Maybe longer.",
              "",
              "It's the only thing in the wasteland that was never taken apart. Never dismantled. Never understood into pieces. It was left whole, on purpose, at the center of everything.",
              "",
              "An inscription is carved into its surface, four lines deep.",
            ],
          };
        }

        if (
          n.includes("inscrip") ||
          n.includes("writing") ||
          n.includes("text") ||
          n.includes("carv")
        ) {
          return {
            text: [
              '> **"I took everything apart to understand it."**',
              '> **"I understood it."**',
              '> **"I couldn\'t put it back together."**',
              '> **"Understanding isn\'t the same as keeping."**',
              "",
              "Four lines. The whole confession. The figure sat here and carved this — the full thought, not just the worn beginning you found in the rubble.",
            ],
          };
        }

        if (
          grew &&
          (n.includes("shoot") ||
            n.includes("green") ||
            n.includes("plant") ||
            n.includes("growth"))
        ) {
          return {
            text: [
              "Green shoots push through the gray stone at the base of the bench. Pale. Fragile. Alive.",
              "",
              "They shouldn't be able to grow here. The ground is ash and dust. But they're growing anyway — pushing up through cracks that shouldn't exist, toward a sky that has forgotten the sun.",
            ],
          };
        }

        if (sat && (n.includes("silence") || n.includes("quiet") || n.includes("beep"))) {
          return {
            text: [
              "The silence has texture. It isn't empty — it's full.",
              "",
              "Full of everything the beep was drowning out: your own breathing. The settling of stone. The faint crack of seeds splitting underground, reaching for a sky they can't see.",
            ],
          };
        }
      }

      return null;
    },
  },
];
