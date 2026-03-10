declare global {
  interface Window {
    appInfo: {
      runtime: {
        chrome: string;
        electron: string;
        node: string;
      };
    };
    markdownApi: {
      renderMarkdown: (markdown: string) => string;
    };
  }
}

export {};
