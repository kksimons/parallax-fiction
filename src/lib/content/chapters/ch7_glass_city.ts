import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH7_ROOMS: Room[] = [
  {
    id: "7.0",
    part: 4,
    chapter: 7,
    name: "The Glass Streets",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const visited = state.visitedRooms.includes("7.0");
      const solved = state.flags["ch7_solved"] === true;

      let desc = "";

      if (!visited) {
        desc = "A city. Made entirely of glass.\n\n";
        desc +=
          "Transparent towers rise on every side: streets of glass, crystalline bridges, buildings that refract light into prismatic shards. Beautiful. Precise. And wrong.\n\n";
        desc +=
          "The wrongness is subtle. The streets are laid out in a grid, neat, logical, but at every intersection one detail doesn't fit. Something small. Something most eyes would skim past. You have to look for it — and once you see one, you start to see them everywhere.\n\n";
      } else {
        desc =
          "The glass city. Transparent towers, prismatic light, wrong details on every street.\n\n";
      }

      desc +=
        "The towers are glass. Every surface throws your reflection back — dozens of you, slightly misaligned, none facing the right way. The beep is detuned here, phase-shifted. The signal hits the glass and comes back altered, a half-step off-key.\n\n";

      if (!solved) {
        desc +=
          "The grid branches endlessly: every intersection identical, every choice the same. At three intersections, objects catch the eye: a door, a statue, a sign. The wrongness threads through it all, but the pattern isn't clear yet.";
      } else {
        desc +=
          "You've learned to read the city. The wrong details frame the one right thing — the warm shape the copy preserved perfectly. It points the way forward.\n\n";
        desc += "Ahead: the city's core.";
      }

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("7.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 7: The Glass City",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const solved = state.flags["ch7_solved"] === true;
      const foundTrue = state.flags["ch7_found_true"] === true;
      const sawDoor = state.flags["ch7_door"] === true;
      const sawStatue = state.flags["ch7_statue"] === true;
      const sawSign = state.flags["ch7_sign"] === true;
      const allFlaws = sawDoor && sawStatue && sawSign;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("door") ||
          cmd.noun.includes("number") ||
          cmd.noun.includes("5891") ||
          cmd.noun.includes("1985") ||
          cmd.noun.includes("numeral")
        ) {
          if (sawDoor) {
            return {
              text: [
                "The door numbered 5891. In the glass reflection: 1985. A year, turned backward.",
                "",
                "You look closer. Below the numerals, scratched by hand — not stamped, not grown into the crystal, but scratched, quick and urgent — a second inscription:",
                "",
                '> *"This is where it started. This is the year I began building."*',
                "",
                "The scratch marks are fresh in a city where nothing else has changed. Whoever wrote this came back. Or never left.",
              ],
            };
          }
          const flags: { key: string; value: boolean | number | string }[] = [
            { key: "ch7_door", value: true },
          ];
          if (sawStatue && sawSign && foundTrue) {
            flags.push({ key: "ch7_solved", value: true });
          }
          return {
            text: [
              "At the first intersection, a glass door. Set into it, in metal numerals:",
              "",
              "> **5891**",
              "",
              "The number means nothing head-on. But the tower behind the door is a mirror, and when you read the numerals in its surface they reverse:",
              "",
              "> **1985**",
              "",
              "A year. Someone's year. The copy kept the digits and flipped their order, the way a mirror flips everything it touches.",
              "",
              "The mirror-tower faces the city's center.",
            ],
            setFlags: flags,
          };
        }

        if (
          cmd.noun.includes("statue") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("sculpt")
        ) {
          if (sawStatue) {
            return {
              text: [
                "The backward-facing statue. Its gaze points inward, toward the city's core.",
                "",
                "You look again at the mismatched proportions — the tall torso, the short legs. Two bodies pressed into one frame.",
                "",
                "You get the shape. You lose the warmth.",
              ],
            };
          }
          const flags: { key: string; value: boolean | number | string }[] = [
            { key: "ch7_statue", value: true },
          ];
          if (sawDoor && sawSign && foundTrue) {
            flags.push({ key: "ch7_solved", value: true });
          }
          return {
            text: [
              "At the second intersection stands a glass figure — a statue, mid-stride.",
              "",
              "It faces backward. Not toward where it walks, but toward where it came from.",
              "Its glass eyes look past you, fixed on the city's center.",
              "",
              "The proportions are wrong. The torso belongs to a taller body, the legs to a shorter one — as if two people had been pressed into one frame at the waist. A copy made from a copy, each generation losing what the original had.",
              "",
              "A figure in flight, its gaze pulled inward.",
            ],
            setFlags: flags,
          };
        }

        if (
          cmd.noun.includes("sign") ||
          cmd.noun.includes("letters") ||
          cmd.noun.includes("word") ||
          cmd.noun.includes("mutiny") ||
          cmd.noun.includes("ytimnum")
        ) {
          if (sawSign) {
            return {
              text: [
                "The sign reading YTIMNUM. In the glass reflection: MUTINY.",
                "",
                "But you notice more this time. The letters are stamped deeper than the other signs — pressed hard into the glass, the way you press when you're angry. Or when you're certain.",
                "",
                "MUTINY. Someone named a thing and reversed it. Too dangerous to show directly, too important to leave out.",
                "",
                "Whoever built this city wanted you to find the word. They just couldn't let it face forward.",
              ],
            };
          }
          const flags: { key: string; value: boolean | number | string }[] = [
            { key: "ch7_sign", value: true },
          ];
          if (sawDoor && sawStatue && foundTrue) {
            flags.push({ key: "ch7_solved", value: true });
          }
          return {
            text: [
              "A street sign hangs at the third intersection. Letters stamped into the glass:",
              "",
              "> **YTIMNUM**",
              "",
              "Meaningless head-on. But the tower behind the sign is a mirror, and in its surface the letters snap into focus:",
              "",
              "> **MUTINY**",
              "",
              "Mutiny. Someone carved the word into a sign and reversed it — buried in plain sight, legible only backward.",
              "",
              "The sign-post angles toward the city's center.",
            ],
            setFlags: flags,
          };
        }

        if (
          cmd.noun.includes("warm") ||
          cmd.noun.includes("egg") ||
          cmd.noun.includes("round") ||
          cmd.noun.includes("shape") ||
          cmd.noun.includes("glow") ||
          cmd.noun.includes("mold") ||
          cmd.noun.includes("amber") ||
          cmd.noun.includes("orange") ||
          cmd.noun.includes("desk") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("inside") ||
          cmd.noun.includes("chair")
        ) {
          if (solved) {
            return {
              text: [
                "The warm shape through the glass — small, round, glowing faintly on a desk inside the nearest tower. The egg-mold. The one thing the copy preserved perfectly. It points the same way every flaw does: inward, toward the core.",
              ],
            };
          }
          const flags: { key: string; value: boolean | number | string }[] = [
            { key: "ch7_found_true", value: true },
          ];
          if (allFlaws) {
            flags.push({ key: "ch7_solved", value: true });
          }
          return {
            text: [
              "You look past the prismatic surfaces, through the transparent walls of the towers. Inside every room: the same desk, the same chair, the same empty workspace.",
              "",
              "Except one thing. On the nearest desk, through the glass: a small, round shape. It glows faintly — warm. Amber. Not glass; never glass. Everything else in this city is cold and refractive, but this shape holds warmth. It is the mold of what was round, heavy, alive.",
              "",
              "The egg. The copy got every detail wrong, but it preserved this one shape perfectly.",
            ],
            setFlags: flags,
          };
        }

        if (
          !solved &&
          (cmd.noun.includes("intersection") ||
            cmd.noun.includes("street") ||
            cmd.noun.includes("detail") ||
            cmd.noun.includes("wrong") ||
            cmd.noun.includes("mistake") ||
            cmd.noun.includes("city"))
        ) {
          return {
            text: [
              "You study the intersections. Each branches two ways; each feels almost right, but not quite.",
              "",
              "The wrong details are the only landmarks here — and every one faces the same way. Inward. Toward the center.",
            ],
          };
        }

        if (
          cmd.noun.includes("glass") ||
          cmd.noun.includes("tower") ||
          cmd.noun.includes("building")
        ) {
          return {
            text: [
              "Glass. Everywhere glass. Transparent, refractive, prismatic. It throws your reflection back from every surface — dozens of you, slightly misaligned, none of them quite facing the right way. The city is beautiful and precise and utterly lifeless. No one lives here. No one ever did.",
              "",
              "Through the transparent walls, the rooms are visible: rows of identical desks, identical chairs, identical empty workspaces — each a perfect copy of the last, reproduced with mechanical precision. The same room, again and again and again, filling every tower on every street.",
            ],
          };
        }
        if (
          cmd.noun.includes("reflection") ||
          cmd.noun.includes("reflections") ||
          cmd.noun.includes("reflect")
        ) {
          return {
            text: [
              "Dozens of you. From every angle. Each one slightly off — the Reflection's hand too far left, the Reflection's face turned a degree wrong. None of them quite facing you.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("signal") ||
          cmd.noun.includes("sound")
        ) {
          return {
            text: [
              "The beep is wrong here. Phase-shifted — the signal bounces off the glass and comes back detuned, a half-step flat. Like a recording of a recording.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is detuned. Phase-shifted. Every glass surface catches the signal and sends it back wrong. The original beep is there — beneath the reflections — but you have to listen past the echoes to find it.",
          ],
        };
      }

      if (
        solved &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "right")
      ) {
        const detailsSeen: string[] = [];
        if (sawDoor) detailsSeen.push("the door numbered 1985");
        if (sawStatue) detailsSeen.push("the backward-facing statue");
        if (sawSign) detailsSeen.push("the sign that reads MUTINY");
        const detailsText =
          detailsSeen.length > 1
            ? detailsSeen.slice(0, -1).join(", ") + " and " + detailsSeen[detailsSeen.length - 1]
            : detailsSeen[0];
        return {
          text: [
            `You follow the wrong details through the glass city, ${detailsText}.`,
            "",
            "Each imperfection points the same way. The towers thin. The streets widen. And at the center of the city: a plaza. Open. Empty. And at the center of the plaza: nothing.",
          ],
          newRoom: "7.1",
        };
      }

      if (
        !solved &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "left" || cmd.direction === "right")
      ) {
        return {
          text: [
            "You walk. The grid of glass folds you back. Every intersection mirrors the last — identical desks, identical chairs, identical seamless doors, identical rooms behind them.",
            "",
            "But something at each junction is off. A detail that doesn't belong. You pass three, four, five of them before it lands: the wrongness is the only thing that changes. Everything correct is the same. Only the mistakes are unique.",
            "",
            "The mistakes are the landmarks. They might lead somewhere the perfection doesn't.",
          ],
        };
      }

      if (cmd.verb === "crack") {
        return {
          text: [
            "You strike the glass. It rings — a clear, deep tone, like a bell, like struck crystal — and does not crack.",
            "",
            "The force of the blow doesn't break the surface. The glass absorbs it and gives it back as sound. Every strike becomes music. Every attempt to shatter it becomes part of its song.",
          ],
        };
      }
      if (
        cmd.verb === "go" &&
        cmd.noun &&
        (cmd.noun.includes("tower") ||
          cmd.noun.includes("building") ||
          cmd.noun.includes("door") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("office"))
      ) {
        return {
          text: [
            "You approach the nearest tower. Its glass door is seamless — no handle, no seam, no hinge. You can see everything inside: the desk, the chair, the empty workspace.",
            "",
            "But you can't get in. The door won't open because it was never meant to open.",
            "",
            "This city was never lived in. It was only ever looked at.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "7.1",
    part: 4,
    chapter: 7,
    name: "The Core",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc = "The center of the glass city.\n\n";
      desc +=
        "An open plaza, circular, paved with a single unbroken sheet of glass. Your footsteps ring on it and keep ringing — no walls close enough to stop the sound, so it just fades into the towers that ring the plaza like hollow witnesses. At the center: a pedestal.\n\n";
      desc += "The pedestal is empty.\n\n";
      desc +=
        "Something was here. The whole city was built around this spot — a mold cast from an absence, every street a map of what was lost.\n\n";
      desc += "On the pedestal, an inscription:\n\n";
      desc += '> **"I made this in the image of something I lost."**\n\n';
      desc += '> **"The image is perfect."**\n\n';
      desc += '> **"The loss is permanent."**\n\n';
      desc += "The beep is faint here — muffled, as if the empty pedestal drinks it down.";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("pedestal") ||
          cmd.noun.includes("base") ||
          cmd.noun.includes("empty") ||
          cmd.noun.includes("center")
        ) {
          return {
            text: [
              "The pedestal is glass, clear, smooth, shaped to hold something specific. The shape is worn into the surface: a depression, a mold. Whatever sat here was round, heavy, warm.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("writing")
        ) {
          return {
            text: [
              '> **"I made this in the image of something I lost."**',
              '> **"The image is perfect."**',
              '> **"The loss is permanent."**',
              "",
              "Carved in the glass itself — not etched, but grown into the crystal structure. The words are part of the city.",
            ],
          };
        }
        if (
          cmd.noun.includes("plaza") ||
          cmd.noun.includes("tower") ||
          cmd.noun.includes("glass")
        ) {
          return {
            text: [
              "The plaza is silent. The glass towers watch like hollow witnesses.",
            ],
          };
        }
      }

      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "You leave the empty pedestal. The glass city recedes behind you, towers dimming, streets unwinding, the copy collapsing back into the mist of the cloud sea.",
            "",
            "You walk south. The glass gives way to stone. The air dries. The beep returns to its proper pitch — the phase-shift fading as you leave the copy behind.",
            "",
            "Ahead: heat. Sand. Gold dunes under a white sky.",
          ],
          newRoom: "8.0",
        };
      }

      if (cmd.verb === "use") {
        const pedNoun =
          cmd.noun.includes("pedestal") ||
          cmd.noun.includes("mold") ||
          cmd.noun.includes("glass") ||
          cmd.noun.includes("base");
        const pedNoun2 =
          cmd.noun2 &&
          (cmd.noun2.includes("pedestal") ||
            cmd.noun2.includes("mold") ||
            cmd.noun2.includes("base") ||
            cmd.noun2.includes("glass"));
        const handNoun =
          cmd.noun.includes("hand") || cmd.noun.includes("palm") || cmd.noun.includes("finger");
        if (pedNoun || (handNoun && pedNoun2)) {
          return {
            text: [
              "You reach out and lay your palm against the glass of the pedestal.",
              "",
              "It is warm. Body-temperature. Not cold, not refractive — warm, the way skin is warm, the way something alive is warm.",
              "",
              "And the mold in its surface fits your palm. Perfectly. The curve, the weight, the shape of something round and heavy that isn't there. Your hand fills the absence exactly.",
              "",
              "The glass remembers what sat here. Your hand is the same shape as the absence. The same warmth. The same size.",
              "",
              "You pull your hand away. The warmth lingers on your skin, slow to fade.",
            ],
          };
        }
      }
      if (cmd.verb === "talk") {
        return {
          text: [
            "You speak. The words leave your mouth and strike the glass towers and come back — clear, whole, unaltered.",
            "",
            "No one answers. The towers stand in silence.",
            "",
            "But the glass held your words. They are in there now, somewhere in the crystal, intact. Someone could find them. Someone could hear them someday.",
          ],
        };
      }
      if (cmd.verb === "wait") {
        return {
          text: [
            "You stand in the plaza. The silence here is total. The pedestal glows, faint and steady.",
          ],
        };
      }

      return null;
    },
  },
];
