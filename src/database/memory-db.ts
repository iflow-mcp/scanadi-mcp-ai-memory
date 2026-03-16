// Simple in-memory database for testing when PostgreSQL is not available
export class MemoryDatabase {
  private memories: Map<string, any> = new Map();
  private nextId = 1;

  async create(data: any): Promise<any> {
    const memoryId = this.nextId.toString();
    this.nextId++;
    const memory = {
      id: memoryId,
      created_at: new Date(),
      updated_at: new Date(),
      ...data,
    };
    this.memories.set(memoryId, memory);
    return memory;
  }

  async search(query: string): Promise<any[]> {
    const results: any[] = [];
    for (const [_, memory] of this.memories.entries()) {
      const content = JSON.stringify(memory.content || '');
      if (content.toLowerCase().includes(query.toLowerCase())) {
        results.push(memory);
      }
    }
    return results;
  }

  async list(): Promise<any[]> {
    return Array.from(this.memories.values());
  }

  async getById(id: string): Promise<any | undefined> {
    return this.memories.get(id);
  }

  async update(id: string, updates: any): Promise<any | undefined> {
    const memory = this.memories.get(id);
    if (memory) {
      const updated = {
        ...memory,
        ...updates,
        updated_at: new Date(),
      };
      this.memories.set(id, updated);
      return updated;
    }
    return undefined;
  }

  async delete(id: string): Promise<boolean> {
    return this.memories.delete(id);
  }

  async getStats(): Promise<any> {
    return {
      totalMemories: this.memories.size,
      types: {},
      tags: [],
    };
  }
}

export const memoryDb = new MemoryDatabase();