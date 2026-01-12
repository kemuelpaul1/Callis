import { router } from "expo-router";
import React from "react";
import { FabGroup } from "./FabGroup";

interface Props {
  collectionId: string;
}

export const QuizzesFAB = ({ collectionId }: Props) => {
  const handleCreate = () => {
    // Navigate to create quiz screen (we need to make this too, presumably)
    // Or just create a quiz directly?
    // Usually "Plus" means create new item.
    // Let's assume there is a create-quiz screen or we use existing create-question logic but wrapped.
    // Ideally we should create a Quiz first then add questions.
    // For now, let's point to a new route we might need: /general/create-quiz
    router.push({
      pathname: "/general/create-quiz",
      params: {
        id: collectionId,
      },
    });
  };

  const handlePlay = () => {
    // Play logic might be different for a list of quizzes.
    // Maybe play all? Or play a random one?
    // Or maybe this FAB is just for adding.
    // If we are in Quizzes list, pressing Play might be ambiguous.
    // But FabGroup has it. Let's just log for now or disable if not needed.
    console.log("Play random quiz?");
  };

  return <FabGroup onPressPlus={handleCreate} onPressPlay={handlePlay} />;
};
