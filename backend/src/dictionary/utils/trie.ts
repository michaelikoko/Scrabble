class TrieNode {
  children: Map<string, TrieNode>;
  isWordEnd: boolean;

  constructor() {
    this.children = new Map<string, TrieNode>();
    this.isWordEnd = false;
  }
}

class Trie {
  rootNode: TrieNode;

  constructor() {
    this.rootNode = new TrieNode();
  }

  addWord(word: string): void {
    let currentNode = this.rootNode;

    for (const letter of word) {
      if (!currentNode.children.has(letter)) {
        currentNode.children.set(letter, new TrieNode());
      }
      currentNode = currentNode.children.get(letter) as TrieNode;
    }
    currentNode.isWordEnd = true;
  }

  hasWord(word: string): boolean {
    let currentNode = this.rootNode;
    for (const letter of word) {
      if (!currentNode.children.has(letter)) {
        return false;
      }
      currentNode = currentNode.children.get(letter) as TrieNode;
    }
    return currentNode.isWordEnd;
  }

  addWordsFromArray(words: string[]): void {
    for (const word of words) {
      this.addWord(word);
    }
  }
}

export { Trie };
