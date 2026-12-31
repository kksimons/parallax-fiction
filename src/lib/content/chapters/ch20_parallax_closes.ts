import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

function applyTrueName(stage: number): CommandResult {
  if (stage === 0) {
    return {
      text: [
        'You speak the oldest name. **"Kalessin."**',
        "",
        "The entity turns both faces toward you. Full attention. The four eyes focus: two on your face, two on your hands.",
        "",
        "The name of beginnings. The first thing that was. The entity hears it and remembers: there was a time before the fusion. A time when it was two.",
        "",
        "But certainty holds. The first mind KNOWS it cannot survive alone.",
      ],
      setFlag: { key: "separation_stage", value: 1 },
    };
  }
  if (stage === 1) {
    return {
      text: [
        'You speak the name of not-knowing. **"Estar."**',
        "",
        "The first mind stutters. It was certain, certain it couldn't let go, certain the other would die without it.",
        "",
        "The certainty cracks. The way equations crumbled in the Hall of Riddles. The way the First Wizard laughed when he stopped knowing.",
        "",
        "\"I... I don't KNOW anymore...\" The first mind's voice, alone for the first time. Uncertain. Free.",
        "",
        "But the first mind is afraid. The fire it fears is the fire it needs.",
      ],
      setFlag: { key: "separation_stage", value: 2 },
    };
  }
  if (stage === 2) {
    return {
      text: [
        'You speak the name of the fire that doesn\'t burn. **"Verreth."**',
        "",
        "The first mind, the one ready to leave, is wrapped in warmth. Not heat. The opposite of fear. The fire the Second Wizard walked through and found harmless on the other side.",
        "",
        '"It doesn\'t burn. It doesn\'t—" The first mind straightens. Its fear dissolves. "I can let go."',
        "",
        "The first mind is ready. But the second mind clings.",
        "",
        '"Where will I go? Where will I BE without you?"',
      ],
      setFlag: { key: "separation_stage", value: 3 },
    };
  }
  if (stage === 3) {
    return {
      text: [
        'You speak the name of home. **"Hadir."**',
        "",
        "The second mind, the one afraid to be alone, feels something solid. Ground. A room with a fire. A chair. A garden behind a mirror. A place that was always there, hidden by the illusion of motion.",
        "",
        '"I have somewhere to be." The second mind\'s voice, steady now. "I don\'t need to cling. I can stay."',
        "",
        "Both minds are willing. Both want to separate. The fusion trembles, thin as a membrane, fragile as a shell.",
        "",
        "It was made by hands. It must be broken by hands.",
      ],
      setFlag: { key: "separation_stage", value: 4 },
    };
  }
  // stage === 4: Karak — the separation
  return {
    text: [
      'You speak the maker\'s word. The word that breaks. **"Karak."**',
      "",
      "The name cracks through the entity the way the egg cracked against the Fourth Wizard's chest. The same sound. The same release.",
      "",
      "The fusion splits.",
      "",
      "Two figures stand where one stood. One is you, or looks like you. The same face, the same hands. But older. Weary in a way you haven't earned yet.",
      "",
      "The other figure is also you. Younger. Falling. The one who hasn't started yet.",
      "",
      "They look at each other. For the first time, they see each other clearly.",
      "",
      'The older one speaks. One voice, not doubled, clear: "You should go. I\'ll stay. Someone has to."',
      "",
      "It steps through the door. Amber light swallows it whole.",
      "",
      "The younger figure looks at you. Looks at the door. Then turns and walks back the way you came. Back toward the Void. Back to the beginning. To start the journey for itself.",
      "",
      "The white plane is still. The entity is gone. The door stands open.",
      "",
      "The beep resolves. One tone. One voice. Waiting on the other side.",
    ],
    setFlag: { key: "separation_stage", value: 5 },
  };
}

// Why a true name fails when spoken at the wrong moment.
// Each name has a precondition established by the names before it; the response
// teaches that causal chain without ever naming the next step.
// `attemptedStage` is the name's place in the sequence; `currentStage` is separation_stage.
function getEntityNameFailure(attemptedStage: number, currentStage: number): string[] {
  // ESTAR — not-knowing — needs the entity's attention first (Kalessin turns the eyes outward).
  if (attemptedStage === 1) {
    return [
      "You speak the name of not-knowing.",
      "",
      "It needs a mind turned toward it. But the entity's four eyes stay fixed inward, on each other, on the seam where they fuse, sealed behind its own certainty. The word cannot get in. The ears are closed by what the mind already KNOWS.",
      "",
      "Something has to call those eyes outward first. The oldest work. The name that names a beginning — before there was anything to be so certain about.",
    ];
  }
  // VERRETH — the fire that doesn't burn — needs fear to answer. Fear only surfaces once certainty cracks.
  if (attemptedStage === 2) {
    if (currentStage === 0) {
      return [
        "You speak the name of the fire that doesn't burn.",
        "",
        "Warmth answers a chill. There is no chill here: only the locked certainty, running hot and sealed as a shut furnace. The fire finds nothing to warm. Nothing here is afraid.",
        "",
        "Fear hasn't been born yet. It comes later, only after a mind stops being certain of what it knows. Courage is a gift for the afraid, and there is no one afraid here.",
      ];
    }
    return [
      "You speak the name of the fire that doesn't burn.",
      "",
      "The fire is for the afraid. This mind is not afraid, not yet. It is still certain. Still KNOWS, down to the root, that it cannot let go. Certainty and fear wear different faces, and the fire only recognizes one.",
      "",
      "The knowing has to fail first. The name of not-knowing is what cracks a mind open enough to be frightened of the dark inside it.",
    ];
  }
  // HADIR — home — needs someone ready to leave. Readiness comes only after fear is faced.
  if (attemptedStage === 3) {
    if (currentStage <= 1) {
      return [
        "You speak the name of home.",
        "",
        "A destination means nothing to no journey. Neither mind wants to leave; they believe the fusion is the only place that has ever existed. One clings out of certainty; the other clings because it has never been anywhere else. Hold a door open for them and they see only a wall.",
        "",
        "Home is for someone ready to go. And readiness comes the long way around: after the certainty breaks, after the fear rises, after the fire teaches a mind it can survive the leaving.",
      ];
    }
    return [
      "You speak the name of home.",
      "",
      "One mind wants to leave (you can feel it lean toward the door), but its legs will not move. It is still afraid. And the other mind has not begun to grieve, because the leaving has not become real yet. A home is for someone walking out, not for someone nailed to the floor.",
      "",
      "The fear has to dissolve first. The warmth that is not heat. Then the leaving becomes possible, and only then does a place to arrive mean anything at all.",
    ];
  }
  // KARAK — the maker's word, the word that breaks — is the last act. The shell must be thinned and both halves willing.
  if (attemptedStage === 4) {
    if (currentStage <= 1) {
      return [
        "You speak the maker's word. The word that breaks.",
        "",
        "Break WHAT? The fusion holds solid: two minds sealed tight, both still believing they are one. Strike a shell that has not been thinned and you do not crack the shell; you crack your own hand. The word bounces back, and for a moment your own voice comes out doubled.",
        "",
        "Breaking is the last step, not the first. Everything made can be unmade, but only after it has been loosened, layer by layer, name by name, until it WANTS to come apart.",
      ];
    }
    if (currentStage === 2) {
      return [
        "You speak the maker's word. The word that breaks.",
        "",
        "The first mind is ready to leave. But the second — the second clings, terrified, with nowhere to go. Break the seal now and one walks free while the other falls forever into the white. The shell is not ready. One half of it would shatter.",
        "",
        "Both halves have to want it. Both have to have somewhere to be on the other side of the crack. Neither is true yet.",
      ];
    }
    return [
      "You speak the maker's word. The word that breaks.",
      "",
      "Both minds are willing now. You can feel it, the fusion trembling at the seam, thin as a membrane. But the second mind has courage and no ground. No place to land when the seal gives way. Break it now and the willing mind scatters, unmoored, into the endless white.",
      "",
      "It is almost ready. The shell is thin. Only one thing is missing: somewhere for the freed mind to BE. A name that means staying. A home.",
    ];
  }
  return [
    "The name lands. The entity absorbs it, but nothing shifts. Something else holds first, and this name was not made for what holds now.",
  ];
}

// Repeated failures make the entity (and the white plane) react, then reveal more of itself.
// Diegetic escalation — the world responds to persistence, never instructing.
function getEntityEscalation(attempts: number): string[] {
  if (attempts <= 1) return [];
  if (attempts <= 3) {
    return [
      "",
      "The white plane shudders. The two voices slip further out of sync, one dragging a half-beat behind the other, like a tape stretched one time too many. The entity's four eyes blink, blink, blink, blink, each at its own speed. It is tiring of being addressed at random.",
    ];
  }
  if (attempts <= 5) {
    return [
      "",
      "And then, without warning, the two bodies PEEL apart. A handspan. No more. But you see it: the seam. Not a clean join. A scar. A line where two things were pressed together and held there, hard, until they forgot they were two. Everything that was made has a seam.",
      "",
      "The entity slams back together with a sound like a door shutting, and both faces turn to you, waiting. It cannot come apart by force. It just tried, on its own. It only hurt. The separation has to be unlocked. Chosen. In order.",
    ];
  }
  return [
    "",
    'The entity shudders, and for an instant both voices speak different words at once. One says *"I can\'t."* The other says *"I won\'t."* The first is a chain. The second is a choice. They are not the same lock, and they do not take the same key.',
  ];
}

// LISTEN during the fight: separate the two voices and hear what each one is stuck on.
// The current obstacle reveals itself through what the voices are saying.
function getEntityListen(stage: number): string[] {
  const intro = [
    "You stop. You listen, not to the beep beyond the door, but to the entity itself, to its doubled voice.",
    "",
    "It is not one voice doubled. It is two voices, almost in unison, almost the same. Almost.",
  ];
  if (stage === 0) {
    return [
      ...intro,
      "",
      "Both say the same thing, fused so tight you cannot tell them apart: *\"I can't... I can't let go...\"* One voice is a fraction louder. One lags a fraction behind. But the words are identical. The certainty belongs to both, or neither can remember anymore whose it was.",
      "",
      "You cannot pick the second voice out of the knot. They will have to be turned toward you, separated just enough by attention, before you can hear them as two.",
    ];
  }
  if (stage === 1) {
    return [
      ...intro,
      "",
      'Now you can hear it. The louder voice, the first mind, still chanting its certainty: *"I KNOW... I can\'t... I KNOW..."* It is the chain. So sure. Sure it cannot survive alone.',
      "",
      "The second voice murmurs underneath, too quiet to make out. It will grow loud enough to hear once the first one stops being so certain.",
    ];
  }
  if (stage === 2) {
    return [
      ...intro,
      "",
      'The certainty is gone from the first voice. What is left is fear: *"scared... scared to let go..."* It wants to leave now (you can hear the wanting), but it is shaking. The second voice has grown louder too: *"where... where will I..."* Not a clinging yet. A question. A searching.',
      "",
      "The fear is the loud thing in the room. It is what is holding the door shut.",
    ];
  }
  if (stage === 3) {
    return [
      ...intro,
      "",
      'The first voice is steady now. The fear burned down to courage, or at least to willingness: *"I can go. I can go."* But the second voice has gone thin and desperate: *"where will I GO... I have nowhere... nowhere..."* It is not refusing. It is grieving. It would let go, if only it had somewhere to land.',
    ];
  }
  return [
    ...intro,
    "",
    'Both voices are willing now. The first: *"I can go."* The second: *"I can stay."* They are ready. They have been ready. But they are still pressed into one body, one skull, one throat, and they cannot pull themselves apart. The seam holds.',
    "",
    "It was made. It can be unmade. But not by wanting. By the word that breaks.",
  ];
}

export const CH20_ROOMS: Room[] = [
  {
    id: "20.0",
    part: 5,
    chapter: 20,
    name: "The Parallax Chamber",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const seenLeft = state.flags["parallax_left"] === true;
      const seenRight = state.flags["parallax_right"] === true;
      const seenDown = state.flags["parallax_down"] === true;
      const solved = seenLeft && seenRight && seenDown;

      if (solved) {
        return "The narrow chamber. Stone on three sides. At the far end: a door, flush with the wall, cut at angles that made it invisible from straight on.\n\nYou can see it now. The grooves catch light. The seam is clear. The threshold is visible at the base. The stone is thin here, and behind it: amber warmth, and the beep.\n\nThe seam is clear and precise — too fine for a grip, but your fingers would find the edge your eyes can only trace.";
      }
      if (seenLeft || seenRight || seenDown) {
        const parts: string[] = [
          "The narrow chamber. Stone on three sides. At the far end: a wall, smooth from straight on, but you've seen it shift.",
        ];
        if (seenLeft)
          parts.push("Vertical grooves. A frame. You know they're there, even from here.");
        if (seenRight)
          parts.push(
            "A horizontal seam. A door outline. It vanishes when you look straight at it.",
          );
        if (seenDown)
          parts.push(
            "At the base: a gap — a threshold. The stone is thinner there, almost translucent.",
          );
        parts.push("\nThere's more to see from other angles.");
        return parts.join("\n");
      }
      return "A narrow chamber. Stone on three sides, darkness behind you. The air is still. No drip, no draft, no echo. Even the beep is muffled here, swallowed by the stone.\n\nAt the far end: a wall. Smooth. Flawless. The same dark stone as the rest of the cave, but seamless, no chisel marks, no cracks, no mortar.\n\nA dead end.";
    },
    onEnter: (): string[] | null => {
      return [
        "",
        "╔══════════════════════════════════",
        "║  Part V  ·  Chapter 20: The Parallax Closes",
        "╚══════════════════════════════════",
        "",
      ];
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const seenLeft = state.flags["parallax_left"] === true;
      const seenRight = state.flags["parallax_right"] === true;
      const seenDown = state.flags["parallax_down"] === true;
      const solved = seenLeft && seenRight && seenDown;

      const wantsLeft = cmd.noun === "left" || cmd.raw === "left";
      const wantsRight = cmd.noun === "right" || cmd.raw === "right";
      const wantsDown =
        (cmd.verb === "go" && cmd.direction === "down") ||
        cmd.raw.includes("crouch") ||
        cmd.raw.includes("kneel") ||
        cmd.raw.includes("look down") ||
        cmd.raw.includes("look base") ||
        cmd.raw.includes("look floor") ||
        (cmd.verb === "look" &&
          (cmd.noun.includes("base") ||
            cmd.noun.includes("threshold") ||
            cmd.noun.includes("floor")));

      if (wantsLeft) {
        if (seenLeft) {
          return {
            text: ["You've seen this angle. Vertical grooves, a frame. You can't unsee them."],
          };
        }
        return {
          text: [
            "You step left. The angle changes.",
            "",
            "Grooves, cut at an angle to the surface, invisible from straight on. From here they catch the faint light. Vertical lines, evenly spaced.",
            "",
            "A frame.",
          ],
          setFlag: { key: "parallax_left", value: true },
        };
      }

      if (wantsRight) {
        if (seenRight) {
          return { text: ["You've seen this angle. The seam, a door outline. Obvious now."] };
        }
        return {
          text: [
            "You step right. The opposite angle.",
            "",
            "Horizontal lines, meeting the verticals. Where they cross: a seam. The outline of a door, cut flush with the wall.",
            "",
            "The wall is a door.",
          ],
          setFlag: { key: "parallax_right", value: true },
        };
      }

      if (wantsDown) {
        if (seenDown) {
          return {
            text: [
              "You've crouched here before. The threshold, the gap at the base. It hasn't changed.",
            ],
          };
        }
        return {
          text: [
            "You crouch. The perspective drops.",
            "",
            "At the base of the wall — invisible from standing height — the stone is thinner. A hairline gap runs along the floor, tracing the bottom of the door outline. The threshold.",
            "",
            "Amber light bleeds through the gap, faint but steady. And from behind the wall, closer now, the beep.",
          ],
          setFlag: { key: "parallax_down", value: true },
        };
      }

      if (
        cmd.raw.includes("circle") ||
        cmd.raw.includes("pace") ||
        cmd.raw.includes("walk around") ||
        cmd.raw.includes("all sides") ||
        cmd.raw.includes("both sides")
      ) {
        if (solved) {
          return { text: ["You've seen it from every angle. The door is clear."] };
        }
        const parts: string[] = [
          "You pace the chamber. Left, right, center. You crouch, stand, circle.",
          "",
        ];
        const flags: { key: string; value: boolean }[] = [];
        if (!seenLeft) {
          parts.push("From the left: vertical grooves. Invisible from straight on. A frame.");
          flags.push({ key: "parallax_left", value: true });
        }
        if (!seenRight) {
          parts.push(
            "From the right: horizontals meeting the verticals. A seam. The outline of a door.",
          );
          flags.push({ key: "parallax_right", value: true });
        }
        if (!seenDown) {
          parts.push("From below: a gap at the base. A threshold. Amber light bleeding through.");
          flags.push({ key: "parallax_down", value: true });
        }
        parts.push(
          "",
          "From straight on: blank. The wall shifts depending on where you stand.",
          "",
          "Parallax.",
        );
        return { text: parts, setFlags: flags };
      }

      if (cmd.verb === "look" && cmd.noun) {
        if (
          cmd.noun.includes("wall") ||
          cmd.noun.includes("door") ||
          cmd.noun.includes("stone") ||
          cmd.noun.includes("seam") ||
          cmd.noun.includes("groove")
        ) {
          if (solved) {
            return {
              text: [
                "The door is obvious now. How did you miss it? Perspective. You were standing too close. Too straight.",
                "",
                "The seam runs vertically. The grooves frame a rectangle just shorter than you are tall. At the base, the threshold glows faint amber. Behind the wall: space. Warmth. The beep.",
              ],
            };
          }
          if (seenLeft && seenRight && !seenDown) {
            return {
              text: [
                "From straight on: smooth stone. But you've seen the frame from the left, the seam from the right. A door is here.",
                "",
                "But something is incomplete. The outline doesn't close at the bottom. You haven't looked from every angle — what about from below?",
              ],
            };
          }
          if (seenLeft && !seenRight && seenDown) {
            return {
              text: [
                "From straight on: smooth stone. But you've seen the left: vertical grooves, and from below: the threshold gap.",
                "",
                "The outline is half-formed. What does the right side show?",
              ],
            };
          }
          if (!seenLeft && seenRight && seenDown) {
            return {
              text: [
                "From straight on: smooth stone. But you've seen the right: a seam, and from below: the threshold.",
                "",
                "The frame is missing its left edge. What hides on the left?",
              ],
            };
          }
          if (seenLeft && !seenRight && !seenDown) {
            return {
              text: [
                "From straight on: smooth stone. But you've seen the left side: vertical grooves, invisible from here. Cut to deceive.",
                "",
                "What do the other angles show?",
              ],
            };
          }
          if (!seenLeft && seenRight && !seenDown) {
            return {
              text: [
                "From straight on: smooth stone. But you've seen the right side: a seam, a door outline.",
                "",
                "What hides on the left? Or from below?",
              ],
            };
          }
          if (!seenLeft && !seenRight && seenDown) {
            return {
              text: [
                "From straight on: smooth stone. But you've crouched: a gap at the base. A threshold.",
                "",
                "Something is here. The sides might reveal more.",
              ],
            };
          }
          return {
            text: [
              "Smooth. Flawless. Your hand slides across it without resistance.",
              "",
              "But the stone is too perfect. The rest of the cave has tool marks, mineral veins, hairline cracks. This wall has none. As if it was poured, not carved.",
              "",
              "As if it was meant to look like a wall.",
            ],
          };
        }
        if (cmd.noun.includes("chamber") || cmd.noun.includes("room")) {
          return {
            text: [
              "The chamber is narrow, ten feet deep, six wide. Stone presses close. The ceiling is low.",
              "",
              "The silence is total. The cave drips and echoes everywhere else. Here: nothing. The room absorbs sound.",
            ],
          };
        }
      }

      if (solved) {
        const seamTouched = state.flags["parallax_seam_touched"] === true;
        const raw = cmd.raw.toLowerCase();
        const forceWords = [
          "push",
          "shove",
          "force",
          "slam",
          "kick",
          "break",
          "smash",
          "pry",
          "shoulder",
          "body",
        ];
        const isForceVerb = forceWords.some((w) => raw.includes(w));

        // TOUCH the seam — the final step before the door opens.
        if (
          !seamTouched &&
          !isForceVerb &&
          (raw.includes("touch") ||
            raw.includes("feel") ||
            raw.includes("trace") ||
            raw.includes("finger")) &&
          (cmd.noun.includes("seam") ||
            cmd.noun.includes("wall") ||
            cmd.noun.includes("door") ||
            cmd.noun.includes("stone") ||
            cmd.noun.includes("groove") ||
            !cmd.noun.length)
        ) {
          return {
            text: [
              "You run your fingers along the seam.",
              "",
              "It is real. A hairline gap in the stone, precise, cut by hand. Your fingertips find the groove the eye missed — the slight inset where the door meets the frame.",
              "",
              "The stone is warm along the seam and cool everywhere else — but not evenly. At the top, it's barely above skin temperature. Tracing downward, it warms. At the vertical midline, roughly where a hand would rest if you reached for a handle: a pulse of heat. Not painful. Precise. As if someone's palm had rested there for years, leaving its warmth in the stone.",
              "",
              "You trace it from top to bottom. Left to right. The full outline. The gradient maps itself under your fingers — warmest where the handprint should be, coolest at the corners, the amber light at the threshold pulsing in rhythm with the heat.",
              "",
              "You know this door now — not just by sight, but by touch. The shape of it lives under your skin.",
              "",
              "It is ready.",
            ],
            setFlag: { key: "parallax_seam_touched", value: true },
          };
        }

        // Force verbs — Ch1 callback. Force never worked. Not in the first corridor, not here.
        if (!seamTouched && isForceVerb) {
          return {
            text: [
              "You push. The stone doesn't move.",
              "",
              "You learned this in the first corridor — where force opened nothing and patience opened everything. The door you found by parallax, by changing your angle, is not a door that yields to force.",
              "",
              "You can see the seam. You know the shape. But you haven't touched it yet.",
              "",
              "In the cave, in the corridors, in the storm: you found things by reaching out. By feeling the edges. By touch.",
              "",
              "The seam is there. Your hands are here. Reach.",
            ],
          };
        }

        // OPEN / USE / GO — gated behind touch.
        if (
          !seamTouched &&
          (cmd.verb === "open" ||
            cmd.verb === "use" ||
            (cmd.verb === "go" &&
              (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")))
        ) {
          return {
            text: [
              "You can see the door — the seam, the frame, the outline.",
              "",
              "But the seam is too fine for a grip. Too precise. You can't prise it by sight alone.",
              "",
              "You need to touch it first.",
            ],
          };
        }

        if (
          seamTouched &&
          (cmd.verb === "open" ||
            cmd.verb === "use" ||
            (cmd.verb === "go" &&
              (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")))
        ) {
          return {
            text: [
              "You press the seam. The door slides inward, smooth, weightless, as if the stone had been waiting for the right angle.",
              "",
              "Light spills through. White. Pure. Featureless.",
              "",
              "The beep swells. Louder than it has ever been. Close enough to feel in your sternum, in your teeth.",
              "",
              "You step through.",
            ],
            newRoom: "21.0",
          };
        }
      }

      if (!solved && (cmd.verb === "open" || (cmd.verb === "use" && cmd.noun.includes("wall")))) {
        return {
          text: [
            "You push against the wall. It doesn't budge, but it gives differently than solid stone. A faint flex, like pressing a panel.",
            "",
            "There's space behind it. But no handle, no seam, no visible way in.",
          ],
        };
      }

      if (
        !solved &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north")
      ) {
        return { text: ["You face the wall. Smooth stone. Nothing to walk toward."] };
      }

      if (cmd.verb === "use" && (cmd.noun.includes("wall") || cmd.noun.includes("stone"))) {
        if (solved) {
          return {
            text: [
              "The stone is warm where the seam runs. You can feel the space behind it: hollow, open.",
            ],
          };
        }
        return {
          text: [
            "You press your palm to the wall. Cold stone. Smooth. But your fingertips catch: the faintest ridge, too subtle for the eye.",
            "",
            "The wall has texture you can't see. Not from here.",
          ],
        };
      }

      // LISTEN — the beep persists in all states.
      if (cmd.verb === "listen") {
        if (solved) {
          return {
            text: [
              "The beep. Closer than it has ever been. Three seconds apart. Steady. Patient. It has been on the other side of every wall since the Void.",
            ],
          };
        }
        return {
          text: [
            "The beep is here — muffled, swallowed, but present. Coming from behind the far wall. The wall is thinner than it sounds.",
          ],
        };
      }

      // GO BACK — the chamber keeps you.
      if (cmd.verb === "go" && cmd.direction === "back") {
        return {
          text: [
            "You turn to leave. The passage behind you has sealed. Not collapsed. Simply not there. Smooth stone. The chamber keeps you until you've found what it holds.",
          ],
        };
      }

      // KNOCK / TAP / RAP — the wall answers differently before and after solving.
      if (cmd.raw.includes("knock") || cmd.raw.includes("tap") || cmd.raw.includes("rap")) {
        if (solved) {
          return {
            text: [
              "You knock on the seam. The sound is clearer here — resonant, hollow. Not absorbed.",
              "",
              "From the other side: the beep. Knocking back.",
            ],
          };
        }
        return {
          text: [
            "You knock on the smooth stone. The sound is absorbed immediately. No echo, no ring.",
            "",
            "The beep pulses on, indifferent.",
          ],
        };
      }

      return null;
    },
  },
  {
    id: "21.0",
    part: 5,
    chapter: 21,
    name: "The White Plane",
    illustration: undefined,
    audioMood: "emotional",
    exits: { forward: "21.1" },
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const stage = (state.flags["separation_stage"] as number) ?? 0;
      const separated = stage >= 5;
      const manifested = state.flags["entity_manifested"] === true || stage > 0;

      if (separated) {
        let desc =
          "The white plane stretches infinitely. Where the discordant entity stood, nothing remains but an afterimage — two shapes dissolving into white.\n\n";
        desc +=
          "One figure stepped through the door. It walked through without looking back.\n\n";
        desc +=
          'The door remains. Open. Amber light pours through it. The inscription reads: **"YOU WILL RETURN."**\n\n';
        desc += "The beep is a single tone now. Clear. Undoubled. It comes from behind the door.";
        return desc;
      }

      if (manifested) {
        let desc =
          "You stand on the white plane. The door is there, wooden, warm, amber light through the crack. But between you and it stands the discordant entity.\n\n";
        desc +=
          "It shouldn't be one. Two faces share one skull — or seem to, flickering, overlapping. Four eyes blink at different rhythms. Its body is two bodies fused at the edges, fighting for the same space. Its voice is two voices in one throat.\n\n";
        if (stage === 0) {
          desc += "It is looking at you. Both faces. All four eyes.\n\n";
          desc +=
            '"II... ccaann\'tt... leett... ggoo..." Each word is doubled, the two voices slightly out of sync.\n\n';
          desc +=
            "It is listening. You have names, true names, learned in the dark. But certainty is what holds it. It KNOWS it cannot let go.\n";
        } else if (stage === 1) {
          desc +=
            "The certainty has cracked. The first mind's grip has loosened. It is no longer sure it cannot let go. But the fusion holds through fear.\n\n";
          desc +=
            '"ssccarreedd... ttoo... leett... ggoo..." One voice is louder now. Desperate.\n\n';
          desc += "The mind that wants to leave is afraid.\n";
        } else if (stage === 2) {
          desc +=
            "The fear has softened. Warmth wraps the mind that wants to leave. But the other clings; it has nowhere to go.\n\n";
          desc += '"wwheerree... wwille... II... ggoo..." The second voice, smaller now.\n\n';
          desc += "The second mind has no anchor. No home.\n";
        } else if (stage === 3) {
          desc +=
            "The second mind has found ground. It has been given a home. Both minds are willing. Both want to separate.\n\n";
          desc +=
            "But the fusion itself holds. It was made by hands. It must be broken by hands.\n\n";
          desc += "The entity trembles at the seam.\n";
        } else if (stage === 4) {
          desc +=
            "Everything is ready. The first mind is free of certainty. The second has courage. The one who stays is anchored. The fusion trembles at the seam.\n\n";
          desc += "The seam is thin. Fragile. Ready.\n";
        }
        desc +=
          "\nThe door waits beyond the entity. The beep pulses, doubled, dissonant, yearning to resolve into one voice.";
        return desc;
      }

      return 'You step onto a vast, featureless white plane. No horizon. No sky. No ground, just white, stretching infinitely in every direction.\n\nAnd there, in the center of the white: a door. Simple, wooden, amber light spilling through the crack at its edge.\n\nIt is the door from the very beginning. The locked iron door from the crossroads. But it has changed. The rust is gone. The inscription remains: **"YOU WILL RETURN."**\n\nAnd now — it has a handle.\n\nThe beep is here. Clear. Steady. One pulse every three seconds. It comes from behind the door.';
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const stage = (state.flags["separation_stage"] as number) ?? 0;
      const separated = stage >= 5;
      const manifested = state.flags["entity_manifested"] === true || stage > 0;

      // === TRUE NAME HANDLERS ===
      if (manifested && !separated) {
        const raw = cmd.raw.toLowerCase();
        const nameChecks: Array<{ word: string; flag: string; stage: number }> = [
          { word: "kalessin", flag: "knows_name_kalessin", stage: 0 },
          { word: "estar", flag: "knows_name_estar", stage: 1 },
          { word: "verreth", flag: "knows_name_verreth", stage: 2 },
          { word: "hadir", flag: "knows_name_hadir", stage: 3 },
          { word: "karak", flag: "knows_name_karak", stage: 4 },
        ];

        for (const check of nameChecks) {
          if (raw.includes(check.word)) {
            if (stage === check.stage) {
              const priorFailures = state.failedAttempts["21_entity"] || 0;
              state.failedAttempts["21_entity"] = 0;
              const base = applyTrueName(stage);
              if (priorFailures > 0) {
                return {
                  ...base,
                  text: [
                    "You speak the name. This time it fits — not a guess thrown at the dark, but what every wrong turn taught you to recognize.",
                    "",
                    ...base.text,
                  ],
                };
              }
              return base;
            }
            if (stage > check.stage) {
              const proper = check.word.charAt(0).toUpperCase() + check.word.slice(1);
              return {
                text: [
                  `${proper}. Again.`,
                  "",
                  "Nothing. The entity already took that name into itself. Made it part of what it is now. A step already walked cannot be walked twice. What the sequence loosened stays loose; it will not loosen further for a name that has already done its work.",
                  "",
                  "The chain that holds now is a different one.",
                ],
              };
            }
            const attempts = (state.failedAttempts["21_entity"] || 0) + 1;
            state.failedAttempts["21_entity"] = attempts;
            return {
              text: [...getEntityNameFailure(check.stage, stage), ...getEntityEscalation(attempts)],
            };
          }
        }

        // === LISTEN — step back, observe the entity between attempts ===
        if (cmd.verb === "listen") {
          return { text: getEntityListen(stage) };
        }

        // === UNRECOGNIZED SPEECH — the entity answers only to true names ===
        if (cmd.verb === "talk" || (cmd.verb === "" && cmd.noun)) {
          const attempts = (state.failedAttempts["21_entity"] || 0) + 1;
          state.failedAttempts["21_entity"] = attempts;
          const spoken = cmd.noun || cmd.raw;
          return {
            text: [
              `You say "${spoken}" into the white.`,
              "",
              "The entity tilts both heads, one after the other, a half-second out of sync. The word means nothing to it. Its four eyes search you, then slide away. It does not deal in common words, or borrowed ones, or names you gave to things yourself.",
              "",
              "It answers only to true names: the ones learned in the dark, each meaning exactly what it IS, each doing what it says.",
              ...getEntityEscalation(attempts),
            ],
          };
        }
      }

      // === DREAMFIRE (false door) ===
      if (
        cmd.verb === "use" &&
        (state.inventory.includes("dreamfire") || state.flags["integrated_dreamfire"] === true) &&
        (cmd.noun.includes("dreamfire") ||
          cmd.noun.includes("fire") ||
          cmd.noun.includes("door") ||
          cmd.noun.includes("false") ||
          cmd.noun.includes("illusion"))
      ) {
        if (state.flags["21.0_false_seen"]) {
          return {
            text: [
              "The dreamfire burns behind your eyes. You've already seen through the false door. The illusion has nothing left to hide.",
            ],
          };
        }
        return {
          text: [
            "You hold up the dreamfire. The blue flame casts no heat, but the white plane recoils.",
            "",
            "You walk away from the door, and the second door appears: the false one, the mirror, the echo. The dreamfire flares.",
            "",
            "The illusion catches fire. Not burning — revealing. The false door peels away in sheets of blue light, dissolving like paper, like projection, like something that was never real.",
            "",
            "And behind it: the inscription, carved FROM the other side.",
            "",
            '**"YOU WILL RETURN."**',
            "",
            "The dreamfire burns through the last of the illusion. The false door is gone. Only the truth remains — the words weren't carved into the door. They were carved from the other side. From the side of whoever built it.",
          ],
          setFlag: { key: "21.0_false_seen", value: true },
        };
      }

      // === ENTITY MANIFESTATION (first OPEN attempt) ===
      if (
        !manifested &&
        !separated &&
        (cmd.verb === "open" ||
          (cmd.verb === "use" && (cmd.noun.includes("door") || cmd.noun === "")))
      ) {
        const knowsKalessin = state.flags["knows_name_kalessin"] === true;
        const manifestFlags: { key: string; value: boolean | number | string }[] = [
          { key: "entity_manifested", value: true },
        ];
        if (!knowsKalessin) manifestFlags.push({ key: "knows_name_kalessin", value: true });
        return {
          text: [
            "You reach for the handle.",
            "",
            "And a presence rises from the white plane.",
            "",
            "It was always here. You just couldn't see it — the way you couldn't see the door from straight on, the way you couldn't see the holograms for what they were. Parallax.",
            "",
            "The discordant entity. Two minds fused into one body. Two faces, four eyes, two voices in one throat. It stands between you and the door.",
            "",
            "It is in pain. Not angry — in pain.",
            "",
            "And for a moment — just a frame — you see the faces clearly. Both of them.",
            "",
            "Both yours. One older. One younger. They flicker apart and slam back together like a signal losing sync.",
            "",
            "You look away. The faces blur back into the entity's doubled form.",
            "",
            '"II... ccaann\'tt... leett... ggoo..."',
            "",
            ...(knowsKalessin
              ? [
                  "The door is blocked. The entity cannot separate itself. But you have names, true names, learned from the wizards, from the shell, from the dark.",
                ]
              : [
                  "The door is blocked. The entity cannot separate itself.",
                  "",
                  "And then — from the deeper of the two voices, the older one, the one that remembers what the fusion buried — a word surfaces. Not spoken to you. Spoken to itself, the way a mind says the oldest thing it knows when it finally has air:",
                  "",
                  '***"Kalessin."***',
                  "",
                  "The name of beginnings. The first thing that was. You didn't learn it in the grove or from the shell. But the entity carried it, fused and buried, and it gave the word up the moment both faces turned toward you. The oldest memory, the one that survives when everything else burns away.",
                  "",
                  "You know this name now. **Kalessin.** The name of beginnings.",
                ]),
          ],
          setFlags: manifestFlags,
        };
      }

      // === BLOCKED BY ENTITY ===
      if (
        manifested &&
        !separated &&
        ((cmd.verb === "open" && (cmd.noun.includes("door") || cmd.noun === "")) ||
          (cmd.verb === "go" &&
            (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")))
      ) {
        return {
          text: [
            "The entity blocks the door. It cannot step aside. It is two minds fighting for the same legs. You must separate them first.",
          ],
        };
      }

      // === DOOR OPENS (after separation) ===
      if (
        separated &&
        (cmd.verb === "open" ||
          (cmd.verb === "use" && (cmd.noun.includes("door") || cmd.noun === "")))
      ) {
        return {
          text: [
            "You reach for the handle.",
            "",
            "The door that wouldn't open at the beginning — the door you pushed, pulled, examined, cursed — opens. Easily. The lock was never the door. You were.",
            "",
            "Amber light pours through. The beep swells, louder, closer, almost a voice.",
            "",
            "You step through.",
          ],
          newRoom: "21.1",
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          manifested &&
          !separated &&
          (cmd.noun.includes("entity") ||
            cmd.noun.includes("figure") ||
            cmd.noun.includes("being") ||
            cmd.noun.includes("two") ||
            cmd.noun.includes("fused") ||
            cmd.noun.includes("discord"))
        ) {
          const baseText = [
            "Two bodies fused at every edge: shoulders melted into shoulders, hands sharing the same arms. Two faces flicker across one skull, never quite syncing. Four eyes: two looking at you, two looking at the door, all four weeping.",
            "",
            "Both faces are yours. One older — certain, worn, the face of someone who made choices for other people and didn't stay for the cost. The other younger — afraid, still falling. They shift between each other like channels.",
            "",
          ];
          if (stage === 0) {
            return {
              text: [
                ...baseText,
                "One mind wants to leave. One mind is afraid to be alone. They've been fused so long they've forgotten where one ends and the other begins. The fusion is seamless — no crack, no seam, no gap. Solid as bone.",
                "",
                "The four eyes track you as you move. The fusion does not yield.",
              ],
            };
          }
          if (stage === 1) {
            return {
              text: [
                ...baseText,
                "The certainty has cracked. You can see it now — a hairline fracture running along the left shoulder where the older face held tightest. Light leaks through, thin and amber. The first mind's grip has loosened; its fingers uncurl, one by one, as if remembering they can.",
                "",
                "But the fusion holds through fear. The younger face presses inward, clinging. The seam where certainty was is visible now — a frosted line, like scar tissue beginning to thin.",
                "",
                "The fear is the loud thing in the fusion now. The younger face presses inward, trembling.",
              ],
            };
          }
          if (stage === 2) {
            return {
              text: [
                ...baseText,
                "The fear has softened. Where the younger face clung, there is now warmth — the gap between the two bodies widening, no longer fused but overlapping, like two transparencies held up to the same light. You can see through one to the other.",
                "",
                "The older face is almost distinct. The younger face is almost free. But the second mind — the one that stays — has no ground. No anchor. It drifts inside the fusion, formless, afraid of the space it would occupy alone.",
                "",
                "The second mind drifts at the edges, not yet solid enough to hold its own weight.",
              ],
            };
          }
          if (stage === 3) {
            return {
              text: [
                ...baseText,
                "Both minds are willing now. The second has found ground — you can see it in the way the body has stopped fighting itself. The two figures are almost separate, almost two, held together by a thread of old fusion that neither mind wants anymore.",
                "",
                "The seam is a visible line now — not hairline, not frosted, but a clear gap. You could almost slide a hand between them. The fusion that was made by hands trembles, ready to be broken by hands.",
                "",
                "The seam trembles between them. One strand. Holding.",
              ],
            };
          }
          if (stage === 4) {
            return {
              text: [
                ...baseText,
                "Everything is ready. The first mind is free of certainty. The second has courage. The one who stays is anchored. And the fusion — the thing made by hands, held by habit, sustained by years of not knowing how to let go — is tissue-thin.",
                "",
                "Two shapes are visible now, distinct, overlapping only at the edges. The seam between them shivers with each doubled breath. The amber light from the door pours through the gap, warming both faces equally.",
                "",
                "The seam shivers. Tissue-thin. One breath from giving way.",
              ],
            };
          }
        }
        if (cmd.noun.includes("door") || cmd.noun.includes("handle")) {
          if (state.flags["21.0_false_seen"]) {
            return {
              text: [
                'The real door, the one with the handle. The inscription reads **"YOU WILL RETURN."**',
                "",
                "And you understand now.",
              ],
            };
          }
          return {
            text: [
              'The door is different now. The iron is gone, or rather, the iron has become wood. Living wood, grain visible in the light. The inscription remains: **"YOU WILL RETURN."**',
              "",
              "And there, where no handle was before: a simple brass handle. It yields under your grip.",
              "",
              "At the very beginning, you pushed this door. You tried everything. It wouldn't budge. You went around it: down, through the dark passage, through the fields, through the cave, through the sky.",
              "",
              "And now you're back. And the door has a handle.",
              "",
              "You returned.",
            ],
          };
        }
        if (
          cmd.noun.includes("plane") ||
          cmd.noun.includes("white") ||
          cmd.noun.includes("ground") ||
          cmd.noun.includes("floor") ||
          cmd.noun.includes("mark") ||
          cmd.noun.includes("footnote")
        ) {
          return {
            text: [
              "The white plane stretches infinitely. No walls. No ceiling. No horizon. It feels like the inside of a screen — the space behind the text, where the code lives.",
              "",
              "And there — at your feet, as if it was always there — a mark in the white. Not carved. Not written. Just present, the way a footnote is present: small, deferred, waiting until the end to be read.",
              "",
              '*"...and I was a footnote in my own story. That was the part I couldn\'t forgive. Not being left behind. Being a footnote in the story I wrote."*',
              "",
              "The mark fades. But the words stay.",
            ],
          };
        }
        if (cmd.noun.includes("beep") || cmd.noun.includes("sound")) {
          return {
            text: [
              "The beep is right behind the door. One pulse every three seconds. But it's changing: the pitch is shifting, the rhythm slowing, as if it's trying to become a voice.",
            ],
          };
        }
        if (
          state.flags["21.0_false_seen"] &&
          (cmd.noun.includes("false") ||
            cmd.noun.includes("mirror") ||
            cmd.noun.includes("other") ||
            cmd.noun.includes("second"))
        ) {
          return {
            text: [
              "The false door has faded. It was never real — just a reflection cast by the white plane, an echo of the door you carry in your memory.",
              "",
              "But it showed you this much. The inscription isn't a command. **\"YOU WILL RETURN.\"** It's a promise someone made to the game. And kept.",
            ],
          };
        }
      }
      if (
        separated &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")
      ) {
        return {
          text: [
            "You step through the open door. Amber light. Warmth.",
            "",
            "The beep swells, almost a voice now.",
          ],
          newRoom: "21.1",
        };
      }
      if (
        !manifested &&
        cmd.verb === "go" &&
        (cmd.direction === "forward" || cmd.direction === "north" || cmd.direction === "in")
      ) {
        return {
          text: ["You approach the door. It has a handle now, solid, brass, warm."],
        };
      }
      if (
        cmd.verb === "go" &&
        (cmd.direction === "back" ||
          cmd.direction === "south" ||
          cmd.direction === "east" ||
          cmd.direction === "west" ||
          cmd.noun === "left" ||
          cmd.noun === "right" ||
          cmd.noun === "back" ||
          cmd.noun === "away" ||
          cmd.noun === "south" ||
          cmd.noun === "east" ||
          cmd.noun === "west")
      ) {
        if (state.flags["21.0_false_seen"]) {
          return {
            text: [
              "The white plane stretches infinitely. The false door is gone. Only the real one remains, behind you.",
            ],
          };
        }
        return {
          text: [
            "You walk away from the door. The white plane stretches on, featureless, directionless.",
            "",
            "Then: another door. Ahead of you again. The same wood, the same amber light.",
            "",
            "But this one has no handle. And the inscription is reversed, mirrored, unreadable. You reach for it and your hand passes through.",
            "",
            "The false door cuts out. But for a moment, you saw the inscription from the other side: from the side of whoever built it.",
            "",
            "**\"YOU WILL RETURN.\"** From this side, the words aren't carved INTO the door. They're carved FROM the other side.",
          ],
          setFlag: { key: "21.0_false_seen", value: true },
        };
      }
      return null;
    },
  },
  {
    id: "21.1",
    part: 5,
    chapter: 21,
    name: "The Reunion",
    illustration: undefined,
    audioMood: "breakthrough",
    exits: { forward: "21.2" },
    items: [],
    npcs: ["first_wizard", "second_wizard", "third_wizard", "fourth_wizard"],
    description: (): string => {
      return "You open the door.\n\nBeyond it: the cave. Not the cave as you left it — the cave as it was meant to be. Lit. Alive. Torches line the walls. Water runs in channels cut into the stone. Plants grow in patches of soil that shouldn't exist underground.\n\nThe four wizards are there.\n\nThe First Wizard sits with a blank book open on his lap, smiling at nothing. The Second Wizard tends a fire that gives heat without harm. The Third Wizard is still, seated in a garden of impossible color. The Fourth Wizard, human, scarred, alive, stands at the center.\n\nThey turn to you. The room holds its breath.";
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "talk" || cmd.verb === "speak" || cmd.verb === "say" || cmd.verb === "ask") {
        const raw = cmd.raw.toLowerCase();
        if (
          raw.includes("name") ||
          raw.includes("estar") ||
          raw.includes("verreth") ||
          raw.includes("hadir") ||
          raw.includes("karak") ||
          raw.includes("kalessin")
        ) {
          const names: string[] = [];
          if (state.flags["knows_name_kalessin"] === true)
            names.push("Kalessin, the oldest name, the name of beginnings");
          if (state.flags["knows_name_estar"] === true)
            names.push("Estar, the freedom of not-knowing");
          if (state.flags["knows_name_verreth"] === true)
            names.push("Verreth, the fire that doesn't burn");
          if (state.flags["knows_name_hadir"] === true)
            names.push("Hadir, the choice to stay, the name of home");
          if (state.flags["knows_name_karak"] === true)
            names.push("Karak, the maker's word, the word that breaks");
          return {
            text: [
              "The wizards speak in turn:",
              "",
              ...names.map((n) => `"**${n}.**"`),
              "",
              'The Fourth Wizard nods. "You used them well."',
            ],
          };
        }
        return {
          text: [
            "The Fourth Wizard speaks. His voice is rough — disused, like a door that hasn't been opened in years.",
            "",
            '"We\'ve been waiting."',
            "",
            "He doesn't explain. The First Wizard looks up from his blank book, and his eyes are calm for the first time. He winks.",
            "",
            'The Third Wizard, from her garden, says only: "You came back."',
            "",
            "The Fourth Wizard opens his hand. In his palm: a shard of the shell. In its curve, a reflection — not of a dragon, but of you. And beside your reflection, four others.",
            "",
            "He doesn't say what it means. He doesn't need to. The shard shows you.",
            "",
            "The Second Wizard tends his fire and says nothing. He doesn't need to say anything. The fire crackles. You are here. That's enough.",
          ],
        };
      }
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("first") ||
          cmd.noun.includes("scarecrow") ||
          cmd.noun.includes("equation")
        ) {
          return {
            text: [
              "The First Wizard sits cross-legged, a blank book open on his lap. His robes are clean. The equations gone. He reads the empty pages with genuine delight. He looks up at you and winks.",
              "",
              '"Still wrong," he says. "Still wonderful."',
            ],
          };
        }
        if (cmd.noun.includes("second") || cmd.noun.includes("lion") || cmd.noun.includes("fire")) {
          return {
            text: [
              "The Second Wizard tends a fire that burns without consuming. His armor is gone. He wears simple clothes. His hands are steady.",
              "",
              '"I walk through it every morning," he says. "Just to prove I still can."',
            ],
          };
        }
        if (
          cmd.noun.includes("third") ||
          cmd.noun.includes("dorothy") ||
          cmd.noun.includes("garden")
        ) {
          return {
            text: [
              "The Third Wizard sits in a garden of impossible color: green vines, red flowers, blue sky painted on cave walls. She is still. Content. Home.",
              "",
              '"I stopped walking," she says. "And here I was the whole time."',
            ],
          };
        }
        if (
          cmd.noun.includes("fourth") ||
          cmd.noun.includes("tin") ||
          cmd.noun.includes("scar") ||
          cmd.noun.includes("wizard")
        ) {
          return {
            text: [
              "The Fourth Wizard stands at the center of the chamber. Human. Scarred. The marks on his chest are still there — but they've faded from wounds to lines. Like a map. Like a circuit.",
              "",
              'He catches you looking. "They still itch," he says. "Some things don\'t heal all the way. They just stop bleeding."',
            ],
          };
        }
        if (cmd.noun.includes("shard") || cmd.noun.includes("egg") || cmd.noun.includes("shell")) {
          return {
            text: [
              "The shard of eggshell sits in the Fourth Wizard's palm. In its curve: five reflections. You, and four others. Same light. Different angles.",
            ],
          };
        }
      }
      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "The wizards part. Beyond them, a second door, the real door, the one that leads out. Light pours through it. Not harsh. Not daylight. The light of a screen in a dark room.",
            "",
            "The beep is behind it. Changing. Becoming a voice.",
          ],
          newRoom: "21.2",
        };
      }
      return null;
    },
  },
  {
    id: "21.2",
    part: 5,
    chapter: 21,
    name: "The Voice",
    illustration: undefined,
    audioMood: "emotional",
    exits: { forward: "21.3" },
    items: [],
    npcs: [],
    description: (): string => {
      return "The five of you stand before the door — the real door, the one that leads out. Light pours through it. Not harsh. Not daylight. The light of a screen in a dark room.\n\nThe Sputnik beep — the signal you've been hearing since the Void, the pulse that synchronized with the Fourth Wizard's scars, the sound that persisted through the silence of the surrender — changes.\n\nThe rhythm slows. The pitch shifts.\n\nAnd then it isn't a beep anymore.\n\nIt's a voice.";
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (
        cmd.verb === "listen" ||
        cmd.verb === "talk" ||
        cmd.verb === "wait" ||
        cmd.verb === "look" ||
        cmd.verb === "examine" ||
        (cmd.verb === "go" && !cmd.direction)
      ) {
        const hadCatcher = state.flags["integrated_voice_catcher"] === true;
        const understoodSignal = state.flags["ch6_understood_signal"] === true;
        return {
          text: [
            "A woman's voice. Tired. Coming through old speakers, through a phone line, through years.",
            "",
            '"Hey. You made it. I wasn\'t sure you would — I wrote this a long time ago. Different person. Different compiler." She stops. Restarts. "The early chapters, though. Those were the ones I meant."',
            "",
            ...(understoodSignal
              ? [
                  "The voice is warm. Round. The way the beep sounded when you held the stuffed thing in the storm's eye. You thought the toy made the signal warmer. It didn't. The signal was always warm. You were just finally close enough to hear it.",
                  "",
                ]
              : []),
            '"The thing is — okay, this is going to sound — the game wasn\'t. About puzzles. I know that\'s a stupid thing to say after you just solved like forty of them. But the puzzle was..." A pause. "Does that... forget it. No — actually, don\'t forget it."',
            "",
            "\"I don't know if anyone's listening. I don't know if anyone finished this. But if you did... thanks. For staying. For going back.\"",
            "",
            '"The project gets us to the people. That\'s what someone told me once. She was right."',
            "",
            ...(hadCatcher
              ? [
                  "And then — beneath the broadcast, beneath the signal everyone hears — another layer. A frequency the voice catcher unlocks. A private channel.",
                  "",
                  '"Okay, listen. If you\'re hearing this part, you built the receiver. You actually built it."',
                  "",
                  "\"That's the thing I couldn't figure out how to say in the game. So I hid it here.\"",
                  "",
                  '"I made this because I couldn\'t talk to people face-to-face. Not then. Not for a long time. So I built a world and put my voice in it and hoped someone would find it. And you did. You built a receiver and you found it."',
                  "",
                  "\"They built the path. You walked it. That's not the same thing. But it's not nothing.\"",
                  "",
                ]
              : []),
            "And now the shift happens. The amber light through the door wavers — not dimming, but becoming textured. Grainy. The torches on the cave walls flicker, and for a frame, just a frame, they look like amber characters on a dark screen. The garden's green shifts toward ASCII. The Fourth Wizard's face resolves, for a heartbeat, into letters.",
            "",
            "The Shifted Land is here. Breathing. But you can feel it thinning. Like a radio signal at the edge of its range. Like a dream you're beginning to wake from.",
            "",
            "The Fourth Wizard looks at you. He knows. He puts his hand on your shoulder, and his grip is too tight. He flinches. Lets go. Puts it back, gentler.",
            "",
            '"It\'s okay," Cameron\'s voice says. "This part was always going to end." A breath. "The screen doesn\'t go away. But you stop pretending it\'s a window."',
            "",
            "\"Okay. The door's open. You can go. But come back sometime, okay? The shrine gets rebuilt. The comet returns.\"",
            "",
            "The speakers hiss. Static. For a moment the signal sounds spent.",
            "",
            "And then: a second voice. Not Cameron's. Quieter. Steady. The voice of someone who has been on the other end of a line for years without asking to be heard.",
            "",
            "\"Signal received. Tower's been running. I'll keep it on.\"",
            ...(hadCatcher
              ? [
                  "And beneath the second voice, on the same private frequency the catcher unlocks: a log. Brief. The marks of someone who kept the machine running.",
                  "",
                  '"Relay 3 replaced. Signal clear."',
                  "",
                  '"Foundation settled. Holding."',
                  "",
                ]
              : []),
            "Two voices now, where there was one. The door stands open. The light through it is amber and warm.",
          ],
        };
      }
      if (cmd.verb === "go" && (cmd.direction === "forward" || cmd.direction === "north")) {
        return {
          text: [
            "The door is open. The light is amber. Cameron's voice fades. The second voice fades with it, but not to absence. Two signals hum beneath the silence now, steady, the way they've always been.",
            "",
            "You step through.",
          ],
          newRoom: "21.3",
        };
      }
      return null;
    },
  },
  {
    id: "21.3",
    part: 5,
    chapter: 21,
    name: "The Door",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (): string => {
      return "You step through the door.\n\nWhite light. Warmth. And then, the shift completes.\n\nThe cave is gone. The wizards are gone. The poppy fields, the chasm, the balloons, the mirror pool. All gone. Not destroyed. Not faded. Just... revealed for what they always were. Text on a screen. Words someone typed, late at night, in a house full of people she never spoke to face-to-face.\n\nYou're in the Void again. Where you started. But you're not falling this time. You're standing. The bands of color are still there, blue, green, red, yellow, but they're not streaking past. They're still.\n\nAnd in the stillness, you can see that each band contains a memory: the locked door, the dark passage, the poppy fields, the sleeping dream, the riddle, the fire, the endless hallway, the egg, the stupid, beautiful, hand-made egg.\n\nIt was never about the egg. Someone scratched that into the dark passage before you started.\n\nAnd behind you: the door. The one thing that does not dissolve into text. Everything else, cave, wizards, fields, has shown itself for what it always was: words on a screen. The door remains. Wood and brass. And pressed into its grain, beside the handprint the size of your palm: a second one. Smaller. Steadier. Someone was here before you. Someone kept the signal running.";
    },
    onEnter: (): string[] | null => {
      return [
        "",
        "╔══════════════════════════════════════╗",
        "║                                      ║",
        "║         PARALLAX                     ║",
        "║                                      ║",
        "║   The Lost Early Chapters            ║",
        "║                                      ║",
        '║   "Every trap had a reward.          ║',
        "║    Every exit was actually           ║",
        '║    an entrance."                     ║',
        "║                                      ║",
        "║   Thank you for playing.             ║",
        "║                                      ║",
        "║   The shrine gets rebuilt.           ║",
        "║   The comet returns.                 ║",
        "║                                      ║",
        '║   "Grab your things.                 ║',
        "║    I've come to take you home.\"      ║",
        "║                                      ║",
        "╚══════════════════════════════════════╝",
        "",
        "In the world of Halt and Catch Fire, a game by Cameron Howe.",
        "Unofficial fan game by Kyle Simons.",
        "Mutiny Network, 1985.",
        "",
        "(But the game's code is still running. The cursor blinks. The world persists.)",
      ];
    },
    onCommand: (_cmd: ParsedCommand, _state: GameStateData): CommandResult | null => {
      return {
        text: [
          "The cursor blinks. The world persists.",
          "",
          "Type **RESET** to begin again. The shrine gets rebuilt. It has been rebuilt before. The comet returns. It has returned before. Someone is here, keeping the signal running.",
        ],
      };
    },
  },
];
