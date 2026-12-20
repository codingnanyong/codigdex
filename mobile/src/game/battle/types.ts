import type { MonsterDefinition } from "@codigdex/game-core/domain/chapters/types";
import type { StoredGameStateV3 } from "@codigdex/game-core/save/schema";

export interface BattleContext {
  monster: MonsterDefinition;
  sourceEventId?: string;
  victoryId: string;
}

export interface BattleResult extends BattleContext {
  correct: number;
  total: number;
  passed: boolean;
  newCapture: boolean;
  beforeCapture: StoredGameStateV3;
}
