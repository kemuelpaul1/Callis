import React from "react";
import { FabGroup } from "./FabGroup";

export const NotesFAB = () => {
  const handleCreate = () => {
    console.log("Create Note");
    // router.push("/general/create-note");
  };

  const handlePlay = () => {
    console.log("Review Notes");
  };

  return <FabGroup onPressPlus={handleCreate} onPressPlay={handlePlay} />;
};
