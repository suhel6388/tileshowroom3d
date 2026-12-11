"use client";

import React from "react";
import { ROOM_TIMELINE, type RoomOverlayItem } from "@/components/RoomTimelineOverlays";

export interface FloatingProgressNavProps {
  /** ID of the currently active room, or null if outside all room ranges. */
  activeRoomId: string | null;
  /** Whether the initial preload has completed. */
  isVisible: boolean;
  /** Callback invoked when the user clicks a room dot/line to jump to it. */
  onSelectRoom: (room: RoomOverlayItem) => void;
}

export default function FloatingProgressNav({
  activeRoomId,
  isVisible,
  onSelectRoom,
}: FloatingProgressNavProps) {
  return (
    <nav
      aria-label="Room progress navigation"
      className={`fixed top-1/2 right-5 z-30 -translate-y-1/2 transition-opacity duration-500 sm:right-8 ${
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <ul className="flex flex-col items-end gap-3.5">
        {ROOM_TIMELINE.map((room) => {
          const isActive = room.id === activeRoomId;

          return (
            <li key={room.id}>
              <button
                type="button"
                onClick={() => onSelectRoom(room)}
                aria-label={`Jump to ${room.name}`}
                aria-current={isActive ? "step" : undefined}
                className="group flex cursor-pointer items-center gap-3 py-1 focus:outline-none"
              >
                <span
                  className={`text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-300 ${
                    isActive
                      ? "translate-x-0 text-[#F3E29F] opacity-100"
                      : "translate-x-1 text-white/60 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"
                  }`}
                >
                  {room.name}
                </span>

                <span
                  className={`block h-[2px] rounded-full transition-all duration-300 ease-out ${
                    isActive
                      ? "w-7 bg-[#D4AF37] shadow-[0_0_10px_rgba(212,175,55,0.7)]"
                      : "w-3 bg-white/35 group-hover:w-5 group-hover:bg-[#D4AF37]/75"
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
