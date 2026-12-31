import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH19_ROOMS: Room[] = [
  {
    id: "19.0",
    part: 5,
    chapter: 19,
    name: "The White Plane",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const turned = state.flags["ch19_turned"] === true;
      const heardSecond = state.flags["ch19_heard_second"] === true;
      const doorResolved = state.flags["ch19_door_resolved"] === true;

      if (doorResolved) {
        let d =
          "The white has resolved. Where the external tone waits — ahead, real, fixed — a shape stands solid in the nothing.\n\n";
        d += "A door. Simple. Wooden. Amber light spills from the crack at its base.\n\n";
        d +=
          "The beep — your beep — pulses steady. It doesn't need to pull you anymore. You know where you're going.";
        return d;
      }

      if (heardSecond) {
        let d =
          "Two tones. Yours — the beep that has been with you since the first room, steady, internal, always. And another — thinner, fainter, drifting when you turn. That one is out there. That one has a somewhere.\n\n";
        d +=
          "The white is thinner in its direction. But the door — if there is one — hasn't arrived yet. The two tones haven't met. They're near each other. Not touching.\n\n";
        d +=
          "The vibration under your feet has changed. It's not random anymore. It has a rhythm. Three seconds. The same rhythm as your beep.";
        return d;
      }

      if (turned) {
        let d =
          "White. But different now. The beep is still here — still pulsing — but you understand what it is. Yours. The carrier tone of your own presence in this place. It doesn't come from ahead because it doesn't come from anywhere. It comes from in here.\n\n";
        d +=
          "The white feels less empty. Less like a void and more like a canvas. As if it's been waiting for you to stop chasing the beep and start listening for what else is here.";
        return d;
      }

      let desc = "White.\n\n";
      desc +=
        "Not a room. Not a world. Not a landscape. White. Featureless. Infinite. No horizon. No sky. No ground, or the ground IS the sky, or there is no difference. The space between dream and morning.\n\n";
      desc +=
        "Nothing here. No walls. No doors. Just white, stretching in every direction, forever.\n\n";
      desc += "The beep is here. One pulse every three seconds. From ahead.\n\n";
      desc +=
        "And under your feet — so faint you might be imagining it — a low vibration. A thrum. As if the white were a membrane stretched over something, and that something were pressing up from beneath in time with the beep.\n\n";
      desc += "You could walk toward the beep. You could examine the white. You could listen.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("19.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part V  ·  Chapter 19: The White Plane",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const turned = state.flags["ch19_turned"] === true;
      const heardSecond = state.flags["ch19_heard_second"] === true;
      const doorResolved = state.flags["ch19_door_resolved"] === true;
      const drumskinFelt = state.flags["ch19_drumskin_felt"] === true;
      const reflected = state.flags["ch19_reflected"] === true;
      const walkAttempts = (state.flags["ch19_walk_attempts"] as number) ?? 0;
      const listenCount = (state.flags["ch19_listen_count"] as number) ?? 0;

      // GO BACK — the path doesn't survive being walked away from.
      if (cmd.verb === "go" && cmd.direction === "back") {
        return {
          text: [
            "You turn around. There is nothing behind you. No footprints, no fading lines, only white, as blank as the white ahead. You have left no trail because, in this place, you have not truly moved.",
            "",
            "You turn forward again. The beep is still here. Always here.",
          ],
        };
      }

      // GO FORWARD — the core failure path. Walking toward the beep never works.
      if (cmd.verb === "go" && !doorResolved) {
        if (heardSecond) {
          return {
            text: [
              "You walk toward the thin tone. It drifts away — not retreating, but repositioning. It has a direction, not a distance.",
              "",
              "The beep doesn't change. The white doesn't respond.",
            ],
          };
        }
        if (turned) {
          return {
            text: [
              "You walk. The beep moves with you — because it's you.",
              "",
              "The white gives nothing back.",
            ],
          };
        }
        const newAttempts = walkAttempts + 1;
        if (newAttempts === 1) {
          return {
            text: [
              "You walk toward the beep. The white doesn't change — no features approach, nothing recedes. The beep stays exactly where it was. You walk and walk and it's like running on a wheel. The distance doesn't close.",
              "",
              "The beep is still ahead of you.",
            ],
            setFlag: { key: "ch19_walk_attempts", value: newAttempts },
          };
        }
        if (newAttempts === 2) {
          return {
            text: [
              "You walk again. Different direction — same result. The beep doesn't get louder, doesn't get quieter. You can't walk to it.",
              "",
              "This isn't a distance you can cross on your feet.",
            ],
            setFlag: { key: "ch19_walk_attempts", value: newAttempts },
          };
        }
        return {
          text: [
            "Walking. Still walking. White before, white after, beep unchanged.",
            "",
            'The beep is still ahead. Whatever "ahead" means, when you haven\'t actually checked.',
          ],
          setFlag: { key: "ch19_walk_attempts", value: newAttempts },
        };
      }

      // GO FORWARD after door resolved — transition to 19.1
      if (cmd.verb === "go" && doorResolved) {
        return {
          text: [
            "You walk toward the door — toward the tone that isn't yours. The white gives way.",
            "",
            "The lines in the floor converge. The vibration gathers ahead. The door grows solid, real, present. Not appearing — arriving.",
            "",
            "Amber light spills from the crack at its base.",
          ],
          newRoom: "19.1",
        };
      }

      // LISTEN — escalating hints before TURN, second-tone reveal after.
      if (cmd.verb === "listen") {
        if (doorResolved) {
          return {
            text: [
              "Two tones. Yours — steady, internal, the pulse you've carried since the first room. And the other — ahead, where the door waits. The external tone sounds like breathing. Like someone on the other side of a wall.",
            ],
          };
        }
        if (heardSecond) {
          if (drumskinFelt) {
            return {
              text: [
                "You listen through the drumskin — through the floor, through the membrane. The two tones split apart like a prism splitting light.",
                "",
                "Yours: internal, carrier-wave, the pulse that has been you since the first room. It doesn't come from anywhere. It IS you.",
                "",
                "Theirs: external, thinner, carrying information. Not a pulse — a pattern. Three knocks, pause, three knocks. The rhythm of someone on the other side of a wall, tapping, waiting, patient.",
                "",
                "The two tones share a tempo but not a shape. Yours is round. Theirs is sharp.",
              ],
            };
          }
          return {
            text: [
              "Two tones. The first — yours — locked where you are. It has been you since the beginning. The second, thinner, drifting when you turn. That one is out there. That one has a somewhere you are not.",
              "",
              "The sound comes from everywhere — but strongest through the floor, through the skin of this place, where the vibration has settled into a rhythm you almost recognize.",
            ],
          };
        }
        if (turned) {
          return {
            text: [
              "You listen. And you hear it — under your own pulse, under the beep that is you — a second tone. Thinner. Fainter.",
              "",
              "And this one is different. It drifts. When you shift your weight, it moves — left, behind, gone around your shoulder. It has a position. It is somewhere you are not.",
              "",
              "The beep was never alone out here. But the other signal — the real one, the external one — was hidden beneath the sound of yourself.",
            ],
            setFlags: [
              { key: "ch19_heard_second", value: true },
              { key: "ch19_listen_count", value: listenCount + 1 },
            ],
          };
        }
        const newCount = listenCount + 1;
        if (newCount === 1) {
          return {
            text: [
              "The beep. One pulse every three seconds. Steady. Ahead. The same pulse that found you in the first dark room, that led you through fog and static and silence. Twenty rooms of signal. Still going.",
              "",
              "It sounds like it's ahead of you.",
            ],
            setFlag: { key: "ch19_listen_count", value: newCount },
          };
        }
        if (newCount === 2) {
          return {
            text: [
              "The beep. Still ahead. Still steady.",
              "",
              "The beep sounds the same from every direction.",
            ],
            setFlag: { key: "ch19_listen_count", value: newCount },
          };
        }
        return {
          text: [
            "The beep. It sounds the same from every angle. The same volume, the same pulse, the same direction. As if it's not ahead of you at all.",
            "",
            "As if it's in here.",
          ],
          setFlag: { key: "ch19_listen_count", value: newCount },
        };
      }

      // TURN — the core verb. The puzzle's heart.
      if (cmd.verb === "turn") {
        if (doorResolved) {
          return {
            text: [
              "You face the door. The external tone is steady ahead. You're already facing the right way.",
            ],
          };
        }
        if (heardSecond) {
          if (drumskinFelt) {
            return {
              text: [
                "You turn toward the external tone. The lines in the floor sharpen — converging, almost reaching a point.",
                "",
                "Almost. The signals haven't synced. You can feel the other side knocking through the floor, through your palm, matching your beat. But they're waiting.",
                "",
                "They knocked first. They've been knocking. Now they're waiting for an answer.",
              ],
            };
          }
          return {
            text: [
              "You turn to face the drifting tone — the external one, the one that isn't you.",
              "",
              "The white thins in its direction. Faint lines surface in the floor, pale on pale, converging toward the tone. But they fade before they reach a point. The door isn't here yet.",
              "",
              "The two tones are near each other but haven't touched. Your signal and theirs — close, not connected. Something has to bring them together.",
              "",
              "The vibration under your feet pulses. Three seconds. Same as the beep. As if the floor itself were trying to tell you something.",
            ],
          };
        }
        if (turned) {
          return {
            text: [
              "You turn again. Your own pulse — the beep — stays with you. Locked. It goes where you go.",
              "",
              "But under it, so faint you almost miss it: a second tone. Thinner. And this one moves when you turn. Left. Behind. Gone around your shoulder.",
              "",
              "It has a position. Listen for it.",
            ],
          };
        }
        // FIRST TURN — the revelation.
        return {
          text: [
            "You turn.",
            "",
            "The white doesn't care. The beep is ahead of you.",
            "",
            "You turn again. Still ahead.",
            "",
            "You turn all the way around — a full rotation — and the beep does not move.",
            "",
            "It does not fall behind you. It does not swing left or right. Wherever you face, it faces with you. The same volume. The same pulse. The same distance.",
            "",
            "The beep is not ahead of you.",
            "",
            "The beep is you.",
            "",
            "Listen for it.",
          ],
          setFlag: { key: "ch19_turned", value: true },
        };
      }

      // WAIT — hints toward action, not passivity.
      if (cmd.verb === "wait") {
        if (doorResolved) {
          return {
            text: [
              "You stand still. The door waits with you. Patient. The amber light doesn't flicker.",
              "",
              "You could step through.",
            ],
          };
        }
        if (heardSecond) {
          return {
            text: [
              "You wait. Two pulses — yours, and the other. The other sounds like it has been waiting longer than you have.",
              "",
              "You could face it. Turn toward it.",
            ],
          };
        }
        if (turned) {
          return {
            text: [
              "You wait. Your pulse — the beep — waits with you. But there is something else here. Under your signal. Another sound.",
              "",
              "Listen for it.",
            ],
          };
        }
        return {
          text: [
            "You stop. The beep pulses on. Unhurried. It was here before you arrived. It will be here after.",
            "",
            "It sounds the same from every direction.",
          ],
        };
      }

      // INVENTORY — optional discovery. Items became verbs.
      if (cmd.verb === "inventory") {
        const seenBefore = state.flags["ch19_inv_seen"] === true;
        if (seenBefore) {
          return {
            text: [
              "SEE · GIVE · PASS · REFLECT · SHINE · HEAR · DROP · KNOW · CUT · BREAK · CONNECT · DREAM · CRACK · LISTEN · REVEAL · BEGIN · WRITE · PLANT · STAY",
              "",
              "The verbs you became.",
            ],
          };
        }
        return {
          text: [
            "You carry: nothing.",
            "",
            "You gave it all away. Every object, every tool, every thing your hands could hold.",
            "",
            "---",
            "",
            "Wait.",
            "",
            "SEE · GIVE · PASS · REFLECT · SHINE · HEAR · DROP · KNOW · CUT · BREAK · CONNECT · DREAM · CRACK · LISTEN · REVEAL · BEGIN · WRITE · PLANT · STAY",
            "",
            "The things you dropped became words. The words stayed.",
            "",
            "You are the inventory now.",
          ],
          setFlag: { key: "ch19_inv_seen", value: true },
        };
      }

      // REFLECT — optional bonus discovery. Inverts your signal; the white becomes a mirror.
      if (turned && cmd.raw.includes("reflect")) {
        if (doorResolved) {
          if (reflected) {
            return {
              text: [
                "You reflect again. But the door is the real mirror now — two faces behind it, nearly aligned. The white has done its work.",
                "",
                "You stop reflecting.",
              ],
            };
          }
          return {
            text: [
              "You speak the word REFLECT — even now, with the door open.",
              "",
              "The white gives back what it received. Two faces: yours, and the one behind the door. Closer than before. The gap between them nearly closed — a parallax almost resolved.",
              "",
              "A bonus. The connection is already made. You stop reflecting.",
            ],
            setFlag: { key: "ch19_reflected", value: true },
          };
        }
        if (reflected) {
          return {
            text: [
              "The white holds the reflection. Two faces. Both yours. The second one blinks when you don't.",
              "",
              "You stop reflecting. The surface goes blank.",
            ],
          };
        }
        return {
          text: [
            "You speak the word REFLECT.",
            "",
            "Something shifts. Your beep — the pulse that is you — inverts.",
            "",
            "The surface acquires depth. Reflectivity. Like a screen becoming a mirror.",
            "",
            "And in the reflection: two faces. Yours — and another's. Offset. Blinking at different times.",
            "",
            "You stop reflecting. The surface goes blank. But you saw it.",
          ],
          setFlag: { key: "ch19_reflected", value: true },
        };
      }

      // TALK / SAY — the white takes everything except the true signal.
      if (cmd.verb === "talk") {
        if (drumskinFelt && !doorResolved) {
          return {
            text: [
              "You open your mouth to answer — but the knock didn't come in words.",
            ],
          };
        }
        return {
          text: [
            "You open your mouth. You speak. The white takes it. Not echoes — takes it. No reflection. No return.",
            "",
            "Only the beep returns. Only your own signal, the one you carry inside you, comes back.",
          ],
        };
      }

      // BATHE — the white as medium.
      if (cmd.verb === "bathe") {
        return {
          text: [
            "You are already immersed. The white is not water — it is not something you enter. It is something you are in. Something you are becoming.",
          ],
        };
      }

      // TAKE — nothing to hold.
      if (cmd.verb === "take") {
        return {
          text: [
            "There is nothing here to take. The white gives nothing. You already gave everything away.",
          ],
        };
      }

      // EXAMINE / LOOK — phase-gated descriptions.
      if (cmd.verb === "examine" || cmd.verb === "look") {
        const noun = cmd.noun || "";

        // WHITE / CANVAS / VOID
        if (
          noun.includes("white") ||
          noun.includes("canvas") ||
          noun.includes("void") ||
          noun.includes("nothing") ||
          noun.includes("space") ||
          noun.includes("empt")
        ) {
          if (doorResolved) {
            return {
              text: [
                "The white has become background. The door is the only real thing in it. The canvas finally has its subject.",
              ],
            };
          }
          if (heardSecond) {
            return {
              text: [
                "The white thins in one direction and thickens in another. It is no longer infinite — it has a gradient, a slope, a somewhere. Toward the external tone, it densifies.",
              ],
            };
          }
          if (turned) {
            return {
              text: [
                "Less like a void and more like a canvas. Not blank — waiting. The way a page waits for ink, a screen waits for a cursor, a drum waits for a hand.",
              ],
            };
          }
          return {
            text: [
              "White. You stare into it and it stares back with nothing. No depth, no distance, no detail. Or — so faint you might be imagining it — the barest texture. The ghost of a grain. As if the white were a surface, not a space.",
            ],
          };
        }

        // GROUND / LINES / FLOOR
        if (
          noun.includes("ground") ||
          noun.includes("floor") ||
          noun.includes("line") ||
          noun.includes("seam") ||
          noun.includes("path") ||
          noun.includes("vein") ||
          noun.includes("track")
        ) {
          if (doorResolved) {
            return {
              text: [
                "The lines converge to the door ahead. Every seam in the white drawn together like lines of perspective in a painting. You made them surface by turning — by facing the right direction.",
              ],
            };
          }
          if (heardSecond) {
            return {
              text: [
                "Faint lines in the white floor, converging toward the external tone. Straight, pale, pointing. They weren't here when you arrived. They surfaced when you stopped chasing yourself and started listening for what else was here.",
              ],
            };
          }
          if (turned) {
            return {
              text: [
                "The floor is white. But not blank — not anymore. The faintest lines, pale on pale, like veins just beneath skin. They don't run ahead. They run everywhere. Waiting for a direction to mean something.",
              ],
            };
          }
          return {
            text: [
              "You look down. For a moment, nothing — only the white. Then your eyes adjust, and you see them: faint lines. Pale on pale. The ghost of a path, or the seams where the white was joined. So subtle you might have walked a hundred steps without noticing.",
              "",
              "They run ahead of you. Forward. As if something ahead were pulling them taut.",
            ],
          };
        }

        // AHEAD / DISTANCE / HORIZON
        if (
          noun.includes("horizon") ||
          noun.includes("ahead") ||
          noun.includes("distan") ||
          noun.includes("far") ||
          noun.includes("vanish") ||
          noun.includes("point")
        ) {
          if (doorResolved) {
            return {
              text: [
                "Ahead: the door. Solid. Real. Amber light from its base. The external tone pulses behind it.",
                "",
                "You're already facing the right way.",
              ],
            };
          }
          if (heardSecond) {
            return {
              text: [
                "Ahead — in the direction of the external tone — the white is denser. A shape is gathering there. Almost solid. Almost a door.",
              ],
            };
          }
          if (turned) {
            return {
              text: [
                "The white stretches in every direction. No horizon. No feature. But the density is different now — thinner in one direction, thicker in another. The external signal pulls at the fabric of the space.",
              ],
            };
          }
          return {
            text: [
              "You look ahead for a horizon. There is none. White meets white, edgeless, infinite. No seam between ground and sky.",
              "",
              "And yet. Straight ahead, the white is... weighted. As if something far ahead were pressing back against the light.",
            ],
          };
        }

        // SELF / BODY / FEET / HANDS
        if (
          noun.includes("feet") ||
          noun.includes("foot") ||
          noun.includes("self") ||
          noun.includes("hand") ||
          noun.includes("body") ||
          noun.includes("me") ||
          noun.includes("you")
        ) {
          return {
            text: [
              "You look at yourself. You are here. You are solid — the one solid thing in the white. Your feet rest on the floor. The vibration comes up through your soles.",
            ],
          };
        }

        // BEEP / SIGNAL / SOUND
        if (
          noun.includes("beep") ||
          noun.includes("signal") ||
          noun.includes("sound") ||
          noun.includes("pulse") ||
          noun.includes("tone") ||
          noun.includes("voice")
        ) {
          if (turned) {
            return {
              text: [
                "The beep. Your beep. The pulse you've been hearing since the first room. It was never out there. It was always in here. Your own carrier tone, broadcast into the white, received as direction.",
                "",
                "And now, beneath it — if you listen — something else. Something that isn't you.",
              ],
            };
          }
          return {
            text: [
              "The beep. Steady. Ahead. The same pulse since the first room. Nineteen chapters of signal.",
              "",
              "It sounds like it's ahead of you. But you haven't checked.",
            ],
          };
        }

        // VIBRATION / THRUM / DRUMSKIN
        if (
          noun.includes("vibrat") ||
          noun.includes("thrum") ||
          noun.includes("drum") ||
          noun.includes("membrane") ||
          noun.includes("skin")
        ) {
          if (heardSecond) {
            return {
              text: [
                "The vibration has left the floor. It hangs in the air now — a current, a pull, a direction. It points toward the external tone like a compass needle.",
              ],
            };
          }
          return {
            text: [
              "The thrum comes up through the floor. Faint, steady, synced to the beep. As if something beneath the white were breathing — or waiting — or knocking.",
            ],
          };
        }

        // GENERAL EXAMINE
        if (turned && !heardSecond) {
          return {
            text: [
              "White. But alive now — textured with potential. Your own pulse fills it. And underneath, so faint: another sound. Another signal.",
              "",
              "Listen for it.",
            ],
          };
        }
        if (heardSecond && !doorResolved) {
          return {
            text: [
              "Two tones in the white. Yours and the other. The other has a direction — a somewhere you could face, could walk toward.",
              "",
              "Turn toward it.",
            ],
          };
        }
        return {
          text: [
            "White. Infinite. Featureless. No world. No landscape. No puzzle.",
            "",
            "But the white is not, on closer inspection, entirely blank. Look down, and the faintest lines are there. Listen, and the lowest vibration is there.",
            "",
            "The white is not empty. It is waiting.",
          ],
        };
      }

      // USE / FEEL the vibration — the white is a drumskin.
      if (
        cmd.verb === "use" &&
        (cmd.noun.includes("vibrat") ||
          cmd.noun.includes("thrum") ||
          cmd.noun.includes("pulse") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("drum") ||
          cmd.noun.includes("skin") ||
          cmd.noun.includes("membrane"))
      ) {
        if (doorResolved) {
          return {
            text: [
              "The thrum has stopped. The drum has opened. Whatever was beating from the other side is here now — behind the door, or in your chest, and there is no longer a difference.",
            ],
          };
        }
        if (heardSecond) {
          return {
            text: [
              "You press your palm to the white floor.",
              "",
              "The vibration travels up your arm. You know this rhythm now. Three seconds. The same interval as your beep.",
              "",
              "But it's not your pulse coming back. It's coming from the other side. Someone is knocking. Three-second intervals. Trying to match your beat.",
              "",
              "They've been knocking since before you arrived. Since before you turned.",
              "",
              "The membrane between you and the other side is thin. It vibrates with both signals.",
            ],
            setFlag: { key: "ch19_drumskin_felt", value: true },
          };
        }
        return {
          text: [
            "You press your palm flat to the white floor.",
            "",
            "The thrum travels up your arm, syncing with your pulse. The vibration adjusts to match your heartbeat, then your heartbeat adjusts to match the vibration, and for a moment you cannot tell which is leading.",
            "",
            "The white itself is the skin of a drum, and something is striking it from the other side.",
          ],
        };
      }

      // KNOCK / RAP / TAP — call and response. Answer the knocking from the other side.
      if (cmd.raw.includes("knock") || cmd.raw.includes("rap") || cmd.raw.includes("tap")) {
        if (doorResolved) {
          return {
            text: [
              "You knock anyway. Three soft raps. But the connection is already open — the door ahead, the warmth seeping through its base, the two tones finally in sync.",
              "",
              "No need to knock. They heard you. They answered. The door is here.",
            ],
          };
        }
        if (drumskinFelt) {
          const knockCount = (state.flags["ch19_knock_count"] as number) ?? 0;
          if (knockCount === 0) {
            return {
              text: [
                "You knock. Knuckles to the white floor.",
                "",
                "The surface gives — not stone, not wood, something taut. The sound is flat, absorbed. But beneath your hand: a tremor.",
                "",
                "Three knocks. Three seconds apart.",
                "",
                "A pause. Three seconds.",
                "",
                "Then — from under your palm, from the other side — three knocks back. The floor lifts against your hand with each one. Faint. A fraction late. Finding your rhythm.",
                "",
                "The membrane hums with both signals.",
                "",
                "The floor's answering tremor lingers. Waiting.",
              ],
              setFlag: { key: "ch19_knock_count", value: 1 },
            };
          }
          if (knockCount === 1) {
            return {
              text: [
                "You knock again. Three times. The floor answers faster now — the gap between your knock and theirs narrows to almost nothing.",
                "",
                "You can feel them on the other side. Not their shape — their timing. The way their knock leans into yours, trying to arrive at the same instant.",
                "",
                "The membrane hums. Thinner.",
                "",
                "The gap is still narrowing. Almost.",
              ],
              setFlag: { key: "ch19_knock_count", value: 2 },
            };
          }
          return {
            text: [
              "You knock.",
              "",
              "Three times.",
              "",
              "The answer doesn't come after. It comes WITH. The same instant. Your knuckles and the floor and the hand on the other side — one knock, one surface, one beat.",
              "",
              "The membrane stops vibrating between two signals. It starts vibrating as one.",
              "",
              "The white resolves. Lines in the floor draw taut. The vibration lifts, gathers, points.",
              "",
              "A door. White on white. Solid. Amber light spills from the crack at its base.",
            ],
            setFlag: { key: "ch19_door_resolved", value: true },
          };
        }
        return {
          text: [
            "You knock on the white floor. The sound is flat. Absorbed. The membrane takes it but sends nothing back.",
            "",
            "You can't hear the other side yet. Not over the sound of yourself.",
            "",
            "The beep is you. Listen past it. Feel what's underneath.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "19.1",
    part: 5,
    chapter: 19,
    name: "The Door",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const examined = state.flags["ch19_examined"] === true;
      let desc = "The door.\n\n";
      desc +=
        "Simple. Wooden. Standing alone in the white, no frame, no wall. Just a door, upright, in the middle of nothing. Amber light spills from the crack at its base.\n\n";
      desc += "The inscription:\n\n";
      desc += '> **"YOU WILL RETURN."**\n\n';
      desc +=
        "The rust is gone. The iron is clean. And there's a handle now — brass, bright, newer than the door. The hinges gleam with fresh oil. Someone has been maintaining this door. Someone is keeping it ready.\n\n";

      if (!examined) {
        desc +=
          "At the base of the door, barely visible in the white floor: a mark. Small. A footnote symbol.\n\n";
        desc += "And in the door's surface — your reflection. But the reflection has TWO faces.";
      } else {
        desc +=
          "You've examined the door. The footnote mark. The two-faced reflection. The amber light.\n\n";
        desc +=
          "The beep has split. Two tones now, slightly discordant. Something is behind this door. Waiting.\n\n";
        desc += "The handle is brass. The hinges are oiled. The last step is yours.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const examined = state.flags["ch19_examined"] === true;

      if (!examined && (cmd.verb === "examine" || cmd.verb === "look")) {
        if (
          cmd.noun.includes("mark") ||
          cmd.noun.includes("footnote") ||
          cmd.noun.includes("symbol") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("base") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              "At the base of the door, in the white floor: a small mark. A footnote symbol — the kind that says, look closer, the real story is below.",
              "",
              "Carved by hand. Someone knelt here. The grooves are deep — cut over and over, the same small mark, until it held.",
            ],
            setFlag: { key: "ch19_examined", value: true },
          };
        }
        if (
          cmd.noun.includes("door") ||
          cmd.noun.includes("wood") ||
          cmd.noun.includes("handle") ||
          cmd.noun.includes("hand") ||
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("reflection") ||
          !cmd.noun
        ) {
          return {
            text: [
              'The door is simple — wooden, clean, real. The inscription: "YOU WILL RETURN." The handle is brass, newer than the wood. The hinges gleam with fresh oil.',
              "",
              "And in the door's surface: not one reflection. Two. Slightly offset. Two faces in the same glass. Two sets of eyes. Two mouths. A seam between them — not quite closed.",
              "",
              "At the base of the door, in the floor: a small mark. You haven't looked at it yet.",
            ],
          };
        }
        if (
          cmd.noun.includes("light") ||
          cmd.noun.includes("amber") ||
          cmd.noun.includes("glow") ||
          cmd.noun.includes("crack")
        ) {
          return {
            text: [
              "Amber light spills from the crack beneath the door. Warm light. Living light. The color of whatever world is on the other side.",
              "",
              "It's been spilling through this crack since the door was built.",
            ],
          };
        }
      }

      // EXAMINE the reflection — works in all states. The two faces persist.
      if (
        (cmd.verb === "examine" || cmd.verb === "look") &&
        (cmd.noun.includes("reflect") ||
          cmd.noun.includes("face") ||
          cmd.noun.includes("mirror") ||
          cmd.noun.includes("image"))
      ) {
        return {
          text: [
            "Two faces in the door's surface. Both yours, but slightly offset.",
            "",
            "They blink at different times.",
          ],
        };
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep has split. Two tones now, slightly discordant. Two pulses, offset by a fraction of a second. Something behind the door is breathing in the same rhythm.",
            "",
            "The tones aren't fighting. They're waiting.",
          ],
        };
      }

      if (
        cmd.verb === "use" ||
        cmd.raw.includes("open") ||
        cmd.raw.includes("handle") ||
        cmd.raw.includes("push") ||
        cmd.raw.includes("pull") ||
        cmd.verb === "go"
      ) {
        if (!examined) {
          return {
            text: [
              "You reach for the handle.",
              "",
              "But your attention catches. At the base of the door — in the white floor — a mark. Small. You haven't looked at it yet.",
            ],
          };
        }
        return {
          text: [
            "You reach for the handle.",
            "",
            "The brass is warm — someone else's warmth, still in the metal.",
            "",
            "The door swings inward. Amber light.",
            "",
            "You step through.",
          ],
          newRoom: "20.0",
          audioCue: "stone_grind",
        };
      }

      // KNOCK / RAP / TAP — on the door itself.
      if (cmd.raw.includes("knock") || cmd.raw.includes("rap") || cmd.raw.includes("tap")) {
        const drumskinFelt = state.flags["ch19_drumskin_felt"] === true;
        if (drumskinFelt) {
          return {
            text: [
              "You knock on the door. Three times.",
              "",
              "From the other side: three knocks back. On the beat. The same rhythm. The same hand.",
            ],
          };
        }
        return {
          text: ["You knock. Three times. From the other side: three knocks back. On the beat."],
        };
      }

      return null;
    },
  },
];
