# Nexus Student Universe Security Specification

## Data Invariants
1. A note must be owned by the user who created it (`userId == request.auth.uid`).
2. A task must be owned by the user who created it.
3. Timestamps `createdAt` and `updatedAt` must be accurate to the server time.
4. Document IDs must be valid strings.
5. Users can only see and edit their own data.

## The "Dirty Dozen" Payloads (Deny List)
1. Creating a note for another user (`userId: "attacker_uid"`).
2. Updating a note's `userId` post-creation.
3. Creating a task with a massive title (SQL/Script injection attempt).
4. Updating another user's task status.
5. Setting `createdAt` to a future date from the client.
6. Deleting a note that doesn't belong to the user.
7. Reading the entire `notes` collection without a `userId` filter.
8. Injecting extra fields into a `Task` (e.g., ` isAdmin: true`).
9. Rapidly updating a document (resource exhaustion).
10. Creating a document with a non-alphanumeric ID.
11. Bypassing state flow (e.g., setting a task title to an object).
12. Fetching PII of another user (though we don't store PII yet, the principle holds).

## Conflict Report
| Collection | Identity Spoofing | State Shortcutting | Resource Poisoning |
|------------|-------------------|-------------------|-------------------|
| tasks      | BLOCKED           | BLOCKED           | BLOCKED           |
| notes      | BLOCKED           | BLOCKED           | BLOCKED           |
| resources  | BLOCKED           | BLOCKED           | BLOCKED           |
