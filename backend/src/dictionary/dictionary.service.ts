import { Injectable, OnModuleInit } from '@nestjs/common';
import { Trie } from './utils/trie';
import { join } from 'path';
import { readFileSync } from 'fs';

@Injectable()
export class DictionaryService implements OnModuleInit {
  private trie: Trie;

  constructor() {
    this.trie = new Trie();
  }

  onModuleInit() {
    this.loadScrabbleDictionary();
  }

  private loadScrabbleDictionary(): void {
    try {
      const filePath = join(__dirname, 'data', 'collins-word-list.txt');
      const fileContent = readFileSync(filePath, 'utf-8');
      const words = fileContent
        .split('\n')
        .map((word) => word.trim().toUpperCase())
        .filter((word) => word.length > 0);
      this.trie.addWordsFromArray(words);
    } catch (error) {
      console.error('Error loading dictionary file:', error);
      throw new Error('Failed to load dictionary file');
    }
  }

  isValidWord(word: string): boolean {
    //console.log('Validating word:', word);
    return this.trie.hasWord(word.toUpperCase());
  }
}
