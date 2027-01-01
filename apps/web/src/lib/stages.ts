export interface StageOption {
  id: string;
  name: string;
}

/** Colunas do funil exibidas na tela inicial; o kanban vem na próxima etapa. */
export const pipelineStages: readonly StageOption[] = [
  { id: 'applied', name: 'Aplicada' },
  { id: 'screening', name: 'Triagem' },
  { id: 'test', name: 'Teste' },
  { id: 'interview', name: 'Entrevista' },
  { id: 'offer', name: 'Proposta' },
];

export function stageLabel(id: string): string {
  return pipelineStages.find((stage) => stage.id === id)?.name ?? id;
}
