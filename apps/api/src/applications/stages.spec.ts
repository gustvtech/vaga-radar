import { describe, expect, it } from 'vitest';
import { canTransition, isClosed, nextStage } from './stages';

describe('nextStage', () => {
  it('anda pelo funil na ordem', () => {
    expect(nextStage('applied')).toBe('screening');
    expect(nextStage('interview')).toBe('offer');
  });

  it('não tem próxima na última etapa ativa nem nas encerradas', () => {
    expect(nextStage('offer')).toBeUndefined();
    expect(nextStage('rejected')).toBeUndefined();
  });
});

describe('canTransition', () => {
  it('permite avançar e voltar uma etapa', () => {
    expect(canTransition('applied', 'screening')).toBe(true);
    expect(canTransition('test', 'screening')).toBe(true);
  });

  it('bloqueia pular etapas e ficar na mesma', () => {
    expect(canTransition('applied', 'interview')).toBe(false);
    expect(canTransition('test', 'test')).toBe(false);
  });

  it('permite encerrar de qualquer etapa ativa', () => {
    expect(canTransition('applied', 'rejected')).toBe(true);
    expect(canTransition('offer', 'hired')).toBe(true);
    expect(canTransition('interview', 'withdrawn')).toBe(true);
  });

  it('não reabre candidatura encerrada', () => {
    expect(canTransition('rejected', 'applied')).toBe(false);
    expect(canTransition('hired', 'offer')).toBe(false);
  });
});

describe('isClosed', () => {
  it('separa etapas ativas das encerradas', () => {
    expect(isClosed('interview')).toBe(false);
    expect(isClosed('withdrawn')).toBe(true);
  });
});
