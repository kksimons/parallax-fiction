import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH16_ROOMS: Room[] = [
  {
    id: "16.0",
    part: 5,
    chapter: 16,
    name: "The Signal Tower",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc =
        "A tower at the edge of the world. Stone and metal, rising from the wasteland into gray sky. The antenna at its peak catches nothing you can see. But you can HEAR it.\n\n";
      desc +=
        "The beep is LOUD here. Not faint, not distant, not dying. LOUD. It fills the tower, vibrating in the walls, in the floor, in your chest. The signal is home.\n\n";
      desc +=
        "The ground floor: the Reception Room. Equipment everywhere: consoles, displays, wire arrays, crystal oscillators. Most of it is dark. Dead. But one console glows: a waveform display, showing the beep as a visible pattern. Pulses on a screen. Short and long. A code.\n\n";
      desc +=
        "The signal has been playing since before you fell. Since before the world began. Someone built this tower to send it. Someone has been calling.\n\n";
      desc += "The console glows. The signal is encoded.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("16.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part V  ·  Chapter 16: The Signal Tower",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("console") ||
          cmd.noun.includes("display") ||
          cmd.noun.includes("waveform") ||
          cmd.noun.includes("screen") ||
          cmd.noun.includes("signal") ||
          cmd.noun.includes("beep") ||
          cmd.noun.includes("pattern")
        ) {
          return {
            text: [
              "The waveform display shows the beep as pulses of light. Short pulses and long pulses, arranged in patterns. Not random — ENCODED. Short-long-short-short. Long-long-short. A rhythm you recognize.",
              "",
              "Morse code. Or something like it, the same principle. Pulses as letters. Letters as words. Words as a message.",
              "",
              "You focus on the pattern. The same sequence repeats, endlessly:",
              "",
              "> .- .-. . / -.-- --- ..- / - .... . .-. . (short-long-short-short / long-long-long / short-short-short / long / short / ...)",
              "",
              "Decoded:",
              "",
              '> **"ARE YOU THERE. ARE YOU THERE. ARE YOU THERE."**',
              "",
              "Repeated endlessly. Someone has been sending this signal since the world began. Calling into the void.",
            ],
            setFlag: { key: "ch16_decoded", value: true },
          };
        }
        if (
          cmd.noun.includes("equipment") ||
          cmd.noun.includes("machine") ||
          cmd.noun.includes("wire") ||
          cmd.noun.includes("console") ||
          cmd.noun.includes("tower")
        ) {
          return {
            text: [
              "Signal station equipment: oscillators, wave guides, relay arrays. Most dark, most dead. But the tower itself is alive, the walls vibrate with the signal, the floor hums, the air pulses. This place was built around the beep. The tower IS the beep, made architecture.",
              "",
              "Stairs lead UP.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is deafening. Not painful — overwhelming. The signal fills every frequency, every surface, every atom of air. After the silence of the Wasteland bench, this is the opposite: the signal at full power.",
            "",
            "And underneath the beep: something else. A subharmonic. A lower tone, almost a voice, almost words. The signal is trying to speak.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "up" ||
          cmd.direction === "forward" ||
          cmd.direction === "north" ||
          cmd.direction === "stairs")
      ) {
        return {
          text: [
            "You climb the tower stairs. The signal grows louder with each step, not just louder, CLEARER. The waveform is sharpening. You're moving toward the source.",
          ],
          newRoom: "16.1",
        };
      }

      return null;
    },
  },
  {
    id: "16.1",
    part: 5,
    chapter: 16,
    name: "The Amplifier",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const activated = (state.flags["ch16_relays"] as number) ?? 0;
      let desc =
        "The second floor. The Amplifier Room. Relay stations line the walls: heavy copper contacts, wire arrays, crystal resonators. Most are dark. Three glow faintly, waiting.\n\n";

      desc +=
        "This floor routes power through the relays to amplify the signal. Each relay activated makes the beep louder, sends it further, reaches further out.\n\n";

      if (activated === 0) {
        desc += "Three relays sit dark. Each has a switch. The switches wait.\n\n";
        desc +=
          'An inscription above the relay bank:\n> **"SOMEONE IS LISTENING. MAKE IT LOUDER."**';
      } else if (activated < 3) {
        desc += `${activated} of 3 relays active. The signal is growing. ${3 - activated} more to activate.\n\n`;
        desc +=
          "With each relay, the signal reaches further. Out past the wasteland. Out past the frozen north. Out past the mirror maze. OUT.";
      } else {
        desc +=
          "All three relays glow. The signal is at full power: a wall of sound, a cathedral of frequency. The beep isn't a beep anymore. It's a VOICE trying to break through.\n\n";
        desc +=
          'The inscription is different now, lit by the active relays:\n> **"IF YOU CAN HEAR THIS — I\'M STILL HERE."**\n\n';
        desc += "Stairs lead UP. To the antenna.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const activated = (state.flags["ch16_relays"] as number) ?? 0;

      if (
        (cmd.verb === "use" ||
          cmd.verb === "connect" ||
          cmd.raw.includes("activate") ||
          cmd.raw.includes("flip") ||
          cmd.raw.includes("switch")) &&
        (cmd.noun.includes("relay") || cmd.noun.includes("switch"))
      ) {
        const newCount = activated + 1;
        if (newCount <= 3) {
          const relayTexts = [
            [
              "You connect the first relay. Copper contacts close. The signal surges — louder, fuller, reaching further. The waveform on the wall display sharpens.",
              "",
              "2 more relays. The signal grows.",
            ],
            [
              "Second relay. The crystal resonator harmonizes with the signal. The beep gains a subharmonic — a deeper tone underneath, almost a voice.",
              "",
              "1 more relay. Almost there.",
            ],
            [
              "The third relay connects. The Amplifier Room fills with sound — not noise, MUSIC. The beep resolves into a chord. Three frequencies, perfectly tuned. A voice buried in the signal, almost breaking through.",
              "",
              "The signal is at full power. Someone is going to hear it.",
            ],
          ];
          const idx = Math.min(activated, relayTexts.length - 1);
          return {
            text: relayTexts[idx],
            setFlag: { key: "ch16_relays", value: newCount },
            audioCue: "chime",
          };
        }
      }

      if (
        activated >= 3 &&
        cmd.verb === "go" &&
        (cmd.direction === "up" ||
          cmd.direction === "forward" ||
          cmd.direction === "north" ||
          cmd.direction === "stairs")
      ) {
        return {
          text: [
            "You climb to the top of the tower. The signal is so loud it's physical, vibrating in your teeth, your bones, your thoughts.",
          ],
          newRoom: "16.2",
        };
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            activated >= 3
              ? "The signal at full power. The beep has become a chord — three frequencies in harmony. And buried in the chord, audible: a voice. Saying something. The signal has been a voice this entire time — trying to speak through the static, through the distance, through the years."
              : "The beep is louder here than anywhere. But it's still encoded — still a pattern, not a voice. The signal strains to break through. It needs more power. Louder enough to hear.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "16.2",
    part: 5,
    chapter: 16,
    name: "The Antenna",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const calibrated = state.flags["ch16_calibrated"] === true;
      const secondDecoded = state.flags["ch16_second_decoded"] === true;
      let desc =
        "The top of the tower. Open sky, gray, featureless, but HERE, at the antenna's peak, the sky has texture. Waves in it. Ripples, slow, like something on the other side pressing against a membrane.\n\n";
      desc +=
        "The antenna: massive. A lattice of metal and crystal, pointing UP. Not at the world — AWAY from it. At the place outside. The signal isn't being broadcast through the Shifted Land. It's being broadcast OUT of it. Through the parallax gap. To the other side of the screen.\n\n";

      if (!calibrated) {
        desc += "The inscription on the antenna base:\n\n";
        desc += '> **"IF YOU CAN HEAR THIS, I\'M STILL HERE."**\n';
        desc += '> **"THE DOOR IS STILL CLOSED."**\n';
        desc += '> **"BUT I\'M STILL HERE."**\n\n';
        desc +=
          "A calibration dial sits at the base of the antenna. The signal is powerful but garbled, full power, not full clarity.";
      } else if (!secondDecoded) {
        desc +=
          "The antenna is calibrated. The first signal is clear — crystal clear, for the first time. Not a beep. A VOICE.\n\n";
        desc += "The message plays. You know what it says:\n";
        desc += '> **"ARE YOU THERE. I LOVE YOU. I\'M SORRY. I FOUND A WAY."**\n\n';
        desc += "Four sentences. The beep you have followed since the Void.\n\n";
        desc +=
          "But the console isn't quiet. Beneath the decoded message, the waveform shifts. There's a second signal. Fainter. Steadier. It's been here the whole time — a carrier wave keeping the first signal alive.\n\n";
        desc +=
          "A second layer pulses beneath the first, in the display. Different rhythm. Not Morse. The calibration dial still has travel — other frequencies, buried in the carrier.";
      } else {
        desc += "The antenna is calibrated. Two signals now, layered in the display.\n\n";
        desc +=
          'The first — the broadcast:\n> **"ARE YOU THERE. I LOVE YOU. I\'M SORRY. I FOUND A WAY."**\n\n';
        desc +=
          'The second — beneath it, steadier. The carrier that kept the first alive. And in that carrier, a response:\n> **"RECEIVED. TOWER RUNNING. STILL HERE."**\nLogged. Maintained. Quiet.\n\n';
        desc +=
          "One signal calling into the gap between worlds. One signal keeping the call going out.\n\n";
        desc += "DOWN: the tower stairs. The signal follows you. Both of them now.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const calibrated = state.flags["ch16_calibrated"] === true;
      const secondDecoded = state.flags["ch16_second_decoded"] === true;

      if (
        !calibrated &&
        (cmd.verb === "use" ||
          cmd.verb === "turn" ||
          cmd.raw.includes("calibrate") ||
          cmd.raw.includes("adjust") ||
          cmd.raw.includes("dial") ||
          cmd.raw.includes("tune"))
      ) {
        return {
          text: [
            "You turn the calibration dial. The antenna adjusts, a fraction of a degree, then another. The waveform on the display shifts. The garbled signal sharpens.",
            "",
            "Static clears. Harmonics align. The subharmonic that has been trying to be a voice since the Amplifier — BREAKS THROUGH.",
            "",
            "The beep becomes speech.",
            "",
            '> **"ARE YOU THERE."**',
            '> **"I LOVE YOU."**',
            '> **"I\'M SORRY."**',
            '> **"I FOUND A WAY."**',
            '> **"ARE YOU THERE."**',
            "",
            "The message loops back to the start.",
            "",
            "Your hand is still on the dial. The whole tower is humming — walls, floor, the iron of the stairs — as if the building had been holding those words in its throat since before you fell.",
          ],
          setFlag: { key: "ch16_calibrated", value: true },
          audioCue: "chime",
        };
      }

      if (
        calibrated &&
        !secondDecoded &&
        (cmd.verb === "turn" ||
          cmd.verb === "use" ||
          cmd.raw.includes("tune") ||
          cmd.raw.includes("calibrate") ||
          cmd.raw.includes("carrier") ||
          cmd.raw.includes("second") ||
          cmd.raw.includes("frequency") ||
          cmd.raw.includes("adjust") ||
          cmd.raw.includes("dial"))
      ) {
        return {
          text: [
            "You turn the dial past the first signal — past the broadcast, past the voice — down into the steady band beneath. The carrier wave fills the display.",
            "",
            "The notches sharpen into a pulse train. Seven-beat groups, repeating:",
            "",
            "> 1010010 / 1000101 / 1000011 / 1000101 / 1001001 / 1010110 / 1000101 / 1000100 / ...",
            "> (seven beats each. on and off. read as letters.)",
            "",
            "Binary. ASCII. The oldest machine code there is, older than Morse, older than the tower. Someone learned it just to answer.",
            "",
            "The pattern resolves. The carrier speaks:",
            "",
            '> **"RECEIVED."**',
            '> **"TOWER RUNNING."**',
            '> **"STILL HERE."**',
            "",
            "Three lines. Logged, not sung. The carrier hums beneath the broadcast, holding it up.",
          ],
          setFlag: { key: "ch16_second_decoded", value: true },
          audioCue: "chime",
        };
      }

      if (cmd.verb === "listen") {
        if (calibrated && secondDecoded) {
          return {
            text: [
              'Two signals now, layered in the air. The broadcast loops overhead — "ARE YOU THERE. I LOVE YOU. I\'M SORRY. I FOUND A WAY." And beneath it, steady as a heartbeat, the carrier: "RECEIVED. TOWER RUNNING. STILL HERE." Both looping. Both going out through the gap in the sky, toward whoever is on the other side of the screen.',
            ],
          };
        }
        if (calibrated) {
          return {
            text: [
              '"ARE YOU THERE. I LOVE YOU. I\'M SORRY. I FOUND A WAY. ARE YOU THERE."',
              "",
              "The signal loops. But underneath the voice there's a second tone. Steady. Level. A carrier hum that has been holding the broadcast up the whole time. It has its own rhythm. Its own message. You haven't tuned to it yet.",
            ],
          };
        }
        return {
          text: [
            "The signal is loud but garbled, full power without calibration. The signal fights through static. Something is in there, buried. Waiting to be heard.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          calibrated &&
          !secondDecoded &&
          (cmd.noun.includes("interference") ||
            cmd.noun.includes("second") ||
            cmd.noun.includes("carrier") ||
            cmd.noun.includes("waveform") ||
            cmd.noun.includes("console") ||
            cmd.noun.includes("display") ||
            cmd.noun.includes("frequency") ||
            cmd.noun.includes("pulse") ||
            cmd.noun.includes("pattern") ||
            cmd.noun.includes("static") ||
            cmd.noun.includes("layer") ||
            cmd.noun.includes("signal"))
        ) {
          return {
            text: [
              "Beneath the broadcast, the waveform display shows a second layer. Where the first signal pulses loud and bright, Morse, urgent, a voice shouting into the void, this one is steady. Level. A flat carrier line, broken at intervals by small notches.",
              "",
              "Not Morse. Something else. The notches come in groups of seven: on, off, on, off. Binary. A code beneath the code.",
              "",
              "It has been running under the broadcast the whole time. The carrier that holds the first signal up. And it carries its own message, faint, terse, waiting to be read.",
              "",
              "The calibration dial still has travel. Other frequencies. You could tune past the broadcast, into the carrier beneath.",
            ],
          };
        }
        if (
          cmd.noun.includes("sky") ||
          cmd.noun.includes("ripple") ||
          cmd.noun.includes("wave") ||
          cmd.noun.includes("above")
        ) {
          return {
            text: [
              "The sky above the antenna has texture: ripples, waves, something on the other side is pressing through. The parallax gap. The seam between viewpoints. The signal is aimed directly at it, broadcasting through the gap to whatever is on the other side of the screen.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("base") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              '> **"IF YOU CAN HEAR THIS, I\'M STILL HERE."**\n> **"THE DOOR IS STILL CLOSED."**\n> **"BUT I\'M STILL HERE."**',
            ],
          };
        }
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "down" ||
          cmd.direction === "back" ||
          cmd.direction === "south" ||
          cmd.direction === "leave")
      ) {
        if (calibrated && !secondDecoded) {
          return {
            text: [
              "You turn to leave. And the console hums. Not the broadcast. Something underneath it. The second signal. Steady. Present. Insistent.",
              "",
              "There's something else here. A second layer beneath the first. The dial still has travel. You haven't tuned to it yet.",
            ],
          };
        }
        return {
          text: [
            "You descend the tower. The signal follows you down the stairs.",
            "",
            "The wasteland stretches ahead. Beyond it: a familiar shape. A crossroads. The one from the beginning.",
            "",
            "You've been here before.",
          ],
          newRoom: "17.0",
        };
      }

      return null;
    },
  },
];
