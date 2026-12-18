import { useEffect, useState } from "react";
import { loadProgressionLesson, type LearningLesson } from "@codigdex/quiz-content/progression";

interface LoadedLesson {
  stageId?: string;
  lesson?: LearningLesson;
  failed?: boolean;
}

/** A late topic chunk must never replace the lesson for a newer checkpoint. */
export function useLearningLesson(stageId?: string) {
  const [loaded, setLoaded] = useState<LoadedLesson>({});
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    if (!stageId) return () => { active = false; };
    void loadProgressionLesson(stageId).then(
      lesson => { if (active) setLoaded({ stageId, lesson }); },
      () => { if (active) setLoaded({ stageId, failed: true }); },
    );
    return () => { active = false; };
  }, [stageId, attempt]);

  const current = loaded.stageId === stageId ? loaded : undefined;
  return {
    lesson: current?.lesson,
    failed: current?.failed ?? false,
    loading: !!stageId && !current,
    retry() {
      setLoaded({});
      setAttempt(value => value + 1);
    },
  };
}
