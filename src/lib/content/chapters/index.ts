import type { Room } from "$lib/engine/types";
import { CH1_ROOMS } from "./ch1_the_falling";
import { CH2_ROOMS } from "./ch2_poppy_fields";
import { CH3_ROOMS } from "./ch3_four_wizards";
import { CH4_ROOMS } from "./ch4_balloons";
import { CH5_ROOMS } from "./ch5_cloud_sea";
import { CH6_ROOMS } from "./ch6_the_storm";
import { CH7_ROOMS } from "./ch7_glass_city";
import { CH8_ROOMS } from "./ch8_drylands";
import { CH9_ROOMS } from "./ch9_shifting_labyrinth";
import { CH10_ROOMS } from "./ch10_clockwork_garden";
import { CH11_ROOMS } from "./ch11_whispering_caves";
import { CH12_ROOMS } from "./ch12_sunken_temple";
import { CH13_ROOMS } from "./ch13_frozen_north";
import { CH14_ROOMS } from "./ch14_mirror_maze";
import { CH15_ROOMS } from "./ch15_the_wasteland";
import { CH16_ROOMS } from "./ch16_signal_tower";
import { CH17_ROOMS } from "./ch17_crossroads_revisited";
import { CH18_ROOMS } from "./ch18_surrender_room";
import { CH19_ROOMS } from "./ch19_white_plane";
import { CH20_ROOMS } from "./ch20_parallax_closes";

const ALL_ROOMS: Room[] = [
  ...CH1_ROOMS,
  ...CH2_ROOMS,
  ...CH3_ROOMS,
  ...CH4_ROOMS,
  ...CH5_ROOMS,
  ...CH6_ROOMS,
  ...CH7_ROOMS,
  ...CH8_ROOMS,
  ...CH9_ROOMS,
  ...CH10_ROOMS,
  ...CH11_ROOMS,
  ...CH12_ROOMS,
  ...CH13_ROOMS,
  ...CH14_ROOMS,
  ...CH15_ROOMS,
  ...CH16_ROOMS,
  ...CH17_ROOMS,
  ...CH18_ROOMS,
  ...CH19_ROOMS,
  ...CH20_ROOMS,
];

export function getRoom(roomId: string): Room | undefined {
  return ALL_ROOMS.find((r) => r.id === roomId);
}

export {
  CH1_ROOMS,
  CH2_ROOMS,
  CH3_ROOMS,
  CH4_ROOMS,
  CH5_ROOMS,
  CH6_ROOMS,
  CH7_ROOMS,
  CH8_ROOMS,
  CH9_ROOMS,
  CH10_ROOMS,
  CH11_ROOMS,
  CH12_ROOMS,
  CH13_ROOMS,
  CH14_ROOMS,
  CH15_ROOMS,
  CH16_ROOMS,
  CH17_ROOMS,
  CH18_ROOMS,
  CH19_ROOMS,
  CH20_ROOMS,
};
