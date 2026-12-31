import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";
import { findItemId } from "$lib/content/items";

function failBridge(): CommandResult {
  return {
    text: [
      "You step onto the bridge. The first plank holds. The second groans, a low, wooden sound that travels through the ropes and into your hands.",
      "",
      "The third plank snaps.",
      "",
      "You fall. The egg is against your chest. For two full seconds there is nothing below you: no stone, no bottom, no light. You can feel its heartbeat through the shell. Or yours. You can't tell the difference.",
      "",
      "Then the world flickers. The parallax catches you, a seam in the code, a correction, and you are standing again at the edge, egg intact, heart pounding.",
      "",
      "The bridge rebuilds itself behind you, plank by plank, as if it was never crossed. But you remember the fall. The bridge remembers too.",
    ],
    audioCue: "bridge_creak",
  };
}

function solveFirstWizard(rawAnswer: string): CommandResult {
  const answer = rawAnswer.trim() || "something";
  return {
    text: [
      `"${answer.charAt(0).toUpperCase() + answer.slice(1)}," you say.`,
      "",
      "The First Wizard's eyes stop darting. For the first time in three hundred years, they are still.",
      "",
      "He opens his mouth. Closes it. Opens it again.",
      "",
      `"That's... that's not right."`,
      "",
      "He turns to his equations. Scans them. Searches for the verification protocol, the chain of logic that confirms every answer, that has confirmed every answer for three centuries.",
      "",
      "There is no protocol for wrong.",
      "",
      "His hands hover over the calculations. They shake. The equations on the walls begin to crack. Literally crack, the chalk and ink splitting like old paint, like ice on a spring lake.",
      "",
      "\"I... I can't verify this. I can't confirm it. I can't—\" His voice breaks. A sound comes out of him that hasn't come out in three hundred years.",
      "",
      "He laughs.",
      "",
      "A startled, genuine, ugly laugh, the kind that hurts your throat because the muscles haven't been used. It cracks in the middle. Half-bark, half-cough. Chalk dust catches in it. He laughs and the equations crumble. Chalk dust falls like snow.",
      "",
      "\"I DON'T KNOW,\" he says, and the words are a door opening. \"I don't know if you're right. I can't check. I can't VERIFY. Do you understand? I've known every answer for three hundred years, and not knowing. Not knowing is—\"",
      "",
      "He laughs again. Wipes his eyes.",
      "",
      "The hall goes quiet. Chalk dust settles on his robes, on the empty throne, on your shoulders. The scratching has stopped.",
      "",
      "He stands. Dust falls from his robes in sheets. The stone slab over the northern passage grinds open. He walks toward it, blinking, still laughing softly, and disappears into the cave.",
      "",
      "On the walls, among the crumbling equations, a gap appears. The space where your wrong answer should have been recorded. It's empty. The first empty space in three hundred years of answers.",
      "",
      "He stops at the threshold of the passage. Turns back.",
      "",
      '"I held a name. Too long. It became part of my hand."',
      "",
      '"**Estar.**"',
      "",
      "The word sits in your mind. Heavy. Quiet. Yours.",
      "",
      "He disappears into the cave.",
    ],
    setFlags: [
      { key: "wizard1_freed", value: true },
      { key: "knows_name_estar", value: true },
    ],
    audioCue: "pickup",
    mood: "breakthrough",
  };
}

function solveSecondWizard(): CommandResult {
  return {
    text: [
      "You step onto the bridge.",
      "",
      "The Second Wizard screams. \"NO! You'll burn! I've SEEN it!\"",
      "",
      "You keep walking.",
      "",
      "The fire roars beneath you. The heat presses against your skin and passes through you. Like breath. Like sunlight. Like standing in front of an open oven on a winter day.",
      "",
      "It doesn't burn.",
      "",
      "You cross to the far side. You turn back.",
      "",
      "The Second Wizard stares at you. His hands have left the railing. His visor is up. His face is streaked with tears.",
      "",
      '"But... I saw it," he whispers. "I saw you burn. I saw every path end in flame."',
      "",
      "You hold out your hand. Unmarked. Unburned.",
      "",
      "He looks at the fire. Looks at you. Takes one step. The fire passes through him too, golden now, harmless.",
      "",
      "He takes another step. And another. He crosses the bridge with his eyes wide open, and the fire touches him the way sunlight touches stone.",
      "",
      '"It was never real," he says. His voice is raw. "The death I feared... it was never real. I stood here for centuries, and it was never—"',
      "",
      "He can't finish. He sits on the bridge and weeps. The fire roars beneath him, alive and utterly harmless. His armor clatters to the stone. Piece by piece. The way it was put on.",
      "",
      "The last plate rings on the bridge and goes still. The fire breathes beneath. The weeping quiets. The bridge holds you both, unmarked.",
      "",
      "He stands. Lighter. Smaller.",
      "",
      '"Thank you," he says.',
      "",
      "He pauses at the passage mouth. His hand finds the wall, steadying.",
      "",
      '"**Verreth.**"',
      "",
      "The word is warm in your chest.",
      "",
      "He walks into the cave.",
    ],
    setFlags: [
      { key: "wizard2_freed", value: true },
      { key: "knows_name_verreth", value: true },
    ],
    mood: "breakthrough",
  };
}

function solveThirdWizard(): CommandResult {
  return {
    text: [
      "You stop.",
      "",
      'You sit on the floor of the hallway. The stone is cold. The buzzing continues overhead. The Third Wizard walks past, "Almost there, almost there—"',
      "",
      "You don't move.",
      "",
      'She rounds the corner that isn\'t there. Appears behind you. Walks past again. "Almost—"',
      "",
      "She stops.",
      "",
      "For the first time in however long she's been walking, years, centuries, an amount of time that has stopped meaning anything, the Third Wizard stops walking.",
      "",
      "She turns. She looks at you, sitting on the floor.",
      "",
      '"Why did you stop?" she asks.',
      "",
      "You don't answer. You don't need to.",
      "",
      "She looks at the hallway. At the doors. At the distance that never changes. A flicker crosses her eyes: recognition, maybe, or the memory of what it felt like to not be in motion.",
      "",
      "She sits down beside you.",
      "",
      "Her footsteps stop. For the first time in this hallway, there are no footsteps. Only the buzz of the lights overhead, and the sound of her breathing beside you.",
      "",
      '"I\'ve been walking for so long," she says. "I forgot... I forgot that I could just..."',
      "",
      "She doesn't finish. She doesn't need to.",
      "",
      "The hallway shimmers. The doors fade. The buzzing stops. The stone floor becomes a wooden floor. The walls become walls with a hearth and a fire and a chair.",
      "",
      "The hallway was never a hallway. It was a room. Small, close, real. There was always a door.",
      "",
      "The Third Wizard looks around. She smiles. The first smile in a very long time.",
      "",
      '"I\'m home," she says.',
      "",
      "Before the room settles completely, she looks at you from her garden. Her voice is quiet but clear.",
      "",
      '"**Hadir.**"',
      "",
      "The word stays.",
      "",
      "Her garden is still.",
    ],
    newRoom: "3.8",
    setFlags: [
      { key: "wizard3_freed", value: true },
      { key: "knows_name_hadir", value: true },
    ],
    mood: "breakthrough",
  };
}

export const CH3_ROOMS: Room[] = [
  // === LEVEL 4: THE FIRST WIZARD (SCARECROW / INTELLECT) ===
  {
    id: "3.1",
    chapter: 3,
    part: 2,
    name: "The Cave Mouth",
    illustration: "cave_mouth",
    audioMood: "explore",
    exits: { north: "3.2", east: "3.5", south: "3.7", west: "3.10" },
    items: [],
    npcs: [],
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("3.1")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part II  ·  Chapter 3: The Four Wizards",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    description: (state: GameStateData): string => {
      const w1 = state.flags["wizard1_freed"] === true;
      const w2 = state.flags["wizard2_freed"] === true;
      const w3 = state.flags["wizard3_freed"] === true;
      const w4 = state.flags["wizard_freed"] === true;
      const turns = state.turnCount ?? 0;
      let desc =
        turns >= 40
          ? "The cave mouth swallows the light behind you. The air is cold and damp, cave cold, the kind that seeps through clothing and settles into bone. Water drips somewhere in the dark, but slower now. The gaps between drips are longer. The cave is running down.\n\n"
          : "The cave mouth swallows the light behind you. The air is cold and damp, cave cold, the kind that seeps through clothing and settles into bone. Water drips somewhere in the dark, irregular, keeping its own time.\n\n";
      desc +=
        "Four passages branch from this chamber, each marked with a faint glowing symbol:\n\n";
      desc += w1
        ? "- **North:** a key. The cyan glow has faded. The passage feels lighter. What was held there has been released.\n"
        : "- **North:** a key, glowing cyan. The air from this passage smells like chalk dust.\n";
      desc += w2
        ? "- **East:** a flame. The yellow glow has dimmed to warmth. The heat that rose from this passage is gentler now.\n"
        : "- **East:** a flame, glowing yellow. Warm air drifts from this passage, carrying a faint smell of sulfur.\n";
      desc += w3
        ? "- **South:** a mirror. The white glow has softened. The passage is still. Whatever walked there has stopped.\n"
        : "- **South:** a mirror, glowing white. The air from this passage is perfectly still, perfectly silent.\n";
      desc += w4
        ? "- **West:** a heart. The green glow has faded to an ember. The passage smells faintly of solder and cotton.\n"
        : "- **West:** a heart, glowing green. The air from this passage is warmer than the others, and carries a faint, steady pulse.\n";
      desc +=
        '\nAbove them all, carved in the stone: *"FOUR PASSAGES. I WENT DOWN ALL OF THEM. I DON\'T REMEMBER COMING BACK."*\n\n';
      if (!w1 && !w2 && !w3 && !w4) {
        desc +=
          "Somewhere deeper in the cave (you can't tell which passage), a faint, steady beep. One pulse every few seconds. Metronomic. Indifferent. Like a signal pinging the dark.";
      } else {
        const freed = [w1, w2, w3, w4].filter(Boolean).length;
        desc +=
          freed < 4
            ? `The beep is there, faint, steady, coming from somewhere deeper. ${freed} of the four glows have faded. The cave is changing.`
            : "The beep is gone. All four glows have faded. The cave holds its breath.\n\nIn the center of the chamber, the floor has opened. A spiral staircase descends into polished stone, smooth, precise, nothing like the rough cave around it. Warm light rises from below.";
        if (freed >= 2 && freed < 4) {
          desc +=
            "\n\nThe cave feels different. Lighter. The walls less close.";
        }
      }

      const anyWizardFreed = w1 || w2 || w3 || w4;
      if (anyWizardFreed) {
        const forgeGutted = state.flags["forge_gutted"] === true;
        const forgeFound = state.flags["forge_found"] === true;
        if (forgeGutted) {
          desc +=
            "\n\nA crack in the cave wall leads to the workshop. The forge hums faintly, adequate, functional, empty of the thing that made it sing. For a moment, the beep from that direction sounds clear. Almost like a voice. Then it fades. Back to a pulse. But you heard it.";
        } else if (forgeFound) {
          desc += "\n\nThe crack in the wall leads to the workshop. The Mechanic is building.";
        } else {
          desc +=
            "\n\nA crack has appeared in the cave wall: narrow, vertical, just wide enough to squeeze through. It leads away from the four passages, deeper into the cave. The stone around it is smooth, as if the cave opened this by design.";
        }
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("carv") ||
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("above")
        ) {
          return {
            text: [
              "Carved into the stone above the four passages:",
              "",
              '*"FOUR PASSAGES. I WENT DOWN ALL OF THEM. I DON\'T REMEMBER COMING BACK."*',
              "",
              "The letters are old but precise. Someone took time with this.",
            ],
          };
        }
        if (cmd.noun.includes("key") || cmd.noun.includes("cyan") || cmd.noun.includes("north")) {
          return {
            text: [
              "The northern passage glows with faint cyan light, the symbol of a key. The air smells like chalk and old paper.",
            ],
          };
        }
        if (
          cmd.noun.includes("flame") ||
          cmd.noun.includes("yellow") ||
          cmd.noun.includes("east") ||
          cmd.noun.includes("sulfur")
        ) {
          return {
            text: [
              "The eastern passage glows yellow, the symbol of a flame. Heat drifts from it, carrying sulfur.",
            ],
          };
        }
        if (
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("white") ||
          cmd.noun.includes("south")
        ) {
          return {
            text: [
              "The southern passage glows white, the symbol of a mirror. The air from it is perfectly still. No sound comes from this direction. None at all.",
            ],
          };
        }
        if (cmd.noun.includes("heart") || cmd.noun.includes("green") || cmd.noun.includes("west")) {
          return {
            text: [
              "The western passage glows green, the symbol of a heart. The air is warmer here, and if you hold still, you can feel a faint pulse. Steady. Like a living thing breathing deeper in.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("pulse")
        ) {
          return {
            text: [
              "You listen. The beep is faint here, background noise beneath the dripping water. A beat every few seconds.",
              "",
              "It could be coming from any of the four passages. Or all of them. Or neither. It has the quality of a transmitted signal, a signal sent into the dark, steady and relentless, repeating on the chance that someone is listening.",
            ],
          };
        }
        if (cmd.noun.includes("water") || cmd.noun.includes("drip")) {
          return {
            text: [
              "Water drips from the ceiling into shallow pools. The rhythm is irregular: not mechanical, not natural. Something between. The cave keeps its own time.",
            ],
          };
        }
      }

      const anyWizardFreed =
        state.flags["wizard1_freed"] === true ||
        state.flags["wizard2_freed"] === true ||
        state.flags["wizard3_freed"] === true ||
        state.flags["wizard_freed"] === true;
      if (anyWizardFreed) {
        if ((cmd.verb === "go" || cmd.verb === "enter") && cmd.raw.includes("crack")) {
          return {
            text: [
              "You squeeze through the crack in the cave wall. The stone is smooth against your shoulders, barely wide enough, but the cave wants you to fit.",
            ],
            newRoom: "3.14",
            setFlag: { key: "forge_found", value: true },
          };
        }
        if (cmd.raw.includes("squeeze") && cmd.raw.includes("crack")) {
          return {
            text: [
              "You squeeze through the crack. The stone presses against your chest, then releases.",
            ],
            newRoom: "3.14",
            setFlag: { key: "forge_found", value: true },
          };
        }
        if (cmd.verb === "look" && cmd.raw.includes("crack")) {
          return {
            text: [
              "The crack is narrow, barely wide enough for a person. But the stone is smooth, worked with purpose. A hand opened this passage. It leads away from the wizards, deeper into the cave.",
            ],
          };
        }
      }

      const allFreed =
        state.flags["wizard1_freed"] === true &&
        state.flags["wizard2_freed"] === true &&
        state.flags["wizard3_freed"] === true &&
        state.flags["wizard_freed"] === true;
      if (allFreed) {
        if (
          (cmd.verb === "go" || cmd.verb === "enter") &&
          (cmd.direction === "down" ||
            cmd.raw.includes("stair") ||
            cmd.raw.includes("spiral") ||
            cmd.raw.includes("center"))
        ) {
          return {
            text: [
              "You descend the spiral staircase. The rough cave stone gives way to polished surfaces, smooth, reflective, warm to the touch.",
              "",
              "The air changes. Not cave air. Not outside air. Processed air. Filtered. The temperature is exact.",
            ],
            newRoom: "3.18",
          };
        }
        if (
          cmd.verb === "look" &&
          (cmd.noun.includes("stair") ||
            cmd.noun.includes("spiral") ||
            cmd.noun.includes("center") ||
            cmd.noun.includes("floor") ||
            cmd.noun.includes("down"))
        ) {
          return {
            text: [
              "A spiral staircase cut into the cave floor, descending into warm light. The steps are polished smooth, not worn by feet, but finished by hands. Someone built this passage and waited for someone to use it.",
            ],
          };
        }
      }
      return null;
    },
  },
  {
    id: "3.2",
    chapter: 3,
    part: 2,
    name: "The Hall of Riddles",
    illustration: undefined,
    audioMood: "tension",
    exits: { south: "3.1", north: "3.3" },
    items: [],
    npcs: ["first_wizard"],
    description: (state: GameStateData): string => {
      const freed = state.flags["wizard1_freed"] === true;
      if (freed) {
        return "The hall is different now. The stone tablets line the walls, but the equations that covered them are fading, chalk dust settling to the floor like snow. The throne of books is empty. The First Wizard walked out into the cave, blinking, smiling, free.\n\nThe way north is open. Behind the throne: a small chamber. A library.\n\nThe beep is faint here, barely audible beneath the settling dust.";
      }
      const posed = state.flags["riddle_posed"] === true;
      const locked = state.flags["first_correct_answer"] === true;
      let desc =
        "A long hall lined with stone tablets. Each one carved with a riddle: hundreds of them, in different hands, different ages. Some are worn smooth. Some are fresh. The oldest are barely legible, their letters consumed by mineral deposits.\n\n";
      desc +=
        "At the far end of the hall, a figure sits on a throne of stacked books: the **First Wizard**. His robes are covered in equations — chalk marks, ink, scratches — layered over each other like geological strata. The equations don't stop at his robes. They climb the walls in dense columns, layer on layer, chalk over ink over charcoal, so thick in places that the stone beneath has vanished. The hall doesn't look like a room with writing on the walls. It looks like a room built from writing.\n\n";
      desc +=
        "Behind the throne, half-hidden by the towers of books, a narrow passage leads north into a small chamber. The First Wizard pays it no mind — he is too busy with his equations to notice, or to care. You could slip past him, behind the throne, whenever you like.\n\n";
      if (locked) {
        desc +=
          "The door to the north is sealed. Your correct answer locked it. The wizard verified it, confirmed it, and added it to the walls.\n\n";
        desc += "He looks smug. Certain. Insufferably right.\n\n";
        desc +=
          "The equations on the walls seem thicker now, as if your correct answer added to them.";
      } else if (posed) {
        desc += "He has posed you a riddle. You have not yet answered.";
      } else {
        desc +=
          'He speaks without looking up: "Another traveler. Very well. I will pose you a riddle. Answer correctly, and I will open the way forward."';
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const freed = state.flags["wizard1_freed"] === true;
      const posed = state.flags["riddle_posed"] === true;
      const locked = state.flags["first_correct_answer"] === true;

      if (freed) {
        if (cmd.verb === "go" && cmd.direction === "north") {
          return null;
        }
        if (cmd.verb === "go" && cmd.direction === "south") {
          return null;
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          if (cmd.noun.includes("tablet") || cmd.noun.includes("riddle")) {
            return {
              text: [
                "The tablets are fading. The riddles remain, but the equations that once covered them are settling to the floor like dust. The First Wizard's obsession is dissolving.",
                "",
                'One tablet, clearer than the rest: "What is the sound of one hand clapping?" Another: "If a tree falls in a forest and no one is there, does it make a sound?" They were never about the answers.',
              ],
            };
          }
        }
        return null;
      }

      if (!posed) {
        if (
          cmd.verb === "talk" ||
          cmd.verb === "speak" ||
          cmd.verb === "ask" ||
          cmd.verb === "yell"
        ) {
          return {
            text: [
              "The First Wizard speaks without looking up from his calculations:",
              "",
              '"I will pose you a riddle. Answer correctly, and the way north opens."',
              "",
              "He leans forward. His eyes are very bright.",
              "",
              '"Three hundred years I have sat here. Thousands of travelers. Every one of them answered correctly. Not a single wrong answer — not one — in all that time." He lets that settle. "Perfection. You will be no different."',
              "",
              "He reaches for the wall beside his throne. His fingers find a piece of chalk — the motion is automatic, ingrained — and he adds a mark to the nearest column. Another verification logged.",
              "",
              '"The way north opens when you answer correctly," he says, still facing the wall. "That is the rule."',
              "",
              "The chalk mark joins thousands of others. The columns don't get shorter.",
              "",
              "He turns back to you. Clears his throat.",
              "",
              "\"I am not alive, but I grow. I don't have lungs, but I need air. I don't have a mouth, but water kills me. What am I?\"",
              "",
              "His eyes dart across his equations, already verifying. Already certain.",
            ],
            setFlag: { key: "riddle_posed", value: true },
          };
        }
      }

      if (posed && !locked) {
        const isAnswerAttempt =
          (cmd.verb === "talk" &&
            !cmd.noun.includes("wizard") &&
            !cmd.noun.includes("repeat") &&
            !cmd.noun.includes("riddle")) ||
          cmd.verb === "";
        if (isAnswerAttempt) {
          if (cmd.raw.includes("fire") || cmd.raw.includes("flame") || cmd.raw.includes("burn")) {
            return {
              text: [
                "The First Wizard's eyes light up. He leans forward.",
                "",
                '"Fire! Yes! Fire is correct!" He scribbles furiously. "Not alive but grows: check. Needs air: check. Water kills: check. Verified. Confirmed. CORRECT."',
                "",
                "A stone slab grinds into place over the northern passage. The door seals shut.",
                "",
                '"The way is open," he says, not looking at the sealed door. "I have verified your answer. It is correct. Correctness is everything."',
                "",
                "He settles back onto his throne. Satisfied. Right. Trapped.",
              ],
              setFlags: [
                { key: "first_correct_answer", value: true },
                { key: "3_wizard_locks", value: 1 },
              ],
            };
          }
          return solveFirstWizard(cmd.raw);
        }
        if (
          cmd.verb === "talk" &&
          (cmd.noun.includes("wizard") ||
            cmd.noun.includes("repeat") ||
            cmd.noun.includes("riddle"))
        ) {
          return {
            text: [
              "\"I am not alive, but I grow. I don't have lungs, but I need air. I don't have a mouth, but water kills me. What am I?\"",
              "",
              "His eyes are already verifying. Already certain.",
            ],
          };
        }
      }

      if (locked && !freed) {
        const isAnswerAttempt =
          (cmd.verb === "talk" &&
            !cmd.noun.includes("wizard") &&
            !cmd.noun.includes("repeat") &&
            !cmd.noun.includes("riddle") &&
            !cmd.noun.includes("equation") &&
            !cmd.noun.includes("wall")) ||
          cmd.verb === "";
        if (isAnswerAttempt) {
          if (cmd.raw.includes("fire") || cmd.raw.includes("flame") || cmd.raw.includes("burn")) {
            const locks = ((state.flags["3_wizard_locks"] as number) ?? 1) + 1;
            if (locks >= 3) {
              return {
                text: [
                  '"Fire," you say. A third time. The right answer. Again.',
                  "",
                  "The wizard doesn't react. He's somewhere deep in the verification, eyes flicking, quill scratching. But the walls — the walls do.",
                  "",
                  "In the gouged stone, beneath centuries of equations, the scratched marks seem to shift. Words that were always there, waiting to be read:",
                  "",
                  '"The answer was never the point."',
                  "",
                  "The chalk dust settles. The scratching pauses.",
                  "",
                  '"The NEED to answer was."',
                  "",
                  "The door holds. The equations hold.",
                ],
                setFlag: { key: "3_wizard_locks", value: locks },
              };
            }
            return {
              text: [
                '"Fire," you say again.',
                "",
                "The First Wizard's quill scratches. Verifies. Confirms.",
                "",
                '"Correct," he murmurs. "Correct. Always correct." His voice trails off, and for a moment his eyes stop their darting. The equations on the walls thicken, another layer of chalk.',
                "",
                '"Never wrong," he whispers. "Never free."',
                "",
                "A second slab grinds into place. The room tightens. You gave the right answer twice and the walls closed twice. The equations multiply. The chalk dust thickens. Every correct answer is another lock.",
                "",
                "In the gouged stone, beneath the chalk, something is scratched — older than the equations, deeper. A single line, barely legible:",
                "",
                '> *"Not every answer is a key."*',
                "",
                "He doesn't look up. He's verifying again. The door stays sealed.",
              ],
              setFlag: { key: "3_wizard_locks", value: locks },
            };
          }
          return solveFirstWizard(cmd.raw);
        }
        if (cmd.verb === "talk") {
          return {
            text: [
              '"I have verified your answer," the First Wizard says. "It was correct. The door is open."',
              "",
              "He does not look at the sealed door. He is lost in his equations. Always verifying.",
            ],
          };
        }
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("wizard") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("throne")
        ) {
          return {
            text: [
              "The First Wizard sits on a throne of stacked books, hundreds of them, hardcover and paperback, arranged in towers that shouldn't be stable but are. His robes are covered in equations. Not just written: gouged, scratched, inked, penciled, layered over each other until the fabric is more math than cloth.",
              "",
              "His eyes never stop moving. Left-right-left, scanning lines of calculation that only he can see. He is verifying. He is always verifying. Three hundred years of verification, and not a single wrong answer.",
            ],
          };
        }
        if (
          cmd.noun.includes("equation") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("calc")
        ) {
          return {
            text: [
              "The equations cover the walls like wallpaper. Layer upon layer: chalk, ink, charcoal, pencil, scratched with nails, written in what might be blood. Every correct answer ever given to every riddle on every tablet. Hundreds of them. Thousands.",
              "",
              "You scan them. Fire. Shadow. Wind. A river. A clock. A echo. All correct. All verified. All recorded.",
              "",
              "But there are no wrong answers. Not one. In centuries of travelers, not a single person has been wrong.",
              "",
              "Or if they were, the wizard erased them. The absence is louder than the equations.",
              "",
              'Then you see it. One patch of chalk is gouged deeper than the rest — chalk layered over chalk, deliberate, frantic, as if the wizard was trying to bury something. Beneath the layers, scarred into the stone: the ghost of a word. Not "fire." Something else. Something wrong.',
            ],
          };
        }
        if (cmd.noun.includes("tablet") || cmd.noun.includes("riddle")) {
          return {
            text: [
              'Hundreds of stone tablets line the hall. Each bears a riddle. Some are simple: "What walks on four legs in the morning?" Some are abstract: "Name the color of a thought." Some are impossible: "What is the last digit of pi?"',
              "",
              "All have been answered. All have been verified. The correct answers are recorded in the equations on the walls.",
              "",
              "Not a single wrong answer among them.",
            ],
          };
        }
        if (cmd.noun.includes("blank") || cmd.noun.includes("different")) {
          return {
            text: [
              "No answers in this one. No record of correctness. Just empty pages, heavier than they look. The only book here that doesn't prove anything.",
              "",
              "It sits in the throne among the others, but it answers nothing. It verifies nothing. It is just blank, and the blankness is chosen.",
            ],
          };
        }
        if (cmd.noun.includes("book") || cmd.noun.includes("throne")) {
          return {
            text: [
              "The throne is made of books, hundreds of them, stacked in towers. You pull one out. The pages are full of equations. You pull another. More equations. Every book in the throne is a record of correct answers, verified, confirmed, filed.",
              "",
              "Except one. Wedged near the bottom, a single book with no equations, no answers, no verification. Its pages are blank — the only book here that doesn't prove anything.",
            ],
          };
        }
        if (
          cmd.noun.includes("door") ||
          cmd.noun.includes("north") ||
          cmd.noun.includes("passage")
        ) {
          if (locked) {
            return {
              text: [
                "The wizard sealed the way forward when you answered correctly. But the narrow passage behind the throne, leading to the small chamber, was never sealed. Blank books held no interest for a verifier.",
                "",
                "You can go north, behind the throne, to the library anytime.",
              ],
            };
          }
          return {
            text: [
              "Behind the throne, a narrow passage leads north to a small chamber — a library. The First Wizard pays it no mind. You can go north to it whenever you like.",
              "",
              "He says the way forward opens when you answer his riddle. But the library is yours to visit now.",
            ],
          };
        }
        if (cmd.noun.includes("beep") || cmd.noun.includes("sound") || cmd.noun.includes("noise")) {
          return {
            text: [
              "The beep is faint here, muffled by the chalk dust and the wizard's constant muttering. It sounds like it's coming from deeper in the cave. From somewhere past this hall.",
              "",
              "The wizard doesn't seem to hear it. Or if he does, he's categorized it, verified it, and filed it away.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "3.3",
    chapter: 3,
    part: 2,
    name: "The Library",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "3.2" },
    items: ["blank_book"],
    npcs: [],
    description: (state: GameStateData): string => {
      const taken = state.inventory.includes("blank_book");
      let desc =
        "A small chamber behind the First Wizard's throne. The walls are lined with shelves, and the shelves are filled with books. But every book is blank.\n\n";
      desc +=
        "You pull one down. Empty pages. Another. Empty. Another. Empty. Hundreds of books, and not a single word among them.\n\n";
      if (!taken) {
        desc +=
          "On a pedestal in the center of the room sits a single book. Unlike the others, this one has text. One line, on the first page:\n\n";
        desc += '**"The answer was never the point. The point was the question."**\n\n';
        desc += "The rest of its pages are blank.";
      } else {
        desc +=
          "The pedestal in the center of the room is empty. You took the one book that had words.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (
        cmd.verb === "use" &&
        state.inventory.includes("resonance_lens") &&
        (cmd.noun.includes("lens") || cmd.noun.includes("book") || cmd.noun.includes("blank"))
      ) {
        return {
          text: [
            "You hold the resonance lens to the blank pages.",
            "",
            "Text appears. Not ink. Light, bent through the crystal at angles the eye can't resolve alone. Every page, every book, every shelf, covered in writing. Tiny, dense, overlapping. Frequency charts. Calibration logs. Design notes.",
            "",
            "One book, open on a shelf, catches your eye:",
            "",
            '*"I spent three days at the forge. Turned the dial through every frequency. Nothing. On the fourth day, my hands cramped. I let go of the dial and the crystal locked on. Same frequency as the beep. Same frequency as everything down here."*',
            "",
            "Another:",
            "",
            '*"I held the egg to my ear. Something inside it was ticking. Not like a clock, like a pulse. The shell was muffling it. I wanted to hear what was inside."*',
            "",
            "You lower the lens. The pages are blank again. The words are there. They were always there. You needed the right angle.",
          ],
        };
      }
      if (cmd.verb === "take" || cmd.verb === "get") {
        const itemId = findItemId(cmd.noun);
        if (itemId === "blank_book" && !state.inventory.includes("blank_book")) {
          return {
            text: [
              "You take the book. It's light. The single line of text is on the first page. The rest is blank.",
              "",
              "You flip through it again, hoping for more. There isn't more. Just the question, hanging in white space.",
            ],
            addItem: "blank_book",
            audioCue: "pickup",
          };
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("book") || cmd.noun.includes("shelf") || cmd.noun.includes("blank")) {
          return {
            text: [
              "The shelves hold hundreds of blank books. Every page, every volume, empty. They were never written in. Or they were written in and erased.",
              "",
              "Either way, a maker filled a library with silence.",
            ],
          };
        }
        if (cmd.noun.includes("pedestal")) {
          return {
            text: [
              "A simple stone pedestal. It holds one book, the only book in the library with words in it. The rest are blank.",
              "",
              'The pedestal is carved with a single word: "QUESTION."',
            ],
          };
        }
      }
      return null;
    },
  },

  // === LEVEL 5: THE SECOND WIZARD (COWARDLY LION / COURAGE) ===
  {
    id: "3.5",
    chapter: 3,
    part: 2,
    name: "The Bridge of Fire",
    illustration: undefined,
    audioMood: "tension",
    exits: { west: "3.1", forward: "3.6" },
    items: [],
    npcs: ["second_wizard"],
    description: (state: GameStateData): string => {
      const freed = state.flags["wizard2_freed"] === true;
      if (freed) {
        return "The bridge is quiet now. The river of fire flows beneath it, orange and gold, real as ever, but the heat is different. Warmer. Gentler. Like sunlight on skin.\n\nThe Second Wizard is gone. He walked across the bridge behind you, weeping with relief, and disappeared into the cave. His armor is gone. His fear is gone.\n\nThe way forward is open.";
      }
      let desc =
        "A stone bridge spans a river of fire. The fire is real, not metaphor, not illusion. You can feel it from here, pressing against your face, drying the air in your throat. Orange and gold and white-hot, rolling like liquid, filling the chasm below with light.\n\n";
      desc +=
        "The bridge is old stone. Worn smooth. It has spanned this river since before the Second Wizard first buckled on his armor.\n\n";
      desc +=
        "At the far end stands a figure in armor, the **Second Wizard**. He is frozen. Not in ice. In fear. His visor is down. His hands grip the bridge railing. He stares at the fire below with the fixed intensity of someone who has been staring at the same thing for centuries and cannot look away.\n\n";
      desc +=
        "He speaks without turning: \"Don't come closer. The fire, it will consume me. I've SEEN it. Every path, every step, every possible future. They all end in flame. I cannot cross. I cannot go back. I can only stand here, knowing what's coming.\"";
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const freed = state.flags["wizard2_freed"] === true;

      if (freed) {
        if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
          return null;
        }
        if (cmd.verb === "go" && (cmd.direction === "west" || cmd.direction === "back")) {
          return null;
        }
        return null;
      }

      if (
        cmd.raw.includes("run") ||
        cmd.raw.includes("rush") ||
        cmd.raw.includes("charge") ||
        cmd.raw.includes("sprint")
      ) {
        return {
          text: [
            "You run for the bridge. The Second Wizard sees you, sudden movement, no hesitation, and his fear detonates.",
            "",
            '"STOP!" He throws himself sideways. His armor catches you mid-stride. You stumble, hit the railing, and go over.',
            "",
            "You fall toward the fire.",
            "",
            "And the fire parts around you like air. You pass through it. It is warm. It does not burn. The stone beneath you is cool. The bridge supports are unmarked.",
            "",
            "Then the parallax catches you. You are back at the Cave Mouth. The wizard's scream fades behind you.",
          ],
          newRoom: "3.1",
        };
      }

      if (cmd.verb === "go") {
        const dir = cmd.direction;
        if (dir === "forward" || dir === "north" || dir === "east" || dir === "up") {
          return solveSecondWizard();
        }
      }

      if (
        cmd.verb === "cross" ||
        (cmd.verb === "go" &&
          (cmd.noun.includes("bridge") ||
            cmd.noun.includes("fire") ||
            cmd.noun.includes("across") ||
            cmd.noun.includes("forward")))
      ) {
        return solveSecondWizard();
      }

      if (
        cmd.verb === "talk" ||
        cmd.verb === "speak" ||
        cmd.verb === "ask" ||
        cmd.verb === "yell"
      ) {
        return {
          text: [
            '"I\'ve calculated every path," the Second Wizard says, without turning. "Every step onto that bridge ends in flame. I SAW it. Not guessed. Not imagined. SAW. The fire takes everything. I watched myself burn a thousand times in a thousand futures."',
            "",
            'His voice cracks. "I cannot un-see it. The knowledge is the cage."',
            "",
            "He grips the railing tighter. His armor creaks.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("bridge") || cmd.noun.includes("stone")) {
          return {
            text: [
              "The bridge is old stone: granite, maybe. Worn smooth by time or by feet. It spans the river of fire without supports, without rails, without ornamentation. Stone, crossing fire.",
              "",
              "You look for scorch marks. For heat damage. For any sign that the fire has affected the bridge after centuries of spanning it.",
              "",
              "There are none. The stone is smooth. Unmarked. Cool to the touch, even here, even inches above the flame.",
            ],
          };
        }
        if (cmd.noun.includes("fire") || cmd.noun.includes("flame") || cmd.noun.includes("river")) {
          return {
            text: [
              "The fire rolls like a river, liquid, alive, orange-gold-white. It fills the chasm below the bridge. The heat is intense. Your face feels tight, dry.",
              "",
              "But the bridge is unmarked. The stone is cool. The Second Wizard's armor is undamaged, no scorching, no warping, no discoloration. He has stood over this fire for centuries, and the fire has not touched him.",
              "",
              "The fire is real. But it doesn't burn.",
            ],
          };
        }
        if (
          cmd.noun.includes("wizard") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("armor") ||
          cmd.noun.includes("armour")
        ) {
          return {
            text: [
              "The Second Wizard is armored head to toe: plate mail, old and heavy, the kind that takes a squire to put on. His visor is down. His hands grip the bridge railing with white-knuckled force.",
              "",
              "But his armor is perfect. No scorch marks. No heat damage. No warping. Centuries over a river of fire, and the metal is pristine.",
              "",
              "His fear is real. The fire is not.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("pulse")
        ) {
          return {
            text: [
              "The beep is here, beneath the roar of the fire. Steady. Unyielding. The fire roars and crackles and hisses, but the beep cuts through all of it. Once every few seconds, as regular as a clock.",
              "",
              "The Second Wizard doesn't seem to hear it. He hears only the fire.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "3.6",
    chapter: 3,
    part: 2,
    name: "The Second Wizard's Reward",
    illustration: undefined,
    audioMood: "breakthrough",
    exits: { back: "3.5" },
    items: ["flame_vial"],
    npcs: [],
    description: (state: GameStateData): string => {
      const taken = state.inventory.includes("flame_vial");
      const extinguished = state.flags["3.6_extinguished"] === true;
      let desc =
        "Beyond the bridge, a small alcove in the stone. The roar of the fire is distant here: a murmur, a memory.\n\n";
      if (extinguished) {
        desc +=
          "The brazier in the corner is dead. No flame. No warmth. The alcove is cold, genuinely cold, cold enough to make your breath visible.\n\n";
        desc +=
          "And in the cold: the walls glow. Faint blue-white text, phosphorescent, invisible when the brazier burned. The warmth hid it. The cold reveals it.\n\n";
        desc +=
          'The cold-glow text reads: *"When the flame died, the cold came. And the cold showed me what the heat had been hiding: the walls were covered in text. I had been standing in front of it for days without knowing."*\n\n';
        desc +=
          'Below that, in smaller text: *"I went back to the forge after this. I didn\'t touch the dial. The crystal hummed on its own. Found the frequency without me."*';
      } else {
        desc +=
          "The air is warm but not hot. Comfortable, even. A **brazier** smolders in the corner, a small iron bowl bolted to the stone, real flame, giving honest heat. The firelight dances across the walls.\n\n";
      }
      if (!taken) {
        desc +=
          "On a stone pedestal: a **glass vial** containing a single flame. The flame burns without fuel, without heat. It is orange and gold and perfectly contained, a fire that doesn't consume, doesn't spread, doesn't end.\n\n";
        desc +=
          "An inscription on the pedestal: *\"I walked through the fire. It didn't burn. I don't know if that makes me brave or stupid. Maybe both.\"*";
      } else {
        desc +=
          "The pedestal is empty. The inscription remains: *\"I walked through the fire. It didn't burn. I don't know if that makes me brave or stupid. Maybe both.\"*";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const extinguished = state.flags["3.6_extinguished"] === true;

      if (cmd.verb === "take" || cmd.verb === "get") {
        const itemId = findItemId(cmd.noun);
        if (itemId === "flame_vial" && !state.inventory.includes("flame_vial")) {
          return {
            text: [
              "You lift the vial. The flame inside doesn't flicker. Doesn't react. It simply burns, warm light without heat, contained in glass.",
              "",
              "A fire you can carry. A fire that doesn't burn.",
            ],
            addItem: "flame_vial",
            audioCue: "pickup",
          };
        }
      }

      if (
        (cmd.verb === "use" || cmd.verb === "pour" || cmd.verb === "douse") &&
        (cmd.noun.includes("canteen") ||
          cmd.noun.includes("water") ||
          cmd.noun.includes("flask")) &&
        (cmd.noun2.includes("brazier") ||
          cmd.noun2.includes("fire") ||
          cmd.noun2.includes("flame") ||
          cmd.raw.includes("brazier") ||
          cmd.raw.includes("fire") ||
          cmd.raw.includes("flame") ||
          (!cmd.noun2 && !cmd.noun.includes("brazier")))
      ) {
        if (!state.inventory.includes("canteen")) {
          return { text: ["You don't have water. The brazier burns on, indifferent."] };
        }
        if (extinguished) {
          return {
            text: [
              "The brazier is already dead. Cold ash. The phosphorescent text glows on the walls.",
            ],
          };
        }
        if (state.flags["canteen_filled"] !== true) {
          return {
            text: [
              "You upend the canteen over the brazier. A single drop falls. Not enough. The canteen is empty. You'll need to find water to refill it.",
            ],
          };
        }
        return {
          text: [
            "You pour the canteen over the brazier.",
            "",
            "Hissing. Steam. The flame fights, then dies. The alcove plunges into darkness.",
            "",
            "Cold rushes in. Not the comfortable absence of heat: genuine cold. Your breath fogs. The stone beneath your fingers turns frigid.",
            "",
            "And then: the walls begin to glow.",
            "",
            "Faint blue-white text, phosphorescent, emerges from the stone like foxfire. It was always there, written in a pigment that only surfaces below a certain temperature. The brazier's warmth kept it invisible.",
            "",
            'The cold-glow text reads: *"When the flame died, the cold came. And the cold showed me what the heat had been hiding: the walls were covered in text. I had been standing in front of it for days without knowing."*',
            "",
            'Below that, in smaller text: *"I went back to the forge after this. I didn\'t touch the dial. The crystal hummed on its own — found the frequency without me."*',
            "",
            "Your canteen is empty now. The water is gone, spent on the fire, traded for cold, exchanged for truth.",
          ],
          setFlags: [
            { key: "3.6_extinguished", value: true },
            { key: "canteen_filled", value: false },
          ],
          audioCue: "water_drip",
        };
      }

      if (
        cmd.verb === "use" &&
        state.inventory.includes("flame_vial") &&
        (cmd.noun.includes("brazier") ||
          cmd.noun2.includes("brazier") ||
          cmd.raw.includes("brazier") ||
          cmd.raw.includes("relight"))
      ) {
        if (!extinguished) {
          return { text: ["The brazier burns. It doesn't need help."] };
        }
        return {
          text: [
            "You hold the flame vial to the brazier. The eternal flame leaps to the dead coals, catching, spreading, warming.",
            "",
            "The cold retreats. The phosphorescent text fades, invisible again in the warmth. The alcove is comfortable once more.",
            "",
            "But you saw what the cold revealed. You can't unsee it.",
          ],
          setFlags: [{ key: "3.6_extinguished", value: false }],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("vial") || cmd.noun.includes("flame") || cmd.noun.includes("glass")) {
          return {
            text: [
              "The vial is simple glass, no ornamentation, no craft. But the flame inside is impossible. It burns without fuel. Without oxygen. Without consuming anything. It is the idea of fire, not the reality. Pure, contained.",
            ],
          };
        }
        if (
          cmd.noun.includes("brazier") ||
          cmd.noun.includes("fire") ||
          cmd.noun.includes("coals") ||
          cmd.noun.includes("bowl")
        ) {
          if (extinguished) {
            return {
              text: [
                "The brazier is dead. Cold ash in an iron bowl. The phosphorescent text glows on the walls around it, blue-white, unwavering.",
              ],
            };
          }
          return {
            text: [
              "A small iron bowl bolted to the stone. Real flame, not the Second Wizard's fear-fire, not the vial's impossible fire. Just heat. Just light.",
              "",
              "The firelight illuminates the walls. But patches of stone beneath the scratches look different, smoother, faintly discolored. The flame's heat seems to be masking something.",
            ],
          };
        }
        if (
          extinguished &&
          (cmd.noun.includes("inscription") ||
            cmd.noun.includes("text") ||
            cmd.noun.includes("glow") ||
            cmd.noun.includes("writing") ||
            cmd.noun.includes("wall"))
        ) {
          return {
            text: [
              "The phosphorescent text glows in the cold:",
              "",
              '*"When the flame died, the cold came. And the cold showed me what the heat had been hiding: the walls were covered in text. I had been standing in front of it for days without knowing."*',
              "",
              '*"I went back to the forge after this. I didn\'t touch the dial. The crystal hummed on its own. Found the frequency without me."*',
            ],
          };
        }
        if (cmd.noun.includes("inscription") || cmd.noun.includes("pedestal")) {
          return {
            text: [
              "*\"I walked through the fire. It didn't burn. I don't know if that makes me brave or stupid. Maybe both.\"*",
            ],
          };
        }
      }
      return null;
    },
  },

  // === LEVEL 6: THE THIRD WIZARD (DOROTHY / HOME) ===
  {
    id: "3.7",
    chapter: 3,
    part: 2,
    name: "The Endless Hallway",
    illustration: undefined,
    audioMood: "tension",
    exits: {},
    items: [],
    npcs: ["third_wizard"],
    description: (state: GameStateData): string => {
      const freed = state.flags["wizard3_freed"] === true;
      if (freed) {
        return "The hallway is still. The buzzing has stopped. The doors line the walls, but they don't loop anymore. Each one opens onto real stone. The illusion is broken.\n\nThe Third Wizard is gone. She stopped walking. She went home.\n\nThe seventh door on the left, the one that was never a door, still shimmers faintly. The corridor behind it waits.";
      }
      const visits = state.visitedRooms.filter((r) => r === "3.7").length;
      let desc =
        "A hallway stretches before you, and behind you. The same hallway. Both directions are identical: the same stone floor, the same doors lining the walls, the same fluorescent buzzing overhead. Or maybe it's not fluorescent. Maybe it's older. A hum that buzzes the way machines buzz when they're running and no one is using them.\n\n";
      desc +=
        "Doors line both walls. Dozens of them. You open one: another hallway. The same hallway. You open another. The same.\n\n";
      desc +=
        "In the distance, a figure walks: the **Third Wizard**. She is always walking. Always almost at the end. Her footsteps echo and overlap with themselves, a canon that never resolves.\n\n";
      desc +=
        'She speaks without stopping, without turning: "Almost there. Almost home. Just a little further. I know this hallway. I\'ve walked it a thousand times. The exit is just ahead."\n\n';
      if (visits > 1) {
        desc +=
          "You have been walking for a while. The hallway doesn't end. It doesn't change. Every door opens onto the same hall. Every step forward brings you back to where you started.\n\n";
        desc += "The same doors. The same distance. The same buzz overhead.";
      } else {
        desc += "But there is no exit. There never was.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const freed = state.flags["wizard3_freed"] === true;
      const hasLens = state.inventory.includes("resonance_lens");

      if (cmd.verb === "go") {
        if (
          cmd.raw.includes("through") &&
          (cmd.raw.includes("door") || cmd.raw.includes("hologram") || cmd.raw.includes("seventh"))
        ) {
          if (freed || hasLens) {
            return {
              text: [
                "You walk toward the door that shimmers. It doesn't open. It doesn't need to.",
                "",
                "You pass through it like through smoke.",
                "",
                "The hallway is gone.",
              ],
              newRoom: "3.17",
            };
          }
          return {
            text: [
              "You walk toward the seventh door. The one whose shadow was wrong.",
              "",
              "You reach for the handle, and your hand passes through.",
              "",
              "The door flickers. Light. For a frame, bare stone behind it.",
              "",
              "It was never a door. You step through.",
              "",
              "The hallway is gone.",
            ],
            newRoom: "3.17",
          };
        }
        return {
          text: [
            "You walk. The hallway stretches. The doors pass. The buzzing continues.",
            "",
            "You arrive where you started.",
            "",
            'The Third Wizard walks past, moving. "Almost there," she says. "Just a little further." She has been saying this across ten thousand identical lengths of the hall.',
          ],
        };
      }

      if (cmd.verb === "open") {
        return {
          text: [
            "You open a door. Another hallway. The same hallway. The same doors. The same buzzing.",
            "",
            "You close the door. It doesn't matter which one you open.",
          ],
        };
      }

      if (
        cmd.verb === "wait" ||
        cmd.verb === "sleep" ||
        cmd.verb === "sit" ||
        cmd.verb === "lie" ||
        cmd.verb === "rest" ||
        cmd.verb === "stop"
      ) {
        return solveThirdWizard();
      }

      if (
        cmd.verb === "use" &&
        hasLens &&
        (cmd.noun.includes("lens") || cmd.noun.includes("door") || cmd.noun.includes("hall"))
      ) {
        return {
          text: [
            "You hold up the resonance lens. The hallway bends through the glass.",
            "",
            "Most of the doors are real: wood, handles, hinges. But one, the seventh on the left, isn't. Through the lens, it has no depth. No grain. It's a projection. A flat image of a door, cast on the stone.",
          ],
        };
      }

      if (
        cmd.verb === "talk" ||
        cmd.verb === "speak" ||
        cmd.verb === "ask" ||
        cmd.verb === "yell"
      ) {
        return {
          text: [
            "You call out to the Third Wizard. She doesn't stop. She doesn't turn.",
            "",
            '"Almost there," she says, walking. "Almost home. The exit is just ahead. I\'m sure of it."',
            "",
            "Her footsteps echo and fade. She rounds a corner that isn't there, and a moment later she appears behind you, still walking, still almost there.",
            "",
            "She has been walking for so long she has forgotten what still feels like.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("door")) {
          const freed = state.flags["wizard3_freed"] === true;
          const hasLens = state.inventory.includes("resonance_lens");
          if (freed || hasLens) {
            return {
              text: [
                "The doors are identical. Same wood. Same handle. Same wear patterns, except one. The seventh on the left. Its wood grain shifts, for a frame, like a signal losing sync. The handle has no shadow.",
                "",
                "It might not be a door.",
              ],
            };
          }
          return {
            text: [
              "The doors are identical. Same wood. Same handle. Same wear patterns. You open one — another hallway. You open another. The same. They are not doors to different places. They are the same door, repeating.",
              "",
              "Or almost the same. The seventh on the left, its shadow falls wrong. Slightly. As if the light doesn't quite know it's there. But when you focus on it, the shadow looks normal again.",
              "",
              "The hallway doesn't have exits. It has the illusion of exits.",
            ],
          };
        }
        if (
          cmd.noun.includes("wizard") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("woman") ||
          cmd.noun.includes("her")
        ) {
          return {
            text: [
              "The Third Wizard moves at a steady pace, not running, not slow. Walking with purpose. She is dressed for travel: boots, a pack, the look of someone on a journey. But her boots are unworn. Her pack is empty. She has been walking without going anywhere for so long that the walking itself has become the destination.",
              "",
              "She doesn't notice you. She is focused on the exit that doesn't exist.",
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("ceiling") ||
          cmd.noun.includes("hall")
        ) {
          return {
            text: [
              "The hallway is stone, smooth, featureless, without marks or scratches or inscriptions. No traveler has left a message here. No one stopped long enough to write one.",
              "",
              "The buzzing overhead is constant. It has the quality of a fluorescent light that no one has changed in decades. Or a machine running in an empty building.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("buzz")
        ) {
          return {
            text: [
              "The buzzing fills the hallway, a flat, mechanical drone. But beneath it, if you listen carefully: the beep. Steady. One pulse every few seconds. It's been here the whole time, buried under the buzzing like a signal under static.",
              "",
              "The Third Wizard doesn't hear it. She hears only her own footsteps.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "3.8",
    chapter: 3,
    part: 2,
    name: "The Third Wizard's Reward",
    illustration: undefined,
    audioMood: "breakthrough",
    exits: { back: "3.1", forward: "3.9" },
    items: ["mirror", "light_orb"],
    npcs: [],
    description: (state: GameStateData): string => {
      const hasMirror = state.inventory.includes("mirror");
      const hasOrb = state.inventory.includes("light_orb");
      let desc =
        "The hallway is gone. In its place: a room. Small. Close. Real. A fire burns in a hearth that shouldn't exist in a cave. A rug covers the stone floor. A chair sits by the fire, slightly turned, as if the person who sat there stood up moments ago.\n\n";
      if (!hasMirror) {
        desc +=
          "Against the far wall, a **mirror** leans at an angle. But it doesn't show your reflection. It shows a garden, summer light, green leaves, a path that winds out of sight. In the garden, a figure sits on a bench, smiling. The Third Wizard. She made it home.\n\n";
      }
      if (!hasOrb) {
        desc +=
          'Beside the mirror, on a small table, a **glass orb** pulses with soft white light. One pulse every few seconds, the same rhythm as the beep you keep hearing. An inscription on the table: *"I stopped walking. The hallway noticed."*\n\n';
      }
      if (hasMirror && hasOrb) {
        desc +=
          "The mirror and orb are gone from the room. The fire burns. The chair waits. The room holds still.\n\n";
      }
      desc +=
        "There is a door in the wall. Wood, iron hinges, a handle that turns.";
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "take" || cmd.verb === "get") {
        const itemId = findItemId(cmd.noun);
        if (itemId === "mirror" && !state.inventory.includes("mirror")) {
          return {
            text: [
              "You lift the mirror. It's lighter than it looks. The garden is still there; the Third Wizard still sits on her bench, smiling. The mirror shows her home, not yours.",
              "",
              "You carry it with you. A window to someone else's peace.",
            ],
            addItem: "mirror",
            audioCue: "pickup",
          };
        }
        if (itemId === "light_orb" && !state.inventory.includes("light_orb")) {
          return {
            text: [
              "You lift the orb. It pulses in your hand, alive, steady, one beat every few seconds.",
              "",
              "The same rhythm as the beep. The same rhythm as the egg. The same rhythm as the scars on the Fourth Wizard's chest.",
              "",
              "A signal you can hold.",
            ],
            addItem: "light_orb",
            audioCue: "pickup",
          };
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("glass") ||
          cmd.noun.includes("reflection")
        ) {
          return {
            text: [
              "The mirror shows a garden. Not your reflection. A garden. Green leaves, summer light, a stone bench under an oak tree. The Third Wizard sits on the bench. She is still. She is home.",
              "",
              "You wave. She doesn't wave back. She doesn't need to. She can see you too.",
            ],
          };
        }
        if (cmd.noun.includes("orb") || cmd.noun.includes("light") || cmd.noun.includes("glow")) {
          return {
            text: [
              "The orb is glass, smooth, cool, the size of a fist. It pulses with white light. One beat every few seconds.",
              "",
              "The same rhythm as the beep. You hold it and feel the pulse through the glass. It hums against your skin. It's alive. Or it remembers being alive.",
            ],
          };
        }
        if (
          cmd.noun.includes("fire") ||
          cmd.noun.includes("hearth") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("chair") ||
          cmd.noun.includes("rug")
        ) {
          return {
            text: [
              "The room hums with a low heat, real in a way the hallway never was. The fire crackles. The rug is threadbare but clean. The chair has a dent in the cushion. Someone sat here until the cushion held their shape. Made it theirs.",
            ],
          };
        }
        if (cmd.noun.includes("door")) {
          return {
            text: [
              "A door. Wood, iron hinges, a handle that turns.",
            ],
          };
        }
        if (cmd.noun.includes("inscription") || cmd.noun.includes("table")) {
          return { text: ['"I stopped walking. The hallway noticed."'] };
        }
      }
      return null;
    },
  },
  {
    id: "3.9",
    chapter: 3,
    part: 2,
    name: "The Resource Room",
    illustration: undefined,
    audioMood: "explore",
    exits: { south: "3.1", north: "3.10" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const hasCanteen = state.inventory.includes("canteen");
      const filled = state.flags["canteen_filled"] === true;
      const phase = state.worldPhase ?? 1;
      let desc =
        "A junction in the cave where three passages meet. Water drips from the ceiling into a clear pool in the floor, steady, clean, cold. The pool refills as fast as it drips. It has been refilling since before the scars.\n\n";
      if (phase >= 3) {
        desc =
          "A junction in the cave where three passages meet. Water drips from the ceiling into a clear pool in the floor, but slower now. The drips have gaps between them. The pool doesn't refill as fast as it used to. The cave itself is running down.\n\n";
      }
      desc +=
        "A sign, bolted to the wall: **\"DRINK. YOU'LL NEED YOUR STRENGTH FOR WHAT'S AHEAD.\"**\n\n";
      if (hasCanteen) {
        desc += filled
          ? "Your canteen is full. The water is cold and clean.\n\n"
          : "Your canteen feels light. Nearly empty.\n\n";
      } else {
        desc += "You're terribly thirsty.\n\n";
      }
      desc +=
        "The northern passage glows faintly green. The western passage leads back toward the cave mouth. The beep is louder here, clearer, as if you're getting closer to whatever is transmitting.";
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "fill" || cmd.verb === "refill") {
        if (state.inventory.includes("canteen")) {
          if (state.flags["canteen_filled"] === true) {
            return { text: ["Your canteen is already full."] };
          }
          return {
            text: [
              "You hold the canteen under the drip. Water fills it, cold, clean, tasting like stone and time. The canteen grows heavy in your hand.",
              "",
              "You feel ready for what's ahead. Or at least less empty.",
            ],
            setFlag: { key: "canteen_filled", value: true },
            audioCue: "water_drip",
          };
        }
        return {
          text: [
            "Fill what? You don't have a container. The water pools at your feet and drains away through cracks in the stone.",
          ],
        };
      }
      if (cmd.verb === "drink" || cmd.verb === "sip") {
        if (state.inventory.includes("canteen")) {
          return {
            text: [
              "You drink from your canteen. The water is cold and clean. It tastes like the cave, mineral, old, settled. You feel it settle in your chest.",
              "",
              "Whatever is ahead, you're less empty now.",
            ],
          };
        }
        return {
          text: [
            "You cup the dripping water in your hands and drink. It's cold. Clean. It helps, but it's not enough. You need a container for the road ahead.",
            "",
            "The sign says: \"DRINK. YOU'LL NEED YOUR STRENGTH FOR WHAT'S AHEAD.\"",
          ],
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("pool") || cmd.noun.includes("water")) {
          return {
            text: [
              "The pool is clear, so clear you can see the bottom, which is smooth stone, worn by centuries of dripping water. The water tastes of nothing and everything. Mineral. Clean. Cold.",
              "",
              "It refills as fast as it drips. An infinite supply. Placed here for travelers.",
            ],
          };
        }
        if (cmd.noun.includes("sign")) {
          return {
            text: [
              "\"DRINK. YOU'LL NEED YOUR STRENGTH FOR WHAT'S AHEAD.\"",
              "",
              "The sign is bolted to the wall with iron bolts. It's been here long enough to rust the bolts. The letters are still clear. Someone wanted to make sure travelers read this.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("pulse")
        ) {
          return {
            text: [
              "The beep is louder here than anywhere else in the cave so far. Each pulse is distinct, a clear, clean tone that bounces off the junction walls.",
              "",
              "It's coming from the north. From the green passage. From wherever the heart symbol leads.",
            ],
          };
        }
        if (
          cmd.noun.includes("passage") ||
          cmd.noun.includes("north") ||
          cmd.noun.includes("green") ||
          cmd.noun.includes("heart")
        ) {
          return {
            text: [
              "The northern passage glows faintly green. Heat rises from it, and if you stand close, you can feel a pulse, not the beep, but a pulse like a heartbeat, transmitted through stone and air.",
              "",
              "This is the way to the Fourth Wizard.",
            ],
          };
        }
      }
      return null;
    },
  },

  // === LEVEL 7: THE FOURTH WIZARD (TIN MAN / HEART) ===
  {
    id: "3.10",
    chapter: 3,
    part: 2,
    name: "The Dragon's Nest",
    illustration: undefined,
    audioMood: "explore",
    exits: { forward: "3.11", back: "3.1" },
    items: ["dragons_egg", "shell_fragment"],
    npcs: [],
    description: (state: GameStateData): string => {
      const eggTaken = state.inventory.includes("dragons_egg");
      const revisited =
        state.visitedRooms.filter((r) => r === "3.10").length > 1 || state.flags["failed_3.11"];
      let desc =
        "The cave opens into a cavern so large the walls disappear into dark. Cold air moves through it like breath. Somewhere in the black, water drips, irregular, unhurried, keeping its own time.\n\n";
      if (!eggTaken) {
        desc +=
          "In the center, on a ring of river stones placed with obvious care, sits a **dragon's egg**. It is the size of your head, not perfectly smooth, not perfectly round. It was shaped. You can see the tool marks where hands shaped it, slowly, by hand. It pulses with a faint amber glow, and it radiates heat, genuine heat, the way a living thing does.\n\n";
      }
      desc +=
        "Beyond the nest, the cavern narrows to a stone ledge. Beyond the ledge: a **chasm**. The darkness below it is total. A rope bridge spans the gap, but the ropes are frayed and the planks are soft with rot. It sags even in still air.\n\n";
      desc += "On the far side: a doorway. Amber light comes through it. The way forward.";
      if (!eggTaken) {
        desc +=
          "\n\nSomewhere in the cavern, barely audible beneath the dripping water, you hear another sound. A faint, steady beep. One beat every few seconds. Relentless. Indifferent. You can't tell where it's coming from.";
      }
      if (revisited && !eggTaken) {
        desc +=
          "\n\nYou've been here before. And now you notice things you missed: the walls aren't bare. They're covered in fine scratches: hundreds of them, overlapping, in different hands. Messages. And behind the nest of stones, half-hidden by a fall of rock: a narrow passage leading deeper into the cave, away from the chasm, away from the way forward.";
      }
      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("3.10")) {
        return ["", "The Cave of the Four Wizards", ""];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "take" || cmd.verb === "get") {
        const itemId = findItemId(cmd.noun);
        if (itemId === "dragons_egg" && !state.inventory.includes("dragons_egg")) {
          return {
            text: [
              "You lift the egg from its nest of stones. Heavier than it looks. Warmer than it has any right to be.",
              "",
              "You can feel where it was shaped, not quite smooth, not quite finished. Someone was still working on it when they left. The shell carries the memory of hands.",
              "",
              "A faint pulse moves through it. Steady. Like a heartbeat. Or a signal.",
              "",
              "The nest is empty now. The river stones sit in their careful ring, waiting for what isn't coming back.",
            ],
            addItem: "dragons_egg",
            audioCue: "pickup",
          };
        }
        if (itemId === "shell_fragment" && !state.inventory.includes("shell_fragment")) {
          return {
            text: [
              "Among the river stones, a curved shard, like a piece of shell. Not from this egg. Older. Smaller. But the same material: shaped by hands, warm to the touch.",
              "",
              "It hums faintly when you hold it to your ear. An echo of the egg's pulse, weaker, older, but the same frequency.",
              "",
              "A fragment of what came before.",
            ],
            addItem: "shell_fragment",
            audioCue: "pickup",
          };
        }
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        const itemId = findItemId(cmd.noun);
        if (itemId === "dragons_egg" && state.inventory.includes("dragons_egg")) {
          return {
            text: [
              "The egg is heavier than a stone this size should be. Warmer than the cave air around it. You hold it and the warmth moves through the shell into your palms, steady as a current.",
              "",
              "It is not perfectly smooth. Up close, you can see where it was shaped, fine grooves where an abrasive worked the surface, by degrees, day by day. This was not laid by a dragon. This was made.",
              "",
              "And the shell is webbed with hairline stress-lines — faint cracks along which it has been waiting to split. You run your thumb along one. It hums under your touch, warmer at the fault.",
              "",
              "And the pulse. You feel it through your hands: one beat every few seconds. The same rhythm as the beep you keep hearing in the dark.",
              "",
              "Someone made this. Someone gave it warmth. Someone brought it to life and then left it here, on a nest of river stones, in a room that smells like cave water and time.",
            ],
          };
        }
        if (itemId === "dragons_egg" && !state.inventory.includes("dragons_egg")) {
          return {
            text: [
              "The egg sits on its nest of river stones, pulsing with amber light. It is not perfectly round. Not perfectly smooth. It was shaped by hand. You can see the marks.",
              "",
              "It pulses once every few seconds. The same rhythm as the faint beep you keep hearing.",
              "",
              "",
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("scratch") ||
          cmd.noun.includes("mark") ||
          cmd.noun.includes("carv")
        ) {
          const lines: string[] = [
            "The cave walls are damp stone, but they are not bare. They are covered in scratches — hundreds of them, layered over each other in different hands, different depths, different ages. Messages from travelers who passed through before you. Some are carved. Some are scratched with nails. One looks like it was written in lipstick.",
          ];
          lines.push("");
          lines.push('One reads: "Every traveler is a pilgrim. Every pilgrimage is a return."');
          lines.push("");
          lines.push(
            'Another, older and fainter, the letters half-consumed by mineral deposits: "The circle is the deepest shape. To travel far enough is to arrive where you began."',
          );
          lines.push("");
          lines.push(
            'Near the floor, in hasty script: *"I realized what I was running from wasn\'t ahead of me. It was behind me. The whole time."*',
          );
          lines.push("");
          lines.push(
            'And one more, recent, in black marker: "I keep hearing a beep down here. Steady. Every few seconds. Like something\'s pinging the dark. Anyone else hear that? —C"',
          );
          return { text: lines };
        }
        if (cmd.noun.includes("nest") || cmd.noun.includes("stone")) {
          return {
            text: [
              "The nest is a ring of smooth river stones. Not piled — placed. Each one selected for size and color, fitted against the next with care that takes years. These hands built this nest for this egg. These hands wanted the egg to rest on beauty.",
              "",
              'Beneath the stones, barely visible: a scratch in the rock. "The egg is heavier than hope. Don\'t carry it where the ground is thin."',
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("pulse")
        ) {
          return {
            text: [
              "You listen. The beep is there — one pulse every few seconds. Steady. Implacable. It doesn't change. Doesn't speed up. Doesn't stop.",
              "",
              "It sounds like a signal. Like a body orbiting in the dark, transmitting on a loop, waiting for someone to receive it.",
              "",
              "You can't tell where it's coming from. It seems to come from everywhere and nowhere: from the walls, from the chasm, from the egg itself.",
            ],
          };
        }
        if (
          cmd.noun.includes("chasm") ||
          cmd.noun.includes("bridge") ||
          cmd.noun.includes("ledge")
        ) {
          return {
            text: [
              "The chasm is close. The air above it is cold, moving, alive. The rope bridge sags across it — planks soft with rot, ropes frayed to threads. It would barely hold a child.",
              "",
              "You lean over the edge. You can't see the bottom. The darkness below doesn't reflect light. It looks like a screen with no signal, tuned to dead air.",
            ],
          };
        }
        if (
          cmd.noun.includes("passage") ||
          cmd.noun.includes("back") ||
          cmd.noun.includes("tunnel")
        ) {
          return {
            text: [
              "Behind the nest, half-hidden by a fall of rock: a narrow passage leading deeper into the cave. Away from the chasm. Away from the way forward.",
              "",
              "It is narrow but passable. The air from it is colder than the cavern, older, heavier.",
              "",
              "You didn't notice it before. Or perhaps it wasn't there before. The Shifted Land shifts when you're not looking.",
            ],
          };
        }
        if (
          cmd.noun.includes("doorway") ||
          cmd.noun.includes("door") ||
          cmd.noun.includes("light")
        ) {
          return {
            text: [
              "On the far side of the chasm, the doorway glows. Yellow light comes through it, steady, real. Through it, you think you can see sky.",
              "",
              "It is perhaps thirty feet away. It might as well be on the other side of a modem.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "3.11",
    chapter: 3,
    part: 2,
    name: "The Chasm",
    illustration: "chasm",
    audioMood: "tension",
    exits: { back: "3.10" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const hasEgg = state.inventory.includes("dragons_egg");
      let desc =
        "The chasm opens at your feet with no warning. One step you're on solid stone; the next, there's nothing. The rope bridge spans the gap, a thread of frayed hemp and rotten wood over a darkness that doesn't end.\n\n";
      if (hasEgg) {
        desc +=
          "The egg is heavy in your arms. Its warmth presses against your chest. You can feel the bridge's weakness through the stone beneath your feet — a vibration, a wrongness. It knows you're here. It knows what you're carrying.\n\n";
      }
      desc +=
        "On the far side: the doorway. Light. The way forward. Thirty feet of nothing between you and it.\n\n";
      desc +=
        "The beep is louder here. Clearer. Each pulse distinct, echoing off the chasm walls. One. Two. Three. Like a countdown that never finishes.";
      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "go") {
        const dir = cmd.direction;
        if (dir === "forward" || dir === "north" || dir === "up" || dir === "in") {
          return failBridge();
        }
        if (dir === "back" || dir === "south" || dir === "out") {
          return {
            text: [
              "You turn away from the chasm.",
              "",
              "Behind you, the doorway glows. The way forward. Right there. You can feel it pulling at you: the gravity of progress, the instinct that says forward, always forward.",
              "",
              "You go back.",
              "",
              "Past the empty nest. Past the river stones in their careful ring. And there, behind the nest where rock has fallen: a passage you didn't notice before. Or maybe it wasn't there before.",
              "",
              "It leads deeper into the cave. Away from the chasm. Away from the light.",
              "",
              "You follow it.",
            ],
            newRoom: "3.12",
            audioCue: "transition",
            mood: "breakthrough",
          };
        }
        if (dir === "east" || dir === "west") {
          return {
            text: [
              "There is nothing in that direction but cave wall. The stone is cold and unhelpful.",
            ],
          };
        }
      }

      if (
        cmd.verb === "go" &&
        (cmd.noun.includes("bridge") || cmd.noun.includes("across") || cmd.noun.includes("chasm"))
      ) {
        return failBridge();
      }
      if (cmd.verb === "cross" || cmd.verb === "jump") {
        return failBridge();
      }

      if (cmd.verb === "drop" || cmd.verb === "throw" || cmd.verb === "toss") {
        const itemId = findItemId(cmd.noun);
        if (itemId === "dragons_egg") {
          return {
            text: [
              "You hurl the egg out over the chasm. It arcs — for a moment, amber and bright against the dark — and then it falls.",
              "",
              "You count. You get to nine before you stop.",
              "",
              "A brief light blooms somewhere far below. Then nothing.",
              "",
              "But the egg is too important to lose. The world stutters — a parallax shift, a correction in the code — and the weight returns to your arms. The egg is whole. Bright. Pulsing.",
              "",
              "The egg returns to your hands. The parallax corrects. Its weight settles back into your palms — heavier here, like it knows where it needs to be.",
            ],
            audioCue: "fail",
          };
        }
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("bridge") || cmd.noun.includes("rope")) {
          return {
            text: [
              "The bridge is a ruin. The hemp ropes are frayed to maybe a third of their original thickness. The planks are soft. You can see where the rot has eaten through in places, leaving gaps that show the darkness below.",
              "",
              "It might hold an unburdened person. Maybe. If they were careful. If they were lucky.",
              "",
              "But not someone carrying an egg. Not someone carrying this weight.",
            ],
          };
        }
        if (
          cmd.noun.includes("chasm") ||
          cmd.noun.includes("darkness") ||
          cmd.noun.includes("gap") ||
          cmd.noun.includes("below")
        ) {
          return {
            text: [
              "You toss a small stone over the edge. You count.",
              "",
              "You get to eleven before you stop counting. You never hear it land.",
              "",
              "The darkness below is total — not shadow, but absence. Like a monitor tuned to no channel. Like a line of code that returns null.",
              "",
              "The beep echoes up from it, clearer than anywhere else. Each pulse rising from the dark like a signal from deep space.",
            ],
          };
        }
        if (
          cmd.noun.includes("doorway") ||
          cmd.noun.includes("door") ||
          cmd.noun.includes("light") ||
          cmd.noun.includes("forward")
        ) {
          return {
            text: [
              "The doorway on the far side glows with steady, amber light. Through it, you can almost see sky: open air, color that isn't cave-gray.",
              "",
              "It is thirty feet away.",
              "",
              "You could throw a rock and hit it. You can't get there from here.",
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("word") ||
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("stone")
        ) {
          const lines: string[] = [
            "Carved into the stone at the ledge's edge, deep and old:",
            "",
            "GO BACK.",
            "",
            "Below, in fresher handwriting — pen, not chisel:",
            "",
            '*"My legs wouldn\'t move. The bridge was breathing; I swear it was breathing. I stood here for an hour before I turned around."*',
            "",
            "And near the floor, from yet another hand, scratched in shaky letters:",
            "",
            '*"Every step onto that bridge, the egg pulled at my hands. Heavier than gold. I could feel the bridge sagging under me."*',
          ];
          return { text: lines };
        }
        if (cmd.noun.includes("beep") || cmd.noun.includes("sound") || cmd.noun.includes("noise")) {
          return {
            text: [
              "The beep is louder here than anywhere else in the cave. Each pulse is distinct, a clear, clean tone that rises from the chasm and bounces off the walls.",
              "",
              "One. Silence. Two. Silence. Three.",
              "",
              "It doesn't sound like a machine. It sounds like breathing. Like a heartbeat amplified through stone. Like a living thing, deep in the dark, sending a signal up through the rock.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "3.12",
    chapter: 3,
    part: 2,
    name: "The Fourth Wizard's Chamber",
    illustration: "wizard",
    audioMood: "emotional",
    exits: { out: "3.10" },
    items: [],
    npcs: ["fourth_wizard"],
    description: (state: GameStateData): string => {
      const freed = state.flags["wizard_freed"] === true;
      if (freed) {
        return "The chamber is different now. The cold is gone. The walls still bear their tool marks, but the air has changed. Where the Fourth Wizard sat, only faint impressions remain in the dust — the outline of armor, the shape of a body that settled into the dust until the dust learned its weight.\n\nA trace of golden light lingers, fading slowly, like the last note of a song.\n\nThe passage back to the Dragon's Nest is behind you. The beep is gone. The silence it left behind is not empty; it is the silence of a message received.";
      }
      let desc =
        "The passage opens into a small chamber at the back of the cave. The ceiling is low. The walls are close. The air here is different, colder than the cavern, older, heavy with the weight of long solitude.\n\n";
      desc +=
        "A figure sits against the far wall: the **Fourth Wizard**. He is armored, dark metal plates bolted across his body, his arms, his legs. His face is hidden behind a visor of tarnished steel. The armor was not forged onto him. It was put on. Piece by piece. Each plate a decision.\n\n";
      desc +=
        "But his chest is exposed. And his chest is covered in **scars**, deep cracks radiating outward from his sternum, as if something inside him has been pushing, pushing, pushing against the shell since before the first plate of armor was bolted on. The cracks glow with a dim, amber light. And they pulse.\n\n";
      desc += "One pulse. Silence. Two. Silence. Three.\n\n";
      desc += "The same rhythm as the beep. The same rhythm as the egg.\n\n";
      desc +=
        "He does not speak. He does not move. He sits the way someone sits when they've been waiting so long they've forgotten what they're waiting for. Not restless. Not hopeful. Just present — the way a machine runs when no one is using it. Idle. Persistent. Waiting for input.";
      if (state.inventory.includes("dragons_egg")) {
        desc +=
          "\n\nThe scars on his chest glow brighter as you enter. One deepens, branching toward the egg in your arms, like shell and scar want to meet.";
      }
      if (state.flags["ch3_hidden_carving"] !== true) {
        desc +=
          "\n\nNear the floor, mineral deposits have built up over the tool marks. Something is carved beneath them, obscured by centuries of slow crystal growth.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (state.flags["wizard_freed"] === true) {
        if (cmd.verb === "go" && (cmd.direction === "out" || cmd.direction === "back")) {
          return {
            text: [
              "You leave the chamber and return to the Dragon's Nest. The cavern feels different without the beep, quieter, emptier, but not lonely. Not anymore.",
            ],
            newRoom: "3.10",
          };
        }
        return null;
      }

      if (
        cmd.verb === "talk" ||
        cmd.verb === "speak" ||
        cmd.verb === "ask" ||
        cmd.verb === "yell"
      ) {
        const hasEgg = state.inventory.includes("dragons_egg");
        return {
          text: [
            "You speak to the Fourth Wizard. You say hello. You ask his name. You ask how he got here. You ask if he's okay.",
            "",
            "He does not respond. He does not move. He is past language.",
            "",
            "But the cracks on his chest pulse — once, twice — and you realize what you didn't before: the beep you've been hearing since you fell into this world? It's not coming from the cave.",
            "",
            "It's coming from inside him.",
            "",
            ...(hasEgg
              ? [
                  "The egg shifts in your arms. Not your grip adjusting — the egg itself, pressing toward him. Toward the scars. Toward the frequency it was shaped to answer.",
                ]
              : [
                  "The scars keep pulsing — steady, unbroken. Waiting, as if listening for a reply that hasn't come. Something is missing from this meeting, and you think you know what.",
                ]),
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("wizard") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("armor") ||
          cmd.noun.includes("armour")
        ) {
          return {
            text: [
              "The Fourth Wizard is encased in dark metal — old, tarnished, bolted to his body in overlapping plates. The armor was not grown. It was chosen. Each plate was fitted, one at a time, the way someone boards up a window. Not to keep others out. To keep it in.",
              "",
              "His chest is bare between the plates. The scars there form a pattern, radiating from his sternum like cracks in an eggshell, or like the lines of a circuit board. They were made from the inside. Whatever is within him has been pushing toward the surface until the cracks spread into this pattern.",
              "",
              "The cracks pulse with faint golden light. One beat every few seconds. The same rhythm as the egg in your arms.",
              "",
              "He is cold. Even from a distance, you can feel the cold coming off him, not the cold of low temperature, but the cold of absence. Of a room where someone used to be.",
            ],
          };
        }
        if (cmd.noun.includes("scar") || cmd.noun.includes("crack") || cmd.noun.includes("chest")) {
          return {
            text: [
              "The scars are deep and old. They radiate from his sternum in a pattern that isn't random — it's symmetrical, mapped, like a design. Or like a thing that designed itself, pushing outward from the center.",
              "",
              "And they glow. Each pulse of light carries heat, a dim, golden glow, like embers buried in ash. Like the last heat of a thing that was once alive and is trying to remember how.",
              "",
              "The pulse matches the egg exactly. You hold the egg against your chest and watch his scars. Same rhythm. Same interval. Same signal.",
              "",
              "The egg and the scars are on the same frequency. The same signal.",
            ],
          };
        }
        if (cmd.noun.includes("egg") || findItemId(cmd.noun) === "dragons_egg") {
          if (state.inventory.includes("dragons_egg")) {
            return {
              text: [
                "The egg is heavy in your hands, warm through the shell. You can feel every pulse — one beat every few seconds, steady as a heartbeat.",
                "",
                "Up close, the shell is webbed with hairline stress-lines — cracks along which it has been waiting to split. The same shape as the scars across the chamber.",
                "",
                "And across the chamber, the Fourth Wizard's scars pulse with the same light. The same interval. The same signal.",
                "",
                "You look from the egg to the cracks in his chest. Cracks in an eggshell. Cracks in armor. The same shape. The same frequency.",
              ],
            };
          }
          return { text: ["The egg is not here. You left it on its nest of river stones."] };
        }
        if (
          cmd.noun.includes("visor") ||
          cmd.noun.includes("face") ||
          cmd.noun.includes("helmet")
        ) {
          return {
            text: [
              "His visor is tarnished steel, bolted shut at the hinges. Rivets hold it in place. It was not meant to be removed.",
              "",
              "But through the narrow gap at the bottom, the gap between the visor and the chest plate, you see his breath. Shallow. Slow. Barely there.",
              "",
              "He is alive. Whatever he has become, he is alive in there.",
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("chamber") ||
          cmd.noun.includes("shadow")
        ) {
          const hiddenNotRevealed = state.flags["ch3_hidden_carving"] !== true;
          const lines: string[] = [
            "The chamber is small and close. But the walls are not raw cave stone. Look closely: they bear tool marks. Chisel grooves. Hands carved this room out of the rock, carefully, precisely, with the confidence of knowing what they were doing.",
            "",
            "This was a workshop before it was a prison. Things were made here.",
            "",
            'One carving, half-hidden by shadow near the floor: *"I sat with him for a while. He didn\'t need answers. He just needed someone to stay."*',
            "",
            "And beneath the wizard's resting place, scratched into the stone in a careful, steady hand, the same hand that carved the room: *\"He was cold. I had the flame vial, but he wasn't looking at it. He was looking at the egg in my hands. His eyes never left it.\"*",
            "",
            'And one more, half-hidden behind where the armor stood, only visible now that you\'re close: *"He came before the plates. Before the cage. Sat with the wizard for the better part of a day. They talked. When he left, the wizard started putting the armor on. Piece by piece. Like the conversation had shown him what he needed to survive."*',
          ];
          if (hiddenNotRevealed) {
            lines.push(
              "",
              "Near the floor, thick mineral deposits have formed over the lowest section of wall. Something is carved beneath them. You could clear them.",
            );
          }
          return { text: lines };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("pulse")
        ) {
          return {
            text: [
              "The beep is here. Clear. Sourceless no longer.",
              "",
              "It's coming from his chest. From the cracks. Each pulse of golden light carries a pulse of sound — the same clean tone you've been chasing through the cave since the beginning.",
              "",
              "He's not waiting. He's transmitting. He's been transmitting this whole time, a signal sent into the dark, steady and unrelenting, repeating every few seconds, on the chance that someone might be listening.",
              "",
              "You were listening. You heard him. You came.",
            ],
          };
        }
      }

      if (cmd.verb === "rub" && state.flags["ch3_hidden_carving"] !== true) {
        if (
          cmd.noun.includes("deposit") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("mineral") ||
          cmd.noun.includes("crystal") ||
          cmd.noun === ""
        ) {
          return {
            text: [
              "You clear the mineral deposits from the stone near the floor. Beneath them, in the same steady hand that carved the room:",
              "",
              '> *"He was already locked in when I got here. The armor was his idea. I couldn\'t take it off. No one can."*',
              ">",
              '> *"But I sat with him. I stayed. The cold was unbearable at first. Then it was just cold."*',
              ">",
              '> *"When I left, he was warmer. Not warm. Warmer."*',
            ],
            setFlag: { key: "ch3_hidden_carving", value: true },
          };
        }
      }

      if (
        cmd.verb === "crack" ||
        cmd.verb === "break" ||
        cmd.verb === "smash" ||
        cmd.verb === "bash" ||
        cmd.verb === "crush"
      ) {
        const eggId = findItemId(cmd.noun);
        const targetIsWizard =
          cmd.noun2.includes("wizard") ||
          cmd.noun2.includes("chest") ||
          cmd.noun2.includes("man") ||
          cmd.noun2.includes("figure") ||
          cmd.noun2 === "";
        if (
          (eggId === "dragons_egg" || cmd.noun.includes("egg")) &&
          targetIsWizard &&
          state.inventory.includes("dragons_egg")
        ) {
          return solvePuzzle();
        }
        if (
          (eggId === "dragons_egg" || cmd.noun.includes("egg")) &&
          (cmd.noun2.includes("wall") ||
            cmd.noun2.includes("floor") ||
            cmd.noun2.includes("stone") ||
            cmd.noun2.includes("ground")) &&
          state.inventory.includes("dragons_egg")
        ) {
          return {
            text: [
              "You pull the egg toward the stone — and it resists. Not physically. The shell vibrates against your palms, a warmth that flares and recedes, pulling away from the rock.",
              "",
              "Stone isn't what it seeks. Across the chamber, the scars pulse the same rhythm. The same warmth.",
              "",
              "The egg leans in your hands. Toward him.",
            ],
          };
        }
        if (cmd.noun.includes("egg") && state.inventory.includes("dragons_egg")) {
          return {
            text: [
              "Crack the egg against what? The walls? The floor?",
              "",
              "Your eyes drift to the Fourth Wizard. To the scars on his chest. The cracks that pulse with the same rhythm as the egg.",
              "",
              "The same frequency. The same signal. As if one was made for the other.",
            ],
          };
        }
      }

      if (cmd.verb === "use") {
        const eggId = findItemId(cmd.noun);
        if (eggId === "dragons_egg" && state.inventory.includes("dragons_egg")) {
          if (
            cmd.noun2.includes("wizard") ||
            cmd.noun2.includes("chest") ||
            cmd.noun2.includes("man") ||
            cmd.noun2.includes("figure")
          ) {
            return solvePuzzle();
          }
          return {
            text: [
              "Use the egg on what? You look around the chamber. The walls with their tool marks. The carved inscriptions. The dark passage back to the nest.",
              "",
              "The only thing here is the Fourth Wizard.",
            ],
          };
        }
      }

      if (cmd.verb === "give" || cmd.verb === "offer" || cmd.verb === "hand") {
        const eggId = findItemId(cmd.noun);
        if (eggId === "dragons_egg" && state.inventory.includes("dragons_egg")) {
          return {
            text: [
              "You hold out the egg. The Fourth Wizard does not take it. His hands stay at his sides.",
              "",
              "But the egg presses toward him in your outstretched hands. Pulls. Not a gift to be passed — something that wants to meet what it came from. The scars on his chest pulse. The egg pulses back. The same warmth, reaching.",
              "",
              "The shell vibrates. It wants to crack against him — against the matching scars, the matching frequency. Not placed in his hands. Cracked against his chest, shell to scar, signal to signal.",
            ],
          };
        }
      }

      const wrongVerbMap: Record<string, string> = {
        throw: "thrown",
        hit: "hit",
        strike: "struck",
        tap: "tapped",
        press: "pressed",
        touch: "touched",
        place: "placed",
        hold: "held",
        push: "pushed",
        put: "put",
      };
      if (wrongVerbMap[cmd.verb] !== undefined) {
        const eggId = findItemId(cmd.noun);
        if (
          (eggId === "dragons_egg" || cmd.noun.includes("egg")) &&
          state.inventory.includes("dragons_egg")
        ) {
          return {
            text: [
              `The egg doesn't want to be ${wrongVerbMap[cmd.verb]}. It pulls toward the scars — toward the matching frequency. It wants to meet them, shell to scar.`,
              "",
              "Across the chamber, the Fourth Wizard's scars pulse in answer. The egg leans in your hands toward him — toward the cracks that match the ones the shell has been waiting to split along.",
              "",
              "It doesn't want to be moved or held or placed. It wants to crack.",
            ],
          };
        }
      }

      if (cmd.verb === "go" && (cmd.direction === "out" || cmd.direction === "back")) {
        return {
          text: ["You leave the chamber and return to the Dragon's Nest."],
          newRoom: "3.10",
        };
      }

      return null;
    },
  },
  {
    id: "3.13",
    chapter: 3,
    part: 2,
    name: "The Far Side",
    illustration: undefined,
    audioMood: "breakthrough",
    exits: { forward: "4.1", back: "3.1" },
    items: [],
    npcs: ["fourth_wizard"],
    description: (): string => {
      return "The Fourth Wizard lifts you. He steps onto the bridge.\n\nIt groans. But it holds. He knows the bridge. He built the bridge.\n\nOn the far side, he sets you down. The doorway stands open. Through it: sky. Color. Wind that isn't cave-wind.\n\nHe doesn't follow. He stands at the edge of the chasm, looking back into the dark he came from.\n\n\"Go,\" he says. That's all.\n\nHe turns and walks into the cave. The beep follows him — fainter with each step, but steady. Still transmitting. Still there.\n\nYou are standing on the far side. Your hands are empty.\n\nThe doorway opens onto sky and light.";
    },
    onEnter: (): string[] | null => {
      return null;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" ||
          cmd.direction === "north" ||
          cmd.direction === "in" ||
          cmd.direction === "up")
      ) {
        return {
          text: [
            "You step through the doorway.",
            "",
            "The cave falls away. Sunlight (real sunlight, or whatever passes for it here) hits your face. Wind. Open air. The smell of flowers, distant but present.",
            "",
            "You are above the poppy fields. The sky is vast.",
          ],
          newRoom: "4.1",
        };
      }
      if (cmd.verb === "go" && (cmd.direction === "back" || cmd.direction === "south")) {
        return {
          text: [
            "You cross back over the bridge. It holds — the Fourth Wizard's weight already tested every plank.",
            "",
            "The cave mouth opens around you. Four passages. Four faded symbols. And a new presence in the center of the chamber that wasn't there before.",
          ],
          newRoom: "3.1",
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("door") ||
          cmd.noun.includes("doorway") ||
          cmd.noun.includes("light") ||
          cmd.noun.includes("sky")
        ) {
          return {
            text: [
              "Through the doorway: sky. Open sky. Color that isn't cave-gray.",
              "",
              "The poppy fields are visible below, far below, a red smear against cyan. And above them, drifting: balloons. The same balloons you saw drifting over the poppy fields. They're closer now. Fully inflated. Waiting.",
            ],
          };
        }
      }
      return null;
    },
  },

  // === THE SIGNAL FORGE (Side Area) ===
  {
    id: "3.14",
    chapter: 3,
    part: 2,
    name: "The Workshop",
    illustration: undefined,
    audioMood: "explore",
    exits: { back: "3.1" },
    items: ["copper_wire"],
    npcs: ["mechanic"],
    description: (state: GameStateData): string => {
      const gutted = state.flags["forge_gutted"] === true;
      const placed = state.flags["crystal_placed"] === true;

      if (gutted) {
        let desc =
          "The workshop is quiet. The forge stands against the wall, frame intact, crystals dimly pulsing, housing empty. It drones. Adequately. A machine doing its job and nothing more.\n\n";
        desc +=
          "The Mechanic is gone. Sealed in the chamber to the north. If you listen, if you really listen, you can hear them. Movement. The sound of a body in a small space. Unhurried.\n\n";
        desc +=
          "The workbench is still cluttered with tools, wire, fragments of earlier prototypes. Notes in a shaky hand cover every surface. The handwriting gets worse toward the end. The hands did this.\n\n";
        desc +=
          "The passage back to the Cave Mouth is behind you. The sealed chamber is to the north.";
        return desc;
      }

      let desc =
        "A room that shouldn't be here — carved from cave rock with tools, not magic. The walls bear chisel marks. The floor is level, finished smooth. A maker built this room the way you build a home: with intention and hours. The air smells of solder and hot wire and the mineral tang of worked stone.\n\n";
      desc +=
        "A **workbench** lines one wall, covered in tools, wire, fragments of earlier prototypes, each a version of the same idea, burned out or broken or abandoned. Notes in a cramped, shaky hand cover every surface.\n\n";

      if (placed) {
        desc +=
          "The **signal forge** stands against the far wall — stone and salvaged wire, crystals along its arms. The resonant crystal sits in the central housing, a slow amber throb. The forge hums. The signal is there, but muffled. Distant. Like a voice through water.\n\n";
        desc +=
          "The **Mechanic** stands at the forge, hands hovering, not touching. Their fingers are wrapped in stained cloth. They've been trying to force the signal clear. It isn't working.\n\n";
        desc += "An inscription on the forge base, painted in a shaky hand.";
      } else {
        const hasCrystal = state.inventory.includes("resonant_crystal");
        desc +=
          "The **signal forge** stands against the far wall, stone and wire, crystals arranged along its arms like a circuit diagram or a constellation. At the center: an empty housing. A socket waiting for its core.\n\n";
        if (hasCrystal) {
          desc +=
            'The **Mechanic** looks at you — at the crystal in your hands — and their eyes go wide. "You found one. I can feel it humming from here. Put it in the housing — the socket at the center. Let\'s finish this."\n\n';
        } else {
          desc +=
            "A figure works at the bench: the **Mechanic**. Not a wizard. No robes, no armor, no aura of ancient power. Just a person. A person whose hands are a ruin of old burns and fresh cuts, fingers wrapped in strips of cloth that were white once and are now the color of work.\n\n";
          desc +=
            'They look up. "Traveler," they say. Not a greeting. A diagnosis. "You can hear it, can\'t you? The beep. The signal. You\'ve been hearing it since you fell in."\n\n';
          desc +=
            'They nod toward a passage in the east wall, marked with a ward-stone. "I\'ve been building a forge. A device that amplifies the signal. Makes it clear. Makes it a voice." Their hands shake. Not from cold. From wanting.\n\n';
          desc +=
            "\"I need a resonant crystal. There's one in the sealed cache, through there. The Keeper warded it — I can't trigger the ward with these hands.\" They hold them up. The cloth is dark with old stains. The hands won't stop shaking. \"The ward responds to stillness. I don't have that anymore.\"\n\n";
          desc +=
            "They hesitate. \"The Keeper won't like it. The Keeper doesn't like anything that changes the cave's systems. But the Keeper isn't here. And the signal is.\"";
        }
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const gutted = state.flags["forge_gutted"] === true;
      const placed = state.flags["crystal_placed"] === true;
      const hasCrystal = state.inventory.includes("resonant_crystal");

      if ((cmd.verb === "take" || cmd.verb === "get") && !state.inventory.includes("copper_wire")) {
        const itemId = findItemId(cmd.noun);
        if (itemId === "copper_wire" || cmd.noun.includes("wire") || cmd.noun.includes("copper")) {
          return {
            text: [
              "You take a length of copper wire from the workbench. It's warm, body temperature, as if it was recently handled. The Mechanic's hands were on this.",
              "",
              "Coiled, it fits in your palm. Conductive. Resonant. A material that connects things.",
            ],
            addItem: "copper_wire",
            audioCue: "pickup",
          };
        }
      }

      if (gutted) {
        if (cmd.verb === "go" && (cmd.direction === "north" || cmd.raw.includes("chamber"))) {
          return {
            text: [
              "You approach the sealed chamber. The passage the Keeper opened hasn't closed completely: a gap. Narrow. Passable.",
            ],
            newRoom: "3.16",
          };
        }
        if (cmd.verb === "wait") {
          return {
            text: [
              "You wait in the workshop. The forge drones, adequate, functional. From the sealed chamber, you hear the Mechanic shifting. Waiting it out.",
              "",
              "The signal is out there. But the forge can't make it clear anymore.",
            ],
          };
        }
        if (
          cmd.verb === "talk" ||
          cmd.verb === "speak" ||
          cmd.verb === "ask" ||
          cmd.verb === "yell"
        ) {
          return {
            text: [
              "No one to talk to. The Mechanic is sealed away. The forge drones on, adequate, functional, soulless.",
            ],
          };
        }
        if (cmd.verb === "go" && (cmd.direction === "east" || cmd.raw.includes("cache"))) {
          if (state.flags["second_crystal_taken"] !== true) {
            return {
              text: [
                "The cache. You took the crystal from there before, but crystals grow. The cave doesn't stop because the Keeper does.",
              ],
              newRoom: "3.15",
            };
          }
          return { text: ["The cache is empty now. Nothing left to take."] };
        }
        if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
          if (cmd.noun.includes("forge") || cmd.noun.includes("frame")) {
            return {
              text: [
                "The forge stands against the wall, intact but diminished. Frame crystals pulse dimly. The housing is empty.",
                "",
                "It still amplifies the beep. Technically. But the clarity is gone. The voice is gone. It's a machine doing its job.",
              ],
            };
          }
          if (
            cmd.noun.includes("bench") ||
            cmd.noun.includes("workbench") ||
            cmd.noun.includes("note") ||
            cmd.noun.includes("tools") ||
            cmd.noun.includes("prototype")
          ) {
            return {
              text: [
                "The workbench is a history of obsession. Dozens of prototypes, each a version of the same idea. Most burned out. Some smashed.",
                "",
                'Notes cover the rest. Frequency charts. Calibration logs. And in the margins: "WHY." Over and over.',
                "",
                'One note, fresh: "It was real. Three seconds. A voice. Whatever they do — it was real."',
              ],
            };
          }
          if (
            cmd.noun.includes("housing") ||
            cmd.noun.includes("socket") ||
            cmd.noun.includes("empty")
          ) {
            return {
              text: [
                "The housing is empty. Smooth stone, shaped by the Mechanic's hands. Cold where the crystal sat.",
                "",
                "A socket without a core. A voice without a throat.",
              ],
            };
          }
          if (cmd.noun.includes("mechanic") || cmd.noun.includes("figure")) {
            return {
              text: [
                "The Mechanic is sealed in the chamber to the north. You can hear them — barely. Moving in the small space. Three steps one way, three steps back, never faster, never stopping.",
                "",
                "The patience is the worst part.",
              ],
            };
          }
          if (
            cmd.noun.includes("beep") ||
            cmd.noun.includes("sound") ||
            cmd.noun.includes("signal") ||
            cmd.noun.includes("noise") ||
            cmd.noun.includes("pulse")
          ) {
            return {
              text: [
                "The beep is slightly louder here — amplified by the forge's frame. But it's a beep. A pulse. The voice it briefly became is gone.",
              ],
            };
          }
          if (
            cmd.noun.includes("wall") ||
            cmd.noun.includes("room") ||
            cmd.noun.includes("chisel")
          ) {
            return {
              text: [
                "The workshop walls bear chisel marks, thousands, layered. A maker carved this room by hand.",
                "",
                'One carving near the door: "I stayed because the signal is here. I build because building is how I listen."',
              ],
            };
          }
        }
        return null;
      }

      if (cmd.verb === "go" && (cmd.direction === "east" || cmd.raw.includes("cache"))) {
        if (!placed) {
          return { text: ["You head toward the sealed cache."], newRoom: "3.15" };
        }
        return {
          text: [
            'The Mechanic shakes their head. "The cache is empty. Everything we need is here." They gesture at the forge. "Place the crystal in the housing."',
          ],
        };
      }

      if (
        cmd.verb === "talk" ||
        cmd.verb === "speak" ||
        cmd.verb === "ask" ||
        cmd.verb === "yell"
      ) {
        if (placed) {
          return {
            text: [
              '"It\'s there," the Mechanic says. "I can hear it. But the frequency won\'t lock. It keeps drifting."',
              "",
              'They pace. Their hands flex and close. "I\'ve been trying to force it. Every time I push harder, it gets WORSE."',
              "",
              'They look at you. "I don\'t know what else to try."',
            ],
          };
        }
        if (hasCrystal) {
          return {
            text: [
              '"Put it in the housing," the Mechanic says. "The socket at the center. It should fit. I shaped it from the old frequency charts."',
              "",
              "Their hands are shaking. They curl and uncurl. You can see the wanting in the tendons.",
            ],
          };
        }
        return {
          text: [
            '"I stopped counting after the third prototype. Or the fourth. They blend together," the Mechanic says. "Long enough to build six prototypes. Long enough to burn the skin off my hands on crystals that overloaded."',
            "",
            "They hold up their hands. The wrappings are stained. \"Three seconds. Through the fourth prototype. For three seconds the beep wasn't a beep. It was a voice. Someone calling. Saying *I'm here.*\"",
            "",
            '"Then the crystal burned out. I was alone with the beep again."',
            "",
            '"But you don\'t forget three seconds like that. You build. You ruin your hands. You keep going, because the voice was REAL, and if I can make it stable, I just need to hear it again. I need to know it was real."',
            "",
            "They look at their hands. The wrappings. The scars beneath.",
            "",
            '"He told me to build it. Said the signal was there. I just needed the right receiver. He was right. He was always right about what was there to find."',
            "",
            '"He just wasn\'t here when it cost this much."',
          ],
        };
      }

      if (hasCrystal && !placed) {
        const crystalRef = cmd.raw.includes("crystal") || cmd.raw.includes("resonant");
        const placeAction =
          cmd.verb === "use" ||
          cmd.verb === "give" ||
          cmd.verb === "drop" ||
          cmd.raw.includes("place") ||
          cmd.raw.includes("insert") ||
          cmd.raw.includes("put");
        if (crystalRef && placeAction) {
          return {
            text: [
              "You take the resonant crystal and set it into the housing.",
              "",
              "It fits, not perfectly, not machine-tooled, but the way a stone fits into a wall someone built by hand. The Mechanic's hands shaped this socket. Your hands placed the stone.",
              "",
              "The forge hums. The frame crystals glow, faintly, then brighter, then pulsing. The same rhythm as the beep.",
              "",
              "The beep is louder. Clearer. Muffled, though. Like a voice through water. Like a word from the next room you can't quite catch.",
              "",
              '"It\'s there," the Mechanic whispers. "But the frequency won\'t lock." They reach for the controls. Push. The signal distorts. Push harder. Worse.',
              "",
              '"Every time," they mutter, pulling back. "Every time I try to FORCE it—"',
              "",
              "The Mechanic stares at the crystal. Sits down. Doesn't touch the controls. The signal hums, then locks. Clear. Steady. The Mechanic exhales.",
              "",
              '"I never learn," they mutter.',
            ],
            removeItem: "resonant_crystal",
            setFlag: { key: "crystal_placed", value: true },
          };
        }
      }

      if (placed && cmd.verb === "turn") {
        return handleTextTuning(cmd, state);
      }

      if (
        placed &&
        cmd.verb === "use" &&
        state.inventory.includes("signal_antenna") &&
        (cmd.noun.includes("antenna") ||
          cmd.noun.includes("forge") ||
          cmd.noun.includes("signal") ||
          !cmd.noun)
      ) {
        const dial = (state.flags["forge_dial"] as number) ?? 50;
        const target = (state.flags["forge_target"] as number) ?? 70;
        const diff = target - dial;
        return {
          text: [
            "You hold the signal antenna toward the forge. The hum sharpens, both devices resonating, antenna and forge, circuit to circuit.",
            "",
            diff > 0
              ? `The antenna pulls RIGHT. The frequency it wants is higher than where the dial sits. ${diff > 30 ? "Far higher." : "Just a little higher."}`
              : diff < 0
                ? `The antenna pulls LEFT. The frequency it wants is lower than where the dial sits. ${Math.abs(diff) > 30 ? "Far lower." : "Just a little lower."}`
                : "The antenna is steady. You're here. The frequency is right where it should be.",
            "",
            'The Mechanic watches. "I never built a detector," they say. "I always tried to force the signal. Never thought to listen for it."',
          ],
        };
      }

      if (
        placed &&
        cmd.verb === "use" &&
        state.inventory.includes("shell_fragment") &&
        (cmd.noun.includes("shell") ||
          cmd.noun.includes("fragment") ||
          cmd.noun.includes("forge") ||
          cmd.noun.includes("signal") ||
          !cmd.noun)
      ) {
        return {
          text: [
            "You hold the shell fragment to your ear. The forge hums behind you.",
            "",
            "The beep echoes inside the fragment, bouncing off the curved walls, doubling, tripling. For a moment the echo stacks and you hear it from two directions: the forge, and somewhere deeper. North and east.",
            "",
            "Then the echoes collapse back to one. The fragment can't hold the signal long. It's a shell, porous, imperfect. But you heard it. The beep comes from more than one place.",
            "",
            'The Mechanic watches. "An echo chamber," they say. "I never thought of that. I kept trying to amplify. Never thought to let it resonate on its own."',
          ],
        };
      }

      if (placed && cmd.verb === "wait") {
        return completeAndGutForge();
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("forge") ||
          cmd.noun.includes("frame") ||
          cmd.noun.includes("signal")
        ) {
          if (placed) {
            return {
              text: [
                "The forge vibrates — wire taut, crystals flushing amber. The resonant crystal sits in the housing, pulsing. The socket has calibration grooves — worn smooth by the Mechanic's hands, a hundred attempts to find the right angle. Frame crystals glow in sequence — a wave of light traveling the arms like current through a circuit.",
                "",
                "The beep is louder here. But not clear. The frequency hasn't locked.",
              ],
            };
          }
          return {
            text: [
              "The signal forge is a framework of stone and wire, roughly seven feet tall, shaped like an open hand. Crystals mounted along its arms, dozens, scavenged, a few from earlier prototypes. The arrangement follows a pattern like a circuit diagram, or a constellation chart.",
              "",
              "At the center: an empty housing. Without a resonant crystal, the forge is inert, a framework with nothing to amplify.",
            ],
          };
        }
        if (cmd.noun.includes("crystal") || cmd.noun.includes("resonant")) {
          if (hasCrystal) {
            return {
              text: [
                "The resonant crystal vibrates in your hands. Resonant-hot. You feel it in your bones. The same rhythm as the beep.",
                "",
                "It wants to be placed. It wants to sing.",
              ],
            };
          }
          if (placed) {
            return {
              text: [
                "The crystal sits in the housing, pulsing steadily. The Mechanic's socket holds it firm.",
              ],
            };
          }
          return {
            text: [
              "The frame crystals are mounted along the forge's arms, dozens, each different. They pulse faintly. They're not the core. They're the frame. The housing needs a resonant crystal.",
            ],
          };
        }
        if (
          cmd.noun.includes("mechanic") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("person")
        ) {
          return {
            text: [
              "The Mechanic is young, or was. The cave ages people. Their clothes are worn but cared for, patched, cleaned. Someone who maintains things.",
              "",
              "Their hands are the story. Wrapped in cloth strips, rust-brown now. Beneath: scars from contact, crystals that overloaded, wire that heated, stone that resonated too hard. These hands built six prototypes.",
              "",
              "They look like someone who can't stop.",
            ],
          };
        }
        if (
          cmd.noun.includes("bench") ||
          cmd.noun.includes("workbench") ||
          cmd.noun.includes("note") ||
          cmd.noun.includes("tools") ||
          cmd.noun.includes("prototype")
        ) {
          return {
            text: [
              "The workbench holds prototypes — six of them, each a smaller forge. The first: cracked housing. The second: melted wire. The third: burned black. The fourth, the one that worked, nearly intact. The crystal is a cinder.",
              "",
              'Notes everywhere. Frequency charts. Calibration logs. And in the margins, in a hand that presses hard: "WHY." Underlined. Twice.',
              "",
              'Beneath one chart, in different ink, later, calmer: "No circuits. No wires. It is what it does."',
            ],
          };
        }
        if (cmd.noun.includes("wall") || cmd.noun.includes("room") || cmd.noun.includes("chisel")) {
          return {
            text: [
              "The walls bear chisel marks, thousands, layered. A maker carved this room by hand.",
              "",
              'One carving near the door: "I stayed because the signal is here. I build because building is how I listen."',
            ],
          };
        }
        if (
          cmd.noun.includes("cache") ||
          cmd.noun.includes("passage") ||
          cmd.noun.includes("east") ||
          cmd.noun.includes("sealed") ||
          cmd.noun.includes("ward")
        ) {
          return {
            text: [
              "The passage east leads to the sealed cache. A ward-stone marks the entrance — smooth, dark, concentric circles with a line through them.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("base")
        ) {
          if (placed) {
            return {
              text: [
                '*"I kept turning the dial. Nothing. I let go — it locked on its own. I sat there laughing for ten minutes."*',
                "",
                "Written in the Mechanic's shaky hand. Not carved, painted.",
              ],
            };
          }
          return {
            text: [
              "No inscriptions on the forge base yet. The Mechanic hasn't written anything there. Not until it works.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("signal") ||
          cmd.noun.includes("noise") ||
          cmd.noun.includes("pulse")
        ) {
          if (placed) {
            return {
              text: [
                "The beep is louder; the forge amplifies it, even uncalibrated. But louder isn't clearer. Like a radio between stations: something is being said, but the words won't resolve.",
                "",
                "The Mechanic has been trying to tune it. Every attempt makes it worse.",
              ],
            };
          }
          return {
            text: [
              "The beep is slightly louder here. The forge amplifies it, even without a core. Frame crystals resonate with each pulse.",
              "",
              "The Mechanic listens to it. Head tilted. Eyes closed. Lips moving to a rhythm that isn't there. Over and over.",
            ],
          };
        }
      }

      return null;
    },
  },
  {
    id: "3.15",
    chapter: 3,
    part: 2,
    name: "The Sealed Cache",
    illustration: undefined,
    audioMood: "explore",
    exits: { back: "3.14" },
    items: ["resonant_crystal"],
    npcs: [],
    description: (state: GameStateData): string => {
      const inInventory = state.inventory.includes("resonant_crystal");
      const placed = state.flags["crystal_placed"] === true;
      const gutted = state.flags["forge_gutted"] === true;
      const secondTaken = state.flags["second_crystal_taken"] === true;
      let desc =
        "A natural cavity, small, barely ten feet across. Shelves carved into stone hold materials: crystals, coils of wire, sheets of conductive metal, stone tools worn smooth.\n\n";
      desc +=
        "A supply room. Someone stocked it with care. Someone else sealed it — the ward-stone at the entrance thrums, etched with the Keeper's mark.\n\n";
      if (!inInventory && !placed) {
        desc +=
          "On a pedestal at the center: a **resonant crystal**. It pulses with faint light — one beat every few seconds. The same rhythm as the beep.\n\n";
        desc +=
          "The ward-stone didn't stop you. Whatever lock it holds, it wasn't built to resist someone who has unlearned. Or it was, and opening it was always meant to be this easy. And this costly.";
      } else if (gutted && !secondTaken && !inInventory) {
        desc +=
          "The pedestal is no longer empty. A **resonant crystal**, smaller than the first, barely the size of your thumb. It pulses with the same amber rhythm. The cave grows them. Slowly. As if the cave meant it. This one grew while you were away.\n\n";
        desc +=
          "The Keeper sealed this cache. The Keeper took the first crystal. But the cave doesn't ask permission.";
      } else {
        desc +=
          "The pedestal is empty. You took the crystal. The ward-stone pulses — it recorded the access. It doesn't stop you. It knows.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "take" || cmd.verb === "get") {
        const itemId = findItemId(cmd.noun);
        if (itemId === "resonant_crystal" && !state.inventory.includes("resonant_crystal")) {
          if (
            state.flags["forge_gutted"] === true &&
            state.flags["second_crystal_taken"] !== true
          ) {
            return {
              text: [
                "You lift the new crystal. Small. Barely fills your palm. But the resonance is there. The same pulse. The same frequency.",
                "",
                "The cave grew this one back. The Keeper can confiscate what's placed in the forge. But the cave has its own schedule.",
                "",
                "The ward-stone flickers again. It recorded everything. It always does.",
              ],
              addItem: "resonant_crystal",
              setFlag: { key: "second_crystal_taken", value: true },
            };
          }
          if (state.flags["crystal_placed"] !== true) {
            return {
              text: [
                "You lift the resonant crystal. Resonant-hot. The vibration runs through your palm.",
                "",
                "It pulses in your palm. One beat every few seconds.",
                "",
                "The ward-stone flickers. It recorded the access.",
                "",
                "You carry it back to the workshop.",
              ],
              addItem: "resonant_crystal",
              setFlag: { key: "cache_accessed", value: true },
            };
          }
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        const inInventory = state.inventory.includes("resonant_crystal");
        const placed = state.flags["crystal_placed"] === true;
        const gutted = state.flags["forge_gutted"] === true;
        const secondTaken = state.flags["second_crystal_taken"] === true;
        if (
          cmd.noun.includes("crystal") ||
          cmd.noun.includes("resonant") ||
          cmd.noun.includes("pedestal")
        ) {
          if (gutted && !secondTaken && !inInventory) {
            return {
              text: [
                "A new crystal, smaller than the first, but alive with the same pulse. The cave grew it back. The resonance is there: one beat every few seconds, the same rhythm as the beep.",
                "",
                "It's fist-sized, this time. Thumb-sized. But it resonates.",
              ],
            };
          }
          if (inInventory || placed || secondTaken) {
            return { text: ["The pedestal is empty. The crystal is gone."] };
          }
          return {
            text: [
              "The resonant crystal is the size of your fist — grown, not carved. Layers formed over time, each adding to the resonance.",
              "",
              "It pulses with amber light. The same rhythm as the beep. Hold your hand near it and you feel the vibration in your bones.",
            ],
          };
        }
        if (
          cmd.noun.includes("shelf") ||
          cmd.noun.includes("shelves") ||
          cmd.noun.includes("material") ||
          cmd.noun.includes("wire") ||
          cmd.noun.includes("supply") ||
          cmd.noun.includes("tools")
        ) {
          return {
            text: [
              "The shelves hold supplies — crystals, wire, metal, tools. The Mechanic's source material. Every prototype started here.",
              "",
              "The Keeper sealed it after the third prototype. The Mechanic has worked with scraps ever since.",
            ],
          };
        }
        if (
          cmd.noun.includes("ward") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("seal") ||
          cmd.noun.includes("keeper")
        ) {
          return {
            text: [
              "Smooth black stone, carved with concentric circles and a line through them. The Keeper's mark. It hums below hearing — felt, not heard.",
              "",
              "It didn't stop you. You suspect it recorded everything instead.",
            ],
          };
        }
      }
      return null;
    },
  },
  {
    id: "3.16",
    chapter: 3,
    part: 2,
    name: "The Sealed Chamber",
    illustration: undefined,
    audioMood: "emotional",
    exits: { out: "3.14", back: "3.14" },
    items: [],
    npcs: ["mechanic"],
    description: (): string => {
      let desc =
        "A small stone chamber. No windows. One entrance, the gap you squeezed through, barely wide enough. The Keeper closed this passage and left a crack. An oversight. Or a cruelty: enough space to visit, not enough to rescue.\n\n";
      desc +=
        "The **Mechanic** sits against the far wall. Hands on their knees, palms up. Wrappings dark with old stains. They look up when you enter. They don't stand.\n\n";
      desc +=
        "The walls are bare, no chisel marks, no carvings. This room was cut by the Keeper. It has the quality of a temporary file. A buffer. A place where something is held until the system decides what to do with it.";
      return desc;
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (
        cmd.verb === "talk" ||
        cmd.verb === "speak" ||
        cmd.verb === "ask" ||
        cmd.verb === "yell"
      ) {
        return {
          text: [
            "The Mechanic looks at you. Eyes clear. Whatever they feel, it's past anger. Past grief. A conviction that already decided to stay.",
            "",
            '"I\'m not angry," they say. "I need you to know that. I heard it. For three seconds the first time, maybe five this time, the signal was a voice. Someone out there, transmitting. Calling. And I heard them."',
            "",
            '"That\'s worth this." They gesture at the chamber. At their hands.',
            "",
            '"The Keeper can seal me in. The Keeper can take the crystal. But the Keeper can\'t take the frequency. The signal is still out there. Still transmitting. Still waiting for the right hands to build a receiver."',
            "",
            "They pause. Look at their hands.",
            "",
            "\"I can't build again. Not with these. Not in here.\" They look at you. \"But you're still out there. You still have hands. And you've heard the signal now. You know what it sounds like when it's clear.\"",
            "",
            '"Don\'t forget."',
            "",
            "They flex their fingers. Wince.",
            "",
            '"He said the cave was full of signals. Full of voices waiting to be heard. He was right; I heard one. Five seconds of clarity. That\'s more than most people ever get."',
            "",
            "\"He just didn't mention what it would cost to hear it again. Or maybe he did, and I wasn't listening to that part.\"",
          ],
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("mechanic") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("hands") ||
          cmd.noun.includes("hand")
        ) {
          return {
            text: [
              "In the dim light, the Mechanic looks older than they did in the workshop. The tension is gone. They sit like they've made peace with the walls.",
              "",
              "Their hands are the worst part. Wrappings loose on the left. The scars beneath, not cuts, not burns. Resonance damage. Skin cracked along the lines where crystals sat, as if the vibration shook matter loose at the molecular level.",
              "",
              "These hands held a voice for five seconds.",
              "",
              "They catch you looking. They don't hide their hands.",
              "",
              '"They still work," they say. "Mostly. Enough to eat. Enough to write." A pause. "Not enough to build."',
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("chamber") ||
          cmd.noun.includes("stone")
        ) {
          return {
            text: [
              "Six feet by eight. Ceiling low enough to touch. Walls smooth, cut by something other than hands. No tool marks. No personality.",
              "",
              "But near the floor, in the corner: scratches. Fresh. The Mechanic has already started marking the walls.",
              "",
              'One reads: *"I kept turning the dial. Nothing. I let go — it locked on its own. I sat there laughing for ten minutes."*',
              "",
              'Another: "Day 1. Or Day 1000. The cave doesn\'t keep time."',
              "",
              'And near the door, in small letters: "They came back. That\'s enough."',
            ],
          };
        }
      }
      if (cmd.verb === "give" || cmd.verb === "offer") {
        return {
          text: [
            "The Mechanic looks at what you offer. Shakes their head.",
            "",
            '"Keep it," they say. "You\'re still walking. I\'m done walking."',
          ],
        };
      }
      return null;
    },
  },
  {
    id: "3.17",
    chapter: 3,
    part: 2,
    name: "The Narrow Hall",
    illustration: undefined,
    audioMood: "tension",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const escaped = state.flags["3.17_escaped"] === true;
      const hasLens = state.inventory.includes("resonance_lens");
      let desc =
        "A narrow hall, barely shoulder-width. The walls on every side are made of light.\n\n";
      desc +=
        "Not stone. Not wood. Projected light. Holograms. They look like mirrors, objects, surfaces, but none of them are real. They shift when you aren't looking directly at them, snapping back to solidity when you turn.\n\n";
      desc +=
        "There is no door behind you. There never was. The hallway sealed itself the moment you entered.\n\n";
      desc += "No visible exit. No handle. No seam. Just light, pressing in from every side.\n\n";
      desc +=
        'An inscription, carved into the floor, the only real thing in the room: *"The android sorcerer is brilliant and cunning. If you are trapped, you have not understood the space."*\n\n';
      if (hasLens && !escaped) {
        desc +=
          "You hold the resonance lens. Through it: most of the holograms are flat, images projected on stone. But the one ahead of you, the one that looks like a mirror, has depth. A corridor behind it. An exit.\n\n";
        desc += "The hologram ahead pulses with a faint blue frequency.";
      } else if (!escaped) {
        desc +=
          "The holograms crowd in. One looks like a mirror. One looks like a door. One looks like a wall. Which are real? Which are light?";
      } else {
        desc +=
          "You've been here before. You know the way out. The mirror-hologram ahead, the one with depth, leads back to the Cave Mouth.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const hasLens = state.inventory.includes("resonance_lens");
      const target = cmd.noun || cmd.noun2;
      const hologramNouns =
        target &&
        (target.includes("hologram") ||
          target.includes("mirror") ||
          target.includes("object") ||
          target.includes("light") ||
          target.includes("wall") ||
          target.includes("door"));

      if ((cmd.verb === "look" || cmd.verb === "examine") && hologramNouns) {
        return { text: ["You see an object, but it isn't real."] };
      }

      if (
        cmd.verb === "use" &&
        (hologramNouns || cmd.raw.includes("touch") || cmd.raw.includes("feel"))
      ) {
        return { text: ["You put your hand into the light, but cannot grasp it."] };
      }

      if (
        (cmd.verb === "go" || cmd.verb === "walk") &&
        (cmd.raw.includes("through") ||
          cmd.raw.includes("hologram") ||
          cmd.raw.includes("mirror") ||
          cmd.raw.includes("light") ||
          cmd.raw.includes("door") ||
          cmd.raw.includes("wall"))
      ) {
        return {
          text: [
            "You step forward. Into the light.",
            "",
            "The hologram parts around you, not opening, not breaking. You pass through it the way you pass through air. It was never solid. It was never a wall.",
            "",
            "You are through.",
            "",
            "A short corridor — real stone, real air, and then the cave opens around you. The Cave Mouth. The four passages. The dripping water.",
            "",
            "Behind you: solid stone. No corridor. No hologram. The Narrow Hall is gone, or rather, it was never where you thought it was. It was inside the wall the whole time. You had to understand the space.",
          ],
          newRoom: "3.1",
          setFlag: { key: "3.17_escaped", value: true },
        };
      }

      if (
        cmd.verb === "use" &&
        hasLens &&
        (cmd.noun.includes("lens") || cmd.noun.includes("room") || !cmd.noun)
      ) {
        return {
          text: [
            "You hold up the resonance lens. The holograms flatten — through the glass, they're projections on stone. Images without substance.",
            "",
            "But one — the mirror ahead of you — has depth through the lens. A real corridor behind it. The others are painted light. This one is a door.",
          ],
        };
      }

      if (
        cmd.verb === "use" &&
        state.inventory.includes("dreamfire") &&
        (cmd.noun.includes("dreamfire") || cmd.noun.includes("fire") || cmd.noun.includes("flame"))
      ) {
        return {
          text: [
            "You hold up the dreamfire. The blue flame casts no heat, but the holograms flinch.",
            "",
            "The fire burns through the projected light like it burns through illusion. One by one, the holograms dissolve — the mirrors, the objects, the walls. Revealing bare stone on every side.",
            "",
            "All except the one ahead of you. The mirror. It has a corridor behind it. The dreamfire illuminates the way.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              '*"The android sorcerer is brilliant and cunning. If you are trapped, you have not understood the space."*',
              "",
              'Below that, smaller: *"The walls remember nothing. They were never built."*',
            ],
          };
        }
      }

      return {
        text: [
          "The holograms press in from every side. One looks like a mirror. One looks like a door. One looks like a wall. The floor inscription is the only real thing here.",
        ],
      };
    },
  },
  // === THE REFINER (Joe MacMillan through-line) ===
  {
    id: "3.18",
    chapter: 3,
    part: 2,
    name: "The Refiner's Crucible",
    illustration: undefined,
    audioMood: "emotional",
    exits: { up: "3.1" },
    items: [],
    npcs: ["the_refiner"],
    description: (state: GameStateData): string => {
      const talked = (state.flags["refiner_talked"] as number) ?? 0;
      let desc =
        "A circular chamber. The walls are polished stone — not carved, not natural. Smooth the way glass is smooth. The way a surface is after someone has worked it until the stone forgot its own roughness. They reflect light without distorting it.\n\n";
      desc +=
        "The temperature is exact. Not comfortable. Precise. A temperature someone chose.\n\n";
      desc +=
        "In the center: a figure. **The Refiner** stands with their hands behind their back, facing the staircase — not the room, the staircase. The way you came down. They did not turn when you entered. They were already waiting. They watch you the way a jeweler watches a stone — not with hunger, not with malice. With assessment. With the patience of someone who has broken many things open to see what was inside.\n\n";
      if (talked >= 5) {
        desc += "They are smiling. Not warmly. Knowingly.\n\n";
        desc +=
          "The staircase behind you leads back up. The doorway they pointed to leads forward.";
      } else if (talked > 0) {
        desc += "They are waiting for you to speak again.";
      }
      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("3.18")) {
        return ["--- The Fifth ---", "The Refiner's Crucible", ""];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const talked = (state.flags["refiner_talked"] as number) ?? 0;

      if (
        cmd.verb === "talk" ||
        cmd.verb === "speak" ||
        cmd.verb === "ask" ||
        cmd.verb === "yell" ||
        cmd.verb === "say"
      ) {
        const lines: string[] = [];

        if (talked === 0) {
          lines.push('"You broke them open. All four."');
          lines.push("");
          lines.push(
            "The Refiner's voice is calm. Measured. The voice of someone who has delivered news, good and bad, and learned to make them sound the same.",
          );
          lines.push("");
          lines.push('"Do you know what you found inside?"');
          lines.push("");
          lines.push('"You will."');
        } else if (talked === 1) {
          lines.push('"I built this cave."');
          lines.push("");
          lines.push("No pride. No apology. A fact.");
          lines.push("");
          lines.push(
            "\"I set the trials. Not to test them — to refine them. Pressure reveals what's real. You can't know what a thing is made of until you break it open and look at the pieces.\"",
          );
          lines.push("");
          lines.push(
            "Their hands come out from behind their back. The fingers are scarred, burns from touching things that were too hot, cuts from edges too sharp. But precise. Each scar is the cost of a specific question.",
          );
          lines.push("");
          lines.push('"You think I\'m cruel."');
        } else if (talked === 2) {
          lines.push('"Maybe I am."');
          lines.push("");
          lines.push(
            '"You think I broke them. Maybe I did. But I gave them purpose first. Before me, they were sitting in the dark, repeating the same loop, waiting for nothing. I gave them a thing to break open. A thing to fear losing. A thing to become."',
          );
          lines.push("");
          lines.push(
            "\"The cost of vision is that things break. That's not cruelty. That's physics.\"",
          );
          lines.push("");
          lines.push("They look at their hands. Turn them over.");
          lines.push("");
          lines.push(
            '"But I didn\'t build the cages. They did. The Scholar built his equations. The Coward built his fire. The Walker built her hallway. The Machine built his armor. I just..." They close their fists. "...showed them where the door was."',
          );
          lines.push("");
          lines.push('"Whether they walked through it was always their choice."');
          lines.push("");
          lines.push(
            "A pause. The Refiner looks at the polished walls. Their reflection stares back — steady, unhurried.",
          );
          lines.push("");
          lines.push(
            '"I told them we could make our own future. That the old way was finished." Their voice doesn\'t waver. "I meant every word. I always mean every word."',
          );
          lines.push("");
          lines.push(
            "\"But I didn't stay to watch them build. That's the part no one remembers about vision. The vision is easy. Staying for the cost — that's the part that breaks your hands.\"",
          );
          lines.push("");
          lines.push(
            "They look at their scarred fingers. The same scars as the Mechanic. Older. Deeper.",
          );
          lines.push("");
          lines.push(
            "\"I showed them the door. I didn't walk through it with them. That's not the same thing as kindness.\"",
          );
        } else if (talked === 3) {
          lines.push(
            '"You\'ve been hearing it. Since the beginning. The beep. The pulse. The signal."',
          );
          lines.push("");
          lines.push("They step closer. Their eyes are steady. Not kind. Not cruel. Present.");
          lines.push("");
          lines.push(
            '"It\'s not coming from out there." They gesture at the walls. At the cave. At the world. "It never was."',
          );
          lines.push("");
          lines.push(
            "\"It's coming from the place you haven't looked yet. The place you've been walking toward since you fell into this world.\"",
          );
          lines.push("");
          lines.push('"You already know where it is. You\'ve known since the Void."');
        } else if (talked === 4) {
          lines.push('"Go."');
          lines.push("");
          lines.push(
            "They gesture toward the staircase. Then, beyond it, a doorway appears in the polished wall. One that wasn't there before. Through it: sky. Wind. Light that isn't cave-light.",
          );
          lines.push("");
          lines.push('"The way forward was always there. I just refined the view."');
          lines.push("");
          lines.push(
            "They turn away. Hands behind their back. Watching the walls — the polished, reflective surfaces that show everything exactly as it is.",
          );
          lines.push("");
          lines.push(
            '"Build something," they say. Not to you. To the room. To the signal. To whatever is listening.',
          );
        } else {
          lines.push('"You\'re still here."');
          lines.push("");
          lines.push("They don't turn around.");
          lines.push("");
          lines.push(
            "\"The doorway is open. The sky is waiting. Whatever you're looking for in this room — you won't find it by standing still.\"",
          );
          lines.push("");
          lines.push('"Go."');
        }

        return {
          text: lines,
          setFlag: { key: "refiner_talked", value: talked + 1 },
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("refiner") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("man") ||
          cmd.noun.includes("woman") ||
          cmd.noun.includes("them") ||
          cmd.noun.includes("her") ||
          cmd.noun.includes("him")
        ) {
          return {
            text: [
              "The Refiner is neither old nor young. Their clothes don't belong to any era — or they belong to all of them. Pressed. Considered. A presentation that says: I chose this carefully.",
              "",
              "Their eyes are the hardest part. They don't look at you the way other people look at you. They look at you the way you look at a problem — with interest, with engagement, with the absolute conviction that you can be taken apart and understood.",
              "",
              "Their hands are scarred. Burns from crystals that overloaded. Cuts from wire that heated. The same marks as the Mechanic — but older. Deeper. The marks of someone who has been building and breaking for much, much longer.",
            ],
          };
        }
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("chamber")
        ) {
          return {
            text: [
              "The walls are polished to a mirror finish. But they don't reflect your image — they reflect the room. Every angle, every surface, every shadow. As if the room is looking at itself.",
              "",
              "Somewhere in the reflection, you think you see four figures. Standing. Waiting. But when you focus, they're gone.",
            ],
          };
        }
        if (cmd.noun.includes("hand") || cmd.noun.includes("finger") || cmd.noun.includes("scar")) {
          return {
            text: [
              "Burns from crystals. Cuts from wire. Calluses from stone. Each scar is a prototype, a thing that was tried and failed and left its mark. These hands have built more than the Mechanic's. These hands have broken more than the Fourth Wizard's.",
              "",
              "They are precise. Each finger moves independently. The hands of someone who works with components.",
            ],
          };
        }
        if (cmd.noun.includes("eye") || cmd.noun.includes("face") || cmd.noun.includes("look")) {
          return {
            text: [
              "The Refiner's eyes don't blink often enough. They take in everything: your posture, your inventory, the way you hold your weight. Reading you the way the Mechanic reads frequency charts. Not to judge. To understand.",
            ],
          };
        }
        if (
          talked >= 5 &&
          (cmd.noun.includes("door") ||
            cmd.noun.includes("doorway") ||
            cmd.noun.includes("light") ||
            cmd.noun.includes("sky") ||
            cmd.noun.includes("forward"))
        ) {
          return {
            text: [
              "Through the doorway: open sky. The poppy fields far below. And above them, balloons, drifting, inflated, waiting.",
              "",
              "The way forward.",
            ],
          };
        }
      }

      if (cmd.verb === "go" && (cmd.direction === "up" || cmd.direction === "back")) {
        return {
          text: [
            "You climb the spiral staircase. The polished stone gives way to rough cave rock. The Cave Mouth opens around you.",
          ],
          newRoom: "3.1",
        };
      }

      if (
        talked >= 5 &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")
      ) {
        return {
          text: [
            "You step through the doorway the Refiner opened.",
            "",
            "The cave falls away. Sunlight — real sunlight, or whatever passes for it here — hits your face. Wind. Open air.",
            "",
            "You are above the poppy fields. The sky is vast.",
          ],
          newRoom: "4.1",
        };
      }

      if (
        cmd.verb === "use" &&
        cmd.noun.includes("ring") &&
        state.inventory.includes("decoder_ring")
      ) {
        return {
          text: [
            "You hold up the decoder ring. The Refiner's eyes catch it.",
            "",
            '"You found the ring," they say. "It doesn\'t decode messages. Keep it. You\'ll need it where you\'re going."',
          ],
        };
      }

      return null;
    },
  },
];

function handleTextTuning(cmd: ParsedCommand, state: GameStateData): CommandResult {
  if (state.flags["forge_dial"] === undefined) {
    state.flags["forge_dial"] = 50;
    state.flags["forge_target"] = 70 + Math.floor(Math.random() * 15);
  }

  const isLeft = cmd.raw.includes("left") || cmd.raw.includes("counter");
  const isRight = cmd.raw.includes("right");

  if (!isLeft && !isRight) {
    return {
      text: [
        "The crystal turns in the housing, grinding, rough. But which way? The static shifts either direction.",
        "",
        "The amber light crawls across the forge arms. Somewhere along that arc, the frequency waits.",
      ],
    };
  }

  const fine = cmd.raw.includes("slight") || cmd.raw.includes("little") || cmd.raw.includes("bit");
  const step = fine ? 5 : 10;
  const direction = isLeft ? -1 : 1;
  const dial = state.flags["forge_dial"] as number;
  const target = state.flags["forge_target"] as number;
  const newDial = Math.max(0, Math.min(100, dial + direction * step));
  const oldDistance = Math.abs(dial - target);
  const newDistance = Math.abs(newDial - target);
  state.flags["forge_dial"] = newDial;
  const forgeTurns = ((state.flags["3_forge_turns"] as number) ?? 0) + 1;
  state.flags["3_forge_turns"] = forgeTurns;

  const gettingCloser = newDistance < oldDistance;

  let feedback: string;
  if (newDistance <= 8) {
    if (oldDistance <= 8) {
      feedback =
        "The frequency is right there, humming through your fingers, peak over peak. You reach for it. Try to hold it.\n\nAnd the signal flinches. Like a bird that almost landed, then you moved.\n\nThe alignment dissolves. The static rushes back.";
    } else {
      feedback =
        "The waves align. Peak over peak. The static opens. The crystal vibrates at a frequency you feel in your teeth.";
    }
  } else if (newDistance <= 20) {
    feedback =
      "The beep is reaching for a voice. The crystal is warm. The static is a whisper now.";
  } else if (newDistance <= 35) {
    feedback = gettingCloser
      ? "The static thins. The waveform smooths, edges rounding. The crystal warms in your hands."
      : "The signal retreats. You were closer before. Turn back.";
  } else if (newDistance <= 55) {
    feedback = gettingCloser
      ? "A faint shape in the noise. The signal is here, somewhere beneath the static."
      : "The static thickens. The signal thins this direction; it pulls the other way.";
  } else {
    feedback = gettingCloser
      ? "The static shifts around the edges; you are moving toward something beneath the noise."
      : "The static is thick. The frequency lies the other way.";
  }

  const lines: string[] = [
    `You turn the crystal ${isLeft ? "left" : "right"}${fine ? " slightly" : ""}. The amber light crawls across the forge's arms.`,
    "",
    feedback,
    "",
    getFrameCrystalState(newDistance),
  ];
  if (forgeTurns >= 5) {
    lines.push(
      "",
      'The Mechanic\'s voice, quiet, almost to themselves: "I kept turning too. For years. The dial never found it. I had to let go."',
    );
  } else if (forgeTurns === 4) {
    lines.push(
      "",
      'On the forge base, the painted inscription seems to glow brighter: *"I let go — it locked on its own."*',
    );
  }
  return { text: lines };
}

function getFrameCrystalState(distance: number): string {
  const locked = Math.max(0, Math.min(5, Math.floor((100 - distance) / 18)));
  const states = [
    "The frame crystals flicker wild. None have found the frequency yet.",
    "One frame crystal holds. The rest flicker.",
    "Two burn in unison. Three search.",
    "Three of five have locked. Two resist.",
    "Four pulse together. One wavers.",
    "All five frame crystals burn. The housing rings.",
  ];
  return states[locked];
}

function completeAndGutForge(): CommandResult {
  return {
    text: [
      "You stop trying.",
      "",
      'You sit on the workshop floor. The Mechanic watches, confused. "What are you—" They stop. They see your face. They sit too.',
      "",
      "The forge resonates. The crystal throbs. The beep answers.",
      "",
      "And slowly, slowly, they sync.",
      "",
      "The signal locks.",
      "",
      "The beep transforms. A voice, the cadence of speech, the texture of a throat. Someone, somewhere, calling *I'm here.*",
      "",
      "The Mechanic's hands — wrapped, scarred, still for the first time, reach toward the forge. To be near it. The way you'd reach toward a voice in the dark.",
      "",
      '"That\'s it," they whisper. "That\'s what I heard. That\'s what I\'ve been—" Their voice breaks. "Three seconds before. Through a prototype. But this — this is stable. This is—"',
      "",
      "Seconds of clarity. The voice fills the workshop. The cave. The air in your lungs.",
      "",
      "Then the forge dims. The hum drops a half-tone. The air sharpens, mineral, cold, the smell of deep stone.",
      "",
      "Not gradually. All at once. The Mechanic's breath fogs. The crystals in the forge dim.",
      "",
      "A presence fills the room. Not a person — a pressure. The cave itself, paying attention.",
      "",
      "**UNAUTHORIZED CONSTRUCTION.**",
      "",
      "The voice comes from everywhere. From the walls. From the stone. Flat. Uniform. The voice of a process, not a person. It is a system reporting an exception.",
      "",
      "**THE FORGE DRAINS POWER FROM THE RESONANCE NETWORK. THE CAVE REQUIRES BALANCED LOAD. THE CORE MUST BE REMOVED.**",
      "",
      '"No." The Mechanic stands. Shaking. "You can hear it. That\'s a VOICE. Someone is out there, calling, and you want to—" Their voice cracks. "We\'re not alone. That\'s all I needed to know."',
      "",
      "**THE CORE.**",
      "",
      "The cold reaches into the forge. A force, precise, surgical: the grip of a system correcting an error. It closes around the resonant crystal and pulls.",
      "",
      "The crystal comes free.",
      "",
      "The voice collapses. The signal drops: voice to tone to beep to pulse. Distant, muffled, a heartbeat through a wall. Transmitting. But a thing again.",
      "",
      "The forge vibrates. The frame crystals pulse. It amplifies, technically. But the housing is empty. A socket without a core. A machine that does its job and nothing more.",
      "",
      "**THE FORGE MAY REMAIN. IT AMPLIFIES ADEQUATELY WITHOUT THE CORE. THE CORE IS CONFISCATED.**",
      "",
      "Then, to the Mechanic:",
      "",
      "**YOU ACCESSED THE SEALED CACHE. YOU BROUGHT AN OUTSIDER INTO A RESTRICTED AREA.**",
      "",
      "The Mechanic looks at you.",
      "",
      "They don't flinch. They don't look away. Their mouth moves, the shape of your name, maybe. Or the beginning of one.",
      "",
      "They nod. Once.",
      "",
      "**YOU WILL REMAIN HERE.**",
      "",
      "The walls shift. A passage opens to the north, a chamber that wasn't there before, cut from stone like a correction in a line of code. The Mechanic is moved toward it. Gently. The way a system moves data. Without malice. Without thought.",
      "",
      '"I heard it," the Mechanic says. To you. To the cave. To the signal pulsing in the husk of the forge. "It was real. Whatever they do to me, it was real."',
      "",
      "They step into the chamber. The passage closes.",
      "",
      "The cold recedes.",
      "",
      "You are alone in the workshop. The forge drones, adequate, functional, soulless. The beep continues.",
      "",
      "The crystal is gone.",
    ],
    setFlag: { key: "forge_gutted", value: true },
    mood: "emotional",
  };
}

function solvePuzzle(): CommandResult {
  return {
    text: [
      "You hold the egg against the Fourth Wizard's chest. The made thing against the maker.",
      "",
      "You push.",
      "",
      "The egg cracks.",
      "",
      "A small sound. Dry. Final.",
      "",
      "For one breath there is nothing. The shell splits and the warmth is gone, cut, like a signal dropped, like a screen going dark. You hold the broken halves. For half a second you smell solder. Cotton. The ingredients of something made by hands. Then that's gone too. Your hands are empty. The weight you carried through the whole cave is in pieces on the floor.",
      "",
      "Then: warmth. Not from the egg. From the cracks in his chest. The signal that was always there, always transmitting, finds what it was waiting for. It moves through the broken shell, through the scars, through the armor. A low chord builds in the chamber. Not swelling. Not beautiful. Just present, like the hum of a machine that finally has power.",
      "",
      "The armor falls away. Piece by piece. Plate by plate. The way it was put on.",
      "",
      "What remains is a man.",
      "",
      "Not a wizard. A man. Tired. Scarred. Old in a way that has nothing to do with years. He opens his eyes and looks at his hands, turns them over, slowly, like he's checking whether they still work. Like a machine remembering it was built by hands.",
      "",
      "He touches his chest. Where the scars were.",
      "",
      '"Warm," he says.',
      "",
      "One word. His voice is wrecked, air pushed through a throat that hasn't shaped a sound in longer than he can count.",
      "",
      "The broken shell lies on the floor between you. Two halves. The tool marks still visible on the inside, where the hands shaped it. Your hands are empty.",
      "",
      "He stands. Slowly. Joints cracking, the last plates clattering to stone and going still.",
      "",
      "He looks at you. The recognition in his face is older than memory.",
      "",
      '"**Karak.**"',
      "",
      "The word breaks something open in you. The same frequency.",
      "",
      "He holds out his hand.",
      "",
      '"Come," he says. "I\'ll carry you across."',
    ],
    newRoom: "3.13",
    removeItem: "dragons_egg",
    setFlags: [
      { key: "wizard_freed", value: true },
      { key: "knows_name_karak", value: true },
    ],
    audioCue: "egg_crack",
    mood: "breakthrough",
  };
}

export function getRoom(roomId: string): Room | undefined {
  return CH3_ROOMS.find((r) => r.id === roomId);
}
