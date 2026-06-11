# Security Specification

## 1. Data Invariants
- `users/{userId}`:
    - A user can ONLY read and write their own document where `userId == request.auth.uid`.
    - Admins can read (but not modify) all user profiles.
- `products/{productId}`:
    - Products are publicly readable.
    - Only Admins can create, update, or delete products.

## 2. The "Dirty Dozen" Payloads

### Users Collection
1. **[Unauthorized Write]** User A tries to write to `/users/userB`. (`PERMISSION_DENIED`)
2. **[Unauthorized Read]** User A tries to read `/users/userB`. (`PERMISSION_DENIED`)
3. **[Privilege Escalation]** User A tries to update their own `role` field to `admin`. (`PERMISSION_DENIED`)
4. **[Schema Violation]** User A tries to create a user profile without an `email`. (`PERMISSION_DENIED`)
5. **[Shadow Update]** User A tries to update `/users/userA` with a field `isVerified: true` (Ghost Field). (`PERMISSION_DENIED`)

### Products Collection
6. **[Unauthorized Create]** User A tries to create a product. (`PERMISSION_DENIED`)
7. **[Unauthorized Update]** User A tries to update a product price. (`PERMISSION_DENIED`)
8. **[Unauthorized Delete]** User A tries to delete a product. (`PERMISSION_DENIED`)

### General
9. **[ID Poisoning]** User tries to create a document with an ID containing special characters like `../`. (`PERMISSION_DENIED`)
10. **[Resource Exhaustion]** User tries to create a product with a 10MB description. (`PERMISSION_DENIED`)
11. **[Unverified Email]** User tries to read profile with unverified email (if strictly enforced). (`PERMISSION_DENIED`)
12. **[Type Safety]** User tries to update `price` with a string. (`PERMISSION_DENIED`)

## 3. The Test Runner
`firestore.rules.test.ts` skeleton would utilize `@firebase/rules-unit-testing` to verify these 12 cases against the rules.
