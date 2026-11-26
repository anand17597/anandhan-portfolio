"use client";

import { createContext, useContext, useState } from "react";

const MediaContext = createContext({
  activeId: null,
  openMedia: () => {},
  closeMedia: () => {},
});

/**
 * Coordinates the active media item for the lightbox viewer across sections.
 */
export function MediaProvider({ children }) {
  const [activeId, setActiveId] = useState(null);

  return (
    <MediaContext.Provider
      value={{
        activeId,
        openMedia: (id) => setActiveId(id),
        closeMedia: () => setActiveId(null),
      }}
    >
      {children}
    </MediaContext.Provider>
  );
}

export function useMediaViewer() {
  return useContext(MediaContext);
}
