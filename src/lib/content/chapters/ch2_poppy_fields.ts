import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";
import { findItemId, ITEMS } from "$lib/content/items";
import { RECIPES } from "$lib/content/crafting";

const CRAFTING_INGREDIENTS = new Set<string>(RECIPES.flatMap((r) => r.ingredients));

export const CH2_ROOMS: Room[] = [
  {
    id: "2.1",
    part: 2,
    chapter: 2,
    name: "The Edge of the Fields",
    illustration: undefined,
    audioMood: "exploration",
    exits: { north: "2.2", south: "1.5" },
    items: [],
    npcs: [],
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("2.1")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part II  ·  Chapter 2: The Poppy Fields",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    description: (): string => {
      return 'You emerge from the pool into a vast plain carpeted with red flowers as far as you can see. The sky is a strange shade of cyan, too bright, too even, like a painted backdrop. Hot-air balloons drift overhead in the distance, their burners pulsing on and off.\n\nThe air smells sweet. Too sweet. Your eyelids are heavy.\n\nA sign at the field\'s edge reads: **"THE POPPY FIELDS. WELCOME, TRAVELER. MIND THE POLLEN."**\n\nBelow the sign, in smaller text: *"I tried to run through. The field put me back at the edge. Three times. It wasn\'t angry. It just waited."*';
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("sign")) {
          return {
            text: [
              '**"THE POPPY FIELDS. WELCOME, TRAVELER. MIND THE POLLEN."**',
              "",
              'Below, in different handwriting: *"I tried to run through. The field put me back at the edge. Three times. It wasn\'t angry. It just waited."*',
              "",
              'And below that, barely visible: *"I stopped trying to fight. The pollen got thicker, but it stopped pushing me back."*',
            ],
          };
        }
        if (
          cmd.noun.includes("flower") ||
          cmd.noun.includes("poppy") ||
          cmd.noun.includes("petal")
        ) {
          return {
            text: [
              "The flowers are poppies — deep red, each petal dusted with golden pollen that catches the light like static. The pollen drifts on the breeze, settling on your skin, your clothes, your lips.",
              "",
              "It smells like honey and distance. Like falling asleep in a car as a child.",
            ],
          };
        }
        if (cmd.noun.includes("balloon") || cmd.noun.includes("sky")) {
          return {
            text: [
              "Hot-air balloons drift in the upper atmosphere — yellow, brown, white. Too far to reach. Each bears a symbol on its envelope: a key, a flame, a mirror, a heart.",
            ],
          };
        }
        if (
          cmd.noun.includes("bedroll") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("earth")
        ) {
          return {
            text: [
              "Among the flowers near the sign, a bedroll — old, flattened, pressed into earth as if someone lay here for hours. Around it, the flowers are bent in a trail toward the far side of the field.",
              "",
              "As if a body dragged — or drifted — in that direction.",
              "",
              "Whoever lay here fell asleep. And when they woke, they were somewhere else.",
            ],
          };
        }
      }
      if (cmd.raw.includes("smell") || cmd.raw.includes("sniff")) {
        return {
          text: [
            "You breathe in. Pollen and nectar, thick and golden. Sweetness layers the air like syrup.",
            "",
            "And underneath it: ozone. Sharp. Metallic. The same scent you carried out of the Void. The fields remember where you came from.",
          ],
        };
      }
      return null;
    },
  },
  {
    id: "2.2",
    part: 2,
    chapter: 2,
    name: "The Field of Sleep",
    illustration: undefined,
    audioMood: "tension",
    exits: { north: "2.5", west: "2.3", east: "2.4", south: "2.1" },
    items: ["poppy_petal"],
    npcs: [],
    description: (state: GameStateData): string => {
      let desc =
        "You wade through waist-high flowers. Red petals drag against your skin, leaving golden pollen that sticks. The sweetness is overwhelming. Your legs feel heavy. Your thoughts blur.\n\nIn the distance, you can see the far edge of the field — a dark opening in a cliff face. But the pollen is too thick. Every step forward feels like walking through warm water.\n\n";
      if (state.flags["2.2_failed"]) {
        desc +=
          "You've collapsed here before. You woke at the field's edge, back where you started. The flowers were undisturbed — as if your crossing never happened. But you remember drifting forward. Forward in your sleep.\n\n";
        desc += "The field doesn't fight you. It just... moves you.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "go" && cmd.direction === "north" && !state.flags["2.2_solved"]) {
        const attempt = (state.failedAttempts["2.2_attempt_count"] || 0) + 1;
        state.failedAttempts["2.2_attempt_count"] = attempt;

        let failureText: string[];
        if (attempt === 1) {
          failureText = [
            "You push forward. The pollen is thick. You can taste it, feel it settling in your lungs. Your vision blurs. Your knees buckle.",
            "",
            "You sink into the flowers. Red petals close overhead. The last input is the color.",
            "",
            "...",
            "",
            "You wake at the field's edge where you started. The pollen has settled. You're back at the beginning.",
            "",
            "But something has changed. You remember dreaming of crossing, of floating over the field, weightless, moving forward without walking. The dream felt real.",
          ];
        } else if (attempt === 2) {
          failureText = [
            "You push forward. The pollen is thick. You can taste it, feel it settling in your lungs. Your vision blurs. Your knees buckle.",
            "",
            "You sink into the flowers. Red petals close overhead. The last input is the color.",
            "",
            "...",
            "",
            "You wake at the field's edge. Back where you started.",
            "",
            "But the dream was clearer this time. Your body remembers it — the floating, the weightlessness, the field carrying you forward without your legs moving.",
          ];
        } else {
          failureText = [
            "You push forward. You fall. Red petals close overhead.",
            "",
            "...",
            "",
            "You wake at the edge. Again.",
            "",
            "The dream comes instantly now. You were crossing.",
          ];
        }

        return {
          text: failureText,
          setFlag: { key: "2.2_failed", value: true },
          newRoom: "2.1",
        };
      }
      if (cmd.verb === "wait" || cmd.verb === "sleep" || cmd.verb === "lie" || cmd.verb === "sit") {
        return {
          text: [
            "You stop fighting the pollen. You let your legs fold. Something in your chest unclenches, and the flowers take you.",
            "",
            "Red petals close overhead. The sweetness fills your mouth, your throat, your chest. You dream.",
            "",
            "In the dream, you are walking — no, floating — across an endless field. The flowers part beneath you. The cyan sky is warm on your face. You move without effort, without weight, without resistance.",
            "",
            "When you open your eyes, you are standing at the far edge of the poppy fields. The cliff opening is before you. The air is clear here. The pollen can't reach this far.",
            "",
            "You crossed in your sleep. The flowers behind you are already standing again, as if you never passed.",
          ],
          setFlag: { key: "2.2_solved", value: true },
          newRoom: "2.5",
        };
      }
      if (cmd.verb === "use") {
        if (
          cmd.noun.includes("face") ||
          cmd.noun.includes("mouth") ||
          cmd.noun.includes("nose") ||
          cmd.noun.includes("sleeve") ||
          cmd.noun.includes("hand") ||
          cmd.noun.includes("cloth") ||
          cmd.noun.includes("shirt") ||
          cmd.noun.includes("mask") ||
          cmd.noun.includes("breath")
        ) {
          return {
            text: [
              "You cover your nose and mouth. The pollen finds its way in anyway, through the weave, around the edges. You can taste it on your tongue.",
              "",
              "The flowers don't need your cooperation. They're unrelenting. Blocking them only prolongs the settling.",
            ],
          };
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("flower") ||
          cmd.noun.includes("pollen") ||
          cmd.noun.includes("field")
        ) {
          return {
            text: [
              "The flowers are a system. Each bloom releases pollen on a cycle — open, release, close, absorb. The rhythm is steady. Predictable. The same interval, every time.",
              "",
              "The pollen doesn't attack you. It settles. It accumulates. The system doesn't need to be aggressive. It just needs to outlast you.",
            ],
          };
        }
        if (cmd.noun.includes("petal") || cmd.noun.includes("poppy")) {
          return {
            text: [
              "A single petal, pressed flat between stems. Still soft. Still carrying the scent, sweet, heavy, slowing.",
              "",
              "Pollen dusts its curve like gold leaf. It trembles each time the field breathes.",
            ],
          };
        }
      }
      if (
        cmd.verb === "take" &&
        (cmd.noun.includes("petal") || cmd.noun.includes("poppy") || cmd.noun.includes("flower"))
      ) {
        return {
          text: [
            "You pluck a single petal. It comes free with a soft tear. The sweetness intensifies — rushing up from the petal into your fingers, your wrist, thick and warm.",
            "",
            "You pocket the petal. It pulses faintly against your hip, warmer than it should be — warmer than your skin, and not cooling.",
          ],
          addItem: "poppy_petal",
        };
      }
      if (cmd.raw.includes("smell") || cmd.raw.includes("sniff")) {
        return {
          text: [
            "You breathe deep. The sweetness is no longer just a scent — it's physical. It fills your sinuses, your throat, coats the back of your tongue.",
            "",
            "Your thoughts blur at the edges. The sweetness is thinking for you, slowly, kindly. It would be so easy to lie down.",
          ],
        };
      }
      return null;
    },
  },
  {
    id: "2.3",
    part: 2,
    chapter: 2,
    name: "The Wishing Well",
    illustration: undefined,
    audioMood: "exploration",
    exits: { east: "2.2", north: "2.3b" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      if (state.flags["2.3_used"]) {
        return "The well sits at the edge of the field, its stone rim worn smooth. The panel below the sign is open, empty now. Whatever it held has been taken.\n\nThe sign still reads: **\"DROP SOMETHING IN. MAKE A WISH. IT WON'T COME TRUE. BUT THE WELL KEEPS WHAT IT'S GIVEN.\"**\n\nBelow it, carved in haste: *\"Don't. You'll need everything.\"*\n\nBehind the well, where the poppies thin, a narrow path leads into a clearing.";
      }
      return 'A stone well stands alone where the poppies thin. Nothing else in the field is made of stone. The well is old, its rim crumbling, the shaft so dark it looks cut into the world. A sign reads: **"DROP SOMETHING IN. MAKE A WISH. IT WON\'T COME TRUE. BUT THE WELL KEEPS WHAT IT\'S GIVEN."**\n\nBelow the sign, carved in haste: *"Don\'t. You\'ll need everything."*\n\nAnd below that, in yet another hand: *"It\'s worth it. Trust the well."*\n\nBehind the well, where the poppies thin, a narrow path leads into a clearing.';
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (state.flags["2.3_used"]) return null;
      if (
        cmd.verb === "drop" ||
        cmd.verb === "put" ||
        cmd.verb === "throw" ||
        cmd.verb === "toss"
      ) {
        const itemId = findItemId(cmd.noun);
        if (itemId && state.inventory.includes(itemId)) {
          if (CRAFTING_INGREDIENTS.has(itemId)) {
            return {
              text: [
                "The well spits it back. Not yet — it's not done with you.",
                "",
                "This has another shape to take.",
              ],
            };
          }
          if (itemId === "conch_shell") {
            return {
              text: [
                "You hold the shell over the well. It grows warm in your hand — warm and heavy, as if it's filling with something.",
                "",
                "The well reaches for it. You feel the pull — gravity doubling, the shaft yawning open.",
                "",
                "But the shell resists. Not your grip — the shell itself. It vibrates against your palm, a single low note, and the well flinches. The water at the bottom ripples and goes still.",
                "",
                "The shell has its own intentions. It is not for dropping. It is for listening.",
                "",
                "You pull your hand back. The shell cools.",
              ],
            };
          }
          if (ITEMS[itemId]?.protected) {
            return {
              text: [
                "Your hand won't open. The well pulls, but this stays in your grip.",
                "",
                "Some things are not meant to be given away.",
              ],
            };
          }
          return {
            text: [
              `You drop the ${cmd.noun} into the well. It falls — a long, silent fall. You wait for the sound of impact.`,
              "",
              "There is no sound. The well swallowed it whole.",
              "",
              "Then: a deep rumble. The stone shifts. A panel slides open in the well's base, revealing a small alcove.",
              "",
              "Inside: a **canteen**. Battered, dented, but full of water. The water is clean and cold. It smells like nothing — pure, filtered, engineered.",
              "",
              "The well kept what it was given. And gave something back.",
              "",
              'A final inscription, newly revealed: *"I carried this through the whole cave. Never found another drop of water down there."*',
            ],
            removeItem: itemId,
            addItem: "canteen",
            setFlags: [
              { key: "2.3_used", value: true },
              { key: "canteen_filled", value: true },
            ],
          };
        }
        return {
          text: [
            "You don't have that to drop.",
            "",
            "The well waits. It is in no hurry. It will keep whatever you give it, and return a gift. But only for something you actually carry.",
          ],
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("well") || cmd.noun.includes("stone")) {
          return {
            text: [
              "The well is old. Older than the field — the stone is a different geology entirely, granitic, foreign. Nothing else in the poppy fields is made of stone.",
              "",
              '**"DROP SOMETHING IN. MAKE A WISH."**',
              "",
              "*\"Don't. You'll need everything.\"*",
              "",
              'And a third: *"It\'s worth it. Trust the well."*',
              "",
              'And carved deep, older than the others, the letters half-consumed by mineral deposits: *"He stood here until the flowers leaned into his shadow. Holding something. Trying to decide. When he finally dropped it in, he laughed. It wasn\'t a happy sound."*',
            ],
          };
        }
        if (
          cmd.noun.includes("down") ||
          cmd.noun.includes("inside") ||
          cmd.noun.includes("depth")
        ) {
          return {
            text: [
              "You look down into the well. The shaft drops into black — but the black isn't empty.",
              "",
              "Far below, something shifts. A presence. It noticed you looking. It was waiting to be looked at.",
              "",
              "You pull back. The well is alive, and it is patient.",
            ],
          };
        }
      }
      if (
        cmd.verb === "go" &&
        (cmd.noun.includes("well") || cmd.noun.includes("hole") || cmd.noun.includes("shaft"))
      ) {
        return {
          text: [
            "You lean over the well's rim. The shaft is deep — the darkness below is total, and cold air rises from it, damp and old.",
            "",
            "The inscriptions along the rim seem to lean away from the opening. A warning. Don't.",
            "",
            "You step back. The well is for dropping things into, not for climbing down. Whatever is down there will come up to meet you on its own terms.",
          ],
        };
      }
      if (cmd.raw.includes("wish")) {
        return {
          text: [
            "You start to make a wish. The well takes it mid-thought — you feel it go, pulled from you before you finish forming it.",
            "",
            "The well sighs. A long, slow exhalation from somewhere deep in the shaft.",
            "",
            '**"DROP SOMETHING IN."** The words pulse on the sign. Wishes are wind. The well wants weight.',
          ],
        };
      }
      return null;
    },
  },
  {
    id: "2.4",
    part: 2,
    chapter: 2,
    name: "The Balloon Field",
    illustration: undefined,
    audioMood: "exploration",
    exits: { north: "2.5", south: "2.2" },
    items: [],
    npcs: ["seated_traveler"],
    description: (state: GameStateData): string => {
      let desc =
        "A cluster of hot-air balloons has landed here, their baskets sitting in the flowers. Each balloon bears a symbol on its envelope: a **key**, a **mirror**, a **flame**, and a **heart**. The burners are cold. The baskets hold the ghost-smell of fuel, but nothing lights.\n\n";
      desc +=
        "The balloons are tethered to iron stakes driven into the ground. The ropes are taut. The balloons want to rise. Something holds them down.\n\n";
      if (!state.flags["2.4_rest"]) {
        desc +=
          "A figure sits against the key balloon's basket, knees drawn up, hood pulled forward. They watch the field with the stillness of someone who stopped moving and forgot to start again.\n\n";
      } else {
        desc += "The spot where the traveler sat is flattened grass. They're gone.\n\n";
      }
      desc +=
        'A weathered note is pinned to the key balloon\'s basket: *"We tried to fly away. The field wouldn\'t let us. Not yet."*"';
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "talk" || cmd.verb === "speak" || cmd.verb === "ask" || cmd.verb === "say") {
        if (state.flags["2.4_rest"]) {
          return { text: ["The traveler is gone. Only flattened grass remains."] };
        }
        return {
          text: [
            '"They tried to fly," the figure says without looking up. "The field caught them. Catches everyone."',
            "",
            "A pause. \"She built them. Said they'd take us up. They took her up. I watched from here. She didn't come back down.\"",
            "",
            '"You don\'t need to go into the cave yet. Stay here. The fields are warm. The cave is cold."',
            "",
            "\"I've been here since the balloons came down. It's not so bad.\"",
          ],
        };
      }
      if (
        !state.flags["2.4_rest"] &&
        (cmd.verb === "wait" ||
          cmd.verb === "sleep" ||
          cmd.verb === "rest" ||
          cmd.verb === "sit" ||
          cmd.verb === "stay")
      ) {
        return {
          text: [
            "You sit beside the traveler. The flowers press warm against your skin. The pollen settles — sweet, heavy.",
            "",
            '"There," the traveler says. "See? The field takes care of you."',
            "",
            "The balloons smear into color. You sleep.",
            "",
            "You dream of the field from above. Four shapes drift beneath you — blue, red, white, green — each trailing a basket. In the baskets: a flat rectangle. A curved glass. Something reflective. A round container.",
            "",
            "The shapes are too clean. Too deliberate. Nothing in a field grows that evenly.",
            "",
            "You wake at the edge of the field. The traveler is gone. Four shapes behind your eyes. They stay.",
          ],
          setFlag: { key: "2.4_rest", value: true },
          newRoom: "2.1",
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("balloon") ||
          cmd.noun.includes("key") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("flame") ||
          cmd.noun.includes("heart")
        ) {
          return {
            text: [
              "Four balloons. Four symbols.",
              "",
              "**Key**. The envelope is blue, faded to cyan at the seams. The basket is empty. A cold burner.",
              "",
              "**Flame**. Red and yellow fabric, scorch-marked at the burner mount. The basket smells of old fuel.",
              "",
              "**Mirror**. White fabric, pristine despite the field. The basket contains a cracked hand mirror.",
              "",
              "**Heart**. Green fabric, patched in a dozen places. Someone repaired this balloon many times. Someone cared about it.",
              "",
              "All four are tethered. All four want to rise. None can. Not yet.",
            ],
          };
        }
        if (
          cmd.noun.includes("note") ||
          cmd.noun.includes("tether") ||
          cmd.noun.includes("rope") ||
          cmd.noun.includes("stake")
        ) {
          return {
            text: [
              '*"We tried to fly away. The field wouldn\'t let us. Not yet."*',
              "",
              "The tethers are iron stakes driven deep into the earth. They won't budge. The balloons strain upward — the fabric billows in the breeze, eager — but the stakes hold.",
              "",
              "The stakes won't budge. The balloons strain upward anyway. Whatever frees them isn't force.",
            ],
          };
        }
        if (
          !state.flags["2.4_rest"] &&
          (cmd.noun.includes("figure") ||
            cmd.noun.includes("traveler") ||
            cmd.noun.includes("travel") ||
            cmd.noun.includes("person") ||
            cmd.noun.includes("hood") ||
            cmd.noun.includes("man") ||
            cmd.noun.includes("woman") ||
            cmd.noun.includes("sitting"))
        ) {
          return {
            text: [
              "The figure is thin. Worn. Their clothes are travel-stained, the same style as the traveler marks on the cave walls.",
              "",
              "They chose to stop here. To sit with the balloons and the field and wait. Their expression isn't unhappy. It's blank. The expression of someone who forgot they were waiting for anything.",
            ],
          };
        }
      }
      if (
        cmd.verb === "use" ||
        cmd.verb === "take" ||
        cmd.verb === "open" ||
        cmd.verb === "enter"
      ) {
        return {
          text: [
            "The balloons aren't ready. The burners are cold. The tethers hold.",
            "",
            "The burners are cold. The tethers hold.",
          ],
        };
      }
      if (cmd.raw.includes("wake") || cmd.raw.includes("shake") || cmd.raw.includes("nudge")) {
        if (state.flags["2.4_rest"]) {
          return { text: ["The traveler is gone. Only flattened grass remains."] };
        }
        return {
          text: [
            "You touch the traveler's shoulder. They turn — slowly, as if waking through deep water.",
            "",
            '"I\'m awake," they say. Their eyes are open but far away. "I just stopped getting up."',
            "",
            "They settle back against the basket. The field hums. The conversation is over.",
          ],
        };
      }
      return null;
    },
  },
  {
    id: "2.5",
    part: 2,
    chapter: 2,
    name: "The Cliff Opening",
    illustration: undefined,
    audioMood: "emotional",
    exits: { north: "3.1", south: "2.2" },
    items: [],
    npcs: [],
    description: (): string => {
      return 'The far edge of the poppy fields. The pollen thins and dies here, and the air is clean for the first time since the pool. Behind you, the field stretches red and vast to the horizon. Before you, a dark opening in the cliff face breathes cold air.\n\nCarved above it, too clean to be old: **"THE CAVE OF THE FOUR WIZARDS."**\n\nBelow that, in smaller text: *"I went in with full hands. I came out empty. That was the point."*\n\nThe beep is clearer here. Closer. One pulse every few seconds. Coming from inside.';
    },
    onCommand: (cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("cliff") ||
          cmd.noun.includes("opening") ||
          cmd.noun.includes("cave")
        ) {
          return {
            text: [
              '**"THE CAVE OF THE FOUR WIZARDS."**',
              "",
              '*"I went in with full hands. I came out empty. That was the point."*',
              "",
              "The carving is clean. Recent. Someone maintained this entrance.",
            ],
          };
        }
        if (cmd.noun.includes("beep") || cmd.noun.includes("sound")) {
          return {
            text: [
              "The beep is louder here. Clearer. One pulse every three seconds. It comes from inside the cave, from somewhere deep. It sounds like a signal. Like someone pinging the dark, waiting for a response.",
            ],
          };
        }
      }
      if (
        cmd.verb === "go" &&
        (cmd.direction === "north" || cmd.direction === "in" || cmd.direction === "forward")
      ) {
        return {
          text: [
            "You step into the cave. The warm air of the poppy fields falls away. Cold cave air replaces it — damp, mineral, old.",
            "",
            "The flowers disappear. The light disappears. You are underground.",
          ],
          newRoom: "3.1",
        };
      }
      return null;
    },
  },
  {
    id: "2.3b",
    part: 2,
    chapter: 2,
    name: "The Hidden Grove",
    illustration: undefined,
    audioMood: "emotional",
    exits: { south: "2.3" },
    items: ["conch_shell"],
    npcs: ["dreamer"],
    description: (state: GameStateData): string => {
      let desc =
        "A small clearing where the poppies don't grow. The ground is bare earth, packed hard. The air is clear here, no pollen, no haze. The cyan sky is sharp above, almost crystalline.\n\n";
      desc +=
        "In the center of the clearing: a stone pedestal. On it sits a **conch shell**, iridescent, large as a fist. An inscription on the pedestal:\n\n";
      desc +=
        '**"LISTEN. THE SHELL REMEMBERS THE SEA. BUT THE SEA IS FAR. WHAT IT REMEMBERS IS A NAME."**\n\n';
      if (state.inventory.includes("conch_shell")) {
        desc += "The pedestal is empty. You took the shell.\n\n";
      }
      if (!state.flags["2.3b_dreamer_gone"]) {
        desc +=
          "At the edge of the clearing, half-hidden by the last row of poppies, a **traveler** lies in the dirt. Eyes closed. Breathing slowly. Not dead — dreaming. Deeply, permanently dreaming. They've been here longer than the field.";
      }
      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "talk" || cmd.verb === "speak" || cmd.verb === "ask" || cmd.verb === "say") {
        if (
          cmd.noun.includes("dreamer") ||
          cmd.noun.includes("traveler") ||
          cmd.noun.includes("figure") ||
          cmd.noun.includes("person") ||
          cmd.noun.includes("sleeper") ||
          cmd.noun === ""
        ) {
          const dreamerCount = (state.failedAttempts["2.3b_dreamer_talk"] || 0) + 1;
          state.failedAttempts["2.3b_dreamer_talk"] = dreamerCount;
          if (dreamerCount === 1) {
            return {
              text: [
                "The Dreamer murmurs without waking. Their lips move, shaping words that drift like pollen.",
                "",
                '"...the shell... it has a name in it... a true one... I heard it in the dream but I can\'t wake up to say it..."',
                "",
                'A long, slow breath. "...the field won\'t let me go... I went too deep... the pollen is my ocean now..."',
              ],
            };
          }
          if (dreamerCount === 2) {
            return {
              text: [
                '"...you smell like clean water..." the Dreamer murmurs. "...someone bathed you... that\'s good... the field respects clean water..."',
                "",
                "\"...hold the shell to your ear when the air is clear... it will give you the name... kalessin... that's the word... don't forget it...\"",
                "",
                '"...I heard it in the dream... the sea was speaking... but the sea is far... the shell remembers what the sea said..."',
              ],
            };
          }
          if (dreamerCount === 3) {
            return {
              text: [
                "The Dreamer's breathing slows further. Their face slackens. Whatever window was open between sleep and waking is closing.",
                "",
                '"...you\'re going into the cave..." the last murmur comes. "...the names will find you there... the shell is just the first... there are more... the wizards hold them..."',
                "",
                '"...the one who walked before... their footsteps were so loud... even in the dream I could hear them... they didn\'t walk softly... they never walked softly..."',
                "",
                "\"...don't let the fused one... don't let it...\"",
                "",
                "Silence. The Dreamer is too deep now. You can't reach them again.",
              ],
              setFlag: { key: "2.3b_dreamer_gone", value: true },
            };
          }
          return {
            text: [
              "The Dreamer is too deep in sleep. Their breathing is barely perceptible. Whatever they had to say, they've said it.",
            ],
          };
        }
      }
      if (
        cmd.verb === "listen" ||
        (cmd.verb === "use" && (cmd.noun.includes("shell") || cmd.noun.includes("conch")))
      ) {
        if (state.inventory.includes("conch_shell") || state.flags["2.3b_shell_taken"]) {
          if (state.flags["2.2_solved"] || !state.flags["2.2_failed"]) {
            if (state.flags["knows_name_kalessin"]) {
              if (state.flags["2.3b_conch_second_listen"]) {
                return {
                  text: [
                    "You hold the shell to your ear again. The name is there, and beneath it, the hum. You have heard everything the shell carries.",
                    "",
                    "The rest is in the cave.",
                  ],
                };
              }
              return {
                text: [
                  'You hold the shell to your ear again. ***"Kalessin."*** The name comes first, familiar now.',
                  "",
                  "But you wait past the name. You hold the shell longer. And underneath the word, you hear something else: a hum. Low. Mechanical. Steady. Someone maintaining something, keeping it running, alone in the dark.",
                  "",
                  "The hum and the beep share a rhythm. The same three-second pulse. Whoever is humming is also transmitting. The shell remembers the name — but it also remembers the sound of the person who first spoke it into the shell, who set it vibrating, who started the signal.",
                ],
                setFlag: { key: "2.3b_conch_second_listen", value: true },
              };
            }
            return {
              text: [
                "You hold the shell to your ear. The rushing resolves into a voice — distant, distorted, like hearing someone through water.",
                "",
                'It speaks a single word: ***"Kalessin."***',
                "",
                "The name settles into your mind like a weight. Like a stone dropped into still water. You won't forget it.",
                "",
                "Somewhere, a beep pulses, the same rhythm. The same three-second pulse.",
              ],
              setFlag: { key: "knows_name_kalessin", value: true },
            };
          }
          return {
            text: [
              "You hold the shell to your ear. You hear the rushing of air — or blood. Or wind through flowers. Nothing distinct.",
              "",
              "The pollen haze muffles everything. The shell is trying to speak, but the field's haze chokes the signal.",
              "",
              "The air needs to be clear. This grove is clean, but something about you, or about the field's hold on you, is still interfering.",
            ],
          };
        }
        return {
          text: ["You don't have the shell. It sits on the pedestal, waiting."],
        };
      }
      if (cmd.verb === "take" || cmd.verb === "get" || cmd.verb === "grab") {
        if (cmd.noun.includes("shell") || cmd.noun.includes("conch")) {
          return {
            text: [
              "You lift the conch shell from the pedestal. It's heavier than it looks, dense, cool, iridescent.",
              "",
              "Even in your hand, you can feel something inside it. A vibration. A waiting word.",
            ],
            addItem: "conch_shell",
            setFlag: { key: "2.3b_shell_taken", value: true },
          };
        }
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("shell") || cmd.noun.includes("conch")) {
          return {
            text: [
              "An iridescent conch shell, large as a fist. The surface shifts colors when you turn it, blue, green, violet, like oil on water.",
              "",
              "Even sitting on the pedestal, you can hear something inside it. A faint resonance. Like a voice held in amber, waiting to be released.",
              "",
              'Inscription on the pedestal: **"LISTEN. THE SHELL REMEMBERS THE SEA. BUT THE SEA IS FAR. WHAT IT REMEMBERS IS A NAME."**',
            ],
          };
        }
        if (cmd.noun.includes("pedestal") || cmd.noun.includes("stone")) {
          return {
            text: [
              "A simple stone pedestal, weathered smooth. The inscription is carved with the same precision as the well and the cliff face, the same hand, maybe. The same person maintaining this place.",
              "",
              '**"LISTEN. THE SHELL REMEMBERS THE SEA. BUT THE SEA IS FAR. WHAT IT REMEMBERS IS A NAME."**',
            ],
          };
        }
        if (
          cmd.noun.includes("dreamer") ||
          cmd.noun.includes("traveler") ||
          cmd.noun.includes("sleeper") ||
          cmd.noun.includes("figure")
        ) {
          return {
            text: [
              "The Dreamer is thin. Worn. Their clothes are the same travel-stained style as the marks on the cave walls, the same fabric, the same stitching.",
              "",
              "They are not uncomfortable. Their expression is calm — the deep, blank calm of someone who has been dreaming for so long that the dream has become the world. Poppies grow close to their body, leaning inward, as if the field is trying to reclaim the clearing.",
              "",
              "They breathe. That is all. They breathe, and they dream, and occasionally they murmur.",
            ],
          };
        }
        if (
          cmd.noun.includes("clearing") ||
          cmd.noun.includes("grove") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("earth")
        ) {
          return {
            text: [
              "The clearing is circular, precise, measured. The poppies form a wall around it but don't cross the boundary. Whatever keeps the pollen out keeps the flowers out too.",
              "",
              "The earth is packed hard. No dust. No pollen residue. The air here is the cleanest you've breathed since the Void.",
              "",
              "You can hear the beep clearly here. Unmuffled. One pulse every three seconds. It harmonizes with something in the shell.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscription") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              '**"LISTEN. THE SHELL REMEMBERS THE SEA. BUT THE SEA IS FAR. WHAT IT REMEMBERS IS A NAME."**\n\nThe words are carved with precision. Someone wanted travelers to understand: the shell holds knowledge. A name. You need to listen.',
            ],
          };
        }
      }
      return null;
    },
  },
];
