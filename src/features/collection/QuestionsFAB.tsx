import { router } from "expo-router";
import React from "react";
import { FabGroup } from "./FabGroup";
interface Props {
  collectionId: string;
  existingCount: number;
}

export const QuestionsFAB = ({ collectionId, existingCount }: Props) => {
  const handleCreate = () => {
    // Navigate to create question
    router.push({
      pathname: "/general/create-question",
      params: {
        id: collectionId,
        existingCount: existingCount,
      },
    });
  };

  const handlePlay = () => {
    router.push({
      pathname: "/general/play-questions",
      params: { id: collectionId },
    });
  };

  return <FabGroup onPressPlus={handleCreate} onPressPlay={handlePlay} />;
};
