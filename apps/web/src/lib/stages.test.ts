import { describe, expect, it } from 'vitest';
import { pipelineStages, stageLabel } from './stages';

describe('pipelineStages', () => {
  it('traz o funil na ordem aplicada → proposta', () => {
    expect(pipelineStages.map((stage) => stage.id)).toEqual([
      'applied',
      'screening',
      'test',
      'interview',
      'offer',
    ]);
  });
});

describe('stageLabel', () => {
  it('traduz etapa conhecida e mantém desconhecida como veio', () => {
    expect(stageLabel('interview')).toBe('Entrevista');
    expect(stageLabel('desconhecida')).toBe('desconhecida');
  });
});
