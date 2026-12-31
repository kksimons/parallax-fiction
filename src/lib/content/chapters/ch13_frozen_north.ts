import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

const PATTERN_ORDER = ["descended", "broke", "searched", "built"];
const PATTERN_SYMBOLS = ["▽", "✕", "◯", "△"];

export const CH13_ROOMS: Room[] = [
  {
    id: "13.0",
    part: 4,
    chapter: 13,
    name: "The Frozen Shore",
    illustration: undefined,
    audioMood: "explore",
    exits: { north: "13.1" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const visited = state.visitedRooms.includes("13.0");
      let desc = "";

      if (!visited) {
        desc =
          "The sand is gone. The heat is gone. Under your feet: ice. White, blue, cracking with the weight of your steps. The air is sharp, each breath a blade of cold that cuts your throat and clears your head.\n\n";
        desc +=
          "The sky is alive. Curtains of green and violet light ripple across the black, aurora borealis, silent and vast, turning the ice into a mirror of the sky.\n\n";
      } else {
        desc =
          "The frozen shore. Ice in every direction. The aurora ripples overhead. Your breath crystallizes and falls.\n\n";
      }

      desc +=
        "The beep is different here. Clear. Cold. The arctic air carries it pure, no heat to warp it, no sand to muffle it. For the first time since the desert, it sounds like exactly what it is: a signal. Precise. Methodical. Waiting.\n\n";

      desc +=
        "Inland, across the ice plain: a palace. An Eskimo palace: domes and spires and arches, all carved from ice, catching the aurora light and scattering it into prismatic shards. Beautiful. Intricate.\n\n";

      desc +=
        "And around it: movement. Shapes on the ice, large, slow, methodical. Crabs, enormous, white-blue, clustered in colonies along the approach. Their claws rise and fall.\n\n";

      desc +=
        "CRACK. Pause. CRACK. The sound carries across the ice plain. Not the sound of destruction. The sound of carving.\n\n";

      desc +=
        "The approach from shore to palace is scarred. At the water's edge: a crater, starburst cracks radiating from a central impact point. Further along: shattered ice, chunks refrozen at angles. Then: gouge marks, long arcs, as if a body dragged itself in widening circles. And nearest the palace: clean construction scars, precise cuts where ice was shaped and fitted.\n\n";

      desc += "North: the ice plain, the crab colonies, the palace.";

      const playerMessage = state.flags["ch11_player_message"] as string | undefined;
      if (playerMessage) {
        desc += `\n\nIn the ice at your feet — not crab marks, older — your own handwriting, grown over with frost but legible: "${playerMessage}" You wrote this in the crystal caves. It traveled here through the geode, through the water, through the ice. The caves kept their promise. Your voice reached forward.`;
      }

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("13.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 13: The Frozen North",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("aurora") ||
          cmd.noun.includes("light") ||
          cmd.noun.includes("sky") ||
          cmd.noun.includes("northern")
        ) {
          return {
            text: [
              "Green and violet curtains of light ripple across the sky, the aurora borealis. Silent. Vast. The ice below reflects it, doubling the display.",
              "",
              "You've never seen anything so beautiful in the Shifted Land. Or so cold.",
            ],
          };
        }
        if (cmd.noun.includes("palace") || cmd.noun.includes("building")) {
          return {
            text: [
              "The palace is extraordinary: ice carved with a precision that shouldn't be possible. Domes fitted without mortar. Spires that catch the aurora and hold it. Arches that span gaps no ice-bridge should span.",
              "",
              "Each wall is a canvas. Patterns are etched into the ice, geometric, each angle clean and true. But the walls near the ground are scarred. Gouged. The crabs have been working them since the ice was thin.",
            ],
          };
        }
        if (
          cmd.noun.includes("crab") ||
          cmd.noun.includes("creature") ||
          cmd.noun.includes("monster") ||
          cmd.noun.includes("shape")
        ) {
          return {
            text: [
              "The crabs are enormous: fifteen feet tall, bodies like armored tanks, legs thick as pillars. Their shells are white-blue, ridged with frost, barnacled with ice. Six legs each. Two claws, each the size of a door, serrated and scarred from years of striking stone-hard ice.",
              "",
              "They cluster in colonies along the approach. Each colony works a different section of ice, carving the same shape over and over with their claws. Not random. Not frantic. Methodical.",
              "",
              "They're not attacking the palace. They're recording the past.",
              "",
              "Colony 1, at the impact crater nearest the shore: ▽. A downward triangle — the shape of falling, of arriving from above. The ground beneath them is fractured in a starburst. Below each carving: *descended*.",
              "",
              "Colony 2, where the ice is shattered and refrozen: ✕. A cross — fracture lines meeting, the symbol of what snapped. Below: *broke*.",
              "",
              "Colony 3, where the gouge marks arc in wide circles: ◯. A circle — the path of a body crawling, searching, sweeping the ice. Below: *searched*.",
              "",
              "Colony 4, on the palace walls where the cuts are clean and precise: △. An upward triangle — the shape of rising, of construction, of a structure built from the ground up. Below: *built*.",
              "",
              "Four colonies, four sections of the path. Shore to palace. Fall to foundation. A journey, carved in ice by claws that never stop.",
            ],
            setFlag: { key: "ch13_saw_patterns", value: true },
          };
        }
        if (
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("striking") ||
          cmd.noun.includes("hit") ||
          cmd.noun.includes("crack")
        ) {
          return {
            text: [
              "CRACK. Pause. CRACK. CRACK. Pause.\n\nEach strike placed, not random. The sound of chisels on stone, not hammers on walls.",
            ],
          };
        }
        if (
          cmd.noun.includes("ice") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("shore") ||
          cmd.noun.includes("frozen")
        ) {
          return {
            text: [
              "Sea ice: flat, cracked, stretching to a dark horizon. Thick enough to build on. Someone did.\n\nThe crab colonies have carved their patterns into every surface they can reach. The ice plain is a record.\n\nThe approach from shore to palace tells a chronological story. At the water's edge: a crater, the point of arrival. Then shattered ice, the breaking. Then drag arcs, the searching. Then clean construction cuts, the building. Each zone matches a different crab colony, each colony a different symbol. The journey is written in the ice itself, from shore to palace, first to last.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is clear here. Arctic air is pure, no humidity, no heat, no dust. The signal carries without distortion.",
            "",
            "One pulse every three seconds. Steady. It sounds like someone tapping on glass from the inside.",
            "",
            "Beneath it: CRACK. CRACK. CRACK. The crabs, carving their records into the ice.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "13.1",
    part: 4,
    chapter: 13,
    name: "The Siege",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "13.0" },
    items: [],
    npcs: ["ice_keeper"],
    description: (state: GameStateData): string => {
      const gateOpen = state.flags["ch13_message_read"] === true;
      const gateWaiting = state.flags["ch13_gate_waiting"] === true;
      const inputCount = (state.flags["ch13_input_count"] as number) ?? 0;
      const sawPatterns = state.flags["ch13_saw_patterns"] === true;
      const fightAttempts = (state.flags["ch13_fight_attempts"] as number) ?? 0;

      let desc =
        "The palace gates. Ice arches tower above you, twenty feet high, carved with geometric patterns. The gates themselves are thick, translucent, scarred by years of crab strikes.\n\n";

      if (gateOpen) {
        desc +=
          "The crabs have stopped. They stand in a wide semicircle around the palace, motionless, claws lowered. Their work is done. The pattern is complete.\n\n";
        desc +=
          "The gates stand open. Inside: the palace corridor, lit by aurora light refracted through ice walls.\n\n";
        desc +=
          "An ice-keeper stands at the threshold, watching you. Waiting to see what you do next.";
        return desc;
      }

      if (gateWaiting) {
        desc +=
          "The crabs have stopped. They stand in a wide semicircle around the palace, motionless, claws lowered. Four glyphs glow in the gate: ▽ ✕ ◯ △ — descended, broke, searched, built. Four steps, complete.\n\n";
        desc +=
          "But beside the four slots: a fifth space. An absence. Smooth stone where a glyph should be, untouched by any claw. The crabs carved around it on purpose, because nothing they could chisel would fill it.\n\n";
        desc += "The inscription above the slots has a trailing line that has surfaced now:\n\n";
        desc += '> **"Trace the journey. First to last. And then — stop."**\n\n';
        desc +=
          "The fifth space waits. Dark. Patient. It can't be carved. It can only be done.\n\n";
        desc += "The ice-keeper watches from behind the buttress, eyes wide. Still — the way someone waits when they've learned how.";
        return desc;
      }

      desc +=
        "The crabs are here. Enormous, white-blue, their claws striking the walls in rhythm. CRACK. CRACK. CRACK. Each blow carves another line into the ice. Not attacking. Recording.\n\n";

      if (fightAttempts > 0) {
        desc += `You've tried to fight them ${fightAttempts === 1 ? "once" : fightAttempts + " times"}. Your blows bounce off their shells like pebbles off a mountain. They don't even turn to look at you.\n\n`;
      }

      desc +=
        "The gates are different from the walls. On the walls, the crabs carve freely. On the gates, there are four empty slots — circular depressions, each one waiting.\n\n";

      desc +=
        "Beside each slot, a symbol: ▽ ✕ ◯ △. Below them, words: *descended. broke. searched. built.*\n\n";

      desc +=
        "The slots are arranged left to right, matching the approach from shore to palace.\n\n";

      desc += "Above the slots, an inscription:\n\n";
      desc += '> **"Trace the journey. First to last."**\n\n';

      if (inputCount > 0) {
        desc += `${inputCount} of 4 slots filled. The gate hums, waiting.\n\n`;
      }

      if (sawPatterns) {
        desc +=
          "You've seen the crab colonies. Each one carves a different shape.\n\n";
      } else {
        desc +=
          "Near the gates, an ice-keeper crouches behind a buttress, watching the crabs with tired, frightened eyes.\n\n";
        desc +=
          "The crab colonies along the approach each carve a different pattern.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const gateOpen = state.flags["ch13_message_read"] === true;
      const gateWaiting = state.flags["ch13_gate_waiting"] === true;
      const inputCount = (state.flags["ch13_input_count"] as number) ?? 0;
      const sawPatterns = state.flags["ch13_saw_patterns"] === true;
      const fightAttempts = (state.flags["ch13_fight_attempts"] as number) ?? 0;

      if (
        gateOpen &&
        cmd.verb === "go" &&
        (cmd.direction === "north" || cmd.direction === "forward" || cmd.direction === "in")
      ) {
        return {
          text: [
            "You walk through the gates. The crabs don't move. Their eyes track you, compound, steady, purpose spent. You pass them like sleeping dogs.",
          ],
          newRoom: "13.2",
        };
      }

      if (cmd.verb === "wait" && gateWaiting) {
        return {
          text: [
            "You wait.",
            "",
            "The cold settles into your shoulders. The aurora shifts — green to violet, slow as breathing. The crabs stand motionless, claws lowered.",
            "",
            "Nothing happens. Nothing moves but the light.",
            "",
            "And then — in the absence where no claw carved — a glyph surfaces. Not carved. Grown. A horizontal line. The shape of a breath held.",
            "",
            "> **WAITED.**",
            "",
            "The inscription completes itself:",
            "",
            '> **"I stopped. I made sure it didn\'t end."**',
            "",
            "The fifth glyph locks. The gates swing open.",
            "",
            "The ice-keeper straightens. They bow their head, once.",
          ],
          setFlags: [
            { key: "ch13_message_read", value: true },
            { key: "ch13_gate_waiting", value: false },
          ],
          audioCue: "chime",
        };
      }

      if (
        cmd.verb === "crack" ||
        cmd.raw.includes("fight") ||
        cmd.raw.includes("attack") ||
        cmd.raw.includes("kill")
      ) {
        if (
          cmd.noun.includes("crab") ||
          cmd.raw.includes("crab") ||
          cmd.noun.includes("monster") ||
          !cmd.noun
        ) {
          if (gateOpen || gateWaiting) {
            return {
              text: [
                "The crabs are still. They've completed their record. Striking them now would be like burning a book you've already read.",
              ],
            };
          }

          const newAttempts = fightAttempts + 1;
          const responses = [
            "You swing at the nearest crab. Your fist connects with its shell, or rather, your fist bounces off a wall of chitin and frost thicker than your arm. The crab doesn't flinch. Doesn't turn. Its claw continues its arc toward the wall. CRACK.",
            "You strike again. Harder. The shell rings like a bell — a deep, cold tone that echoes across the ice plain. The crab pauses, one claw raised. Then it resumes. CRACK. As if you were rain.",
            "Again. You put everything into it. The shell doesn't mark. Your hand does. The crab's rhythm is unchanged. You are not a threat. You are not even an obstacle. You are weather.",
          ];
          const idx = Math.min(newAttempts - 1, 2);
          return {
            text: [
              responses[idx],
              "",
              newAttempts >= 2
                ? "Your hand passes across the carapace. The crab doesn't flinch. As if you were rain."
                : "",
            ],
            setFlag: { key: "ch13_fight_attempts", value: newAttempts },
          };
        }
      }

      if (gateWaiting && (cmd.verb === "use" || cmd.verb === "place" || cmd.verb === "press")) {
        return {
          text: [
            "The four slots are filled. The fifth space — the absence beside them — can't be filled by pressing or placing anything. The crabs tried for years, and their claws lifted empty every time.",
            "",
            "It can't be carved. It can only be done. The fifth step isn't an act of the hands.",
          ],
        };
      }

      if ((cmd.verb === "use" || cmd.verb === "place" || cmd.verb === "press") && !gateOpen) {
        const word = cmd.noun.toLowerCase();

        if (!PATTERN_ORDER.some((p) => word.includes(p))) {
          return null;
        }

        const expected = PATTERN_ORDER[inputCount];
        const symbol = PATTERN_SYMBOLS[inputCount];

        if (word.includes(expected)) {
          const newCount = inputCount + 1;

          if (newCount === 4) {
            return {
              text: [
                `You press ${symbol} into the fourth slot. It clicks.`,
                "",
                "The gate hums — deep, resonant, harmonizing. Every slot glows. The inscription pulses once, bright, then dims.",
                "",
                "And the crabs stop.",
                "",
                "Every claw, every chisel, goes still. They stand in a wide semicircle around the palace, motionless. Their claws lower. Four glyphs glow: ▽ ✕ ◯ △. Four steps. The record is almost complete.",
                "",
                "But the gates don't open.",
                "",
                "You see it now. To the right of the four slots — a fifth space. Not carved. Not empty. An absence. The crabs carved around it on purpose, left the stone smooth where a glyph should be, because nothing they could chisel would fill it. The inscription above the slots has a trailing line that surfaces now, ice crystals falling away to reveal it:",
                "",
                '> **"Trace the journey. First to last. And then — stop."**',
                "",
                "The four glyphs glow. The fifth space waits. Dark. Patient.",
                "",
                'The ice-keeper straightens slowly behind the buttress. Their eyes are wide. They whisper, barely audible: *"It can\'t be carved. It can only be done."*',
              ],
              setFlags: [
                { key: "ch13_gate_waiting", value: true },
                { key: "ch13_input_count", value: 4 },
              ],
              audioCue: "stone_grind",
            };
          }

          return {
            text: [
              `You press ${symbol} into slot ${inputCount + 1}. It clicks into place. The gate hums, low and warm.`,
              "",
              `${4 - newCount} slot${4 - newCount > 1 ? "s" : ""} remaining. Next: ${PATTERN_ORDER[newCount]}.`,
            ],
            setFlag: { key: "ch13_input_count", value: newCount },
            audioCue: "chime",
          };
        }

        return {
          text: [
            `You press the symbol into the slot. The gate rejects it. Ice cracks, resets. The slot empties.`,
            "",
            "Wrong order. The journey has a beginning. The crabs never change their sequence.",
            "",
            inputCount > 0
              ? "The previous slots have reset. Start where they started."
              : "What came first?",
          ],
          setFlag: { key: "ch13_input_count", value: 0 },
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("crab") ||
          cmd.noun.includes("monster") ||
          cmd.noun.includes("creature")
        ) {
          return {
            text: [
              "Fifteen feet tall. Bodies like living glaciers: white-blue shell, ridged with frost. Six legs, each thick as a pillar. Two claws, each the size of a door.",
              "",
              "Each motion measured. Each strike placed.",
              "",
              "They're not attacking the palace. They're carving.",
              "",
              sawPatterns
                ? "You've seen the four colonies and their patterns."
                : "Look at the patterns they carve. Each colony remembers a different shape.",
            ],
          };
        }

        if (
          cmd.noun.includes("mark") ||
          cmd.noun.includes("claw") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("pattern")
        ) {
          if (!sawPatterns) {
            return {
              text: [
                "The claw marks cover every surface: walls, gates, arches. Hundreds of them. Thousands.",
                "",
                "And they're not random. Four distinct patterns repeat across every surface:",
                "",
                "▽ — a downward triangle (the shape of falling). Below: *descended*.",
                "✕ — a cross (the shape of fracture). Below: *broke*.",
                "◯ — a circle (the path of searching). Below: *searched*.",
                "△ — an upward triangle (the shape of rising). Below: *built*.",
                "",
                "Four shapes. Four words. The crabs are recording a journey — from the impact crater at the shore to the palace itself.",
              ],
              setFlag: { key: "ch13_saw_patterns", value: true },
            };
          }

          return {
            text: [
              "The four patterns, carved across every surface by crab claws:",
              "",
              "▽ — *descended* (at the crater)",
              "✕ — *broke* (at the shattered ice)",
              "◯ — *searched* (at the drag arcs)",
              "△ — *built* (at the palace)",
              "",
              'Shore to palace. "Trace the journey. First to last."',
            ],
          };
        }

        if (
          cmd.noun.includes("gate") ||
          cmd.noun.includes("door") ||
          cmd.noun.includes("slot") ||
          cmd.noun.includes("lock")
        ) {
          const text: string[] = [
            "The palace gates are ice, thick, translucent. The geometric carvings on the arch above them are beautiful: spirals, fractals, patterns that suggest depth.",
            "",
            "Four slots are carved into the gate's surface. Beside each, a symbol:",
            "▽  ✕  ◯  △",
            "Below: *descended. broke. searched. built.*",
            "",
            'Inscription: **"Trace the journey. First to last."**',
          ];

          if (gateWaiting) {
            text.push(
              "",
              'Four slots glow: ▽ ✕ ◯ △. Beside them: a fifth space — smooth, uncarved, an absence. The inscription trails: **"And then — stop."** The fifth step can\'t be carved. It can only be done.',
            );
          } else if (inputCount > 0 && !gateOpen) {
            text.push(
              "",
              `${inputCount} of 4 slots filled. The gate hums, waiting for the next pattern.`,
            );
          }

          return { text };
        }

        if (
          cmd.noun.includes("ice_keeper") ||
          cmd.noun.includes("keeper") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("fur")
        ) {
          return {
            text: [
              "An ice-keeper, small, bundled in layered furs, face weathered by cold. Their eyes are the color of the ice: pale blue, deep, tired.",
              "",
              "They've been here a long time. Frost has crept into their knuckles, whitened the skin at the joints. They move slowly, the way people move when speed stopped mattering long ago.",
              "",
              "They tend the palace. They tend the ice. They tend what waits inside.",
            ],
          };
        }

        if (cmd.noun.includes("arch") || cmd.noun.includes("inscrip")) {
          return {
            text: [
              '> **"Trace the journey. First to last."**\n\nCarved above the four slots. The journey has a beginning and an end. Place the patterns in order.',
            ],
          };
        }
      }

      if (
        cmd.verb === "talk" &&
        (cmd.noun.includes("keeper") ||
          cmd.noun.includes("ice_keeper") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("figure") ||
          !cmd.noun)
      ) {
        if (gateOpen) {
          return {
            text: [
              "The ice-keeper looks at you with pale, wondering eyes.",
              "",
              '"You traced it. The whole journey. From the fall to the palace."',
              "",
              "\"We watched the crabs for... I don't know. We stopped counting. They never stopped. We couldn't understand the patterns. We tried everything: fire, noise, walls. Nothing worked.\"",
              "",
              '"But you traced it," the ice-keeper says. "All the way."',
              "",
              '"He said that\'s how it would work. He said someone would come who understood."',
              "",
              "The ice-keeper looks toward the palace interior.",
              "",
              "\"He's inside. He's been waiting.\"",
            ],
          };
        }

        if (gateWaiting) {
          return {
            text: [
              "The ice-keeper steps out from behind the buttress, eyes fixed on the fifth space — the absence in the gate.",
              "",
              '"Four steps, carved by the crabs. We watched them for years. But the fifth..."',
              "",
              "They touch the smooth stone where no glyph was carved.",
              "",
              "\"They couldn't carve it. They tried. Every colony, at the end, their claws would lift and... stop. As if they knew. As if the fifth step wasn't theirs to make.\"",
              "",
              '"He said the fifth step was the hardest," the ice-keeper says. "He said most people never finish it."',
              "",
              "They look at you.",
            ],
          };
        }

        if (sawPatterns) {
          return {
            text: [
              "The ice-keeper sees you studying the patterns.",
              "",
              '"You can read them," they say. Not a question. A recognition.',
              "",
              '"We watched them carve for years. Same shapes, same order, every time. We could never understand what they meant."',
              "",
              '"He said someone would come who could. Who could trace the whole journey."',
              "",
              "They look at the gate. At the four empty slots.",
              "",
              '"The crabs started at the shore. Same order, every time. They\'ve never changed it."',
            ],
          };
        }

        if (fightAttempts > 0) {
          return {
            text: [
              "The ice-keeper watches you rub your bruised hand.",
              "",
              '"Fighting doesn\'t work. We tried. For years."',
              "",
              "\"They're not trying to hurt us. If they were, they would have broken through by now. They're strong enough.\"",
              "",
              '"They carve. Over and over. The same shapes. We couldn\'t understand them."',
              "",
              '"Look at the patterns. Really look."',
            ],
          };
        }

        return {
          text: [
            "The ice-keeper looks at you with tired eyes.",
            "",
            "\"They've been carving for as long as we can remember. The same shapes, over and over. We can't stop them.\"",
            "",
            '"We\'ve tried everything."',
            "",
            "A pause. Then, quieter:",
            "",
            '"He said this would happen. He said someone would come who could read them."',
          ],
        };
      }

      return null;
    },
  },
  {
    id: "13.2",
    part: 4,
    chapter: 13,
    name: "The Throne Room",
    illustration: undefined,
    audioMood: "emotional",
    exits: { south: "13.1" },
    items: [],
    npcs: ["ice_keeper"],
    description: (state: GameStateData): string => {
      const visited = state.visitedRooms.includes("13.2");
      const throneRevealed = state.flags["ch13_throne_revealed"] === true;
      const figureTouched = state.flags["ch13_figure_touched"] === true;

      let desc = "";

      if (!visited) {
        desc = "The palace interior is a cathedral of ice.\n\n";
        desc +=
          "Corridors of translucent blue lead inward, the walls refracting aurora light into soft, shifting patterns. The floor is smooth, polished by years of careful hands. The ceiling vaults upward in domes that catch the light and hold it, suspended, frozen rainbows.\n\n";
        desc += "And then the corridor opens into the throne room.\n\n";
        desc +=
          "The room is circular, vast, domed. At the center: a raised dais. On the dais: a throne, carved from a single block of ice. On the throne:\n\n";
      } else {
        desc =
          "The throne room. The aurora light shifts through the ice dome. The throne at the center.\n\n";
      }

      desc += "A figure. Frozen.\n\n";

      desc +=
        "Not dead — frozen. The ice encases them like a second skin, clear, preserving the grain of their clothes, the lines of their hands, the frost on their eyelashes. They sit straight-backed. Hands flat on the armrests. Chin level. The pose held so long the ice learned it.\n\n";

      desc +=
        "Through the ice, visible as if through a window: scars. On the chest, through the clothing — the same pattern you saw on the Fourth Wizard. The same scars that split the entity's chest.\n\n";

      desc +=
        "The face is turned away, partially obscured by frost crystals. You can see the jaw. The hands. The build: tall, angular. The frame of someone who was once strong. But not the whole face. Not yet.\n\n";

      if (!throneRevealed) {
        desc +=
          "Thick frost coats the throne's armrests and base. The ice-keeper has been working on it — one armrest is half-cleared, frost scraped away to reveal smooth ice beneath. But they haven't finished. An inscription is carved into the throne beneath the frost, obscured by years of crystalline buildup.\n\n";
      } else if (figureTouched) {
        desc +=
          "The frost has been cleared from the throne's base. Carved here, in the figure's own hand — the same words that surfaced at the gate: *\"I stopped. I made sure it didn't end.\"* The fifth glyph, the horizontal line of stillness, resonates inside the ice, harmonizing with the one you earned by waiting. You both chose the same thing.\n\n";
      } else {
        desc +=
          "The frost has been cleared from the throne's base. Carved into the ice, in the figure's own hand: *\"I stopped. I made sure it didn't end.\"* The same words you earned at the gate.\n\n";
      }

      desc +=
        "An ice-keeper stands near the throne, methodically brushing frost from the armrest. Maintaining. Waiting.\n\n";

      if (figureTouched) {
        desc +=
          "The beep is different now. Warmer. Present. No longer a signal from a distance — it sounds like it's in the room with you, in the ice, in the pulse beneath your hand.";
      } else {
        desc +=
          "The beep is loud here. Clear. Cold. It sounds like it's coming from inside the ice.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const throneRevealed = state.flags["ch13_throne_revealed"] === true;
      const figureTouched = state.flags["ch13_figure_touched"] === true;

      if (cmd.verb === "rub" && !throneRevealed) {
        if (
          cmd.noun.includes("frost") ||
          cmd.noun.includes("throne") ||
          cmd.noun.includes("ice") ||
          cmd.noun.includes("armrest") ||
          cmd.noun.includes("base") ||
          cmd.noun === ""
        ) {
          return {
            text: [
              "You clear the frost from the throne's base. Beneath the crystalline buildup, carved into the ice in a steady hand — the same hand that carved the patterns on the palace walls:",
              "",
              '> **"I stopped. I made sure it didn\'t end."**',
              "",
              "The same words that surfaced at the gate when you waited. Carved here too, in the figure's own hand. He wrote them on the throne where he sat to do them.",
              "",
              "Through the clear ice, the scars on the figure's chest catch the aurora light. They pulse, faint, in time with the beep. The same damage you've seen on the Fourth Wizard, on the entity. The ice doesn't push you away.",
              "",
              "The same inscription. The same glyph. Here, and at the gate.",
            ],
            setFlag: { key: "ch13_throne_revealed", value: true },
          };
        }
      }

      if ((cmd.verb === "use" || cmd.verb === "touch") && throneRevealed) {
        if (
          cmd.noun.includes("figure") ||
          cmd.noun.includes("scar") ||
          cmd.noun.includes("chest") ||
          cmd.noun.includes("ice") ||
          cmd.noun.includes("throne") ||
          cmd.noun.includes("frozen") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("body") ||
          cmd.noun === ""
        ) {
          if (figureTouched) {
            return {
              text: [
                "You place your hand over the scars again. The fifth glyph — the horizontal line of stillness — resonates under your palm, harmonizing with the one you earned at the gate. The ice hums, warm despite itself.",
                "",
                "WAITED. The step the crabs couldn't carve. The step you both chose.",
              ],
            };
          }
          return {
            text: [
              "You place your hand over the scars.",
              "",
              "The ice responds. Not melting. Harmonizing. The fifth glyph you earned at the gate resonates here, brighter, warmer, as if recognizing its source.",
              "",
              "You performed stillness at the gate. You stopped. And here is the figure who did the same thing.",
              "",
              "The scars under your palm pulse, faint, in time with the beep. The same damage. The same choice.",
              "",
              "The beep changes. Warmer. Present. No longer a signal from somewhere distant. It sounds like it's in the room with you, in the ice under your hand, in the pulse you can feel through the glass.",
            ],
            setFlag: { key: "ch13_figure_touched", value: true },
            audioCue: "chime",
          };
        }
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("figure") ||
          cmd.noun.includes("frozen") ||
          cmd.noun.includes("body") ||
          cmd.noun.includes("throne") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("ice")
        ) {
          if (cmd.noun.includes("throne")) {
            return {
              text: [
                "The throne is a single block of ice, clear, polished, carved with the same geometric patterns as the palace walls. It took someone with extraordinary skill to carve this. Or extraordinary patience.",
                "",
                "And someone sits on it.",
                "",
                !throneRevealed
                  ? "Thick frost coats the armrests and base. The ice-keeper has cleared one armrest. Letters are carved beneath the frost on the base. You could clear it."
                  : figureTouched
                    ? 'The frost has been cleared from the base. The inscription — the same words that surfaced at the gate: *"I stopped. I made sure it didn\'t end."* The fifth glyph resonates inside the ice, harmonizing with the stillness you earned by waiting.'
                    : 'The frost has been cleared from the base. The inscription reads whole: *"I stopped. I made sure it didn\'t end."* The same words you earned at the gate. The scars through the ice pulse faintly — they seem to wait for a hand.',
              ],
            };
          }
          return {
            text: [
              "You step closer. The ice is clear enough to see through — like glass, like a window into stillness.",
              "",
              "The figure is male. Tall. Angular. The frame of someone who was once strong and is now... preserved. The hands rest on the armrests — long-fingered, capable, the hands of someone who built things. The jaw is set. The posture holds. Shoulders square, chin level, hands flat on the armrests — the pose of someone who sat down on purpose. This is someone who knew where he was going, even when he sat down to wait.",
              "",
              "And the scars. Through the ice, unmistakable: the same pattern as the Fourth Wizard's. A web of lines across the chest, as if the chest cracked outward from the sternum. Old scars. Healed scars. The kind you survive.",
              "",
              "The face is turned away, veiled by frost. You can see the jawline. The brow. The closed eyes. But not enough to recognize. Not yet.",
              "",
              "He's not dead. The ice preserves him. His chest doesn't move — but a pulse stirs, deep inside the ice. Faint. Rhythmic.",
              "",
              "The beep. It's coming from him.",
            ],
          };
        }

        if (cmd.noun.includes("scar")) {
          return {
            text: [
              "Through the ice: scars on the chest. A radial pattern: lines spreading outward from a central point, like cracks in glass. Old. Healed. But deep.",
              "",
              'The Fourth Wizard had the same scars. "He came to me. Before the armor. Before the certainty. He was already broken."',
              "",
              "The entity, the thing in the parallax chamber, had the same pattern splitting its chest.",
              ...(figureTouched
                ? [
                    "",
                    "Where your hand rested, the fifth glyph holds: a horizontal line of light, resonating with the stillness you earned at the gate. The damage and the choice, carried in the same chest.",
                  ]
                : []),
            ],
          };
        }

        if (cmd.noun.includes("ice_keeper") || cmd.noun.includes("keeper")) {
          return {
            text: [
              "The ice-keeper moves slowly, with practiced care, brushing frost, checking the ice, maintaining the preservation. This is a ritual. A vigil. They've been doing this for longer than they can remember.",
              "",
              "Their eyes are pale blue. Tired. Steady.",
            ],
          };
        }

        if (
          cmd.noun.includes("room") ||
          cmd.noun.includes("dome") ||
          cmd.noun.includes("palace") ||
          cmd.noun.includes("architect")
        ) {
          return {
            text: [
              "The throne room is circular, domed, built with geometric precision. The ice dome above catches the aurora and splits it into colors that drift across the floor like slow aurora-shadows.",
              "",
              "Every surface is carved — patterns within patterns, fractals that suggest infinite depth. The figure who built this palace understood ice the way a sculptor understands stone.",
            ],
          };
        }

        if (
          !throneRevealed &&
          (cmd.noun.includes("frost") || cmd.noun.includes("armrest") || cmd.noun.includes("base"))
        ) {
          return {
            text: [
              "Thick crystalline frost has built up on the throne's armrests and base. The ice-keeper has been clearing it, slowly, one section at a time. One armrest is half-done.",
              "",
              "Beneath the frost on the base, you can just make out the edges of carved letters. An inscription waits beneath. You could clear the rest.",
            ],
          };
        }
      }

      if (
        cmd.verb === "talk" &&
        (cmd.noun.includes("figure") ||
          cmd.noun.includes("frozen") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("body") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("throne"))
      ) {
        return {
          text: [
            "You speak to the frozen figure.",
            "",
            "No response. The ice holds him in absolute silence. His eyes are closed. His chest doesn't move.",
            "",
            "But the beep pulses. Faintly. Steadily. One pulse every three seconds.",
            "",
            "He's listening. He just can't answer. Not yet.",
          ],
        };
      }

      if (
        cmd.verb === "talk" &&
        (cmd.noun.includes("ice_keeper") || cmd.noun.includes("keeper") || !cmd.noun)
      ) {
        return {
          text: [
            "The ice-keeper sets down their brush and looks at you.",
            "",
            '"He came here long ago. After the palace was built. After the crabs were made."',
            "",
            '"He walked in. Sat down on the throne. And let the cold take him. We asked why. He said he was tired. He said he\'d done enough. He said someone would come."',
            "",
            '"We\'ve been keeping the ice clear. Keeping him intact. Waiting."',
            "",
            "A long pause. The aurora shifts through the dome.",
            "",
            '"He said he\'d come back. Maybe..."',
            "",
            "The ice-keeper looks at you — really looks. At your build. Your height. Your hands.",
            "",
            '"Maybe you\'re what he sent instead."',
            "",
            "You stand in the throne room, and the beep pulses from inside the ice, and the figure doesn't move, and the words settle into you like cold.",
          ],
        };
      }

      if (cmd.verb === "go" && (cmd.direction === "south" || cmd.direction === "back")) {
        return {
          text: [
            "You leave the throne room. The corridor of ice stretches behind you, aurora light shifting on the walls.",
          ],
          newRoom: "13.1",
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "north" || cmd.direction === "forward" || cmd.direction === "out")
      ) {
        if (!figureTouched && state.flags["ch13_figure_hint_shown"] !== true) {
          return {
            text: [
              "Something here isn't finished. The figure's scars catch the light — white lines across ice-white skin. You could reach toward them.",
            ],
            setFlag: { key: "ch13_figure_hint_shown", value: true },
          };
        }
        return {
          text: [
            "You turn away from the throne. The figure sits in ice, still as stone, and the beep pulses from inside the frost.",
            "",
            "You walk back through the corridor, through the gates, past the motionless crabs. The ice-keeper watches you go.",
            "",
            '"Maybe you\'re what he sent instead."',
            "",
            "The words follow you out.",
          ],
          newRoom: "13.3",
        };
      }

      return null;
    },
  },
  {
    id: "13.3",
    part: 4,
    chapter: 13,
    name: "The Far Ice",
    illustration: undefined,
    audioMood: "emotional",
    exits: { south: "13.1" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const visited = state.visitedRooms.includes("13.3");
      let desc = "";

      if (!visited) {
        desc =
          "You stand at the edge of the palace grounds. Behind you: the ice palace, the crabs, the frozen figure. The aurora ripples overhead, slower now, the colors deepening toward violet.\n\n";
        desc +=
          "The ice plain stretches in every direction — white, cracked, endless. The cold is deeper here, as if the palace was holding it at bay and now it presses in from all sides.\n\n";
      } else {
        desc = "The far ice. The palace behind you. The plain ahead. The aurora deepening.\n\n";
      }

      desc +=
        "Behind you, the crabs have resumed their vigil. CRACK. CRACK. CRACK. Carving the patterns over and over, for the next traveler who comes.\n\n";

      desc +=
        "The ice-keeper's words sit in your chest: *\"Maybe you're what he sent instead.\"*\n\n";

      desc +=
        "The beep is still clear. Still cold. Still coming from behind you — from the palace, from the ice, from the frozen figure who pulses like a heart in a body of glass.\n\n";

      desc += "North: the ice plain. The cold. Whatever comes next.\n\n";

      desc +=
        "The landscape shifts. The ice thins. Frost gives way to stone. The air warms — slowly, reluctantly, like a sleeper stirring. The arctic recedes behind you.";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "go" && (cmd.direction === "north" || cmd.direction === "forward")) {
        return {
          text: [
            "You walk north. The ice thins, cracks, gives way to a harder surface. Glass.",
            "",
            "The cold recedes — not warming, but clarifying. The air sharpens. The aurora fades. And ahead: reflections. Your own face, multiplied, staring back from every surface.",
            "",
            "A maze of mirrors.",
          ],
          newRoom: "14.0",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("ice") ||
          cmd.noun.includes("plain") ||
          cmd.noun.includes("north") ||
          cmd.noun.includes("ahead")
        ) {
          return {
            text: [
              "The ice plain stretches north, thinning. In the distance: stone. Rock. The ice giving way to something harder.",
            ],
          };
        }
        if (
          cmd.noun.includes("palace") ||
          cmd.noun.includes("behind") ||
          cmd.noun.includes("back")
        ) {
          return {
            text: [
              "The palace stands against the aurora, its domes catching the last of the light. The crabs move around it, CRACK, CRACK, CRACK — methodical record-keepers, carving their endless patterns.",
            ],
          };
        }
      }

      return null;
    },
  },
];
