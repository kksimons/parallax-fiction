import type { Room, ParsedCommand, GameStateData, CommandResult } from "$lib/engine/types";

export const CH12_ROOMS: Room[] = [
  {
    id: "12.0",
    part: 4,
    chapter: 12,
    name: "The Descent",
    illustration: undefined,
    audioMood: "explore",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc = "The caves fill with water.\n\n";
      desc +=
        "Not suddenly — gradually. The crystal walls weep, the floor floods ankle-deep, then knee-deep, then you're swimming. The water is clear and cold and heavy. Your movements slow. Sound changes, everything muffled, distant, as if heard through glass.\n\n";
      desc +=
        "The beep sinks. The signal that was a melody in the storm, a voice in the caves, becomes a low thrum here — felt more than heard, vibrating in your chest. The signal is heavier underwater. Slower. As if it's carrying weight.\n\n";
      desc +=
        "Ahead: structures. Stone arches. Columns. A temple — submerged, ancient, built when the water was lower or built to be underwater from the start. Bells hang from the arches, and they ring — not with sound but with vibration. Each bell sends a pulse through the water that you feel in your bones.\n\n";
      desc +=
        "The temple is dark. But there is light, ahead, deep in the structure. A glow. Blue-green, steady, alive.";

      return desc;
    },
    onEnter: (state: GameStateData): string[] | null => {
      if (!state.visitedRooms.includes("12.0")) {
        return [
          "",
          "╔══════════════════════════════════",
          "║  Part IV  ·  Chapter 12: The Sunken Temple",
          "╚══════════════════════════════════",
          "",
        ];
      }
      return null;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (cmd.noun.includes("bell")) {
          return {
            text: [
              "Stone bells, hung from arches. They don't ring with sound, underwater, sound is muffled. Instead they vibrate. Each bell sends a low-frequency pulse through the water, felt in the chest. The pulses layer: a chord made of pressure.",
              "",
              "The bells are the temple's voice. Someone tuned them. Someone arranged them to play a specific chord, the same three notes as the melody in the storm.",
            ],
          };
        }
        if (
          cmd.noun.includes("water") ||
          cmd.noun.includes("flood") ||
          cmd.noun.includes("submerge")
        ) {
          return {
            text: [
              "The water is clear, cold, dense. Not seawater — a heavier weight. Mineral water, perhaps. It holds light differently, bending it, slowing it. Everything seen through the water is slightly displaced, a parallax effect.",
            ],
          };
        }
        if (
          cmd.noun.includes("temple") ||
          cmd.noun.includes("structure") ||
          cmd.noun.includes("arch") ||
          cmd.noun.includes("column") ||
          cmd.noun.includes("glow") ||
          cmd.noun.includes("light")
        ) {
          return {
            text: [
              "A temple built of stone, designed for submersion. The arches channel water flow. The columns create harmonic resonance. This wasn't flooded — it was built underwater, and the blue-green glow comes from deeper inside, from something that still burns.",
            ],
          };
        }
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep is a low thrum underwater — felt in the chest, not heard. The bells add their chord: the same three notes from the storm melody. For a moment the water itself seems to hold a breath.",
          ],
        };
      }

      if (
        (cmd.raw.match(/^(?:ring|strike|hit|touch|shake|play|sound)\b/) ||
          (cmd.verb === "use" && cmd.noun.includes("bell"))) &&
        cmd.noun.includes("bell")
      ) {
        return {
          text: [
            "You strike the nearest bell. No sound underwater — but the vibration passes through you, deep in the bones, in the chest. The three-note chord from the storm.",
            "",
            "The beep harmonizes with it. For a moment the temple is a single chord, signal and structure in tune.",
          ],
          audioCue: "chime",
        };
      }

      if (cmd.verb === "turn" && cmd.noun.includes("bell")) {
        if (state.flags["ch12_bells_tuned"]) {
          return {
            text: [
              "The bells are already tuned. The chord holds — three notes locked into the storm's melody, resonating through the water.",
              "",
              "The name is still there, half-formed, in the sustain. The temple gave you what it had.",
            ],
          };
        }
        return {
          text: [
            "You adjust the bells, turning them by fractions of a degree. The three notes shift — dissonant, closer, closer. When they match the storm's melody, the chord locks.",
            "",
            "The temple resonates. The water vibrates in your teeth, your sternum. For one held breath, beep and bells and water are a single tone.",
            "",
            "And in that tone, almost a word. Almost a name.",
            "",
            "Then it's gone. The bells settle. The beep sinks back. But something in the water remembers the shape of it.",
          ],
          setFlag: { key: "ch12_bells_tuned", value: true },
          audioCue: "chime",
        };
      }

      if (cmd.raw.includes("breathe")) {
        return {
          text: [
            "The water fills your lungs. You wait to drown. You don't.",
            "",
            "Cold, mineral-heavy, breathable. The temple changed the water, or changed you.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" ||
          cmd.direction === "north" ||
          cmd.direction === "deeper" ||
          cmd.direction === "down" ||
          cmd.noun.includes("swim") ||
          cmd.noun.includes("dive"))
      ) {
        return {
          text: [
            "You swim deeper into the temple. The water presses. The bells vibrate. The glow brightens.",
            "",
            "You pass through an arch — and the temple opens into a hall.",
          ],
          newRoom: "12.1",
        };
      }

      return null;
    },
  },
  {
    id: "12.1",
    part: 4,
    chapter: 12,
    name: "The Hologram Hall",
    illustration: undefined,
    audioMood: "emotional",
    exits: {},
    items: [],
    npcs: [],
    description: (_state: GameStateData): string => {
      let desc =
        "A hall, vast, underwater, lit by the blue-green glow. The glow comes from the walls: projected light, holographic, moving. Images suspended in the water like living stained glass.\n\n";
      desc += "The holograms show hands.\n\n";
      desc +=
        "Hands building. Hands carving. Hands placing a stone, threading a wire, pressing a palm to glass. The same hands — long-fingered, capable, scarred — appearing and disappearing in the projections, building everything you've seen. The cave. The balloons. The garden. The palace. The labyrinth. Each one a brief flicker of the figure's hands at work.\n\n";
      desc +=
        "And in the center of the hall: a pedestal. On the pedestal: a pair of hands. Not real — projected. Holographic. But solid enough to cast light. They hang in the water, open, palms up, as if offering a gift.\n\n";
      desc +=
        "At the far end of the hall: a door. Solid stone, seamless, no handle, no hinge. Two handprint-shaped recesses flank it, one on each side, carved into the frame at shoulder height. Neither glows. The door is shut, and the stone does not look like it has moved in a very long time.\n\n";
      desc +=
        "To the east, a narrow passage splits off from the hall — half-choked with coral and pale algae, the holographic light thinning to almost nothing inside it. But there is a glow of its own in there, faint, pulsing slower than the pedestal and out of step with it. Something the main hall does not show you.\n\n";
      desc += "An inscription on the pedestal:\n\n";
      desc += '> **"These hands built the world."**\n\n';
      desc += '> **"These hands broke it."**\n\n';
      desc += '> **"These hands will open the door."**\n\n';
      desc +=
        "The beep is loud here, underwater-loud, vibrating through your entire body. The signal pulses in time with the holographic hands. It's coming from them.";

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const firstActivated = state.flags["ch12_hands_first"] === true;
      const secondActivated = state.flags["ch12_hands_second"] === true;
      const both = firstActivated && secondActivated;

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          cmd.noun.includes("door") ||
          cmd.noun.includes("gate") ||
          cmd.noun.includes("recess") ||
          cmd.noun.includes("exit")
        ) {
          if (both) {
            return {
              text: [
                "The door stands open. Blue-green light pours through the seam, and beyond it, air, surface, sky. Both recesses glow now, steady and synchronized. The threshold hums, ready for you to pass through.",
              ],
            };
          }
          const lit = (firstActivated ? 1 : 0) + (secondActivated ? 1 : 0);
          const litLine =
            lit === 0
              ? "Neither recess glows. Both handprints sit dark in the frame."
              : "Only one recess glows. The other sits dark, waiting.";
          return {
            text: [
              "The door is solid stone, seamless, no handle, no hinges, no keyhole. Two handprint-shaped recesses flank it, carved into the doorframe at shoulder height. One on each side.",
              "",
              litLine,
              "",
              "The door will not yield. Whatever opens it wants both recesses lit, both hands given.",
            ],
          };
        }
        if (cmd.noun.includes("hand") || cmd.noun.includes("palm") || cmd.noun.includes("finger")) {
          return {
            text: [
              "The holographic hands on the pedestal are detailed, every scar, every callus, every line. The same hands you've seen throughout the journey: in the labyrinth mirror, in the frozen throne, in the handprint on the glass.",
              "",
              "Builder's hands. Maker's hands. The hands that carved the cave and built the palace and planted the garden and wrote the messages and pressed the handprint into the mirror.",
              "",
              "They hang open, palms up. Offering. The fingers curl around an invisible object, a gift they're giving. Their handiwork.",
            ],
          };
        }
        if (
          cmd.noun.includes("passage") ||
          cmd.noun.includes("alcove") ||
          cmd.noun.includes("side") ||
          cmd.noun.includes("east") ||
          cmd.noun.includes("coral") ||
          cmd.noun.includes("algae")
        ) {
          return {
            text: [
              "A narrow passage breaks off the east wall of the hall — barely wide enough to swim through single-file. Coral has webbed across its mouth, and the holographic light dies a few feet in. But there is a glow of its own deeper inside: a slow pulse, out of rhythm with the pedestal, as if the hall were keeping time with a pulse it doesn't want to acknowledge. Something is back there.",
            ],
          };
        }
        if (
          cmd.noun.includes("hologram") ||
          cmd.noun.includes("projection") ||
          cmd.noun.includes("image") ||
          cmd.noun.includes("wall")
        ) {
          return {
            text: [
              "The holographic projections cycle through the figure's work:",
              "",
              "Hands carving the cave passages. Hands threading the balloon baskets. Hands planting the clockwork garden's first gear. Hands carving the crab messages. Hands pressing the ice around the frozen throne. Hands scratching the oldest message into crystal.",
              "",
              "Everything you've seen. Everything you've walked through. Built by the same hands.",
            ],
          };
        }
        if (
          cmd.noun.includes("inscrip") ||
          cmd.noun.includes("pedestal") ||
          cmd.noun.includes("text") ||
          cmd.noun.includes("carv")
        ) {
          return {
            text: [
              '> **"These hands built the world."**',
              '> **"These hands broke it."**',
              '> **"These hands will open the door."**',
            ],
          };
        }
      }

      if (
        cmd.verb === "use" &&
        (cmd.noun.includes("hand") ||
          cmd.noun.includes("palm") ||
          cmd.raw.includes("place hand") ||
          cmd.raw.includes("touch"))
      ) {
        if (both) {
          return {
            text: [
              "You touch the hands again. Offering and sustaining, together. The door behind you stands open. There is nothing more to give here, only to go through.",
            ],
            audioCue: "chime",
          };
        }
        if (!firstActivated) {
          if (secondActivated) {
            return {
              text: [
                "You place your hands against the holographic hands, palms up, offering.",
                "",
                "The projection synchronizes. Your hands and the maker's hands overlap, same scars, same shape. And now, completing the circuit, the other hands answer from the alcove: palms down, holding.",
                "",
                "Both recesses flare. The door shudders. Stone grinds on stone, and for the first time in a long time the seam splits. Light spills through.",
                "",
                "The maker's hands offered. These hands came later — bracing what cracked.",
                "",
                "The door is open.",
              ],
              setFlag: { key: "ch12_hands_first", value: true },
              audioCue: "chime",
            };
          }
          return {
            text: [
              "You place your hands against the holographic hands.",
              "",
              "The hands glow. Your hands and the maker's overlap, same size, same shape, same scars. One of the door's recesses lights up, blue-green.",
              "",
              "But the circuit is incomplete. The structure needs more than an offering.",
            ],
            setFlag: { key: "ch12_hands_first", value: true },
            audioCue: "chime",
          };
        }
        return {
          text: [
            "You touch the hands again. They glow at your touch, the offering remembered. One recess beside the door burns steadily.",
            "",
            "But the other stays dark. The structure needs more than an offering. Somewhere, another pair of hands waits to be found.",
          ],
        };
      }

      if (cmd.verb === "listen") {
        return {
          text: [
            "The beep pulses through the water. The bells vibrate. The holographic hands flicker in time. But listen closely and there is a second rhythm underneath, slower, steadier, drifting from the east passage, out of step with the pedestal. Two pulses, almost two heartbeats. The signal is trying to become a voice, and it has been trying since the Void.",
          ],
        };
      }

      if (cmd.raw.includes("breathe")) {
        return {
          text: [
            "The water still moves through your lungs. Cold, mineral-thick.",
            "",
            "You've stopped noticing the wrongness of it.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "forward" ||
          cmd.direction === "north" ||
          cmd.direction === "out" ||
          cmd.noun.includes("swim") ||
          cmd.noun.includes("dive"))
      ) {
        if (both) {
          return {
            text: [
              "You swim upward. The temple recedes below you — bells, holograms, the maker's hands — sinking back into the deep.",
              "",
              "You break the surface. Gasping. Cold air. The water drains from your lungs.",
              "",
              "Ahead: ice. White. Blue. The aurora already dancing overhead.",
            ],
            newRoom: "13.0",
          };
        }
        const lit = (firstActivated ? 1 : 0) + (secondActivated ? 1 : 0);
        const doorAttempts = (state.flags["ch12_door_attempts"] as number | undefined) ?? 0;
        const doorLines: string[] = [
          "You swim toward the door. It does not yield.",
          "",
          lit === 0
            ? "Two handprint-shaped recesses flank it. Neither glows."
            : "Two handprint-shaped recesses flank it. Only one glows. The other is dark.",
          "",
        ];
        if (doorAttempts >= 1 && lit === 1) {
          doorLines.push(
            'One recess glows. The other is dark. The inscription said "these hands will open the door" — plural. Two pairs.',
          );
          doorLines.push("");
        }
        doorLines.push("The door waits for both hands to be given.");
        return {
          text: doorLines,
          setFlag: { key: "ch12_door_attempts", value: doorAttempts + 1 },
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "east" ||
          cmd.noun.includes("passage") ||
          cmd.noun.includes("alcove") ||
          cmd.noun.includes("side"))
      ) {
        return {
          text: [
            "You turn east and squeeze into the narrow passage, pushing past curtains of coral and pale algae. The hall's blue-green light fades behind you.",
            "",
            "The slower pulse grows louder, felt in the teeth, in the skull.",
          ],
          newRoom: "12.2",
        };
      }

      return null;
    },
  },
  {
    id: "12.2",
    part: 4,
    chapter: 12,
    name: "The Overgrown Alcove",
    illustration: undefined,
    audioMood: "mystery",
    exits: {},
    items: [],
    npcs: [],
    description: (state: GameStateData): string => {
      const cleared = state.flags["ch12_second_cleared"] === true;
      let desc =
        "The passage opens into a small chamber off the main hall, an alcove, almost an afterthought, pressed against the temple's flank where the columns meet the wall.\n\n";
      desc +=
        "It is dimmer here. The holographic light of the hall barely reaches; instead the chamber glows with its own faint source, slow and steady, out of rhythm with the pedestal outside. The water is thicker — silted, warm, alive with drifting spores and pale motes.\n\n";
      desc +=
        "Everything is overgrown. Coral fans clamp to the walls. Pale algae hangs in curtains. Mineral deposits crust the stonework like frost — calcium and salt layered over centuries of submersion. The growth has half-swallowed whatever this chamber was built to hold.\n\n";
      if (cleared) {
        desc +=
          "You have cleared the growth from the ceiling. Above you, a second pair of holographic hands is revealed, projected upward, palms down, fingers spread, pressing against the stone as if bracing the roof. As if reinforcing the structure from below.\n\n";
        desc += "These are not the maker's hands.";
      } else {
        desc +=
          "On the ceiling, a glow hides behind a crust of coral and mineral scale — the suggestion of a shape. Hands, maybe. Projected light, faint, smothered under centuries of growth. You can't make out the gesture. Whatever it is, the temple has been quietly burying it.";
      }

      return desc;
    },
    onCommand: (cmd: ParsedCommand, state: GameStateData): CommandResult | null => {
      const cleared = state.flags["ch12_second_cleared"] === true;
      const firstActivated = state.flags["ch12_hands_first"] === true;
      const secondActivated = state.flags["ch12_hands_second"] === true;
      const both = firstActivated && secondActivated;

      const wantsClearTarget =
        cmd.noun.includes("coral") ||
        cmd.noun.includes("algae") ||
        cmd.noun.includes("growth") ||
        cmd.noun.includes("deposit") ||
        cmd.noun.includes("scale") ||
        cmd.noun.includes("crust") ||
        cmd.noun.includes("hand") ||
        cmd.noun.includes("palm") ||
        cmd.noun.includes("ceiling") ||
        cmd.noun.includes("projection") ||
        cmd.noun.includes("overgrowth") ||
        cmd.noun === "";
      const isClearVerb =
        cmd.verb === "rub" ||
        cmd.verb === "bathe" ||
        !!cmd.raw.match(/clear|clean|scrape|remove|pry|brush|wipe|sweep|tear|pull|chip|knock/);

      if (!cleared && isClearVerb && wantsClearTarget) {
        return {
          text: [
            "You work at the crust, brushing the algae aside, prying the coral fans loose, scraping the mineral scale from the stone. It comes away in flakes and slow clouds of silt that drift downward through the water.",
            "",
            "What emerges is a second pair of hands.",
            "",
            "Holographic, like the ones in the hall — but projected upward, against the ceiling. Palms down. Fingers spread wide, pressing flat against the stone above, as if holding it. As if bearing the weight of everything the temple built on top of it.",
            "",
            "And these are not the maker's hands.",
            "",
            "Broader. Steadier. Scarred differently — not the scars of carving and breaking, but the scars of holding things together. Of gripping too long. Of catching what falls. The calluses sit in different places: not where a chisel bites, but where a structure is braced.",
            "",
            "There is no pedestal here. No inscription. Whoever these hands belong to, the maker did not carve them a monument. The temple buried them instead — let the coral grow over them, let the water silt in. As if the hall outside was the maker's story, and this alcove was the part left out.",
            ],
            setFlag: { key: "ch12_second_cleared", value: true },
          audioCue: "chime",
        };
      }

      if (cleared && isClearVerb && wantsClearTarget) {
        return {
          text: [
            "The growth is already cleared. Above you, the second pair of hands waits, palms down against the ceiling, steady, ready to be touched.",
          ],
        };
      }

      if (cmd.verb === "examine" || (cmd.verb === "look" && cmd.noun)) {
        if (
          !cleared &&
          (cmd.noun.includes("hand") ||
            cmd.noun.includes("palm") ||
            cmd.noun.includes("projection") ||
            cmd.noun.includes("glow") ||
            cmd.noun.includes("ceiling") ||
            cmd.noun.includes("shape") ||
            cmd.noun.includes("light"))
        ) {
          return {
            text: [
              "Behind the crust of coral and mineral scale, a faint projection pulses, the shape of hands, you think, but you can't read the gesture. The growth covers them completely. You'd need to clear it away to see them properly.",
            ],
          };
        }
        if (
          cmd.noun.includes("coral") ||
          cmd.noun.includes("algae") ||
          cmd.noun.includes("growth") ||
          cmd.noun.includes("deposit") ||
          cmd.noun.includes("scale") ||
          cmd.noun.includes("crust")
        ) {
          return {
            text: [
              "Centuries of marine growth, coral fans, pale algae, calcium and salt scale. It has sealed this chamber like a vault, burying whatever the temple placed here. It would brush away with some effort.",
            ],
          };
        }
        if (
          cleared &&
          (cmd.noun.includes("hand") ||
            cmd.noun.includes("palm") ||
            cmd.noun.includes("finger") ||
            cmd.noun.includes("projection"))
        ) {
          return {
            text: [
              "The second pair of hands hangs above you, pressed to the ceiling, palms down. Holding.",
              "",
              "Broader than the maker's hands, and steadier. The scars run differently — not the maker's cuts and breaks, but the marks of someone who gripped and braced and kept things from falling. The calluses sit where structures are held, not where they are carved.",
              "",
              "No pedestal. No monument. But as you look closer — scratched into the stone beside the right wrist, small, nearly consumed by residual scale — a single letter.",
              "",
              "> **D.**",
              "",
              "The same initial as the voice in the whispering caves. The one who wrote: *\"If you're reading this, you're not alone. We all fell. We all walked.\"* And then came here — to the deep temple, to the cracked structure — and braced it with hands the maker never carved a name for.",
            ],
          };
        }
        if (
          cmd.noun.includes("alcove") ||
          cmd.noun.includes("chamber") ||
          cmd.noun.includes("room") ||
          cmd.noun.includes("wall") ||
          cmd.noun.includes("silt") ||
          cmd.noun.includes("water")
        ) {
          return {
            text: [
              "A small chamber off the main hall, dim and silted and overgrown. Warmer than the hall, and quieter, the bells barely reach here. The only pulse is the chamber's own: slow, steady, out of step with the pedestal outside. Something in here keeps its own time.",
            ],
          };
        }
      }

      if (
        !cleared &&
        cmd.verb === "use" &&
        (cmd.noun.includes("hand") ||
          cmd.noun.includes("palm") ||
          cmd.noun.includes("projection") ||
          cmd.raw.includes("touch"))
      ) {
        return {
          text: [
            "You reach for the shape behind the growth, but the coral and scale are too thick. You can't reach the projection beneath. You'd need to clear the growth away first.",
          ],
        };
      }

      if (
        cleared &&
        cmd.verb === "use" &&
        (cmd.noun.includes("hand") ||
          cmd.noun.includes("palm") ||
          cmd.raw.includes("place hand") ||
          cmd.raw.includes("touch") ||
          cmd.raw.includes("press"))
      ) {
        if (both) {
          return {
            text: [
              "You press your hands to the second pair again. Holding and offering, together. From the hall you feel the door's answer, a low harmonic as both recesses lock into step. The way is open.",
            ],
            audioCue: "chime",
          };
        }
        if (!secondActivated) {
          if (firstActivated) {
            return {
              text: [
                "You reach up and press your hands against the second pair, palms down, against the ceiling. Holding.",
                "",
                "The projection synchronizes. Your hands overlap the broader, steadier hands. And from the hall, the maker's hands answer, palms up, offering. The two find each other across the stone.",
                "",
                "Both recesses flare. You feel it more than see it, a deep harmonic as the door's seam splits somewhere out in the hall. Light floods back through the passage.",
                "",
                "The broader hands pulse once — brighter, warmer — and in that pulse, a sound. Not the beep. An older note, carried in the projection itself the way a recording carries a voice after the speaker has left the room.",
                "",
                "Barely audible beneath the water:",
                "",
                '> **"I kept the signal running."**',
                "",
                "Then the light dims. The hands hold steady. The words dissolve into the current.",
                "",
                "The door is open. It waits in the hall.",
              ],
              setFlag: { key: "ch12_hands_second", value: true },
              audioCue: "chime",
            };
          }
          return {
            text: [
              "You reach up and press your hands against the second pair, palms down, against the ceiling. Holding.",
              "",
              "The hands glow. The broader, steadier hands overlap yours. Out in the hall, one of the door's recesses answers, a faint blue-green catches at the edge of the passage.",
              "",
              "But the offering hasn't been made. The structure needs to receive before it can sustain.",
            ],
            setFlag: { key: "ch12_hands_second", value: true },
            audioCue: "chime",
          };
        }
        return {
          text: [
            "You press your hands to the second pair again. They glow at your touch, the holding remembered. One recess out in the hall burns steadily.",
            "",
            "But the offering hasn't been made. The structure needs to receive before it can sustain. Out in the hall, the maker's hands wait, palms up.",
          ],
        };
      }

      if (cmd.verb === "listen") {
        if (cleared) {
          return {
            text: [
              "Two pulses now, layered: the maker's quick beat from the hall, and this slower, steadier beat from the alcove. Out of step — but when you hold still and let them wash through you, they almost sync. Two rhythms that were never meant to be one, but that the temple needs both of.",
            ],
          };
        }
        return {
          text: [
            "A slow pulse, steadier than the hall's, rising from whatever is buried under the growth on the ceiling. It feels like patience. Like a voice that has been waiting, quietly, for centuries.",
          ],
        };
      }

      if (cmd.raw.includes("breathe")) {
        return {
          text: [
            "Here the water is warmer. Silted. It moves through your lungs the same as the rest, thick and patient.",
            "",
            "Even this chamber keeps you breathing.",
          ],
        };
      }

      if (
        cmd.verb === "go" &&
        (cmd.direction === "back" ||
          cmd.direction === "west" ||
          cmd.direction === "out" ||
          cmd.noun.includes("swim") ||
          cmd.noun.includes("dive"))
      ) {
        return {
          text: [
            "You swim back through the narrow passage, brushing past the coral, and out into the blue-green glow of the hall.",
          ],
          newRoom: "12.1",
        };
      }

      return null;
    },
  },
];
