import { describe, expect, it } from 'vitest';
import { beds, foundIn, matches, tagName, UNTAGGED } from './beds';

const note = (id: string, title: string, tags: string[] = []) => ({ id, data: { title, tags } });

const NOTES = [
  note('raft', 'Raft', ['distributed_system', 'consensus']),
  note('paxos', 'Paxos', ['distributed_system', 'consensus']),
  note('cap', 'CAP theorem', ['distributed_system', 'consistency']),
  note('splay', 'Splay tree', ['data_structures', 'trees']),
  note('heap', 'Heap', ['data_structures']),
  note('tmux', 'tmux', ['tools']),
  note('loose', 'A loose note'),
];

describe('the beds', () => {
  it('go from the fullest to the emptiest, by name among equals, with the untagged last', () => {
    expect(beds(NOTES).map((bed) => bed.tag)).toEqual(['distributed_system', 'data_structures', 'tools', UNTAGGED]);
  });

  it('hold their notes from A to Z by title', () => {
    expect(beds(NOTES)[0]!.notes.map((n) => n.data.title)).toEqual(['CAP theorem', 'Paxos', 'Raft']);
  });

  it('count their subtags, the most frequent first, leaving out the bed itself', () => {
    expect(beds(NOTES)[0]!.subtags).toEqual([
      { tag: 'consensus', count: 2 },
      { tag: 'consistency', count: 1 },
    ]);
  });
});

describe('a tag', () => {
  it('reads with spaces for its underscores', () => {
    expect(tagName('distributed_system')).toBe('distributed system');
  });
});

describe('the search', () => {
  it('finds a title whatever its case and accents', () => {
    expect(matches('KONSENZ', 'vztah konsenzu a detekce', [])).toBe(true);
    expect(matches('ukazk', 'Ukázková poznámka', [])).toBe(true);
  });

  it('finds a note by a tag, as the list words it', () => {
    expect(matches('fault tol', 'Byzantine failure', ['distributed_system', 'fault_tolerance'])).toBe(true);
  });

  it('answers every note when empty and none that it misses', () => {
    expect(matches('  ', 'Raft', [])).toBe(true);
    expect(matches('raft', 'Paxos', ['consensus'])).toBe(false);
  });
});

describe('the found text', () => {
  it('is the part of the title the search matched, accents and all', () => {
    const title = 'vztah konsenzu a Ukázková';
    const found = foundIn('UKAZ', title)!;
    expect(title.slice(found.start, found.end)).toBe('Ukáz');
  });

  it('is the title\'s own characters even when one is written decomposed', () => {
    const title = 'Uka\u0301zkova\u0301';
    const found = foundIn('kova', title)!;
    expect(title.slice(found.start, found.end)).toBe('kova\u0301');
  });

  it('is nothing for an empty search or one the title lacks', () => {
    expect(foundIn(' ', 'Raft')).toBeUndefined();
    expect(foundIn('paxos', 'Raft')).toBeUndefined();
  });
});
