import { describe, expect, it } from 'vitest';
import {
  HiddenLine,
  type HiddenLineOutcome,
} from '../../../../../src/envilder/apps/cli/prompt/HiddenLine';

type LineCase = {
  readonly name: string;
  readonly typed: readonly string[];
  readonly expected: HiddenLineOutcome;
};

function value(text: string): HiddenLineOutcome {
  return { kind: 'value', value: text };
}

const CASES: readonly LineCase[] = [
  { name: 'EnterIsCarriageReturn', typed: ['abc\r'], expected: value('abc') },
  { name: 'EnterIsLineFeed', typed: ['abc\n'], expected: value('abc') },
  { name: 'LineEndsWithCtrlD', typed: ['abc\x04'], expected: value('abc') },
  {
    name: 'KeysArriveOneByOne',
    typed: ['a', 'b', '\r'],
    expected: value('ab'),
  },
  {
    name: 'SpacesSurroundTheValue',
    typed: [' a b \r'],
    expected: value(' a b '),
  },
  { name: 'ValueHasATab', typed: ['a\tb\r'], expected: value('a\tb') },
  {
    name: 'BackspaceFollowsAnEmoji',
    typed: ['a💥\x7f\r'],
    expected: value('a'),
  },
  { name: 'BackspaceIsCtrlH', typed: ['ab\b\r'], expected: value('a') },
  {
    name: 'BackspaceHasNothingToErase',
    typed: ['\x7fa\r'],
    expected: value('a'),
  },
  { name: 'CtrlUErasesTheLine', typed: ['abc\x15d\r'], expected: value('d') },
  {
    name: 'ArrowsArePressed',
    typed: ['a\x1b[D\x1bOCb\r'],
    expected: value('ab'),
  },
  {
    name: 'ArrowIsSplit',
    typed: ['a\x1b', '[', 'Db\r'],
    expected: value('ab'),
  },
  {
    name: 'PasteIsBracketed',
    typed: ['\x1b[200~abc\x1b[201~\r'],
    expected: value('abc'),
  },
  { name: 'EscapePrecedesEnter', typed: ['a\x1b\r'], expected: value('a') },
  {
    name: 'ControlKeysArePressed',
    typed: ['a\x01\x1ab\r'],
    expected: value('ab'),
  },
  {
    name: 'PasteEndsWithLineBreaks',
    typed: ['abc\r\n\r\n'],
    expected: value('abc'),
  },
  { name: 'NothingIsTyped', typed: ['\r'], expected: { kind: 'empty' } },
  {
    name: 'EverythingIsErased',
    typed: ['a\x7f\r'],
    expected: { kind: 'empty' },
  },
  {
    name: 'PasteHasSeveralLines',
    typed: ['-----BEGIN-----\rfake'],
    expected: { kind: 'multipleLines' },
  },
  {
    name: 'SecondLineArrivesLater',
    typed: ['fake-first\r', 'fake-second\r'],
    expected: { kind: 'multipleLines' },
  },
  {
    name: 'PasteStartsWithALineBreak',
    typed: ['\nabc\n'],
    expected: { kind: 'multipleLines' },
  },
  {
    name: 'CtrlCFollowsText',
    typed: ['abc\x03'],
    expected: { kind: 'cancelled' },
  },
  {
    name: 'CtrlCFollowsEnter',
    typed: ['abc\r', '\x03'],
    expected: { kind: 'cancelled' },
  },
];

describe('HiddenLine', () => {
  it.each(CASES.map((lineCase) => [lineCase.name, lineCase] as const))(
    'Should_ReadTheLine_When_%s',
    (_name, { typed, expected }) => {
      // Arrange
      const sut = new HiddenLine();

      // Act
      for (const text of typed) {
        sut.feed(text);
      }

      // Assert
      expect(sut.outcome).toEqual(expected);
    },
  );

  it('Should_HaveNoOutcome_When_EnterWasNotPressed', () => {
    // Arrange
    const sut = new HiddenLine();

    // Act
    sut.feed('abc');

    // Assert
    expect(sut.outcome).toBeUndefined();
  });
});
