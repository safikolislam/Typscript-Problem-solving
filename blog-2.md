# How Pick and Omit Utility Types Keep TypeScript Code DRY

## Introduction

When working with TypeScript, it is common to create multiple interfaces that share many of the same properties. Writing these interfaces repeatedly can lead to code duplication, making applications harder to maintain.

TypeScript provides two powerful utility types, **Pick** and **Omit**, which help create specialized versions of existing interfaces without rewriting properties. This approach follows the **DRY (Don't Repeat Yourself)** principle by reducing duplication and improving maintainability.

In this article, we will explore how `Pick` and `Omit` work and why they are useful.

---

## The Problem: Repeating Interface Properties

Imagine we have a master interface representing a user:

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}
```

Now suppose we need different versions of this interface for different purposes.

For example:

* A public user profile should not include the password.
* A login response may only need the user's name and email.

Without utility types, we would manually create separate interfaces:

```ts
interface PublicUser {
  id: number;
  name: string;
  email: string;
  role: string;
}

interface UserSummary {
  name: string;
  email: string;
}
```

This duplicates code and creates maintenance issues if the original `User` interface changes.

---

## Using Pick

The `Pick` utility type creates a new type by selecting specific properties from an existing interface.

### Syntax

```ts
Pick<Type, Keys>
```

### Example

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

type UserSummary = Pick<User, "name" | "email">;
```

The resulting type becomes:

```ts
{
  name: string;
  email: string;
}
```

Instead of rewriting these properties manually, TypeScript generates them directly from the `User` interface.

### Benefits of Pick

* Eliminates duplicate property definitions.
* Automatically stays in sync with the original interface.
* Makes code easier to maintain.

---

## Using Omit

The `Omit` utility type creates a new type by removing specific properties from an existing interface.

### Syntax

```ts
Omit<Type, Keys>
```

### Example

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}

type PublicUser = Omit<User, "password">;
```

The resulting type becomes:

```ts
{
  id: number;
  name: string;
  email: string;
  role: string;
}
```

This is especially useful when sensitive fields should not be exposed.

### Benefits of Omit

* Removes unnecessary or sensitive properties.
* Avoids creating duplicate interfaces.
* Keeps related types connected to the source interface.

---

## How Pick and Omit Create Specialized "Slices"

Think of the master interface as a complete data model.

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
}
```

Using utility types, we can create different "slices" of this model:

```ts
type UserProfile = Pick<User, "id" | "name" | "email">;

type LoginUser = Pick<User, "email" | "password">;

type SafeUser = Omit<User, "password">;
```

Each type serves a different purpose while remaining connected to the original interface.

---

## How This Keeps Code DRY

The DRY principle states that every piece of knowledge should have a single source of truth.

With `Pick` and `Omit`:

* The `User` interface becomes the single source of truth.
* Specialized types are generated automatically.
* Changes only need to be made in one place.

For example, if we update:

```ts
interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: string;
  phone: string;
}
```

Any type built using `Pick` or `Omit` automatically reflects the updated property definitions without requiring manual changes.

This reduces bugs and improves maintainability.

---

## Conclusion

`Pick` and `Omit` are powerful TypeScript utility types that help developers create specialized versions of existing interfaces without rewriting code. `Pick` selects only the properties you need, while `Omit` removes unwanted properties.

By creating reusable "slices" of a master interface, these utility types reduce duplication, improve maintainability, and support the DRY (Don't Repeat Yourself) principle. As TypeScript projects grow larger, using `Pick` and `Omit` becomes an excellent way to keep code clean, consistent, and easy to manage.
