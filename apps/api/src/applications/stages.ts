/**
 * Funil de candidaturas: cada candidatura anda pelas etapas ativas na
 * ordem abaixo e pode encerrar em qualquer ponto (rejeitada, desistência
 * ou proposta aceita). Voltar uma etapa é permitido (processo real nem
 * sempre anda para frente), mas etapa encerrada não reabre sozinha —
 * reabrir é uma decisão explícita de quem usa, fora desta regra.
 */
export const activeStages = [
  'applied',
  'screening',
  'test',
  'interview',
  'offer',
] as const;

export const closedStages = ['rejected', 'withdrawn', 'hired'] as const;

export type ActiveStage = (typeof activeStages)[number];
export type ClosedStage = (typeof closedStages)[number];
export type Stage = ActiveStage | ClosedStage;

export function isClosed(stage: Stage): stage is ClosedStage {
  return (closedStages as readonly Stage[]).includes(stage);
}

/** Próxima etapa ativa, ou undefined na última/encerrada. */
export function nextStage(stage: Stage): ActiveStage | undefined {
  const index = (activeStages as readonly Stage[]).indexOf(stage);
  if (index < 0 || index === activeStages.length - 1) return undefined;
  return activeStages[index + 1];
}

export function canTransition(from: Stage, to: Stage): boolean {
  if (from === to || isClosed(from)) return false;
  if (isClosed(to)) return true;
  const fromIndex = activeStages.indexOf(from);
  const toIndex = activeStages.indexOf(to);
  // Avança ou volta uma etapa por vez; pular etapas esconde o funil.
  return Math.abs(toIndex - fromIndex) === 1;
}
