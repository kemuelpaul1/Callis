import React from "react";
import { FabGroup } from "./FabGroup";

export const FlashcardsFAB = () => {
  const handleCreate = () => {
    console.log("Create Flashcard Set");
    // router.push("/general/create-flashcard-set");
  };

  const handlePlay = () => {
    console.log("Study Flashcards");
  };

  return <FabGroup onPressPlus={handleCreate} onPressPlay={handlePlay} />;
};
