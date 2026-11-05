// Séance 8 — store MongoDB (driver officiel).
import { MongoClient, type Collection, ObjectId } from "mongodb";
import type { Task, TaskStatus } from "./Task.js";
import type { TaskRepository } from "./repository.js";

interface TaskDocument {
  _id: ObjectId;
  title: string;
  status: TaskStatus;
  createdAt: Date;
}

const URI = process.env["MONGODB_URI"] ?? "mongodb://localhost:27017";
const DB_NAME = "tw3_tasks";
const COLLECTION = "tasks";

export async function createMongoStore(): Promise<TaskRepository> {
  const client = new MongoClient(URI);
  await client.connect();
  const collection: Collection<TaskDocument> = client.db(DB_NAME).collection(TaskDocument_COLLECTION());

  function toTask(doc: TaskDocument): Task {
    return {
      id: doc._id.toHexString(),
      title: doc.title,
      status: doc.status,
      createdAt: doc.createdAt,
    };
  }

  return {
    async listTasks() {
      const docs = await collection.find({}).toArray();
      return docs.map(toTask);
    },
    async createTask(title: string, status: TaskStatus = "todo") {
      if (title.trim().length === 0) throw new Error("Titre vide interdit");
      const doc: TaskDocument = {
        _id: new ObjectId(),
        title,
        status,
        createdAt: new Date(),
      };
      await collection.insertOne(doc);
      return toTask(doc);
    },
    async findTask(id: string) {
      if (!ObjectId.isValid(id)) return undefined;
      const doc = await collection.findOne({ _id: new ObjectId(id) });
      return doc ? toTask(doc) : undefined;
    },
    async updateTask(id: string, patch) {
      if (!ObjectId.isValid(id)) return undefined;
      const update: Partial<TaskDocument> = {};
      if (patch.title !== undefined) update.title = patch.title;
      if (patch.status !== undefined) update.status = patch.status;
      const doc = await collection.findOneAndUpdate(
        { _id: new ObjectId(id) },
        { $set: update },
        { returnDocument: "after" },
      );
      return doc ? toTask(doc) : undefined;
    },
    async deleteTask(id: string) {
      if (!ObjectId.isValid(id)) return false;
      const res = await collection.deleteOne({ _id: new ObjectId(id) });
      return res.deletedCount === 1;
    },
  };
}

function TaskDocument_COLLECTION(): string {
  return COLLECTION;
}
