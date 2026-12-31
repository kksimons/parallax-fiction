import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH11_ROOMS: Room[] = [
  {
    id: "11.0",
    part: 4,
    chapter: 11,
    name: "The Whispering Caves",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const playerMessage = state.flags["ch11_player_message"] as string | undefined;
      const replied = state.flags["ch11_replied"] === true;
      const heardChain = state.flags["ch11_heard_chain"] === true;
      let desc =
        "Crystalline caves, the walls geode in purple, amber, and clear, carrying sound the way glass carries light until every footstep and breath multiplies into architecture.\n\n";
      desc +=
        "Scratched messages cover every surface, some grown over by the geode, some fresh. They answer each other — a conversation held across decades, each voice leaving something for the next hand to find.\n\n";
      desc += "The beep is different here, a chorus of signals, none of them alone.\n\n";
      if (playerMessage) {
        desc += `\n\nYour own voice is here too, now: *"${playerMessage}"* Fresh. The newest link. The crystal is already holding it, already amplifying it.`;
      } else {
        desc +=
          "\n\nThe walls are smooth in places. Room for one more. You could add your own voice to the chain — if you knew where it fit.";
      }

      desc +=
        "\n\nNorth, the passage is sealed. Crystal has grown across it — not a wall, but a membrane. It hums with a single low note, the oldest frequency in the caves, the one the deepest message was scratched in. It listens.";
      desc += '\n\n> "EACH VOICE ANSWERED THE ONE BEFORE. THE CHAIN IS NOT COMPLETE."';

      if (replied) {
        desc +=
          "\n\nThe seal has gone quiet. Still. Open. The passage to the oldest messages waits.";
      } else if (heardChain) {
        desc +=
          "\n\nYou've heard the chain now — seven voices, each answering the one before. The seal hums the oldest note, waiting for the next voice to finish it.";
      } else {
        desc +=
          "\n\nThe seal carries the oldest note. It is waiting for someone who heard the whole chain to speak.";
      }

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("11.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 11: The Whispering Caves",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "talk" && cmd.noun) {
        const message = cmd.noun.trim();
        const heardChain = state.flags["ch11_heard_chain"] === true;
        const replied = state.flags["ch11_replied"] === true;
        const foundBuriedVoice = state.flags["ch11_found_buried_voice"] === true;

        if (!heardChain) {
          return {
            text: [
              `Your voice enters the crystal: "${message}."`,
              "",
              'The geode catches it, amplifies it — but the echo comes back wrong. Layered beneath your words, older voices surface and drown: "...come back... promise..." Then your voice overwhelms them.',
              "",
              "The seal hums, unchanged. It carries the oldest note — the one that started everything. It isn't rejecting your words.",
            ],
          };
        }

        if (heardChain && !foundBuriedVoice) {
          return {
            text: [
              `Your voice enters the crystal: "${message}."`,
              "",
              "The chain stirs. Voices shift, making room. But your words won't settle. They slide past the smooth place between the maker and the first traveler. The gap where no voice is.",
              "",
              "The seal stays closed. Not because your words are wrong. Because something that should be here isn't. The crystal hums where a voice should be. Muffled, pressing, unable to surface.",
              "",
              "The chain can't close around a silence.",
            ],
          };
        }

        if (!replied) {
          return {
            text: [
              `Your voice enters the crystal: "${message}."`,
              "",
              "This time the echo finds the smooth place — and fills it.",
              "",
              "The words the crystal couldn't hold, you carry now. Not the eighth link in the chain. The missing one. The voice that tried to surface and couldn't.",
              "",
              "The seal goes quiet. Then still. Then open.",
            ],
            setFlags: [
              { key: "ch11_player_message", value: message },
              { key: "ch11_replied", value: true },
            ],
            audioCue: "chime",
          };
        }

        return {
          text: [
            `Your voice enters the crystal: "${message}."`,
            "",
            "The geode takes it immediately. Your words echo once, twice, then fold into the chorus. Another link. The next traveler will hear it.",
          ],
          setFlag: { key: "ch11_player_message", value: message },
        };
      }

      if (cmd.verb === "talk") {
        const heardChain = state.flags["ch11_heard_chain"] === true;
        if (!heardChain) {
          return {
            text: [
              "You open your mouth. The cave seizes the sound, layers it, throws it back wrong — your voice crowding out something older trying to surface.",
              "",
              "The seal hums, unmoved. It isn't ready for your voice yet. It wants you to hear the others first.",
            ],
          };
        }
        return {
          text: [
            "The crystal hums under your words, ready to hold them.",
            "",
            "Say something. The chain is waiting for its next link.",
          ],
        };
      }

      const scratchMatch = cmd.raw.match(/^(?:scratch|write|carve|inscribe|etch|sign)\s+(.+)/);
      if (scratchMatch) {
        const message = scratchMatch[1].trim();
        const heardChain = state.flags["ch11_heard_chain"] === true;
        const replied = state.flags["ch11_replied"] === true;
        const foundBuriedVoice = state.flags["ch11_found_buried_voice"] === true;

        if (!heardChain) {
          return {
            text: [
              `Your scratches enter the crystal: "${message}."`,
              "",
              'The geode takes the marks — but the echo comes back wrong. Layered beneath your scratches, older voices surface and drown: "...come back... promise..." Then your marks overwhelm them.',
              "",
              "The seal hums, unchanged. It carries the oldest note — the one that started everything. It isn't rejecting your words.",
            ],
          };
        }

        if (heardChain && !foundBuriedVoice) {
          return {
            text: [
              `Your scratches enter the crystal: "${message}."`,
              "",
              "The chain stirs. Voices shift, making room. But your words won't settle. They slide past the smooth place between the maker and the first traveler. The gap where no voice is.",
              "",
              "The seal stays closed. Not because your words are wrong. Because something that should be here isn't. The crystal hums where a voice should be. Muffled, pressing, unable to surface.",
              "",
              "The chain can't close around a silence.",
            ],
          };
        }

        if (!replied) {
          return {
            text: [
              `Your scratches enter the crystal: "${message}."`,
              "",
              "This time the echo finds the smooth place — and fills it.",
              "",
              "The words the crystal couldn't hold, you carry now. Not the eighth link in the chain. The missing one. The voice that tried to surface and couldn't.",
              "",
              "The seal goes quiet. Then still. Then open.",
            ],
            setFlags: [
              { key: "ch11_player_message", value: message },
              { key: "ch11_replied", value: true },
            ],
            audioCue: "chime",
          };
        }

        return {
          text: [
            `Your scratches enter the crystal: "${message}."`,
            "",
            "The scratches glow faintly, then settle into the surface, becoming part of the wall as if they had always been there. Another link. The next traveler will read it.",
          ],
          setFlag: { key: "ch11_player_message", value: message },
        };
      }

      if (/^(?:scratch|write|carve|inscribe|etch|sign)$/.test(cmd.raw)) {
        const heardChain = state.flags["ch11_heard_chain"] === true;
        return {
          text: [
            "You touch the crystal wall. It hums under your fingers, ready to hold whatever you scratch into it.",
            ...(heardChain ? ["", "The crystal hums. Ready."] : []),
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("beep")) {
          return {
            text: [
              "The beep. Your beep. The one that's been with you since the start, closer to a heartbeat than a signal here, where every sound is held and given back.",
              "",
              "In these caves it isn't alone. It's one voice among dozens. But it's still yours.",
            ],
          };
        }
        if (cmd.noun.includes("hand") || cmd.noun.includes("finger") || cmd.noun.includes("palm")) {
          return {
            text: [
              "You press your hand to the crystal. The wall is warm — warmer than stone has any right to be. Beneath your palm, every frequency in the cave vibrates at once: the voices, the hum, the oldest note. The crystal knows you're here.",
            ],
          };
        }
        if (cmd.noun.includes("promise")) {
          return {
            text: [
              '> *"I built this place for us. I have to go. I\'ll come back. I promise."*',
              "",
              "The oldest message. The maker's. A promise scratched into the first crystal — kept in echoes, in structures.",
            ],
          };
        }
        if (
          cmd.noun.includes("maker") ||
          cmd.noun.includes("traveler") ||
          cmd.noun.includes("traveller") ||
          cmd.noun.includes("figure")
        ) {
          return {
            text: [
              "The maker built this place: the caves, the messages, the chain. Then left. Then promised to come back. Every voice after was a stranger who fell through the parallax and found the maker's hand already waiting in the crystal.",
            ],
          };
        }
        if (cmd.noun.includes("inscrip")) {
          return {
            text: [
              '> "EACH VOICE ANSWERED THE ONE BEFORE. THE CHAIN IS NOT COMPLETE."',
              "",
              "Carved beside the seal. The chain it names runs through every message in these caves — voice answering voice, year answering year. It ends where you stand. Incomplete.",
            ],
          };
        }
        if (
          cmd.noun.includes("seal") ||
          cmd.noun.includes("barrier") ||
          cmd.noun.includes("membrane")
        ) {
          const heardChain = state.flags["ch11_heard_chain"] === true;
          const replied = state.flags["ch11_replied"] === true;
          if (replied) {
            return {
              text: [
                "The seal is open. Where the membrane hummed, the crystal has thinned to nothing. Your voice answered it. The passage waits.",
              ],
            };
          }
          const base: string[] = [
            "The crystal pulses with the oldest message's frequency — the first voice, the maker's, grown deepest into the geode. It isn't locked. It's listening. For the next voice in the chain.",
            "",
            "It doesn't want a key or a code. It wants someone who heard the whole conversation to answer it. To add the next link.",
          ];
          if (heardChain) {
            base.push(
              "",
              "You've heard them all now, oldest to newest. The seal hums the first note — waiting for yours to finish the chain.",
            );
          } else {
            base.push(
              "",
              "On the wall beside it, carved deep:",
              '> "EACH VOICE ANSWERED THE ONE BEFORE. THE CHAIN IS NOT COMPLETE."',
            );
          }
          if (state.flags["2.3b_conch_second_listen"]) {
            base.push(
              "",
              "The hum of the seal — you recognize it. It's the same hum you heard through the conch shell in the hidden grove. The Maintainer's sound. The shell remembered it, and here it is, alive in the crystal.",
            );
          }
          return { text: base };
        }
        if (
          cmd.noun.includes("smooth") ||
          cmd.noun.includes("gap") ||
          cmd.noun.includes("silent") ||
          cmd.noun.includes("hum") ||
          cmd.noun.includes("missing") ||
          cmd.noun.includes("between") ||
          cmd.noun.includes("blank")
        ) {
          const foundBuriedVoice = state.flags["ch11_found_buried_voice"] === true;
          if (foundBuriedVoice) {
            return {
              text: [
                "You press your ear to the smooth crystal again. The hum is still there — the shape of words pressing from the other side, sealed in too deep to ever fully surface.",
                "",
                "You heard what there was to hear. The crystal holds the rest.",
                "",
                'The maker said "for us." The "us" never spoke. They tried. The crystal grew over them first.',
              ],
            };
          }
          return {
            text: [
              "You press your ear to the smooth crystal. The hum sharpens — not a voice, but the shape of one, vibrating against your skin like a word held behind teeth.",
              "",
              "Fragments. Fainter than the oldest message, fainter than anything in the caves:",
              "",
              "> \"...tried to... the door won't... I can see it but I can't... I'm still...\"",
              "",
              "Then nothing. The crystal holds the rest.",
              "",
              "You lift your head. The hum continues behind the wall — unfinished. Still trying.",
            ],
            setFlag: { key: "ch11_found_buried_voice", value: true },
            audioCue: "chime",
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("message") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("crystal") ||
          cmd.noun.includes("carv")
        ) {
          const playerMessage = state.flags["ch11_player_message"] as string | undefined;
          const lines: string[] = [
            "Messages scratched into the crystal walls. Read together, they answer each other — a conversation held in geode:",
            "",
            '> *"Who are you? I fell through the parallax. Is anyone there?"* — the first traveler',
            '> *"Made it through the storm. The melody helped."* — K.',
            '> *"Thank you, K. I would have walked into the wall."* — D. *(re: the melody)*',
            '> *"Following K.\'s advice about the storm — I made it too. Barely."* — anon',
            '> *"Fourth try on the riddle arch. WATER. Obviously WATER. But I had no water."* — Chet',
            "> *\"The crabs aren't attacking. They're writing. Took me forever.\"* — Chet",
            '> *"The balloon puzzle broke me. I dropped everything and still couldn\'t ignite the fifth."* — K.',
            "> *\"If you're reading this, you're not alone. We all fell. We all walked.\"* — D.",
            '> *"Like D. said — you\'re not alone. We all fell. We all walked."* — anon',
            '> *"Someone built this place for us. I don\'t know who. But they left the doors open."* — anon',
          ];
          if (playerMessage) {
            lines.push(`> *"${playerMessage}"* — you.`);
          }
          lines.push(
            "",
            "Years of messages. Decades. Each one a reply to the one before it — a hand reaching back through the crystal. On the wall they overlap, out of order. But the crystal knows the order. Listen, and it sorts them: oldest first, a chain voice answering voice.",
          );
          if (playerMessage) {
            lines.push("And yours. The newest voice in the chain.");
          }
          return { text: lines };
        }
        if (
          cmd.noun.includes("cave") ||
          cmd.noun.includes("crystal") ||
          cmd.noun.includes("geode")
        ) {
          return {
            text: [
              "The crystal walls amplify and preserve sound. Every whisper is held, replayed, layered — a choir of absent voices, kept in the stone.",
            ],
          };
        }
        if (
          cmd.noun.includes("voice") ||
          cmd.noun.includes("whisper") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("echo")
        ) {
          return {
            text: [
              "Voices. Dozens of them, overlapping. Each one a traveler who passed through. Each one leaving a word for the next. The cave holds them all — a library sorted by depth, oldest buried deepest.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        const heardChain = state.flags["ch11_heard_chain"] === true;
        const heardFragment = state.flags["ch11_heard_project_fragment"] === true;
        const foundBuriedVoice = state.flags["ch11_found_buried_voice"] === true;
        const heardHum = state.flags["ch11_heard_hum"] === true;
        const playerMessage = state.flags["ch11_player_message"] as string | undefined;

        if (
          cmd.noun &&
          (cmd.noun.includes("gap") ||
            cmd.noun.includes("hum") ||
            cmd.noun.includes("smooth") ||
            cmd.noun.includes("voice"))
        ) {
          if (foundBuriedVoice && !heardHum) {
            return {
              text: [
                "You lean into the smooth stretch of crystal. Behind the chorus of voices — beneath them — something steady.",
                "",
                "A hum. Not a voice. Steadier than any message. The sound of something being kept running, kept listening, kept ready.",
                "",
                "It has been here the whole time. You only hear it now because you pressed your ear to the silence.",
              ],
              setFlag: { key: "ch11_heard_hum", value: true },
              audioCue: "chime",
            };
          }
          if (heardHum) {
            return {
              text: [
                "You listen for the hum. It's still there — steady, low, beneath every voice in the cave.",
                "",
                "The sound of something being kept running. The maker didn't just leave messages behind. Something here is still listening back.",
              ],
            };
          }
        }

        const lines: string[] = [];

        lines.push(
          "You go still. The overlapping whispers settle — the crystal sorts them by depth, oldest first. You hear the conversation as it actually happened, voice answering voice across years.",
        );
        lines.push("");
        lines.push("The deepest voice, almost too faint, the geode grown thick around it:");
        lines.push(
          '> *"I built this place for us. I have to go. I\'ll come back. I promise."* — the maker',
        );
        lines.push("");
        lines.push("Lighter, startled, decades later:");
        lines.push(
          '> *"Who are you? I fell through the parallax. Is anyone there?"* — the first traveler',
        );
        lines.push("");
        lines.push('> *"Made it through the storm. The melody helped."* — K.');
        lines.push("");
        lines.push('> *"Thank you, K. I would have walked into the wall."* — D.');
        lines.push("");
        lines.push("> *\"The crabs aren't attacking. They're writing. Took me forever.\"* — Chet");
        lines.push("");
        lines.push(
          "> *\"If you're reading this, you're not alone. We all fell. We all walked.\"* — D.",
        );
        lines.push("");
        lines.push("And the newest, the one nearest the surface:");
        lines.push(
          '> *"Someone built this place for us. I don\'t know who. But they left the doors open."* — anon',
        );
        lines.push("");
        lines.push(
          "Seven voices. A chain, each one answering the one before, the way a conversation actually moves. It ends where you're standing. Incomplete. The seal hums the oldest note, the maker's, waiting for the eighth voice.",
        );
        lines.push("");
        if (foundBuriedVoice) {
          lines.push(
            "Between the maker and the first traveler — the crystal is smooth. But not silent. Not anymore. You found the voice pressed against the far side, too deep to fully surface. The buried voice murmurs beneath the others, just audible now that you know to listen for it.",
          );
        } else {
          lines.push(
            "Between the maker and the first traveler — the crystal is smooth. No scratch. No voice. Every other section carries marks, but here the geode grew uninterrupted. As if someone reached for the wall and the crystal closed over their hand before the words could take.",
          );
          lines.push("");
          lines.push(
            "The smooth place hums. A frequency with no voice attached. The only silent section in the caves.",
          );
        }

        if (playerMessage) {
          lines.push("", `And there, the newest link of all — yours: "${playerMessage}"`);
        }

        if (!heardFragment) {
          lines.push(
            "",
            "Threaded through the chorus, almost too faint to catch — an old transmission, corroded by time, surfacing once through the crystal like a shape in static:",
          );
          lines.push("");
          lines.push('> *"...the project gets us to the people. Don\'t forget that."*');
          lines.push(
            "",
            "Then it folds back into the chorus. You almost didn't hear it. But you did.",
          );
        }

        if (foundBuriedVoice && !heardHum) {
          lines.push(
            "",
            "And beneath everything: a hum. Not a voice. Steadier than any message. The sound of something being kept running. It has been here the whole time. You only hear it now because you stopped to listen for what was missing.",
          );
        }

        const flags: { key: string; value: boolean | number | string }[] = [];
        if (!heardChain) flags.push({ key: "ch11_heard_chain", value: true });
        if (!heardFragment) flags.push({ key: "ch11_heard_project_fragment", value: true });
        if (foundBuriedVoice && !heardHum) flags.push({ key: "ch11_heard_hum", value: true });

        if (flags.length === 0) {
          return { text: lines };
        }
        return { text: lines, setFlags: flags };
      }

      if (cmd.verb === "use" && (cmd.noun.includes("wall") || cmd.noun.includes("crystal"))) {
        return {
          text: [
            "The crystal is warm under your hand. It vibrates — not with one note but with dozens, layered, each a voice held in the geode.",
            "",
            "You can feel the messages as frequencies against your skin. A low hum for the oldest scratches. A brighter pitch for the new ones. The cave is a library you can read with your palm.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "deeper")
      ) {
        const replied = state.flags["ch11_replied"] === true;
        if (!replied) {
          const attempts = (state.flags["ch11_seal_attempts"] as number | undefined) ?? 0;
          const heardChain = state.flags["ch11_heard_chain"] === true;
          const foundBuriedVoice = state.flags["ch11_found_buried_voice"] === true;
          const lines: string[] = [
            "The passage is sealed. Crystal has grown across it — not a wall, but a membrane. It hums with the oldest note.",
            "",
            "It listens. As if waiting for a voice to join the chain.",
          ];
          if (attempts >= 1) {
            lines.push(
              "",
              "The seal hums the oldest note — the maker's. It wants the next voice. The one that comes after hearing the whole chain.",
            );
          }
          if (heardChain && !foundBuriedVoice) {
            lines.push(
              "",
              "But the chain has a gap in it. Between the maker and the first traveler, a stretch of smooth crystal where every other section carries scratches. The voices skip that spot — as if something was supposed to be there and never surfaced. Examine the gap. The seal won't close around a silence.",
            );
          }
          return {
            text: lines,
            setFlag: { key: "ch11_seal_attempts", value: attempts + 1 },
          };
        }
        return {
          text: [
            "You descend. The seal parts as you pass — the crystal thinning where your words answered it. The messages grow older as you go inward, the crystal thicker, the scratches fainter. The recent voices are behind you.",
            "",
            "You're approaching the oldest messages. The first scratches. The first voice.",
          ],
          newRoom: "11.1",
        };
      }

      return null;
    },
  },
  {
    id: "11.1",
    part: 4,
    chapter: 11,
    name: "The Oldest Message",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const read = state.flags["ch11_read_oldest"] === true;
      let desc =
        "The deepest chamber of the whispering caves. A small room, crystal walls on every side, glowing faintly with their own light. The oldest part of the cave. The first growth.\n\n";
      desc +=
        "On the far wall, embedded so deep in the crystal that the geode has grown around it: a single message. The oldest. The first scratch. The first voice.\n\n";

      if (read) {
        desc += "You've read it. The words sit in you:\n\n";
        desc += '> **"I built this place for us."**\n\n';
        desc += '> **"I have to go. I\'ll come back. I promise."**\n\n';
        desc += "North: the caves descend. The air grows wet. The crystal gives way to water.";
      } else {
        desc +=
          "The scratch is old — older than any other message in the caves. The crystal has grown over it, but the words are still legible. Someone carved them with intention. With love.\n\n";
        desc +=
          "The oldest scratch sits at the center, embedded so deep the crystal grew around it.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const read = state.flags["ch11_read_oldest"] === true;

      if (
        !read &&
        (cmd.verb === "look" || cmd.verb === "examine" || cmd.verb === "rub") &&
        (cmd.noun.includes("message") ||
          cmd.noun.includes("oldest") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("first") ||
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("crystal") ||
          cmd.noun.includes("carv"))
      ) {
        const lines: string[] = [
          "You read the oldest message. The crystal amplifies the words, and they echo through the cave like a voice speaking for the first time:",
          "",
          '> **"I built this place for us."**',
          '> **"I have to go. I\'ll come back. I promise."**',
          "",
          'Not "for me." For us.',
          "",
          "A promise. Left here before the geode grew over it. The beep pulses in the crystal — three seconds, three seconds — in time with the words.",
          "",
          "This was the first handprint.",
        ];
        return {
          text: lines,
          setFlag: { key: "ch11_read_oldest", value: true },
          audioCue: "chime",
        };
      }

      if (read && cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        const heardHum = state.flags["ch11_heard_hum"] === true;
        const lines: string[] = [
          "You leave the oldest message behind. The caves descend.",
          "",
          "The crystal thins. The air grows wet. Water seeps through the walls, pooling on the floor. The whispers fade, replaced by a deeper sound: bells, muffled, as if ringing underwater.",
        ];
        if (heardHum) {
          lines.push(
            "",
            "The hum goes with you — steady, low, the sound of something still running. The maker didn't just leave messages behind. Something here is still listening back.",
          );
        }
        return {
          text: lines,
          newRoom: "12.0",
        };
      }

      if (cmd.verb === "listen") {
        const lines: string[] = [
          'In this chamber, the echoes of the oldest message layer endlessly: "I built this place for us. I have to go. I\'ll come back. I promise." Over and over, growing fainter with each reflection, but never disappearing. The crystal holds the promise the way it holds everything: forever.',
        ];
        lines.push("");
        lines.push(
          "And beneath the words — closer here, louder than anywhere else in the caves — the hum. The Maintainer's sound. Not coming from the crystal. Coming from behind it. From whatever space the maker built this place against.",
        );
        return { text: lines };
      }

      return null;
    },
  },
];
