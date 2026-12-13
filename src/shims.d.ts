declare module '@deepseek-ai/dsh-tools' {
  export function defineTool<T extends { name: string }>(definition: T): T;
}
