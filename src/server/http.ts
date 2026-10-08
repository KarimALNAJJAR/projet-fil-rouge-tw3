// Séance 5 — serveur HTTP natif (sans framework).
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { listTasks, createTask } from "../tasks/store.js";
import type { TaskStatus } from "../tasks/Task.js";

function sendJson(res: ServerResponse, status: number, body: unknown): void {
  const payload = JSON.stringify(body);
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(payload);
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk: Buffer) => {
      data += chunk.toString("utf-8");
    });
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

export function createApp() {
  return createServer(async (req, res) => {
    const url = req.url ?? "/";
    const method = req.method ?? "GET";

    if (url === "/tasks" && method === "GET") {
      sendJson(res, 200, { items: listTasks(), total: listTasks().length });
      return;
    }

    if (url === "/tasks" && method === "POST") {
      try {
        const raw = await readBody(req);
        const parsed = JSON.parse(raw) as { title?: unknown; status?: unknown };
        if (typeof parsed.title !== "string" || parsed.title.trim() === "") {
          sendJson(res, 400, { error: "Le champ 'title' est requis." });
          return;
        }
        const status = (parsed.status === "doing" || parsed.status === "done"
          ? parsed.status
          : "todo") as TaskStatus;
        const task = createTask(parsed.title, status);
        sendJson(res, 201, task);
      } catch {
        sendJson(res, 400, { error: "Corps JSON invalide." });
      }
      return;
    }

    if (method === "GET") {
      sendJson(res, 404, { error: "Route inconnue" });
      return;
    }
    sendJson(res, 405, { error: "Méthode non autorisée" });
  });
}
