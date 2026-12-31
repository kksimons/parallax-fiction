import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH17_ROOMS: Room[] = [
  {
    id: "17.0",
    part: 5,
    chapter: 17,
    name: "The Crossroads",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const entered = state.flags["ch17_entered_room"] === true;
      let desc = "You know this place.\n\n";
      desc +=
        "A platform of pale stone. A massive iron door, ten feet tall, the color of old blood. You stood here when you fell. Before the fields, before the cave, before any of it. The door was closed. Rusted shut. No handle, no keyhole.\n\n";
      desc += "The door is open.\n\n";
      desc += "Not forced. Not broken. Just... open. The threshold is swept clean.\n\n";

      if (!entered) {
        desc += "Through the open door: a small room. A chair. A desk. A screen, dim.\n\n";
      } else {
        desc +=
          "Through the open door: the small room. The chair. The desk. The screen, still showing the bands of color, the falling. The figure sat here. You sat here.\n\n";
      }

      desc += "The inscription on the door frame:\n\n";
      desc += '> **"EVERY EXIT IS AN ENTRANCE."**\n';
      desc += '> **"EVERY ENTRANCE IS AN EXIT."**\n';
      desc += '> **"THE ONLY DOOR IS THE ONE YOU CAME THROUGH."**\n\n';
      desc +=
        "Below it, freshly legible, as if the rust that obscured these words has fallen away:\n\n";
      desc += '> **"YOU WILL RETURN."**\n';
      desc += '> **"YOU HAVE RETURNED."**\n\n';
      desc += "Below that, newer, shallower, as if scratched more recently into the iron:\n\n";
      desc += '> **"THE QUESTION KEEPS ASKING."**\n\n';

      desc +=
        'The beep is the same signal from when you fell. Thin, beneath the wind. But now you know the voice. "Are you there. Are you there. Are you there."\n\n';
      desc +=
        "In the floor, at the base of the door — carved deep, now visible through the dust and iron filings that covered it when you first stood here:\n\n";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("17.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part V  ·  Chapter 17: The Crossroads Revisited",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const entered = state.flags["ch17_entered_room"] === true;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("floor") ||
          cmd.noun.includes("mark") ||
          cmd.noun.includes("carv") ||
          cmd.noun.includes("dust") ||
          cmd.noun.includes("filing") ||
          cmd.noun.includes("base")
        ) {
          return {
            text: [
              "In the floor, carved deep, visible now through the dust and iron filings that covered it when you first stood here:",
              "",
              '> **"You\'re not the future."**',
              '> **"You\'re a footnote."**',
              "",
              "The letters are small. Cut low, near the threshold, where only someone kneeling would find them.",
              "",
              "But the dust and iron filings have been swept from the grooves. Recently. Someone cleared the grooves with a sleeve, or a bare hand, so the words could be read. The stone beside the carving is smooth — knee-smooth, the kind of smooth that takes years.",
              "",
              "No reply carved. No argument scratched beneath. Someone came here, read these words, and made sure they would last.",
              "",
              "",
            ],
            setFlag: { key: "ch17_read_footnote", value: true },
          };
        }
        if (cmd.noun.includes("door") || cmd.noun.includes("frame") || cmd.noun.includes("iron")) {
          return {
            text: [
              "The iron door stands open. The rust is gone, or rather, the rust was never the barrier. The barrier was readiness. Yours.",
              "",
              "The frame bears the inscriptions:",
              "",
              '> **"EVERY EXIT IS AN ENTRANCE. EVERY ENTRANCE IS AN EXIT. THE ONLY DOOR IS THE ONE YOU CAME THROUGH."**',
              '> **"YOU WILL RETURN. YOU HAVE RETURNED."**',
              '> **"THE QUESTION KEEPS ASKING."**',
              "",
              "You have returned.",
            ],
          };
        }
        if (
          cmd.noun.includes("beep") ||
          cmd.noun.includes("signal") ||
          cmd.noun.includes("sound") ||
          cmd.noun.includes("voice") ||
          cmd.noun.includes("pulse")
        ) {
          return {
            text: [
              '"Are you there. Are you there. Are you there."',
              "",
              "The same pulse since the Void. It sounds closer, here. Almost under your hands.",
            ],
          };
        }
        if (
          cmd.noun.includes("room") ||
          cmd.noun.includes("chair") ||
          cmd.noun.includes("desk") ||
          cmd.noun.includes("screen") ||
          cmd.noun.includes("terminal") ||
          cmd.noun.includes("keyboard") ||
          cmd.noun.includes("console") ||
          cmd.noun.includes("monitor") ||
          cmd.noun.includes("log") ||
          cmd.noun.includes("input")
        ) {
          const knowsKalessin = state.flags["knows_name_kalessin"] === true;
          const screenText: string[] = [
            "Through the open door: a small room. Spartan. A wooden chair, pushed back from a metal desk. On the desk: a screen.",
            "",
            "The screen shows the Void. Bands of color. The falling. A watcher sat here and watched people fall. Watched them land on this platform, push at this door, give up, go down into the dark.",
            "",
            "Every trap. Every reward. Every world. Planned from this room.",
            "",
            "On the screen's signal log, scrolling behind the falling colors — a single line, repeating, timestamped across every world you walked:",
            "",
            "> **Are you there.**",
            "> **Are you there.**",
            "> **Are you there.**",
            "",
            "The most recent entry pulses. Live. Blinking. Waiting for input. The cursor sits beside it, patient.",
          ];
          if (!knowsKalessin) {
            screenText.push("");
            screenText.push(
              "And on the screen's command line — half-obscured by the glow of falling colors — a single word, typed and never erased:",
            );
            screenText.push("");
            screenText.push("> **Kalessin.**");
          }
          const screenFlags: { key: string; value: boolean }[] = [
            { key: "ch17_entered_room", value: true },
          ];
          if (!knowsKalessin) screenFlags.push({ key: "knows_name_kalessin", value: true });
          return {
            text: screenText,
            setFlags: screenFlags,
          };
        }
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("writing") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("word")
        ) {
          return {
            text: [
              '> **"EVERY EXIT IS AN ENTRANCE. EVERY ENTRANCE IS AN EXIT. THE ONLY DOOR IS THE ONE YOU CAME THROUGH."**',
              '> **"YOU WILL RETURN. YOU HAVE RETURNED."**',
              '> **"THE QUESTION KEEPS ASKING."**',
              "",
              "And on the floor:",
              "",
              "> **\"You're not the future. You're a footnote.\"**",
              "",
              "When you first stood here, you couldn't read all of this. The rust obscured the lower lines. The dust hid the floor carving. You weren't ready to see them.",
              "",
              "You're ready now.",
            ],
          };
        }
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "in" || cmd.direction === "forward" || cmd.direction === "through") &&
        !entered
      ) {
        return {
          text: [
            "You step through the open door. Into the room.",
            "",
            "It's small. A chair. A desk. A screen.",
            "",
            "The screen shows the Void: bands of color, the falling. Live. A traveler is falling right now. You can see them: a tiny figure, tumbling through color, reaching for something.",
          ],
          setFlag: { key: "ch17_entered_room", value: true },
          newRoom: "17.0",
        };
      }

      if (cmd.verb === "listen") {
        const listenCount = (state.flags["ch17_listen_count"] as number) || 0;
        if (state.flags["ch17_answered_signal"] === true) {
          return {
            text: [
              "The beep is quiet. The signal still pulses, but it carries your answer now. Acknowledged. The question has been heard. Nothing left to pick up.",
            ],
          };
        }
        const nextCount = listenCount + 1;
        let listenText: string[];
        if (listenCount === 0) {
          listenText = [
            'The beep. Thin, beneath the wind. But now you recognize it — that voice. "Are you there. Are you there. Are you there."',
          ];
        } else if (listenCount === 1) {
          listenText = [
            "\"Are you there.\" The same pulse. The same rhythm. It hasn't changed since the Void. It's been asking the whole time. Twenty worlds. Every chapter. The same question.",
          ];
        } else if (listenCount === 2) {
          listenText = [
            "\"Are you there.\" The signal hasn't stopped. Not once. Not since the Void. It sounds like it's waiting for someone to pick up. To answer. The screen in the watcher's room is still blinking.",
          ];
        } else {
          listenText = [
            '"Are you there." It will keep asking. The cursor blinks beside it. The keyboard is warm.',
          ];
        }
        return {
          text: listenText,
          setFlag: { key: "ch17_listen_count", value: nextCount },
        };
      }

      const raw = cmd.raw.toLowerCase();
      const answeredSignal = state.flags["ch17_answered_signal"] === true;
      if (!answeredSignal && raw.includes("are you there")) {
        return {
          text: [
            "You type the words into the terminal.",
            "",
            "The terminal doesn't echo them. It receives them.",
            "",
            "The cursor stops blinking. For one held breath, the room is silent.",
            "",
            "The signal log updates. The newest entry, timestamped NOW:",
            "> Are you there.",
            "The oldest entry:",
            "> Are you there.",
            "",
            "Same words. Same terminal. Same hands.",
          ],
          setFlags: [
            { key: "ch17_answered_signal", value: true },
            { key: "ch17_sent_signal", value: true },
          ],
          audioCue: "chime",
        };
      }

      if (
        !answeredSignal &&
        (cmd.verb === "say" ||
          cmd.verb === "talk" ||
          cmd.verb === "yell" ||
          cmd.verb === "shout") &&
        (/\bhere\b/i.test(raw) ||
          /\byes\b/i.test(raw) ||
          raw.includes("i am") ||
          raw.includes("i'm") ||
          raw.includes("always"))
      ) {
        const attempts = (state.flags["ch17_terminal_attempts"] as number) || 0;
        const nextAttempt = attempts + 1;
        let attemptText: string[];
        if (attempts === 0) {
          attemptText = [
            "You speak into the wind. The word falls flat. The signal keeps asking.",
            "",
            '"Are you there." Unchanged.',
            "",
            "The terminal echoes your voice back — flat, meaningless. You can't answer a question that isn't waiting for an answer.",
          ];
        } else if (attempts === 1) {
          attemptText = [
            "Again. The wind takes the word. The signal persists.",
            "",
            '"Are you there." The inscription on the door frame catches the light: THE QUESTION KEEPS ASKING.',
            "",
            "It doesn't echo. It receives.",
          ];
        } else {
          attemptText = [
            "The question keeps asking. You keep answering. Neither of you moves.",
            "",
            "The cursor blinks beside the question. The keyboard is warm.",
          ];
        }
        return {
          text: attemptText,
          setFlag: { key: "ch17_terminal_attempts", value: nextAttempt },
        };
      }

      if (/\bsit\b/i.test(cmd.raw)) {
        if (!entered) {
          return {
            text: [
              "The chair sits beyond the open door, inside the small room. Step inside to sit.",
            ],
          };
        }
        return {
          text: [
            "You settle into the chair. The cushion is worn smooth — shaped by someone who sat here a long time. Your weight fits the groove.",
            "",
            "From here the terminal fills your view: the screen glowing with the Void, bands of color, the falling. The signal log scrolls. The cursor blinks beside 'Are you there.'",
            "",
            "The keyboard rests warm under your hands.",
          ],
          setFlag: { key: "ch17_sat_in_chair", value: true },
        };
      }

      if (
        (cmd.verb === "use" || cmd.verb === "touch") &&
        (cmd.noun.includes("chair") || cmd.noun.includes("seat"))
      ) {
        const chairText: string[] = [
          "You sit in the figure's chair.",
          "",
          "The screen shows the Void. Live. A traveler is falling right now — a tiny figure tumbling through bands of color, reaching for something.",
          "",
          "And from here — the falling traveler looks like you.",
          "",
          "The screen flickers. For a frame, the falling figure turns its face toward the camera. Toward the chair. Toward whoever sits in it.",
          "",
          "Your face.",
          "",
          'From the chair, the screen\'s signal log is at eye level. The blinking cursor beside "Are you there." — you can see it clearly now. The terminal accepts input. The keyboard is warm.',
          "",
          "Someone sat here a long time.",
        ];
        if (state.inventory.includes("flashlight")) {
          chairText.push("");
          chairText.push(
            "The flashlight is still in your hand. The one you found in the Void, already in your grip when you woke up falling. The rubber worn smooth. Smooth to the shape of YOUR palm. No one left it in your hand. You were holding it when you sat down here. You've been holding it the whole time.",
          );
        }
        chairText.push("");
        chairText.push(
          "You stand. The chair is warm. Someone sat here recently. Someone always sits here.",
        );
        return {
          text: chairText,
          setFlag: { key: "ch17_sat_in_chair", value: true },
        };
      }

      if (
        (cmd.verb === "use" || cmd.verb === "touch") &&
        (cmd.noun.includes("screen") ||
          cmd.noun.includes("terminal") ||
          cmd.noun.includes("keyboard") ||
          cmd.noun.includes("console") ||
          cmd.noun.includes("input"))
      ) {
        if (!answeredSignal) {
          return {
            text: [
              "The terminal hums. The cursor blinks beside 'Are you there.'",
              "",
              "The keyboard is warm. The system accepts input. But everything you type echoes back, unchanged. The signal doesn't respond to answers. It keeps asking.",
              "",
              "The inscription on the door frame: THE QUESTION KEEPS ASKING.",
            ],
          };
        }
        return {
          text: [
            'The terminal hums softly. The cursor no longer blinks beside "Are you there." — it sits beside your answer now.',
            "",
            "The system is quiet. Acknowledged. The reply has been given. There is nothing more to type here.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "down" || cmd.direction === "south" || cmd.direction === "passage")
      ) {
        return {
          text: [
            "The passage slopes downward. The same passage you took when you first fell — down into the dark, toward the locked door that was no longer locked, toward the Mirror Pool.",
            "",
            "You walk it again. The dark is the same dark. The stone knows your weight.",
            "",
            "The scratches on the passage walls. You read them when you first fell. 'He came through here before me. The stones remember his weight.' The stones remember your weight. You came through here before yourself.",
          ],
          newRoom: "17.1",
        };
      }

      return null;
    },
  },
  {
    id: "17.1",
    part: 5,
    chapter: 17,
    name: "The Mirror Pool",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const smiled = state.flags["ch17_smiled"] === true;
      let desc = "The Mirror Pool.\n\n";
      desc +=
        "Nearly dry. The water that was dark and deep when you first fell is now a shallow pool — an inch of water in a stone basin. The parallax has closed enough that the world is draining. The reflection layer is thinning.\n\n";
      desc +=
        "The water is nearly gone. And beside the pool, where the Keeper once sat: nothing. No figure. No water-shape. But the stone where they sat is warm. Dry, but warm. Someone was here. Recently. They kept their word.\n\n";
      desc += "In the shallow water: your reflection.\n\n";

      if (!smiled) {
        desc += "Not the figure's face. Not three-quarters turned. Not fading at the edges.\n\n";
        desc += "Yours. Looking back.\n\n";
        desc +=
          "The reflection waits. It seems to be listening — as if the right word, or the right stillness, might reach it.";
      } else {
        desc += "Your reflection looks back at you. Same face. Same smile.\n\n";
        desc += "North: a room. Stone walls. A wooden door. The last door before the end.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const smiled = state.flags["ch17_smiled"] === true;
      const answeredSignal = state.flags["ch17_answered_signal"] === true;
      const blurredReflection = [
        "The face is there. But it's blurred. Indistinct. The water carries too much interference — a signal still calling, unanswered, rippling the surface. The beep is still asking. 'Are you there.' The reflection can't settle while the question hangs open.",
        "",
        "Answer the signal — here or at the terminal above — and the water will settle.",
      ];

      const rawLower = cmd.raw.toLowerCase();
      if (
        !answeredSignal &&
        cmd.verb === "talk" &&
        (/\bhere\b/i.test(rawLower) ||
          /\byes\b/i.test(rawLower) ||
          rawLower.includes("i am") ||
          rawLower.includes("i'm") ||
          rawLower.includes("always"))
      ) {
        return {
          text: [
            "You speak into the shallow water. The word carries — not through air but through the signal itself, through the beep that has been asking since the Void.",
            "",
            "The beep stops.",
            "",
            "Not fades. Not dims. Stops. Mid-pulse.",
            "",
            "Then the signal resumes. But it has changed. Not asking. Acknowledged.",
            "",
            '"Are you there."',
            "",
            "You are.",
            "",
            "The water settles. The interference fades. The reflection sharpens.",
          ],
          setFlag: { key: "ch17_answered_signal", value: true },
          audioCue: "chime",
        };
      }

      const trueNames = ["kalessin", "estar", "verreth", "hadir", "karak"];
      const saidTrueName =
        !smiled &&
        (cmd.verb === "talk" || cmd.verb === "say" || cmd.verb === "use") &&
        trueNames.some((name) => cmd.raw.includes(name));

      if (saidTrueName) {
        if (!answeredSignal) {
          return { text: blurredReflection };
        }
        return {
          text: [
            `You speak the word. It falls into the shallow water and the ripples don't break — they carry it, outward, until the reflection catches it.`,
            "",
            "The reflection's lips move. The same word. Your voice. The same voice.",
            "",
            "The true names were never gifts from the wizards. They were yours. You carried them into the cave and left them there, split into four pieces, one for each passage. You went down all of them. You don't remember coming back.",
            "",
            "But you're back.",
            "",
            "The reflection smiles.",
            "",
            "Not because you told it to. Because it's you. And you're smiling.",
          ],
          setFlag: { key: "ch17_smiled", value: true },
          audioCue: "chime",
        };
      }

      if (!smiled && /\bsit\b/i.test(cmd.raw)) {
        if (!answeredSignal) {
          return {
            text: [
              "You lower yourself to the warm stone beside the pool. Body-warm — as if someone just stood up. The water is a thin film, hardly moving.",
              "",
              "The reflection opposite you is blurred — still rippling with the unanswered signal. You can sit, but the water can't settle while the question hangs open.",
              "",
              "The silence has a quality to it. Expectant.",
            ],
          };
        }
        const poolWait = (state.flags["ch17_pool_wait"] as number) || 0;
        if (poolWait < 1) {
          return {
            text: [
              "You lower yourself to the stone beside the pool — the stone where the Keeper once sat. It is warm. Not sun-warm. Body-warm, as if someone just stood up.",
              "",
              "You stay. The wind moves over the shallow water. The reflection settles opposite you, mirroring your stillness.",
              "",
              "Something shifts in its expression — not a smile yet, but the tension leaving a face that has been running for twenty worlds.",
              "",
              "It's still waiting.",
            ],
            setFlag: { key: "ch17_pool_wait", value: 1 },
          };
        }
        return {
          text: [
            "You sit beside the pool and stay.",
            "",
            "The water goes glass-smooth. The wind dies. The pool and the face inside it go still at the same instant — as if both of you exhaled.",
            "",
            "The reflection smiles.",
            "",
            "Not because you told it to. Because it's you. And you're smiling. You didn't notice until the water showed you.",
          ],
          setFlag: { key: "ch17_smiled", value: true },
          audioCue: "chime",
        };
      }

      if (!smiled && answeredSignal && cmd.verb === "wait") {
        const poolWait = (state.flags["ch17_pool_wait"] as number) || 0;
        if (poolWait < 1) {
          return {
            text: [
              "You stop.",
              "",
              "You stand at the edge of the shallow water and you don't move. The wind moves. The water doesn't. You don't.",
              "",
              "The reflection watches you stop. Something shifts in its expression — not a smile yet, but the tension leaving a face that has been running for twenty worlds.",
              "",
              "It's still waiting.",
            ],
            setFlag: { key: "ch17_pool_wait", value: 1 },
          };
        }
        return {
          text: [
            "You stay.",
            "",
            "The pool settles. The wind dies. The face across from you goes still — and goes on being still, waiting for yours to match it.",
            "",
            "The reflection smiles.",
            "",
            "Not because you told it to. Because it's you. And you're smiling. You didn't notice until the water showed you.",
          ],
          setFlag: { key: "ch17_smiled", value: true },
          audioCue: "chime",
        };
      }

      if (
        !smiled &&
        (cmd.verb === "examine" || cmd.verb === "look") &&
        cmd.noun &&
        (cmd.noun.includes("reflection") ||
          cmd.noun.includes("pool") ||
          cmd.noun.includes("water") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("face") ||
          cmd.noun.includes("self"))
      ) {
        if (!answeredSignal) {
          return { text: blurredReflection };
        }
        return {
          text: [
            "You look at your reflection in the shallow water.",
            "",
            "Your face. Same eyes. Same scars. The parallax has closed enough.",
            "",
            "But the reflection is still. It's not performing. It's waiting.",
            "",
            "The reflection is patient. It has been patient for twenty-one worlds.",
          ],
        };
      }

      if (cmd.verb === "listen") {
        if (!answeredSignal) {
          return {
            text: [
              "Water. A thin film of it, barely moving in the stone basin. Beneath it: a low, distant hum — the beep, still traveling, still unanswered.",
              "",
              "The silence here has a quality to it. Expectant. Waiting for something to change.",
            ],
          };
        }
        return { text: ['The beep is clear here. "Are you there." You are.'] };
      }

      if (!smiled && cmd.verb === "go" && (cmd.direction === "up" || cmd.direction === "back")) {
        return {
          text: [
            "You climb back up the passage. Toward the Crossroads. Toward the beep that is still asking.",
          ],
          newRoom: "17.0",
        };
      }

      if (
        smiled &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        const departureText: string[] = [
          "You step away from the Mirror Pool. The reflection fades behind you — you, looking at you, looking at you.",
          "",
        ];
        if (state.flags["ch17_sent_signal"] === true) {
          departureText.push(
            "The signal still loops somewhere behind you — and ahead of you. You sent it. You answered it. Same voice, same question, both ends yours.",
          );
          departureText.push("");
        }
        departureText.push("Ahead: a room. Stone walls. A wooden door with no visible lock.");
        departureText.push("");
        departureText.push("The last door before the end.");
        return {
          text: departureText,
          newRoom: "18.0",
        };
      }

      return null;
    },
  },
];
