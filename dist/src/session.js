import { compile, maskComments } from './logo.js';
import { vocabulary } from './assist.js';

// Source equality is exact. A saved draft can differ from the active program.
export class Session {
  constructor(source = '') {
    this.draft = this.activeSource = this.saved = source;
    this.program = compile(source);
    this.filename = '';
    this.history = [];
  }
  get dirty() { return this.draft !== this.saved; }
  get unapplied() { return this.draft !== this.activeSource; }
  apply() {
    const program = compile(this.draft);
    this.program = program;
    this.activeSource = this.draft;
    return program;
  }
  command(source) {
    const program = compile(source, this.program.procedures);
    if (program.procedures.size !== this.program.procedures.size) {
      throw new Error('Use TO at the start of the prompt to open a definition draft.');
    }
    return program;
  }
  prepareLoad(source, filename) {
    return { source, filename, program: compile(source) };
  }
  commitLoad(candidate) {
    this.draft = this.activeSource = this.saved = candidate.source;
    this.filename = candidate.filename;
    this.program = candidate.program;
  }
  confirmSaved(source) { this.saved = source; }
  remember(source) {
    this.history.push(source);
    if (this.history.length > 100) this.history.shift();
  }
  activeVocabulary() {
    const signatures = [...this.program.procedures.values()].map(p => `TO ${p.name} ${p.inputs.map(i => ':' + i).join(' ')}`).join('\n');
    return vocabulary(signatures).filter(item => !item.name.startsWith(':') && !['EDIT', 'ED'].includes(item.name)).concat([
      { name: 'EDIT', signature: 'EDIT [name]', hint: 'Open the program draft. A name selects an active procedure.' },
      { name: 'ED', signature: 'ED [name]', hint: 'Open the program draft.' }
    ]);
  }
  editSelection(name) {
    if (!this.program.procedures.has(name)) throw new Error(`No active procedure named ${name}.`);
    const titles = maskComments(this.draft).matchAll(/^[^\S\r\n]*TO[^\S\r\n]+([A-Za-z][A-Za-z0-9_]*)[^\r\n]*/gim);
    const match = [...titles].find(title => title[1].toUpperCase() === name);
    return match ? { start: match.index, end: match.index + match[0].length } : null;
  }
  reset() {
    this.draft = this.activeSource = this.saved = this.filename = '';
    this.program = compile('');
    this.history = [];
  }
}
