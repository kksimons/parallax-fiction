import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH10_ROOMS: Room[] = [
  {
    id: "10.0",
    part: 4,
    chapter: 10,
    name: "The Clockwork Garden",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const rivalAppeared = state.flags["ch10_rival_appeared"] === true;
      let desc = "A garden of mechanical flowers.\n\n";
      desc +=
        "Gears and springs and petals of brass and copper. Everything ticks — the flowers open and close in rhythm, the sundials track real time, a fountain of liquid mercury pulses like a heartbeat. Beautiful. Precise. Slightly menacing.\n\n";
      desc +=
        "The beep has changed. It ticks here, metronomic, synchronized with the garden's mechanism. The signal has found a pulse.\n\n";
      if (!rivalAppeared) {
        desc +=
          "A path winds through the garden, past clockwork roses, over a bridge of spinning gears, toward a central gate. There's someone standing at the gate.";
      } else {
        desc +=
          "The Rival is waiting at the central gate. They solved the garden's puzzle flat out — every spring wound tight, every flower maxed. The gate didn't open for them.";
      }
      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("10.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 10: The Clockwork Garden",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const rivalAppeared = state.flags["ch10_rival_appeared"] === true;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("garden") ||
          cmd.noun.includes("flower") ||
          cmd.noun.includes("clock") ||
          cmd.noun.includes("mechanism")
        ) {
          return {
            text: [
              "Mechanical flora: brass stems, copper petals, silver pistils. Each flower is a tiny machine: gears meshing, springs coiling, petals opening and closing on a precise schedule. The engineering is extraordinary. Someone designed each one.",
            ],
          };
        }
        if (
          !rivalAppeared &&
          (cmd.noun.includes("someone") ||
            cmd.noun.includes("person") ||
            cmd.noun.includes("figure") ||
            cmd.noun.includes("gate"))
        ) {
          return {
            text: [
              "At the central gate: a figure. Not the frozen figure, not the reflection. A different person — your build, your height, but dressed differently. Confident. Smug.",
              "",
              "They're examining the gate. Running their hands over the mechanism. They solved it. You can tell by the satisfied way they straighten up.",
              "",
              "They turn and see you. Smile.",
              "",
              '"Oh. You\'re here too."',
            ],
            setFlag: { key: "ch10_rival_appeared", value: true },
          };
        }
      }

      if (
        !rivalAppeared &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        return {
          text: [
            "You approach the gate. The Rival watches you come.",
            "",
            '"I already cracked it," they say. "Ran every flower at full tilt — max cycles, all four. Thirty seconds flat. That\'s the fast solution. That\'s textbook."',
            "",
            "They gesture at the gate. It's motionless. Closed.",
            "",
            '"It didn\'t open," they admit. The smugness cracks, briefly. "I maxed every spring. Every flower pinned wide open. But the gate..."',
            "",
            'They look at you. "You try. Maybe the mechanism\'s degraded."',
          ],
          newRoom: "10.1",
        };
      }

      return null;
    },
  },
  {
    id: "10.1",
    part: 4,
    chapter: 10,
    name: "The Long Way",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const solved = state.flags["ch10_solved"] === true;
      const touched = (state.flags["ch10_flowers_touched"] as number) ?? 0;
      let desc =
        "Four clockwork flowers stand around a clock the size of a room, set into the gate. Gears interlock, springs coil, petals spin at different speeds. Some fast, some slow, all out of rhythm with each other. The Rival stands to one side, arms crossed, watching.\n\n";

      if (!solved) {
        desc +=
          "Above the flowers, the beep pulses. Steady. Metronomic. One beat every three seconds. The garden tries to match it and fails. The flowers are out of sync.\n\n";
        desc += 'The inscription on the clock face: **"The garden grows at its own pace."**\n\n';
        desc += "The Rival set every flower to maximum speed. The gate didn't respond.\n\n";
        if (touched > 0) {
          desc += `${touched} of 4 flowers now pulse in rhythm with the beep. ${4 - touched} still spinning wild.\n\n`;
        }
        desc +=
          "The pulse holds steady above the garden, unhurried. The flowers spin past it, blind to the rhythm. Brass and copper, beautiful and graceless, reaching for a speed they already overshot.";
      } else {
        desc +=
          "All four flowers pulse in unison with the beep. The clock runs smooth and steady, each gear turning at the same rhythm. The garden doesn't tick. It breathes.\n\n";
        desc += "The gate is open.\n\n";
        desc += "The Rival is staring.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const solved = state.flags["ch10_solved"] === true;
      const touched = (state.flags["ch10_flowers_touched"] as number) ?? 0;
      const heardPulse = state.flags["ch10_heard_pulse"] === true;

      if (
        !solved &&
        (cmd.verb === "use" || cmd.verb === "touch") &&
        (cmd.noun.includes("garden") || cmd.noun.includes("flower") || cmd.noun.includes("flowers"))
      ) {
        if (!heardPulse) {
          return {
            text: [
              "The rose slows — but to YOUR rhythm, not the beep's. Close, but wrong.",
              "",
              "It tuned to the beat of your own blood, the pulse you carry everywhere and never hear.",
            ],
          };
        }

        const listenFlower = (state.flags["ch10_listen_flower"] as number) ?? -1;
        if (touched > 0 && listenFlower !== touched) {
          return {
            text: [
              "You reach for the next flower. It resists. The rhythm has drifted since you last listened. The garden doesn't hold still between touches — each flower you sync shifts the pulse for the others. You can't carry the beat from one to the next. The flower you tuned a moment ago is already spinning off the pulse, its petals reaching for a rhythm that isn't there.",
            ],
          };
        }

        const newTouched = touched + 1;

        if (newTouched >= 4) {
          return {
            text: [
              "The last flower clicks into rhythm. The beep pulses, and this time every petal turns with it. One beat, one breath, one garden.",
              "",
              "The mechanism catches. The clock runs smooth. Each gear turning at the same rhythm.",
              "",
              "And the gate opens.",
              "",
              "The Rival stares. \"That's... you synced to the clock. You matched the pulse. That's not — where's the speed? That's not how you crack this.\"",
              "",
              '"But it worked," you say.',
              "",
              "They have no answer for that.",
            ],
            setFlags: [
              { key: "ch10_solved", value: true },
              { key: "ch10_flowers_touched", value: 4 },
            ],
            audioCue: "chime",
          };
        }

        const flowerDescs = [
          "The rose shudders, slows, locks onto the beep. One in sync. Three still racing.",
          "You touch the second flower. It resists, spins faster, then settles into the pulse. Two matched. Two wild.",
          "You touch the third flower. The brass stem hums as it syncs. Three in rhythm. One left.",
        ];
        return {
          text: [
            flowerDescs[Math.min(touched, flowerDescs.length - 1)],
            "",
            `${4 - newTouched} flower${4 - newTouched > 1 ? "s" : ""} still out of sync.`,
          ],
          setFlag: { key: "ch10_flowers_touched", value: newTouched },
        };
      }

      if (cmd.verb === "listen") {
        if (!heardPulse) {
          return {
            text: [
              "You listen. Above the ticking gears and spinning petals: the beep. Steady. Metronomic. One beat every three seconds. It has been here the whole time, steady, the rhythm the garden keeps trying and failing to find.",
              "",
              "You hear it now — really hear it. Not as noise. As a pulse.",
            ],
            setFlags: [
              { key: "ch10_heard_pulse", value: true },
              { key: "ch10_listen_flower", value: touched },
            ],
          };
        }
        return {
          text: [
            "You listen again. The pulse is still there — steady, unhurried, one beat every three seconds. But the rhythm has drifted since you last heard it. Each flower you sync shifts the pulse for the others, and the garden doesn't hold still between touches.",
            "",
            `You re-attune. ${4 - touched} flower${4 - touched > 1 ? "s" : ""} still out of sync, still waiting for the beat.`,
          ],
          setFlags: [{ key: "ch10_listen_flower", value: touched }],
        };
      }

      if (
        solved &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "through")
      ) {
        return {
          text: [
            "You walk through the open gate.",
            "",
            "The Rival follows. They're not done with you.",
          ],
          newRoom: "10.2",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("log") ||
          cmd.noun.includes("cycle") ||
          cmd.noun.includes("plate") ||
          cmd.noun.includes("gate")
        ) {
          return {
            text: [
              "A brass plate set into the gate mechanism, etched in the Rival's precise handwriting:",
              "",
              "> **CYCLE LOG — 4/4 flowers at max. Gate: CLOSED. Re-running at higher cycles...**",
              "",
              "The log loops. The same entry, over and over. The gate never opened.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("clock") ||
          cmd.noun.includes("face") ||
          cmd.noun.includes("text")
        ) {
          return {
            text: [
              '> **"The garden grows at its own pace."**\n\nCarved into the clock face.',
            ],
          };
        }
        if (
          cmd.noun.includes("rival") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("them")
        ) {
          return {
            text: [
              "The Rival watches you with growing frustration.",
            ],
          };
        }
        if (
          cmd.noun.includes("flower") ||
          cmd.noun.includes("flowers") ||
          cmd.noun.includes("gear") ||
          cmd.noun.includes("mechanism")
        ) {
          return {
            text: [
              "Four mechanical flowers, each spinning at a different speed. Brass stems, copper petals, silver pistils. Above them, the beep pulses — steady, unhurried. The flowers spin past it.",
              "",
              "The Rival pushed them all to maximum. The gate didn't respond.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "10.2",
    part: 4,
    chapter: 10,
    name: "The Confrontation",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const finished = state.flags["ch10_finished"] === true;
      let desc =
        "Beyond the gate: a clearing. Clockwork flowers growing wild here — tangled, unsynchronized, beautiful in their chaos. A sundial that tracks no real sun. A bench of woven brass.\n\n";

      if (!finished) {
        desc += "The Rival stands in front of you. Blocking the path forward.";
        desc +=
          "\n\nTheir smugness is gone. In its place: fury. Their hand won't steady.";
        desc +=
          '\n\n"I solved everything faster than you," they say. "Burned through every cycle. Maxed every spring. Found every shortcut, cut every corner that didn\'t cost speed. I ran the numbers and the numbers said: win."';
        desc += "\n\nThey step closer.";
        desc += '\n\n"So why does the gate open for you?"';
      } else {
        desc +=
          "The clearing is quiet. Where the Rival stood: a pile of gears, springs, and brass petals. Motionless. The wind scatters them slowly across the bench.";
        desc += "\n\nThe path leads north.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const finished = state.flags["ch10_finished"] === true;

      if (
        finished &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        return {
          text: [
            "You leave the clockwork garden behind. The ticking fades. The flowers slow.",
            "",
            "Ahead: crystalline walls. The faint sound of voices, echoing.",
          ],
          newRoom: "11.0",
        };
      }

      if (
        !finished &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        return {
          text: [
            "You step past the Rival. No words. No argument. You just walk.",
            "",
            "The Rival grabs for your arm. Their hand closes on nothing — passes through, loses coherence. They stare at their own fingers, coming apart like a badly maintained mechanism.",
            "",
            '"Wait. Wait, I — I had the fast route. I had the — "',
            "",
            "The sentence doesn't finish. Gears and springs and brass petals fall from the space where a person stood. The mechanism has nothing left to drive.",
            "",
            "Among them: a glint. A small brass key.",
            "",
            "It lies there, warm.",
          ],
          setFlag: { key: "ch10_finished", value: true },
          audioCue: "chime",
        };
      }

      if (
        !finished &&
        (cmd.verb === "talk" || cmd.verb === "use") &&
        (cmd.noun.includes("rival") ||
          cmd.noun.includes("them") ||
          cmd.noun.includes("silence") ||
          !cmd.noun)
      ) {
        return {
          text: [
            "You say nothing. You just look at the Rival.",
            "",
            "They wait for an answer. For an argument. For a defense.",
            "",
            "You offer none.",
            "",
            "The Rival's face changes. The fury thins. Something older underneath — tireder.",
            "",
            '"I had the fast route," they say. Quieter now. "I cracked every puzzle. Maxed every spring. Thirty seconds flat, every time."',
            "",
            "A pause. The clockwork flowers tick around them.",
            "",
            '"So why\'d the gate open for you?"',
            "",
            "They look at you — really look — and for a moment the mask slips.",
            "",
            '"I pushed everything to the limit." A gear in their shoulder clicks. Their hand goes to it — the habit of tuning. "There\'s always a pattern. There\'s always—"',
            "",
            "Then the Rival comes apart. Not a collapse — an unwind. Gears and springs and brass petals spilling from the inside out, like a mechanism that ran out of things to drive.",
            "",
            "Among the gears: a glint. A small brass gate key.",
            "",
            "It lies there, warm.",
          ],
          setFlag: { key: "ch10_finished", value: true },
          audioCue: "chime",
        };
      }

      if (
        (cmd.verb === "take" || cmd.verb === "get" || cmd.verb === "grab" || cmd.verb === "pick") &&
        finished &&
        (cmd.noun.includes("key") || cmd.noun.includes("brass"))
      ) {
        return {
          text: [
            "You pick up the brass key. It is warm — body-temperature, not metal-temperature. The Rival's last mechanism, still holding heat.",
            "",
            "You pocket it.",
          ],
          addItem: "brass_gate_key",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("rival") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("them")
        ) {
          if (!finished) {
            return {
              text: [
                "The Rival has your build. Your height. Your hands. But faster, more precise, more certain. They cracked every mechanism in the garden.\n\nThe gate didn't open for them.",
              ],
            };
          }
          return {
            text: [
              "Gears and springs and brass petals.\n\nAnd the key is warm.",
            ],
          };
        }
      }

      return null;
    },
  },
];
