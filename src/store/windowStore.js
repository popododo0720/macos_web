import { create } from "zustand";

const initialWindows = {
  about: {
    isOpen: false,
    isMinimized: false,
    zIndex: 10,
    position: { x: 96, y: 104 },
  },
  projects: {
    isOpen: false,
    isMinimized: false,
    zIndex: 11,
    position: { x: 220, y: 148 },
  },
  contact: {
    isOpen: false,
    isMinimized: false,
    zIndex: 12,
    position: { x: 360, y: 196 },
  },
  resume: {
    isOpen: false,
    isMinimized: false,
    zIndex: 13,
    position: { x: 520, y: 132 },
  },
  terminal: {
    isOpen: false,
    isMinimized: false,
    zIndex: 14,
    position: { x: 160, y: 236 },
  },
};

const focusWindowState = (state, id, updates = {}) => {
  const nextZIndex = state.zIndexCounter + 1;

  return {
    windows: {
      ...state.windows,
      [id]: {
        ...state.windows[id],
        ...updates,
        zIndex: nextZIndex,
      },
    },
    activeWindow: id,
    zIndexCounter: nextZIndex,
  };
};

export const useWindowStore = create((set) => ({
  windows: initialWindows,
  activeWindow: null,
  zIndexCounter: 20,

  openWindow: (id) =>
    set((state) =>
      focusWindowState(state, id, {
        isOpen: true,
        isMinimized: false,
      }),
    ),

  closeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isOpen: false,
          isMinimized: false,
        },
      },
      activeWindow: state.activeWindow === id ? null : state.activeWindow,
    })),

  minimizeWindow: (id) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          isMinimized: true,
        },
      },
      activeWindow: state.activeWindow === id ? null : state.activeWindow,
    })),

  focusWindow: (id) => set((state) => focusWindowState(state, id)),

  moveWindow: (id, position) =>
    set((state) => ({
      windows: {
        ...state.windows,
        [id]: {
          ...state.windows[id],
          position,
        },
      },
    })),
}));
