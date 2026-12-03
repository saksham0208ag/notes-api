
import { beforeAll, afterAll, beforeEach, describe, expect, it } from "@jest/globals";
import mongoose from "mongoose";
import request from "supertest";
import { MongoMemoryServer } from "mongodb-memory-server";

import app from "../src/app";
import Note from "../src/models/note.model";

let mongoServer: MongoMemoryServer;

beforeAll(async () => {
  console.log("Starting in-memory MongoDB...");

mongoServer = await MongoMemoryServer.create({
  binary: {
    version: "7.0.14"
  }
});

  console.log("MongoDB started:", mongoServer.getUri());

  await mongoose.connect(mongoServer.getUri());

  console.log("Mongoose connected successfully");
}, 60000);

afterAll(async () => {
  if (mongoose.connection.readyState !== 0) {
    await mongoose.disconnect();
  }

  if (mongoServer) {
    await mongoServer.stop();
  }
}, 10000);



beforeEach(async () => {
  await Note.deleteMany({});
});

describe("Notes API", () => {

  // TEST 1: Create a note successfully
  it("should create a new note", async () => {
    const response = await request(app)
      .post("/notes")
      .send({
        title: "Test Note",
        content: "This is a test"
      });

    expect(response.status).toBe(201);
    expect(response.body.success).toBe(true);
    expect(response.body.data.title).toBe("Test Note");
  });

  // TEST 2: Reject missing title
  it("should reject a note without a title", async () => {
    const response = await request(app)
      .post("/notes")
      .send({
        content: "No title provided"
      });

    expect(response.status).toBe(400);
    expect(response.body.success).toBe(false);
  });

  // TEST 3: Reject empty title
  it("should reject an empty title", async () => {
    const response = await request(app)
      .post("/notes")
      .send({
        title: "   "
      });

    expect(response.status).toBe(400);
  });

  // TEST 4: Get all notes
  it("should return all notes", async () => {
    await Note.create([
      { title: "Note 1", content: "First" },
      { title: "Note 2", content: "Second" }
    ]);

    const response = await request(app).get("/notes");

    expect(response.status).toBe(200);
    expect(response.body.count).toBe(2);
    expect(response.body.data).toHaveLength(2);
  });

  // TEST 5: Get one note by ID
  it("should return a note by ID", async () => {
    const note = await Note.create({
      title: "Find Me",
      content: "Test content"
    });

    const response = await request(app)
      .get(`/notes/${note._id}`);

    expect(response.status).toBe(200);
    expect(response.body.data.title).toBe("Find Me");
  });

  // TEST 6: Reject invalid ID
  it("should reject an invalid note ID", async () => {
    const response = await request(app)
      .get("/notes/invalid-id");

    expect(response.status).toBe(400);
  });

  // TEST 7: Return 404 for missing note
  it("should return 404 when a note does not exist", async () => {
    const fakeId = new mongoose.Types.ObjectId().toString();

    const response = await request(app)
      .get(`/notes/${fakeId}`);

    expect(response.status).toBe(404);
  });

  // TEST 8: Update a note
  it("should update an existing note", async () => {
    const note = await Note.create({
      title: "Old Title",
      content: "Old content"
    });

    const response = await request(app)
      .put(`/notes/${note._id}`)
      .send({
        title: "New Title",
        content: "New content"
      });

    expect(response.status).toBe(200);
    expect(response.body.data.title).toBe("New Title");
  });

  // TEST 9: Reject empty update
  it("should reject an update with no fields", async () => {
    const note = await Note.create({
      title: "Original Note"
    });

    const response = await request(app)
      .put(`/notes/${note._id}`)
      .send({});

    expect(response.status).toBe(400);
  });

  // TEST 10: Delete a note
  it("should delete an existing note", async () => {
    const note = await Note.create({
      title: "Delete Me"
    });

    const response = await request(app)
      .delete(`/notes/${note._id}`);

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);

    const deletedNote = await Note.findById(note._id);

    expect(deletedNote).toBeNull();
  });

});
