import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

const WALKTHROUGH_CLOSING: string[] = [
  "",
  "Only one mirror shows a self that isn't finished. Find it.",
];

function mirrorWalkThrough(mirror: string): string[] {
  const scenes: Record<string, string[]> = {
    falling: [
      "You step into the falling. Wind. Color streaking past. The beep beneath the rush. You are younger here, less worn. Someone who hasn't yet learned that falling was the beginning.",
      "",
      "Then glass, cold, and you're back. That self is done. It can't carry you forward — it hasn't finished yet.",
    ],
    sleeping: [
      "You step into the poppy fields. Red and gold. Pollen drifting. Your eyes closing. The sleep that felt like surrender. The dream that felt like home.",
      "",
      "Then glass, cold, and you're back. That self chose to wake. It can't go back to sleep — and it shouldn't.",
    ],
    cracking: [
      "You step into the cave. The egg in your hands — warm, made by hands, given voice once. The chasm below. The Fourth Wizard across it, armor cracked along the lines of his chest. The moment you pushed the made thing against the maker and let it break.",
      "",
      "Then glass, cold against your cheek, and you're back. That self already broke what it was holding. The warmth that poured out is still pouring, somewhere. It can't break it again.",
    ],
    desert: [
      "You step into the Drylands. Sand. Heat. The canteen empty. Vision blurring. Someone who needs water and refuses to stop.",
      "",
      "Then glass, cold, and you're back. That self crossed the sand and kept walking. The sand is still there.",
    ],
    labyrinth: [
      "You step into the labyrinth's center. The circular room. The cracked mirror. The figure on the other side. A mirror within a mirror within a mirror.",
      "",
      "Then glass, cold, and you're back. The recursion folds. That self was learning to stop. It stopped. It's done stopping.",
    ],
    frozen: [
      'You step into the ice palace. The throne. The frozen figure. The scars through frost. "Maybe you\'re what he sent instead."',
      "",
      "Then glass, cold, and you're back. That self knelt and recognized. The recognition happened. It can't happen again for the first time.",
    ],
  };

  const body = scenes[mirror];
  return body ? [...body, ...WALKTHROUGH_CLOSING] : [];
}

export const CH14_ROOMS: Room[] = [
  {
    id: "14.0",
    part: 5,
    chapter: 14,
    name: "The Mirror Hall",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const visited = state.visitedRooms.includes("14.0");

      let desc = "";

      if (!visited) {
        desc =
          "The ice is gone. The cold is gone. You stand in a corridor where every surface is glass.\n\n";
        desc +=
          "Mirrors. Mirrors on every wall, mirrors on the ceiling, mirrors underfoot. Your reflection multiplies into infinity, you in every direction, you receding into endless corridors of yourself.\n\n";
        desc += "But the reflections are wrong.\n\n";
      } else {
        desc = "The mirror hall. Glass in every direction. Reflections stretching to infinity.\n\n";
      }

      desc +=
        "Each mirror shows a different version of you. Not your reflection — your memory:\n\n";

      desc +=
        "In one mirror: you **falling**. Bands of color streaking past, wind in your face, a beep beneath the wind. The Void. The beginning.\n";
      desc +=
        "In another: you **sleeping**. Poppy fields, red and gold, pollen drifting, your eyes closed, your body still. The dream you almost didn't wake from.\n";
      desc +=
        "In another: you **cracking**. The egg in your hands, the chasm yawning, the bridge of shell fragment under your feet. The moment everything changed.\n";
      desc +=
        "In another: you **crossing**. Sand and heat, the canteen empty, the oasis dry. The desert that almost killed you.\n";
      desc +=
        "In another: you **standing still**. A circular room, a cracked mirror, a figure on the other side of the glass. The labyrinth's center.\n";
      desc +=
        'In another: you **kneeling**. A throne of ice, a frozen figure, scars visible through frost. The words: "Maybe you\'re what he sent instead."\n\n';

      desc +=
        "The air tastes of all of it at once: salt, dust, pollen, ice. And somewhere among these reflections waits one more.\n\n";

      desc +=
        "The beep is doubled here. Every mirror catches the signal and sends it back, pulse and reflection, pulse and reflection, overlapping until the single note becomes a chord. The signal is meeting itself in the glass.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("14.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part V  ·  Chapter 14: The Mirror Maze",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const sawPresent = state.flags["ch14_saw_present"] === true;
      const pastMirrorFlags = [
        "ch14_mirror_falling",
        "ch14_mirror_sleeping",
        "ch14_mirror_cracking",
        "ch14_mirror_desert",
        "ch14_mirror_labyrinth",
        "ch14_mirror_frozen",
      ];
      const pastExamined = pastMirrorFlags.filter((f) => state.flags[f] === true).length;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        const n = cmd.noun;

        if (
          n.includes("fall") ||
          n.includes("void") ||
          n.includes("wind") ||
          n.includes("color") ||
          n.includes("band")
        ) {
          return {
            text: [
              "The Void. You, falling through bands of color, each one humming with sound, the wind tearing at your clothes. The beep barely audible beneath the rush of air.",
              "",
              "You look younger in this mirror. Or not younger — less worn. The face in the glass has not hit the ground yet.",
              "",
              "The mirror holds the moment like a jar holds light.",
            ],
            setFlags: [
              { key: "ch14_mirror_falling", value: true },
              { key: "ch14_last_mirror", value: "falling" },
            ],
          };
        }

        if (
          n.includes("sleep") ||
          n.includes("poppy") ||
          n.includes("field") ||
          n.includes("dream") ||
          n.includes("pollen")
        ) {
          return {
            text: [
              "The poppy fields. You, lying in red and gold, pollen drifting over your closed eyes, your body utterly still. The sleep that felt like surrender. The dream that felt like home.",
              "",
              "In the mirror, your chest barely moves. You almost didn't wake up. You almost stayed here forever — comfortable, warm, dreaming someone else's dream.",
              "",
              "But you woke. You walked on. The mirror remembers what you chose to leave.",
            ],
            setFlags: [
              { key: "ch14_mirror_sleeping", value: true },
              { key: "ch14_last_mirror", value: "sleeping" },
            ],
          };
        }

        if (
          n.includes("crack") ||
          n.includes("egg") ||
          n.includes("chasm") ||
          n.includes("bridge") ||
          n.includes("cave")
        ) {
          return {
            text: [
              "The cave. The egg in your hands, warm, luminous, alive. The chasm yawning below. The bridge that shouldn't exist, spanning the dark on a thread of shell.",
              "",
              "In the mirror, you are mid-crack. The egg splitting. The moment of sacrifice that was also salvation. Your hands are steady. Your face is set.",
              "",
              "The egg is mid-split.",
            ],
            setFlags: [
              { key: "ch14_mirror_cracking", value: true },
              { key: "ch14_last_mirror", value: "cracking" },
            ],
          };
        }

        if (
          n.includes("sand") ||
          n.includes("desert") ||
          n.includes("heat") ||
          n.includes("cross") ||
          n.includes("dry")
        ) {
          return {
            text: [
              "The Drylands. You, crossing the hot passage, canteen to your lips, vision blurring, sand in your teeth. The heat is visible in the mirror, the air rippling, the horizon bending.",
              "",
              "You look desperate in this mirror. And determined. Both at once. Someone who needs water and refuses to stop walking.",
              "",
              "The dying traveler's words float in the glass: \"I solved it. I just didn't have water.\" You had water. You survived.",
            ],
            setFlags: [
              { key: "ch14_mirror_desert", value: true },
              { key: "ch14_last_mirror", value: "desert" },
            ],
          };
        }

        if (
          n.includes("labyrinth") ||
          n.includes("maze") ||
          n.includes("shift") ||
          n.includes("corridor") ||
          n.includes("center")
        ) {
          return {
            text: [
              "The labyrinth's center. You, standing in a circular room, facing a cracked mirror. And in that mirror: the figure. The first time you saw them.",
              "",
              "A mirror within a mirror. A reflection of a reflection. You looking at a mirror that shows you looking at a mirror that shows a figure who might be you.",
              "",
              "The glass here is warmer than the others. A faint hum lives in it, almost a voice, almost a breath — not yours, but not not yours.",
            ],
            setFlags: [
              { key: "ch14_mirror_labyrinth", value: true },
              { key: "ch14_last_mirror", value: "labyrinth" },
            ],
          };
        }

        if (
          n.includes("ice") ||
          n.includes("frozen") ||
          n.includes("throne") ||
          n.includes("cold") ||
          n.includes("north")
        ) {
          return {
            text: [
              "The Frozen North. You, kneeling before a throne of ice. The frozen figure inside, scars visible through frost, the beep pulsing from within the ice.",
              "",
              "In this mirror, your face shows what you didn't expect: recognition. Not surprise. Recognition. As if you knew the frozen figure. As if you'd always known them.",
              "",
              '"Maybe you\'re what he sent instead." The words echo in the glass.',
            ],
            setFlags: [
              { key: "ch14_mirror_frozen", value: true },
              { key: "ch14_last_mirror", value: "frozen" },
            ],
          };
        }

        if (n.includes("mirror") || n.includes("glass")) {
          return {
            text: [
              "The mirrors cover every surface. Each one holds a different moment, a different version of you, frozen in glass. Falling. Sleeping. Cracking. Crossing. Standing. Kneeling.",
              "",
              "They're all you. Every reflection is a version of who you were.",
              "",
              "They're all behind you. The air here is thick with what already happened. But you are here, now, breathing it in.",
            ],
          };
        }

        if (n.includes("beep") || n.includes("signal") || n.includes("sound")) {
          return {
            text: [
              "The beep bounces between the mirrors: pulse, reflection, reflection of reflection, doubling and redoubling until the single signal becomes a shimmering chord.",
              "",
              "It sounds like a room full of voices, each one saying the same word at a slightly different time. Not noise — harmony.",
            ],
          };
        }

        if (
          n.includes("present") ||
          n.includes("now") ||
          n.includes("current") ||
          n.includes("self") ||
          n.includes("myself") ||
          n.includes("today") ||
          n === "me" ||
          n === "you" ||
          n === "face" ||
          n.includes("reflection") ||
          n.includes("body") ||
          n.includes("hand")
        ) {
          if (pastExamined < 3) {
            return {
              text: [
                "Only the past, here. Mirror after mirror of what already happened. The present stays unexamined.",
              ],
            };
          }
          return {
            text: [
              "You look at yourself.",
              "",
              "Not a preserved self. This one — tired, steady, standing. The only self in this hall that hasn't finished yet.",
              "",
              "The mirror's surface ripples, warm under your breath. The way forward is through the glass.",
            ],
            setFlag: { key: "ch14_saw_present", value: true },
          };
        }
      }

      if (cmd.verb === "listen") {
        const n = cmd.noun;
        if (
          n.includes("fall") ||
          n.includes("void") ||
          n.includes("wind") ||
          n.includes("color") ||
          n.includes("band")
        ) {
          return {
            text: [
              "You press your ear to the falling mirror. Wind. The roar of air, color streaking past. And beneath it: the beep, small, frightened, the first time it was ever heard. In this mirror, the signal is new. It doesn't know what it's for yet.",
            ],
          };
        }
        if (
          n.includes("sleep") ||
          n.includes("poppy") ||
          n.includes("field") ||
          n.includes("dream") ||
          n.includes("pollen")
        ) {
          return {
            text: [
              "You press your ear to the sleeping mirror. A hum. Sweet. Thick. The sound of pollen settling on still water. Your heartbeat slows to match it. The mirror holds the sound of surrender — beautiful, dangerous, almost chosen.",
            ],
          };
        }
        if (n.includes("crack") || n.includes("egg") || n.includes("chasm") || n.includes("cave")) {
          return {
            text: [
              "You press your ear to the cracking mirror. A sound like ice fracturing. Like a shell giving way. And beneath it: a heartbeat — two heartbeats. Yours and the egg's, synchronized for one moment before the break. The sound of letting go.",
            ],
          };
        }
        if (
          n.includes("sand") ||
          n.includes("desert") ||
          n.includes("heat") ||
          n.includes("cross") ||
          n.includes("dry")
        ) {
          return {
            text: [
              "You press your ear to the desert mirror. Sand hissing against sand. The rasp of a dry throat. A canteen sloshing — nearly empty. The sound of determination when the body has nothing left to give.",
            ],
          };
        }
        if (
          n.includes("labyrinth") ||
          n.includes("maze") ||
          n.includes("shift") ||
          n.includes("corridor") ||
          n.includes("center")
        ) {
          return {
            text: [
              "You press your ear to the labyrinth mirror. Footsteps. Your footsteps, echoing in a circle. The same steps, the same echo, the same corridor. And then: the moment they stop. The sound of someone choosing to stop walking in circles.",
            ],
          };
        }
        if (
          n.includes("ice") ||
          n.includes("frozen") ||
          n.includes("throne") ||
          n.includes("cold")
        ) {
          return {
            text: [
              "You press your ear to the frozen mirror. Silence. Deep, crystalline silence. And then: a heartbeat inside the ice. Slow. Patient. The sound of someone waiting to be recognized through frost.",
            ],
          };
        }
        return {
          text: [
            "The mirrors hold sound the way they hold light. Each one carries the audio of its moment — wind, pollen-hum, cracking shell, rasping sand, circling footsteps, frozen silence.",
            "",
            "Listen at a specific mirror to hear what that moment sounded like. The past has a sound. It has been waiting to be heard.",
          ],
        };
      }

      if (cmd.verb === "look" && !cmd.noun) {
        return {
          text: [
            "Mirrors everywhere. Past selves. But the one that matters is the one standing in the middle of them all. Here. Now.",
          ],
        };
      }

      if (cmd.verb === "crack" && cmd.noun.includes("mirror")) {
        return {
          text: [
            "You strike the mirror. Your fist stops at the surface — not with impact, but with stillness. The glass doesn't resist. It absorbs.",
            "",
            "In the surface, images flicker: every past self, flinching. The falling you flinches. The sleeping you flinches. The cracking you flinches. Every version of you, across every mirror, recoils from the strike.",
            "",
            "The mirror holds. The past doesn't break.",
          ],
        };
      }

      if (
        cmd.verb === "use" &&
        !cmd.noun.includes("through") &&
        (cmd.noun.includes("mirror") || cmd.noun.includes("glass"))
      ) {
        return {
          text: [
            "The glass is cold and smooth under your fingers. Colder than the air. Smooth as water frozen mid-ripple.",
            "",
            "Your reflection reaches back. Not the present self — a past self. Their hand presses against yours through the glass, palm to palm. Warm. Warmer than the surface it presses through.",
            "",
            "Then the hand fades. The warmth fades with it. Only the cold stays, and the faint hum of something running behind the surface.",
          ],
        };
      }

      if (
        (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) ||
        (cmd.verb === "go" && cmd.raw.includes("through")) ||
        (cmd.verb === "use" && (cmd.noun.includes("through") || cmd.noun.includes("mirror"))) ||
        (cmd.raw.includes("walk through") && cmd.raw.includes("mirror"))
      ) {
        if (!sawPresent) {
          const lastMirror = (state.flags["ch14_last_mirror"] as string) ?? "";

          if (!lastMirror) {
            return {
              text: [
              "You step toward the mirrors. But which one? You haven't looked closely enough to know which holds the present. Each mirror shows a different past — but you haven't seen them yet.",
            ],
            };
          }

          const ejection = mirrorWalkThrough(lastMirror);
          if (ejection.length > 0) {
            return { text: ejection };
          }

          return {
            text: [
              "Every mirror shows the past — who you were, not who you are. The corridor of memory holds you.",
            ],
          };
        }
        return {
          text: [
            "You find the mirror that shows you as you are now. This self, standing, tired, steady.",
            "",
            "You step toward the glass. Your reflection steps toward you. You meet in the surface.",
            "",
            "For a moment, the glass holds, solid, cold, a wall between who you were and who you are.",
            "",
            "Then it gives. The surface ripples like water. You step through your own reflection and into the corridor beyond.",
          ],
          newRoom: "14.1",
        };
      }

      return null;
    },
  },
  {
    id: "14.1",
    part: 5,
    chapter: 14,
    name: "The Independent Reflection",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const encountered = state.flags["ch14_reflection_encountered"] === true;

      let desc =
        "A narrow corridor. Mirrors on both sides, floor to ceiling. Your reflection runs alongside you on both walls, but here, the reflections don't show the past. They show the present. You, walking. You, looking.\n\n";

      if (encountered) {
        desc +=
          "The independent reflection is gone. The mirror where it stood is dark, not broken, not clouded. Dark. As if the glass is looking where you can't follow.\n\n";
        desc += "The words it spoke are still etched in the surface, faint as breath:\n\n";
        desc += '> *"And pretended they were your own."*\n\n';
        desc += "Forward: the corridor continues, deeper into the maze.";
      } else {
        desc += "But one reflection is different.\n\n";
        desc +=
          "On the left wall, third mirror from the end: a figure. Not you. Not any version of you, unless the mirrors in the hall were wrong, unless the past selves were incomplete.\n\n";
        desc +=
          "The figure is taller. Angular. The posture of someone who does not flinch: weight forward, shoulders set, chin level. The same build from the labyrinth's cracked mirror. The same posture as the frozen figure on the throne.\n\n";
        desc +=
          "Through the glass, partially visible: the face. Not fractured this time, the glass here is clear. But the figure stands at an angle, three-quarters turned, as if about to walk away. You can see: the jaw. The brow. One eye, dark, deep, looking at you from the corner of its vision. The nose. But not the whole face assembled. Not yet. The angle hides as much as it reveals.\n\n";
        desc += "The figure is looking at you.\n\n";
        desc +=
          "It doesn't match your movements. It doesn't mirror your stance. It stands on its own, breathing its own breath, waiting behind glass that doesn't belong to you.\n\n";
        desc +=
          "The figure walks toward the glass. Closer. Its hand rises — not mirroring yours, moving on its own — and rests against the surface from the inside. The fingers spread. The glass hums.\n\n";
        desc +=
          "Then the figure speaks. Not with sound — with text. Words appear on the glass, etched by the figure's breath:\n\n";
        desc += '> **"...and pretended they were your own."**\n\n';
        desc +=
          "The figure holds your gaze through the glass. One eye. The jaw. The set mouth.\n\n";
        desc +=
          "Then it turns. And walks away. Into the mirror. Into whatever lies behind the glass.\n\n";
        desc += "The words remain.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const encountered = state.flags["ch14_reflection_encountered"] === true;
      const talkCount = (state.flags["ch14_talk_count"] as number) ?? 0;

      if (cmd.verb === "listen") {
        return {
          text: [
            "You listen at the glass where the figure stood.",
            "",
            "Not silence. A hum. Low. Constant. The same frequency as the beep, but sustained — not pulsing. As if the signal here has been compressed into the glass itself.",
            "",
            "And beneath the hum: breathing. Not yours. Slower. Steadier. The rhythm of someone who has been waiting a long time and has learned to wait without impatience.",
            "",
            "The glass is warm against your ear.",
          ],
        };
      }

      if (!encountered && (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun))) {
        if (
          cmd.noun.includes("figure") ||
          cmd.noun.includes("reflection") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("independent") ||
          cmd.noun.includes("glass")
        ) {
          return {
            text: [
              "The figure behind the glass.",
              "",
              "Taller than you. Angular. The build of someone who built and built until the building was the damage. The hands are craftsman's hands, scarred, strong, precise. The scars on the chest are visible through torn clothing: radial, web-like, cracking outward from the sternum.",
              "",
              "The face: three-quarters turned. You can see the jaw, set, strong, clenched with old tension. The brow, furrowed, thinking. One eye: dark, deep, watching you. The nose, the cheekbone. But the angle turns the rest away. Not fractured like the labyrinth mirror. Partially veiled by perspective.",
              "",
              "The figure stands at a precise angle — weight shifted left, three-quarters turned. As if standing in the only position where the glass shows what's real.",
              "",
              "The figure knows you're watching. It doesn't perform. It doesn't pose. It simply stands — the way someone stands when they've been watched before and have stopped caring.",
              "",
              "On the glass, etched by breath:",
              "",
              '> **"...and pretended they were your own."**',
              "",
              "A fragment. Part of a larger whole. An accusation — or a confession. You can't tell which.",
            ],
            setFlag: { key: "ch14_reflection_encountered", value: true },
            audioCue: "chime",
          };
        }

        if (
          cmd.noun.includes("word") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("etch") ||
          cmd.noun.includes("message")
        ) {
          return {
            text: [
              '> **"...and pretended they were your own."**',
              "",
              "A fragment of a sentence. The beginning is missing. The end is missing.",
            ],
          };
        }
      }

      if (encountered && (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun))) {
        if (
          cmd.noun.includes("figure") ||
          cmd.noun.includes("reflection") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("man")
        ) {
          return {
            text: [
              "The space where the figure stood is empty now. The glass is dark there — not broken, not clouded, just absent.",
              "",
              "But the surface is still warm. As if someone only just left.",
            ],
          };
        }

        if (
          cmd.noun.includes("word") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("etch") ||
          cmd.noun.includes("message") ||
          cmd.noun.includes("dark") ||
          cmd.noun.includes("mirror")
        ) {
          return {
            text: [
              "The mirror where the figure stood is dark now, not broken, not clouded. Dark, the way a window is dark when the lights are off inside. The figure has gone deeper.",
              "",
              "The words remain, etched faintly:",
              "",
              '> *"...and pretended they were your own."*',
            ],
          };
        }
      }

      if (
        cmd.verb === "talk" &&
        (cmd.noun.includes("figure") || cmd.noun.includes("reflection") || !cmd.noun)
      ) {
        if (talkCount === 0) {
          return {
            text: [
              "You speak to the figure behind the glass.",
              "",
              "The figure turns its head — the one visible eye finds yours. For a moment, the glass between you feels thinner than air.",
              "",
              "Then the words appear:",
              "",
              '> **"...and pretended they were your own."**',
              "",
              "The figure turns away. Walks into the dark behind the mirror. Gone.",
            ],
            setFlags: [
              { key: "ch14_reflection_encountered", value: true },
              { key: "ch14_talk_count", value: 1 },
            ],
          };
        }
        if (talkCount === 1) {
          return {
            text: [
              "You speak to the dark mirror where the figure stood. For a long moment, nothing.",
              "",
              "Then new words surface on the glass, faint, rising like something from deep water:",
              "",
              '> **"...you took the words out of my mouth..."**',
              "",
              "Another fragment. The sentence is assembling itself, piece by piece.",
            ],
            setFlag: { key: "ch14_talk_count", value: 2 },
          };
        }
        if (talkCount === 2) {
          return {
            text: [
              "You speak again. And the beginning surfaces at last:",
              "",
              '> **"I said I would come back..."**',
              "",
              "The fragments find each other. The full sentence assembles in the glass:",
              "",
              '> **"I said I would come back. You took the words out of my mouth and pretended they were your own."**',
              "",
              "The figure doesn't return. But the sentence is whole now. The glass holds it.",
            ],
            setFlag: { key: "ch14_talk_count", value: 3 },
          };
        }
        return {
          text: [
            "The figure is gone. The dark mirror doesn't echo. No one is behind the glass anymore. But the sentence remains, whole, in the glass.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "on")
      ) {
        if (!encountered) {
          return {
            text: [
              "You try to walk past, but the figure's gaze holds you. The one visible eye. The words on the glass. You can't move on without understanding what just happened.",
              "",
              "The figure stands behind the glass. Watching. Waiting.",
            ],
          };
        }
        return {
          text: [
            "You walk deeper into the mirror maze. The corridor narrows. The mirrors multiply. Your reflections overlap: present selves, receding into infinity on both sides.",
            "",
            "Ahead: a dead end. A single mirror, larger than the others. And on its surface: a handprint.",
          ],
          newRoom: "14.2",
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "You step back through the mirror into the hall of past reflections. They watch you return, falling, sleeping, cracking. You don't belong back there anymore.",
          ],
          newRoom: "14.0",
        };
      }

      if (cmd.raw.includes("follow") || cmd.raw.includes("chase") || cmd.raw.includes("pursue")) {
        return {
          text: [
            "You press against the glass where the figure stood. Your palm flattens against the cold surface.",
            "",
            "The figure is gone. No movement in the dark behind the mirror.",
            "",
            "But it left something behind: a warmth. It will be back. And where it will be back — a handprint, pressed into glass, waiting.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "14.2",
    part: 5,
    chapter: 14,
    name: "The Handprint",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const placed = state.flags["ch14_handprint_placed"] === true;

      let desc =
        "The corridor ends here. A single mirror, eight feet tall, four feet wide, framed in dark stone. The glass is perfectly clear. No cracks. No clouding. No shifting glyphs.\n\n";

      desc += "On the surface of the glass: a handprint.\n\n";

      desc +=
        "Not painted. Not drawn. Pressed — from the inside. Someone placed their hand against the glass, and the glass remembers. The print is detailed: whorls, lines, the spread of five fingers. A right hand, palm flat, fingers wide.\n\n";

      if (placed) {
        desc +=
          "Your hand is on the glass. The print fits yours exactly: every line, every whorl, every finger.\n\n";
        desc +=
          "The glass is warm under your palm. It hums — low, steady, the same frequency as the beep. An amber glow gathers where your hand meets the figure's on the other side.\n\n";
        desc +=
          "The figure stands where your reflection should be. The same height. The same build. The same hands, pressed against the glass from the other side. The same scars. The same face — whole now, looking back.\n\n";
        desc += "Forward: the last mirror.";
      } else {
        desc +=
          "The print is adult-sized. The spread of the fingers suggests someone tall, long-fingered, precise.\n\n";
        desc += "The handprint waits on the glass. Five fingers spread. Palm flat.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const placed = state.flags["ch14_handprint_placed"] === true;
      const examinedHandprint = state.flags["ch14_examined_handprint"] === true;
      const alignment = (state.flags["ch14_alignment"] as number) ?? 2;

      if (
        !placed &&
        !examinedHandprint &&
        (cmd.verb === "examine" || cmd.verb === "look") &&
        (cmd.noun.includes("hand") ||
          cmd.noun.includes("palm") ||
          cmd.noun.includes("finger") ||
          cmd.noun.includes("print") ||
          cmd.noun.includes("glass") ||
          cmd.noun.includes("mirror"))
      ) {
        return {
          text: [
            "The handprint on the glass. You study it.",
            "",
            "The print sits higher than your hand, and further to the right. The same shape. The same spread. Wrong position — as if pressed by someone standing where you are not.",
            "",
            "Through the glass, the figure's hand presses against the other side. But it doesn't align. The two hands are offset, like a stereoscopic image that hasn't resolved.",
            "",
            "The glass is warm. Warmer than glass should be. And beneath the silence: a hum. Faint. Almost electrical.",
            "",
            "Turn where you stand, and the view shifts with it.",
          ],
          setFlag: { key: "ch14_examined_handprint", value: true },
        };
      }

      if (!placed && cmd.verb === "turn") {
        const isLeft =
          cmd.noun.includes("left") ||
          cmd.noun.includes("west") ||
          cmd.raw.includes("left") ||
          cmd.raw.includes("west");
        const isRight =
          cmd.noun.includes("right") ||
          cmd.noun.includes("east") ||
          cmd.raw.includes("right") ||
          cmd.raw.includes("east");

        if (isLeft) {
          const newAlign = alignment - 1;
          let feedback: string;
          if (newAlign === 0) {
            feedback =
              "Two hands. One from each side. Overlapping perfectly in the glass — the same hand, the same scar across the wrist. Where they meet, the surface goes body-warm. The hum climbs toward a voice. Place your hand.";
          } else if (newAlign < 0) {
            feedback =
              "The figure's hand drifts further. The gap widens. The glass cools under your eye.";
          } else {
            feedback =
              "The figure's hand shifts closer. The gap narrows. The glass warms where the two prints almost meet.";
          }
          return {
            text: [feedback],
            setFlag: { key: "ch14_alignment", value: newAlign },
          };
        }

        if (isRight) {
          const newAlign = alignment + 1;
          let feedback: string;
          if (newAlign === 0) {
            feedback =
              "Two hands. One from each side. Overlapping perfectly in the glass — the same hand, the same scar across the wrist. Where they meet, the surface goes body-warm. The hum climbs toward a voice. Place your hand.";
          } else if (newAlign > 0) {
            feedback =
              "The figure's hand drifts further. The gap widens. The glass cools under your eye.";
          } else {
            feedback =
              "The figure's hand shifts closer. The gap narrows. The glass warms where the two prints almost meet.";
          }
          return {
            text: [feedback],
            setFlag: { key: "ch14_alignment", value: newAlign },
          };
        }

        if (!isLeft && !isRight) {
          if (alignment === 0) {
            return {
              text: [
                "The hands overlap. The glass hums warm under the print. You are already aligned — place your hand.",
              ],
            };
          }
          return {
            text: ["Turn which way? The handprint seems to suggest a direction..."],
          };
        }
      }

      if (cmd.verb === "listen") {
        if (!placed) {
          return {
            text: [
              "You press your ear to the glass. The hum sharpens. And through it — not sound, but something like sound. Something the glass translates into knowing.",
              "",
              "You hear what the figure hears.",
              "",
              "They hear a hum. A pulse. Steady. Coming from the other side of the glass — from where you stand.",
              "",
              "They see a handprint on their side of the glass. Smaller than theirs. Lower. To the left. The wrong position.",
              "",
              "They are reaching toward it.",
              "",
              "You open your eyes. The figure's hand is on the glass. Reaching. The same gesture you haven't made yet.",
              "",
              "They are waiting for you to reach back.",
            ],
          };
        }
        return {
          text: [
            "The hum resolves. Two pulses, almost in sync — yours and the figure's. The same heartbeat, heard from both sides of the glass. One signal. Two receivers.",
            "",
            "The parallax has closed. There is nothing left to hear that you don't already know.",
          ],
        };
      }

      if (
        !placed &&
        (cmd.verb === "use" || cmd.raw.includes("place hand") || cmd.raw.includes("put hand"))
      ) {
        if (
          !examinedHandprint &&
          (cmd.noun.includes("glass") ||
            cmd.noun.includes("mirror") ||
            cmd.noun === "" ||
            cmd.raw.includes("touch"))
        ) {
          return {
            text: [
              "You press your palm to the glass. Not on the handprint — just the surface.",
              "",
              "It is warm. Not the warmth of sunlight, or of a body pressed against it. The warmth of something running. A current behind the glass, pulsing faintly against your skin.",
              "",
              "Your hand leaves a print too. For a moment, your print and the figure's exist side by side — offset, not aligned. The warmth strengthens where your hand touches, as if the glass is responding to you.",
              "",
              "There is a handprint on the glass. You should look at it more closely.",
            ],
            setFlag: { key: "ch14_examined_handprint", value: true },
          };
        }
        if (!examinedHandprint) {
          return {
            text: [
              "You reach for the glass. But you haven't looked at the handprint closely yet — the offset, the angle, the warmth. Examine it first.",
            ],
          };
        }
        if (
          cmd.noun.includes("hand") ||
          cmd.noun.includes("palm") ||
          cmd.noun.includes("finger") ||
          cmd.noun.includes("print") ||
          cmd.noun.includes("glass") ||
          cmd.noun.includes("mirror") ||
          cmd.raw.includes("place hand") ||
          cmd.raw.includes("put hand") ||
          cmd.raw.includes("touch")
        ) {
          if (alignment !== 0) {
            return {
              text: [
                "Your palm rests on warm glass. The print is right there — inches off. Same shape. Wrong position.",
                "",
                "The hum falters. The two hands don't meet. You're standing where the figure isn't.",
              ],
            };
          }
          return {
            text: [
              "You raise your right hand. You place it against the glass, over the print.",
              "",
              "It fits.",
              "",
              "Every line. Every whorl. Every finger.",
              "",
              "The glass is warm under your palm — not glass-warm. Body-warm. The warmth of a current running, of a hand on the other side held against yours. The hum climbs through your wrist, into your arm. A frequency you have carried since the Void. The beep.",
              "",
              "Through the glass: the figure's hand, pressed against yours. Palm to palm. The same hand. The same scar across the wrist.",
              "",
              "And the face.",
              "",
              "The angle is right now. For the first time, the face assembles. Not fractured. Not three-quarters turned. Whole.",
            ],
            setFlag: { key: "ch14_handprint_placed", value: true },
            audioCue: "chime",
          };
        }
      }

      if (placed && (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun))) {
        if (
          cmd.noun.includes("figure") ||
          cmd.noun.includes("reflection") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("glass") ||
          cmd.noun.includes("hand") ||
          cmd.noun.includes("print")
        ) {
          return {
            text: [
              "Your hand on the glass. The figure's hand on the other side. Palm to palm. The warmth between them is steady — the warmth of two currents meeting in one wire.",
              "",
              "The same hand. The same scar across the wrist. The same face looking back, finally whole.",
            ],
          };
        }
      }

      if (
        (cmd.verb === "go" &&
          (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "on")) ||
        (cmd.verb === "go" && cmd.raw.includes("through"))
      ) {
        if (!placed) {
          return {
            text: [
              "You try to pass the mirror. But the handprint stops you — not physically. The print pulls at your attention. Someone was here. Someone pressed their hand against this glass.",
              "",
              "The handprint waits on the glass. Five fingers spread. Palm flat.",
            ],
          };
        }
        return {
          text: [
            "You pull your hand from the glass. The print stays — yours and theirs, the same print, the same hand. The warmth fades slowly, the way a held note fades.",
            "",
            "You walk on. The corridor turns. The mirrors thin out, then stop. And at the end, standing alone: one more glass. The last mirror.",
            "",
            "It doesn't show you at all.",
          ],
          newRoom: "14.3",
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "You step back from the handprint mirror. The corridor of reflections stretches behind you.",
          ],
          newRoom: "14.1",
        };
      }

      return null;
    },
  },
  {
    id: "14.3",
    part: 5,
    chapter: 14,
    name: "The Exit Mirror",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const placed = state.flags["ch14_handprint_placed"] === true;
      let desc =
        "The last mirror stands alone. No other mirrors surround it. No corridors. No reflections in the walls. Just this one glass, standing in empty space, and you.\n\n";

      if (placed) {
        desc += "The glass is warm. You know what it is now. You step toward it anyway.\n\n";
      }

      desc += "The mirror doesn't show you.\n\n";

      desc += "It shows a door.\n\n";

      desc +=
        "An iron door. Rusted. Heavy. The same door from the crossroads, the locked door that wouldn't open, the one you went around. The inscription is legible even through the glass:\n\n";

      desc += '> **"YOU WILL RETURN."**\n\n';

      desc += "But the door has changed.\n\n";

      desc +=
        "In the mirror, the door is open. The rust is gone. The hinges are clean. Through the open door: amber light, warm and steady. And the beep, clear, close, coming from just beyond the threshold.\n\n";

      desc +=
        "The mirror is not a wall. It's a threshold. And the door in the glass is the same door you've been walking toward since the Void.\n\n";

      desc +=
        "The mirror holds the image of a door. Open. Waiting. Amber light through the threshold.";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("door")) {
          return {
            text: [
              "The door in the mirror. Iron. Old. The same door from the very beginning, the locked door that wouldn't open, that you went around, that has been appearing and reappearing throughout the Shifted Land.",
              "",
              "But in the mirror: open. The rust flaked away. The hinges oiled. The lock turned. Through the opening: amber warmth, steady, unhurried.",
              "",
              '"YOU WILL RETURN."',
              "",
              "You have returned.",
            ],
          };
        }

        if (cmd.noun.includes("mirror") || cmd.noun.includes("glass")) {
          return {
            text: [
              "The last mirror is clear, no cracks, no clouding, no shifting. It shows the door and nothing else. No reflection. No figure. Just the opening.",
              "",
              "The mirror maze is over. Every other glass showed you the past, the figure, yourself. This one shows the way forward.",
            ],
          };
        }

        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("return")
        ) {
          return {
            text: [
              '> **"YOU WILL RETURN."**',
              "",
              "The inscription from the beginning. From the locked door. From the door in the clouds. Always the same message: you will come back. You will reach this door again.",
              "",
              "You have reached it.",
            ],
          };
        }
      }

      if (
        (cmd.verb === "go" &&
          (cmd.direction === "forward" ||
            cmd.direction === "north" ||
            cmd.direction === "through")) ||
        (cmd.raw.includes("walk through") &&
          (cmd.raw.includes("mirror") || cmd.raw.includes("door")))
      ) {
        return {
          text: [
            "You step into the mirror.",
            "",
            "The glass gives way — not like water this time, not like ripple. Like air. You pass through the surface and there is no surface. You are through.",
            "",
            "And the world shifts. The mirrors dissolve. The reflections fade. Something narrows — or closes — or meets. You are on the other side of the glass now.",
            "",
            "Ahead: ruins. Gray, quiet, dismantled. The evidence of something taken apart and never reassembled.",
            "",
            "The beep fades as you approach. Almost gone. As if the wasteland drains it.",
          ],
          newRoom: "15.0",
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "You step back from the exit mirror. The handprint corridor is behind you. But there's nothing left to find back there. The maze has shown you everything.",
          ],
          newRoom: "14.2",
        };
      }

      return null;
    },
  },
];
