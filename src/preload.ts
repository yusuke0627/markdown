import { contextBridge } from "electron";
import { renderMarkdown } from "./markdown/parser";

contextBridge.exposeInMainWorld("appInfo", {
  runtime: {
    chrome: process.versions.chrome,
    electron: process.versions.electron,
    node: process.versions.node
  }
});

contextBridge.exposeInMainWorld("markdownApi", {
  renderMarkdown
});
