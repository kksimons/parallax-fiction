import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH9_ROOMS: Room[] = [
  {
    id: "9.0",
    part: 4,
    chapter: 9,
    name: "The Maze Entrance",
    illustration: undefined,
    audioMood: "explore",
    exits: { north: "9.1" },
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc =
        "Stone corridors. The walls are close — arm's width on either side, ceiling low enough to touch. The stone is smooth, fitted without mortar, seamless. Old. Older than the cave. Older than the desert.\n\n";

      desc +=
        "The walls are covered in inscriptions. You look at them and they make sense, angular glyphs, geometric patterns, something almost readable. You look away and look back, and they've moved. The same glyphs, rearranged. The patterns shifted. As if the wall breathed and the writing rode the breath.\n\n";

      desc +=
        "The beep is multiplied here. Each pulse bounces off the stone walls and comes back doubled, tripled, layered, the same signal repeated at slightly different delays, bouncing through corridors that fold back on themselves. The signal sees itself, reflected in stone.\n\n";

      desc += "Above the entrance, carved deep:\n\n";
      desc += '> **"THE WALKER MAKES THE PATH."**\n';
      desc += '> **"THE PATH MAKES THE WALKER."**\n\n';

      desc += "North: a corridor. The walls are already breathing.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("9.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 9: The Shifting Labyrinth",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("glyph") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              "You try to read the inscriptions. Angular glyphs, geometric, precise, almost like code. But the longer you look, the less like code they seem. They look more like thoughts. Fragments. Half-formed ideas, written and rewritten before they can settle.",
              "",
              "You focus on one sequence and it almost resolves, a meaning at the edge of language. You blink and it's gone, rearranged into a new pattern. The same fragments. A different order.",
              "",
              "The walls are not stone that remembers writing. They are writing that forgot it was stone.",
            ],
          };
        }
        if (
          cmd.noun.includes("carved") ||
          cmd.noun.includes("sign") ||
          cmd.noun.includes("entrance") ||
          cmd.noun.includes("above")
        ) {
          return {
            text: [
              '> **"THE WALKER MAKES THE PATH."**',
              '> **"THE PATH MAKES THE WALKER."**',
              "",
              "The carving is old but deep, cut clean, precise, deliberate. Each letter exact. The two lines chase each other in a loop. Walker, path. Path, walker. Which came first? Which makes the other? The question circles back on itself, the way the corridors do.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is multiplied here. Each pulse bounces off the labyrinth walls, returning as echoes, the same signal at slightly different delays.",
            "",
            "You hear the original. You hear the echoes. They layer into something almost orchestral, a single note becoming a chord.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "9.1",
    part: 4,
    chapter: 9,
    name: "The Shifting Corridors",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "9.0" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const agitation = (state.flags["ch9_agitation"] as number) ?? 0;
      const readInscription = state.flags["ch9_read_inscription"] === true;
      const sawInscription = state.flags["ch9_saw_inscription"] === true;
      const calm = agitation <= 1;

      let desc =
        "A junction. Four corridors branch from this point, north, east, west, and the way you came. The walls are stone, covered in shifting glyphs.\n\n";

      if (agitation >= 5) {
        desc +=
          "The glyphs writhe. The walls flex violently. The corridors heave and contract, stone breathing in sharp, ragged gasps. Every surface churns — the writing rides the motion, fragments torn apart and reassembled before they can mean anything. The maze is not shifting. It is thrashing.\n\n";
      } else if (agitation >= 2) {
        desc +=
          "The glyphs drift now, not churn. Some settle. The walls still move, but slower, the breathing longer, the corridors holding their angles a moment longer between shifts. Fragments of meaning surface and almost hold before slipping back into motion.\n\n";
      } else {
        desc +=
          "The glyphs are still. Resting. The walls do not breathe. The corridors hold their angles. And on the far wall: fixed text — a single line that does not move, while everything around it once did.\n\n";
      }

      if (readInscription) {
        desc += "The inscription burns on the wall, fixed and permanent:\n\n";
        desc +=
          '> **"THE MAZE IS NOT THE PUZZLE. THE MAZE IS THE MIND. YOU ARE ALREADY AT THE CENTER. YOU HAVE ALWAYS BEEN AT THE CENTER."**\n\n';
        desc +=
          "The corridors still stretch in every direction. But the words don't move. And neither, for a moment, do you.";
      } else if (calm) {
        if (sawInscription) {
          desc += "On the wall, unmoving among glyphs that have finally gone still:\n\n";
          desc += '> **"THE MAZE IS NOT THE PUZZLE."**\n';
          desc += '> **"THE MAZE IS THE MIND."**\n';
          desc += '> **"YOU ARE ALREADY AT THE CENTER."**\n';
          desc += '> **"YOU HAVE ALWAYS BEEN AT THE CENTER."**\n\n';
          desc += "The fixed inscription waits. The maze has gone still around it.";
        } else {
          desc +=
            "Something on the far wall doesn't shift — a line of text, fixed and permanent, while the glyphs around it have settled into rest.";
        }
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const steps = (state.flags["ch9_maze_steps"] as number) ?? 0;
      const agitation = (state.flags["ch9_agitation"] as number) ?? 0;
      const sawInscription = state.flags["ch9_saw_inscription"] === true;
      const readInscription = state.flags["ch9_read_inscription"] === true;
      const calm = agitation <= 1;

      if (cmd.verb === "wait") {
        if (steps === 0) {
          return {
            text: ["You haven't moved yet. The maze hasn't begun."],
          };
        }

        if (agitation <= 0) {
          if (steps < 3) {
            return {
              text: [
                "You stop. The corridors go still. But the maze has barely moved. The floor beneath you is almost clean — only the faintest tracks, one set out and back. The glyphs on the walls have barely begun to cycle. You haven't stirred this place enough to see what it is. The stillness holds. But it's the stillness of a room no one has walked through yet.",
              ],
            };
          }

          return {
            text: [
              "You stop.",
              "",
              "The corridors shudder. The glyphs freeze mid-shift. The walls go still — truly still, for the first time since you entered.",
              "",
              "And then the illusion clears.",
              "",
              "The walls do not recede. They reveal what was always here. The churning corridors thin to mist, to noise, to nothing — and what remains is a single circular room. The junction you circled was never a junction. The corridors you walked never led anywhere. You have been standing in the center room the entire time. The maze was the movement. The center was the stillness.",
              "",
              "You were always here. The maze was just noise around the signal.",
            ],
            setFlag: { key: "ch9_maze_dissolved", value: true },
            newRoom: "9.2",
            audioCue: "stone_grind",
          };
        }

        const waitedAgitation = Math.max(0, agitation - 3);
        return {
          text: [
            "You stop. But the maze doesn't — not yet. The walls are still churning from your last steps. The glyphs need more stillness.",
          ],
          setFlag: { key: "ch9_agitation", value: waitedAgitation },
        };
      }

      if (cmd.verb === "go" && cmd.direction === "south") {
        return null;
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "north" ||
          cmd.direction === "east" ||
          cmd.direction === "west" ||
          cmd.direction === "forward")
      ) {
        const newSteps = steps + 1;
        const narrations: string[][] = [
          [
            `You walk ${cmd.direction}. The corridor twists — left, then right, then a direction that doesn't have a name. The glyphs on the walls rearrange as you pass. You arrive at a junction.`,
            "",
            "The same junction. But the angles are different. The corridors branch in new directions. The maze has shifted.",
          ],
          [
            `${cmd.direction === "north" ? "North" : cmd.direction === "east" ? "East" : "West"}. The corridor bends, forks, bends again. You follow it. It leads you back here.`,
            "",
            "The junction. Again. But the walls have moved. The corridors you remember are gone, replaced by new ones. The maze is rearranging itself around you.",
          ],
          [
            `You move ${cmd.direction}. The corridor stretches longer than before — or shorter, you can't tell. The perspective warps. You arrive back at the junction.`,
            "",
            "The maze shifts with every step. Every turn. Every backtrack. You are not navigating — you are being navigated. The maze moves and you move inside it, and neither of you arrives anywhere.",
          ],
          [
            `${cmd.direction}. The corridor loops, spirals, folds. You walk for what feels like minutes and arrive back in seconds. Or the reverse. Time shifts with the walls.`,
            "",
            "The junction. Again. The corridors you remember are gone, replaced by new ones. You are still inside it.",
          ],
        ];
        const idx = Math.min(newSteps - 1, narrations.length - 1);
        const narration = narrations[idx];

        return {
          text: narration,
          setFlags: [
            { key: "ch9_maze_steps", value: newSteps },
            { key: "ch9_agitation", value: agitation + 2 },
          ],
          newRoom: "9.1",
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        // The fixed inscription — the one line that doesn't shift. It only appears after the player has looped enough to suspect the pattern themselves, so that reading it confirms rather than instructs.
        if (
          (cmd.noun.includes("inscrip") ||
            cmd.noun.includes("text") ||
            cmd.noun.includes("fixed") ||
            cmd.noun.includes("still") ||
            cmd.noun.includes("permanent")) &&
          (calm || readInscription)
        ) {
          if (!sawInscription) {
            return {
              text: [
                "You focus on the fixed text, the one line that doesn't shift with the rest.",
                "",
                "While every other inscription breathes and rearranges, this one is carved deep. Permanent. Immovable.",
                "",
                '> **"THE MAZE IS NOT THE PUZZLE."**',
                '> **"THE MAZE IS THE MIND."**',
                '> **"YOU ARE ALREADY AT THE CENTER."**',
                '> **"YOU HAVE ALWAYS BEEN AT THE CENTER."**',
              ],
              setFlag: { key: "ch9_saw_inscription", value: true },
              audioCue: "chime",
            };
          }

          if (!readInscription) {
            return {
              text: [
                '> **"THE MAZE IS NOT THE PUZZLE."**',
                '> **"THE MAZE IS THE MIND."**',
                '> **"YOU ARE ALREADY AT THE CENTER."**',
                '> **"YOU HAVE ALWAYS BEEN AT THE CENTER."**',
                "",
                "Your footprints cross the floor in loops. The inscription says you're standing still. The floor agrees.",
              ],
              setFlag: { key: "ch9_read_inscription", value: true },
            };
          }

          return {
            text: [
              '> **"THE MAZE IS NOT THE PUZZLE. THE MAZE IS THE MIND. YOU ARE ALREADY AT THE CENTER. YOU HAVE ALWAYS BEEN AT THE CENTER."**',
              "",
              "The inscription hasn't changed. But you have. The letters feel closer now. Not because they moved — because you stopped moving.",
            ],
          };
        }

        // The shifting walls and glyphs — what the maze is actually made of. Progressive: each loop reveals that the glyphs are thoughts, not stone, and that no new ones ever appear.
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("glyph") ||
          cmd.noun.includes("pattern") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("symbol") ||
          cmd.noun.includes("mark")
        ) {
          const examinedAgitation = agitation + 1;
          if (steps === 0) {
            return {
              text: [
                "The glyphs cover every surface, angular, geometric, shifting the moment you focus. They almost mean something. The longer you look, the less they look like writing and the more they look like thoughts. Fragments. Half-formed ideas that won't commit to a shape.",
                "",
                "This is not a maze of stone. The stone is just where the thoughts got stuck.",
              ],
              setFlag: { key: "ch9_agitation", value: examinedAgitation },
            };
          }
          if (steps === 1) {
            return {
              text: [
                "You study the glyphs again. The same fragments as before. You recognize them now, the same angular shapes, the same half-formed meanings. But arranged differently. Reordered.",
                "",
                "It's not that new thoughts appear. It's that the same thoughts cycle. Rearranging themselves. As if the maze only knows so much, and keeps turning it over.",
              ],
              setFlag: { key: "ch9_agitation", value: examinedAgitation },
            };
          }
          if (steps >= 3) {
            return {
              text: [
                "The same glyphs. You know them by sight now, every fragment, every half-thought, every angular almost-meaning. They haven't changed since you arrived. Only their order changes.",
                "",
                "The maze isn't generating new thoughts. It can't. It only has the ones already here — and it keeps rearranging them, the way a restless mind turns the same worries over and over through a sleepless night.",
                "",
                "Among them: the one fixed line, still waiting to be read.",
              ],
              setFlag: { key: "ch9_agitation", value: examinedAgitation },
            };
          }
          return {
            text: [
              "The glyphs are familiar now, you've seen them three times. The same fragments, the same half-thoughts, shuffled into new orders each loop. Nothing new enters the maze. The same ideas, turning and turning.",
              "",
              "And there, among the shifting, one line that doesn't move. Fixed text, while everything else breathes around it. You could examine it closer.",
            ],
            setFlag: { key: "ch9_agitation", value: examinedAgitation },
          };
        }

        // The floor — what the walking leaves behind. Progressive: footprints accumulate with each loop, proving the player has only been circling.
        if (
          cmd.noun.includes("floor") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("footprint") ||
          cmd.noun.includes("track") ||
          cmd.noun.includes("dust")
        ) {
          if (steps === 0) {
            return {
              text: [
                "The floor is smooth stone, polished to a dull sheen. No marks. No dust. No sign that anyone has ever walked here before you.",
                "",
                "It looks like it was laid this morning. It looks like it has been here forever. Both feel true.",
              ],
            };
          }
          if (steps === 1) {
            return {
              text: [
                "You look down. The floor that was spotless is spotted now, faint marks in a thin film of dust that wasn't there a moment ago. Footprints. Your footprints, leading away from the junction in three directions and returning from all three.",
                "",
                "You haven't gone anywhere. The maze just drew your route on the floor after you walked it.",
              ],
            };
          }
          if (steps >= 3) {
            return {
              text: [
                "The floor is a knot of your own footprints now. So many loops that the individual tracks have blurred into a single worn circle, a path beaten into stone by nothing but repetition.",
                "",
                "You have not moved. Not really. You have only circled. The maze gives you nowhere to go that you haven't already been.",
              ],
            };
          }
          return {
            text: [
              "The footprints have multiplied. Your tracks cross and recross the junction, north overlapping east overlapping west, all of them looping back to this same spot. You've been walking in your own steps.",
              "",
              "There is no other route. Every corridor leads here. The floor is a record of how many times you've tried the same thing, expecting somewhere new.",
            ],
          };
        }

        // The ceiling — what closes over the walker. Progressive: the thoughts climb upward as the loops compound, until the maze has no outside.
        if (
          cmd.noun.includes("ceiling") ||
          cmd.noun.includes("roof") ||
          cmd.noun.includes("above") ||
          cmd.noun.includes("overhead") ||
          cmd.noun.includes("dome")
        ) {
          if (steps === 0) {
            return {
              text: [
                "The ceiling is low, close enough to touch. Smooth stone, like the walls, like the floor. No glyphs up here. Just blank, breathing stone.",
                "",
                "It presses down gently. Not threatening. Just present, the way a thought presses when you can't set it down.",
              ],
            };
          }
          if (steps <= 1) {
            return {
              text: [
                "You look up. The ceiling that was blank now carries faint glyphs, the same angular shapes as the walls, drifting slowly overhead. You don't remember them being there.",
                "",
                "They weren't there. They migrated up while you walked. The thoughts climb the walls and settle on the ceiling, the way worries do when you can't stop turning them over.",
              ],
            };
          }
          return {
            text: [
              "The ceiling is dense with glyphs now, the same fragments as the walls and floor, the same half-thoughts, drifting in slow circuits overhead. Above you, beside you, beneath you: the same ideas, repeating.",
              "",
              "The maze has no outside. The thoughts cover every surface. They are not arriving from somewhere. They are the somewhere. And they will keep rearranging as long as a walker keeps stirring them.",
            ],
          };
        }

        if (
          cmd.noun.includes("corridor") ||
          cmd.noun.includes("maze") ||
          cmd.noun.includes("path") ||
          cmd.noun.includes("direction") ||
          cmd.noun.includes("exit")
        ) {
          return {
            text: [
              "Four corridors branch from this junction. They look the same, identical stone, identical glyphs, identical shadow. But they're different each time you look. The maze rearranges them when you move.",
              "",
              sawInscription
                ? "The fixed inscription is the only point that doesn't move. Everything else rearranges around it."
                : "The walls, the floor, the ceiling — everything here rearranges when you move. One thing here may not.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "You listen. The maze has a sound — not the beep, not its echoes. A current underneath. A low, restless whisper, like pages turning in an empty room. Like thoughts being picked up and set down and picked up again.",
            "",
            "It doesn't stop. Not while you're standing here.",
          ],
          setFlag: { key: "ch9_agitation", value: Math.max(0, agitation - 1) },
        };
      }

      if (cmd.verb === "drop" || cmd.verb === "discard") {
        return {
          text: [
            `You set down the ${cmd.noun || "item"}. For a moment, the maze holds still around it, the corridors freeze, anchored by the weight of something placed, chosen.`,
            "",
            "Then the maze shifts again, flowing around the object like water around a stone. The item sits in the corridor, unmoving, while the walls rearrange themselves past it.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "9.2",
    part: 4,
    chapter: 9,
    name: "The Center",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const visited = state.visitedRooms.includes("9.2");

      let desc = "";

      if (!visited) {
        desc = "The maze is gone.\n\n";
        desc +=
          "You stand in a single circular room. No corridors. No branching paths. No shifting walls. Just stone, smooth, seamless, quiet. The floor is polished to a mirror sheen. The ceiling is a dome.\n\n";
        desc += "And at the center of the room: a mirror.\n\n";
      } else {
        desc = "The circular room. The mirror. The noise is gone.\n\n";
      }

      desc +=
        "The mirror stands seven feet tall, framed in dark stone. The glass is old — silvered, clouded, cracked. A web of fractures runs across the surface, splitting the reflection into shards.\n\n";

      desc += "In the mirror: a figure.\n\n";

      desc +=
        "Not your reflection. A different person. Taller than you. Angular. Standing the way you stand when you know exactly where you're going — weight forward, shoulders set, chin level. The posture of someone who does not flinch.\n\n";

      desc +=
        "The cracks in the glass split the figure's face into fragments. You can see: the jaw. Strong, set, clenched. The hands — long-fingered, capable, curled loosely at the sides. The build — lean, hard, built for momentum. The scars on the chest, visible through torn clothing. The same scars. Always the same scars.\n\n";

      desc +=
        "But not the whole face. The cracks obscure the eyes, the nose, the mouth. Pieces of a face that won't assemble. A person seen through fractured glass — recognizable in fragments, impossible in whole.\n\n";

      desc +=
        "The figure doesn't move. It stands in the mirror the way the frozen figure sat on the throne: waiting. Still. Braced for whoever would come.\n\n";

      desc += "Someone has come.";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("figure") ||
          cmd.noun.includes("reflection") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("glass")
        ) {
          if (
            cmd.noun.includes("mirror") ||
            cmd.noun.includes("glass") ||
            cmd.noun.includes("crack") ||
            cmd.noun.includes("frame")
          ) {
            return {
              text: [
                "The mirror is old — the glass silvered and clouded with age, the frame dark stone fitted without seam. It stands alone in the center of the room, leaning slightly, as if placed in haste.",
                "",
                "The cracks are not age. They're impact — a blow hit the glass from the other side. From inside the mirror. As if the figure tried to get out.",
                "",
                "Or as if the figure tried to get in.",
              ],
            };
          }
          return {
            text: [
              "You look at the figure in the mirror.",
              "",
              "Taller than you. Angular. Lean. The build of someone who never stopped moving. The hands are craftsman's hands: scarred, strong, precise. They hang loose at the sides, the way hands hang when the work is done but the worker can't leave.",
              "",
              "The jaw is set. The brow is furrowed, visible through one shard of uncracked glass. The scars on the chest are the same pattern you've seen before: radial, web-like, cracking outward from the sternum. The Fourth Wizard's scars. The entity's scars. The frozen figure's scars.",
              "",
              "The same scars. You've seen them before.",
              "",
              "The cracks hide the eyes. You can't see them. But the figure sees you. You feel it — the weight of attention through fractured glass.",
              "",
              "And for a moment you know this stance. Not from watching.",
            ],
          };
        }

        if (cmd.noun.includes("scar")) {
          return {
            text: [
              "Through the cracked glass: the scars on the figure's chest. Radial, web-like, lines spreading outward from a central point, as if the chest cracked open from the inside.",
              "",
              'The Fourth Wizard had these scars. "He came to me. Before the armor. He was already broken."',
              "",
              "The entity in the parallax chamber had these scars.",
              "",
              "The frozen figure on the throne had these scars.",
              "",
              "Always the same damage. Always the same person.",
            ],
          };
        }

        if (
          cmd.noun.includes("stance") ||
          cmd.noun.includes("posture") ||
          cmd.noun.includes("pose")
        ) {
          return {
            text: [
              "Weight forward. Shoulders set. Chin level. The stance of someone who knows the ground will hold.",
            ],
          };
        }

        if (
          cmd.noun.includes("room") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("dome") ||
          cmd.noun.includes("ceiling") ||
          cmd.noun.includes("center")
        ) {
          return {
            text: [
              "The circular room is bare, stone floor polished smooth, domed ceiling, no exits. The maze dissolved into this. You were always here; the corridors were just the noise your movement made.",
              "",
              "The floor reflects the mirror. In the reflection of the reflection: the figure again, seen from below. Still standing. Still waiting.",
            ],
          };
        }
      }

      if (
        cmd.verb === "talk" &&
        (cmd.noun.includes("figure") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("him") ||
          cmd.noun.includes("reflection") ||
          !cmd.noun)
      ) {
        return {
          text: [
            "You speak to the figure in the mirror.",
            "",
            "The figure doesn't respond. But the cracks in the glass vibrate — a faint hum, like a tuning fork struck once and held. The glass remembers a voice.",
            "",
            "Yours? Or theirs?",
          ],
        };
      }

      if (
        cmd.verb === "crack" ||
        (cmd.raw.includes("break") && cmd.noun.includes("mirror")) ||
        (cmd.raw.includes("smash") && cmd.noun.includes("mirror"))
      ) {
        return {
          text: [
            "You raise your hand to the glass.",
            "",
            "Your reflection, not the figure, ripples. The cracks deepen for a moment, then settle.",
            "",
            "The glass is already broken. Breaking it further won't reveal what's hidden. The fractures aren't the barrier. They're the message.",
            "",
            "A person seen in pieces. A face that won't assemble. Not yet. Not here.",
          ],
        };
      }

      if (
        cmd.verb === "use" &&
        (cmd.noun.includes("hand") || cmd.noun.includes("touch") || cmd.raw.includes("touch"))
      ) {
        return {
          text: [
            "You place your hand on the glass.",
            "",
            "It's cold. Not ice-cold — mirror-cold. The temperature of reflection.",
            "",
            "On the other side, the figure's hand rests against the glass, opposite yours. Through the cracks, the fingerprints almost align. The hand is the same size as yours. The same shape.",
            "",
            "You pull your hand back. The glass is warm where you touched it.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" ||
          cmd.direction === "north" ||
          cmd.direction === "out" ||
          cmd.direction === "on")
      ) {
        return {
          text: [
            "You step back from the mirror. The figure remains, standing in fractured glass, watching through cracks.",
            "",
            "The circular room dissolves the way the maze dissolved: gently, like waking. The stone gives way. Cold air rushes in, sharp, clean, carrying the taste of ice.",
            "",
            "The labyrinth is behind you. The figure is behind you. But the image stays: the jaw, the hands, the scars, the certainty. A person seen in pieces.",
            "",
            "Ahead: a ticking sound. Brass petals catching light. A garden.",
          ],
          newRoom: "10.0",
        };
      }

      if (cmd.verb === "wait") {
        return {
          text: [
            "You stand in the center and you wait.",
            "",
            "The mirror holds the figure. The figure holds still. The cracks hold the face in fragments.",
            "",
            "Nothing changes. This is the center. This is what the maze was hiding.",
            "",
            "When you're ready: move on. The figure will wait. It has been waiting since the first corridor.",
          ],
        };
      }

      return null;
    },
  },
];
