declare global {
  interface Window {
    electron: {
      openTerminal(cwd: string): Promise<void>;
      onMenuClone(callback: (path: string) => void): void;
      platform: string;
    };
  }
}
export {};
