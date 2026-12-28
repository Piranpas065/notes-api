// OpenAPI 3.0 spec for the notes API, served by Swagger UI at /api/v1/docs.
// Keep it in step with src/schemas/notes.ts and the controllers.

const noteId = {
  name: "id",
  in: "path",
  required: true,
  schema: { type: "integer", minimum: 1, maximum: 2147483647 },
  example: 1,
};

const errorResponse = (description: string, example: object) => ({
  description,
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/ErrorResponse" },
      example,
    },
  },
});

const notFound = errorResponse("Note not found", {
  success: false,
  error: { code: "NOT_FOUND", message: "Note not found" },
});

const invalidId = errorResponse("Invalid note ID", {
  success: false,
  error: {
    code: "VALIDATION_ERROR",
    message: "Invalid note ID",
    details: {
      formErrors: [],
      fieldErrors: { id: ["Invalid input: expected number, received NaN"] },
    },
  },
});

const invalidJson = {
  success: false,
  error: { code: "INVALID_JSON", message: "Invalid JSON payload" },
};

const validationFailed = {
  description: "Invalid body or broken JSON",
  content: {
    "application/json": {
      schema: { $ref: "#/components/schemas/ErrorResponse" },
      examples: {
        validation: {
          summary: "Field rules failed",
          value: {
            success: false,
            error: {
              code: "VALIDATION_ERROR",
              message: "Validation failed",
              details: {
                formErrors: [],
                fieldErrors: {
                  title: ["Title must be at least 3 characters long"],
                },
              },
            },
          },
        },
        invalidJson: {
          summary: "Body is not valid JSON",
          value: invalidJson,
        },
        unknownReference: {
          summary: "userId does not exist (POST only)",
          value: {
            success: false,
            error: {
              code: "INVALID_REFERENCE",
              message: "A related record does not exist",
            },
          },
        },
      },
    },
  },
};

const noteResponse = (description: string) => ({
  description,
  content: {
    "application/json": {
      schema: {
        type: "object",
        properties: {
          success: { type: "boolean", example: true },
          data: { $ref: "#/components/schemas/Note" },
        },
      },
    },
  },
});

const noteBody = (schemaName: string) => ({
  required: true,
  content: {
    "application/json": {
      schema: { $ref: `#/components/schemas/${schemaName}` },
    },
  },
});

export const openapiSpec = {
  openapi: "3.0.3",
  info: {
    title: "Notes API",
    version: "1.0.0",
    description:
      "Every success response is `{ success: true, data }`. Every error response is `{ success: false, error: { code, message, details? } }`.",
  },
  servers: [{ url: "/api/v1" }],
  tags: [{ name: "Notes" }, { name: "Comments" }],
  paths: {
    "/notes": {
      get: {
        tags: ["Notes"],
        summary: "List notes, one page at a time",
        description:
          "Filters run first, then `total` is counted, then the list is sorted and one page is taken.",
        parameters: [
          {
            name: "page",
            in: "query",
            schema: { type: "integer", minimum: 1, default: 1 },
          },
          {
            name: "limit",
            in: "query",
            schema: { type: "integer", minimum: 1, maximum: 100, default: 10 },
          },
          {
            name: "search",
            in: "query",
            description: "Case-insensitive match on title or content",
            schema: { type: "string" },
          },
          {
            name: "tag",
            in: "query",
            description: "Exact tag match",
            schema: { type: "string" },
          },
          {
            name: "sort",
            in: "query",
            description: "A leading `-` means descending",
            schema: {
              type: "string",
              enum: ["createdAt", "-createdAt", "title", "-title"],
              default: "-createdAt",
            },
          },
        ],
        responses: {
          "200": {
            description:
              "One page of notes. A page past the end returns an empty list.",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Note" },
                    },
                    meta: { $ref: "#/components/schemas/PageMeta" },
                  },
                },
              },
            },
          },
          "400": errorResponse("Invalid query parameter", {
            success: false,
            error: {
              code: "VALIDATION_ERROR",
              message: "Invalid query parameters",
              details: {
                formErrors: [],
                fieldErrors: {
                  limit: ["Too big: expected number to be <=100"],
                },
              },
            },
          }),
        },
      },
      post: {
        tags: ["Notes"],
        summary: "Create a note",
        description:
          "Fields that are not in the schema, such as `isAdmin`, are ignored. Tags that do not exist yet are created.",
        requestBody: noteBody("NoteCreate"),
        responses: {
          "201": noteResponse("Note created"),
          "400": validationFailed,
        },
      },
    },
    "/notes/bulk-archive": {
      post: {
        tags: ["Notes"],
        summary: "Archive several notes at once",
        description:
          "Runs in a transaction. If any ID does not exist, no note is archived.",
        requestBody: noteBody("BulkArchiveInput"),
        responses: {
          "200": {
            description: "All the notes were archived",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "object",
                      properties: {
                        archivedCount: { type: "integer", example: 2 },
                      },
                    },
                  },
                },
              },
            },
          },
          "400": validationFailed,
          "404": errorResponse("At least one note does not exist", {
            success: false,
            error: {
              code: "NOT_FOUND",
              message: "One or more notes not found",
            },
          }),
        },
      },
    },
    "/notes/{id}": {
      parameters: [noteId],
      get: {
        tags: ["Notes"],
        summary: "Get one note",
        description:
          "Also returns the author (`user`), `comments` and `noteTags`.",
        responses: {
          "200": noteResponse("The note"),
          "400": invalidId,
          "404": notFound,
        },
      },
      put: {
        tags: ["Notes"],
        summary: "Replace a note",
        description:
          "All fields are required. Fields you leave out are not kept.",
        requestBody: noteBody("NoteInput"),
        responses: {
          "200": noteResponse("Note replaced"),
          "400": validationFailed,
          "404": notFound,
        },
      },
      patch: {
        tags: ["Notes"],
        summary: "Update some fields of a note",
        description:
          "Only the fields you send change. The others stay as they are.",
        requestBody: noteBody("NotePatch"),
        responses: {
          "200": noteResponse("Note updated"),
          "400": validationFailed,
          "404": notFound,
        },
      },
      delete: {
        tags: ["Notes"],
        summary: "Delete a note",
        responses: {
          "204": { description: "Note deleted. The response has no body." },
          "400": invalidId,
          "404": notFound,
        },
      },
    },
    "/notes/{id}/comments": {
      parameters: [noteId],
      get: {
        tags: ["Comments"],
        summary: "List the comments of a note, oldest first",
        responses: {
          "200": {
            description: "The comments, each with its author",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: {
                      type: "array",
                      items: { $ref: "#/components/schemas/Comment" },
                    },
                  },
                },
              },
            },
          },
          "400": invalidId,
          "404": notFound,
        },
      },
      post: {
        tags: ["Comments"],
        summary: "Add a comment to a note",
        description: "The response does not include `user`.",
        requestBody: noteBody("CommentInput"),
        responses: {
          "201": {
            description: "Comment created",
            content: {
              "application/json": {
                schema: {
                  type: "object",
                  properties: {
                    success: { type: "boolean", example: true },
                    data: { $ref: "#/components/schemas/Comment" },
                  },
                },
              },
            },
          },
          "400": validationFailed,
          "404": notFound,
        },
      },
    },
  },
  components: {
    schemas: {
      Comment: {
        type: "object",
        required: ["id", "content", "createdAt", "noteId", "userId"],
        properties: {
          id: { type: "integer", example: 1 },
          content: { type: "string", example: "Nice note!" },
          createdAt: { type: "string", format: "date-time" },
          noteId: { type: "integer", example: 1 },
          userId: { type: "integer", example: 1 },
          user: {
            type: "object",
            properties: {
              id: { type: "integer", example: 1 },
              name: { type: "string", example: "User One" },
            },
          },
        },
      },
      CommentInput: {
        type: "object",
        required: ["content", "userId"],
        properties: {
          content: {
            type: "string",
            minLength: 1,
            maxLength: 1000,
            example: "Nice note!",
          },
          userId: {
            type: "integer",
            minimum: 1,
            description: "Temporary, until login is added",
            example: 1,
          },
        },
      },
      Note: {
        type: "object",
        required: ["id", "userId", "title", "content", "isArchived", "createdAt", "updatedAt"],
        properties: {
          id: { type: "integer", example: 1 },
          userId: { type: "integer", example: 1 },
          title: { type: "string", example: "React hooks summary" },
          content: {
            type: "string",
            nullable: true,
            example: "useState, useEffect and useMemo with small examples",
          },
          isArchived: { type: "boolean", example: false },
          createdAt: { type: "string", format: "date-time" },
          updatedAt: { type: "string", format: "date-time" },
        },
      },
      NoteInput: {
        type: "object",
        required: ["title", "content", "tags"],
        properties: {
          title: {
            type: "string",
            minLength: 3,
            maxLength: 100,
            example: "My first note",
          },
          content: {
            type: "string",
            maxLength: 5000,
            example: "Learning Swagger today",
          },
          tags: {
            type: "array",
            maxItems: 5,
            items: { type: "string" },
            example: ["study"],
          },
        },
      },
      NoteCreate: {
        allOf: [
          { $ref: "#/components/schemas/NoteInput" },
          {
            type: "object",
            required: ["userId"],
            properties: {
              userId: {
                type: "integer",
                minimum: 1,
                description: "Temporary, until login is added",
                example: 1,
              },
            },
          },
        ],
      },
      NotePatch: {
        type: "object",
        description: "Same rules as NoteInput, but every field is optional.",
        properties: {
          title: {
            type: "string",
            minLength: 3,
            maxLength: 100,
            example: "New title",
          },
          content: { type: "string", maxLength: 5000 },
          tags: { type: "array", maxItems: 5, items: { type: "string" } },
        },
      },
      BulkArchiveInput: {
        type: "object",
        required: ["ids"],
        properties: {
          ids: {
            type: "array",
            minItems: 1,
            maxItems: 100,
            items: { type: "integer", minimum: 1 },
            example: [1, 2],
          },
        },
      },
      PageMeta: {
        type: "object",
        properties: {
          page: { type: "integer", example: 1 },
          limit: { type: "integer", example: 10 },
          total: { type: "integer", example: 50 },
          totalPages: { type: "integer", example: 5 },
        },
      },
      ErrorResponse: {
        type: "object",
        properties: {
          success: { type: "boolean", example: false },
          error: {
            type: "object",
            required: ["code", "message"],
            properties: {
              code: {
                type: "string",
                enum: [
                  "VALIDATION_ERROR",
                  "INVALID_JSON",
                  "NOT_FOUND",
                  "CONFLICT",
                  "INVALID_REFERENCE",
                  "INTERNAL_SERVER_ERROR",
                ],
              },
              message: { type: "string" },
              details: {
                type: "object",
                description: "Only on VALIDATION_ERROR",
                properties: {
                  formErrors: { type: "array", items: { type: "string" } },
                  fieldErrors: {
                    type: "object",
                    additionalProperties: {
                      type: "array",
                      items: { type: "string" },
                    },
                  },
                },
              },
            },
          },
        },
        example: invalidJson,
      },
    },
  },
};
