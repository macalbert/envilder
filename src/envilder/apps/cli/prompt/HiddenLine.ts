export type HiddenLineOutcome =
  | { readonly kind: 'value'; readonly value: string }
  | { readonly kind: 'empty' }
  | { readonly kind: 'multipleLines' }
  | { readonly kind: 'cancelled' };

type EscapeState = 'none' | 'started' | 'csi' | 'singleShift';

const CTRL_C = '\x03';
const CTRL_D = '\x04';
const BACKSPACE = '\b';
const CTRL_U = '\x15';
const ESCAPE = '\x1b';
const DELETE = '\x7f';
const LINE_ENDINGS: readonly string[] = ['\r', '\n', CTRL_D];

function isControl(character: string): boolean {
  return (character < ' ' && character !== '\t') || character === DELETE;
}

/**
 * The line a person types on a terminal in raw mode, where the keys that edit
 * it arrive as characters. It keeps reading after Enter to notice a paste with
 * more lines, which would otherwise be cut and reach the shell as commands.
 */
export class HiddenLine {
  private characters: string[] = [];
  private escape: EscapeState = 'none';
  private isSubmitted = false;
  private isCancelled = false;
  private hasMoreLines = false;

  feed(text: string): void {
    for (const character of text) {
      this.accept(character);
    }
  }

  get outcome(): HiddenLineOutcome | undefined {
    if (this.isCancelled) {
      return { kind: 'cancelled' };
    }
    if (!this.isSubmitted) {
      return undefined;
    }
    if (this.hasMoreLines) {
      return { kind: 'multipleLines' };
    }
    if (this.characters.length === 0) {
      return { kind: 'empty' };
    }
    return { kind: 'value', value: this.characters.join('') };
  }

  private accept(character: string): void {
    if (this.isCancelled || this.belongsToEscape(character)) {
      return;
    }
    if (character === CTRL_C) {
      this.isCancelled = true;
      return;
    }
    if (this.isSubmitted) {
      this.hasMoreLines ||= !isControl(character) && character.trim() !== '';
      return;
    }
    if (isControl(character)) {
      this.press(character);
      return;
    }
    this.characters.push(character);
  }

  private press(key: string): void {
    if (LINE_ENDINGS.includes(key)) {
      this.isSubmitted = true;
      return;
    }
    if (key === DELETE || key === BACKSPACE) {
      this.characters.pop();
      return;
    }
    if (key === CTRL_U) {
      this.characters = [];
    }
  }

  private belongsToEscape(character: string): boolean {
    if (character === ESCAPE) {
      this.escape = 'started';
      return true;
    }
    const state = this.escape;
    this.escape = 'none';
    if (state === 'none' || isControl(character)) {
      return false;
    }
    if (state === 'started' && character === '[') {
      this.escape = 'csi';
    }
    if (state === 'started' && character === 'O') {
      this.escape = 'singleShift';
    }
    if (state === 'csi' && character < '@') {
      this.escape = 'csi';
    }
    return true;
  }
}
