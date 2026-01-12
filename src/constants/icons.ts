import { CalendarIconFilled } from "@/src/assets/icons/filled/calendar-filled";
import { LibraryIconFilled } from "@/src/assets/icons/filled/library-filled";
import { FolderFilledIcon } from "../assets/icons/filled/folder-filled";
import { PlusIconFilled } from "../assets/icons/filled/plus-filled";
import { ProfileFilledIcon } from "../assets/icons/filled/profile-filled";
import { CalendarOutlinedIcon } from "../assets/icons/outlined/calendar-outlined";
import { LibraryOutlinedIcon } from "../assets/icons/outlined/library-outlined";
import { NotesOutlinedIcon } from "../assets/icons/outlined/notes-outlined";
import { ProfileOutlinedIcon } from "../assets/icons/outlined/profile-outlined";

export const USER_ICONS = {
  "notes-outlined": NotesOutlinedIcon,
  "folder-filled": FolderFilledIcon,
} as const;

export const SYSTEM_ICONS = {
  "library-filled": LibraryIconFilled,
  "calendar-filled": CalendarIconFilled,
  "profile-filled": ProfileFilledIcon,
  "profile-outlined": ProfileOutlinedIcon,
  "calendar-outlined": CalendarOutlinedIcon,
  "library-outlined": LibraryOutlinedIcon,
  "folder-filled": FolderFilledIcon,
  "notes-outlined": NotesOutlinedIcon,
  "plus-filled": PlusIconFilled,
} as const;

export const ICONS = {
  ...USER_ICONS,
  ...SYSTEM_ICONS,
} as const;

export type ICON_NAMES = keyof typeof USER_ICONS | keyof typeof SYSTEM_ICONS;

export type ICON_PROPS = {
  size?: number;
  color?: string;
};
