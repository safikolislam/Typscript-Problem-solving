
### How Generics Allow to Build Reusable and Strictly Typed Components in Typescript

## Introduction

When building applications in TypeScript, developers often need to write functions or components that work with different types of data. Without Generics, we might have to create separate functions for strings, numbers, objects, and other data types. This leads to repetitive code and reduced maintainability.

Generics solve this problem by allowing us to write reusable code while preserving type safety. They enable functions, classes, and interfaces to work with multiple data types without losing TypeScript's powerful type-checking features.

---

 What Are Generics?

Generics are a TypeScript feature that allows you to create components that can work with any data type while maintaining strict type information.

Instead of specifying a fixed type, we use a placeholder type, commonly represented by `T`.

### Example: Generic Function

```typescript
function identity<T>(value: T): T {
    return value;
}

console.log(identity<string>("Hello"));
console.log(identity<number>(100));
```

In this example:

* `T` acts as a placeholder type.
* The function returns the same type that is passed in.
* TypeScript automatically ensures type safety.

---

## Why Use Generics?

Without Generics, we would need separate functions:

```typescript
function getString(value: string): string {
    return value;
}

function getNumber(value: number): number {
    return value;
}
```

With Generics:

```typescript
function getValue<T>(value: T): T {
    return value;
}
```

This single function works for all data types.

Benefits:

* Reusable code
* Better maintainability
* Strong type checking
* Reduced duplication

---

## Generics with Arrays

Generics are especially useful when working with collections of data.

```typescript
function getFirstElement<T>(arr: T[]): T {
    return arr[0];
}

const firstNumber = getFirstElement([1, 2, 3]);
const firstString = getFirstElement(["A", "B", "C"]);

console.log(firstNumber);
console.log(firstString);
```

TypeScript automatically infers:

* `firstNumber` as `number`
* `firstString` as `string`

---

## Generics with Interfaces

Generics can also be used with interfaces.

```typescript
interface ApiResponse<T> {
    success: boolean;
    data: T;
}

const userResponse: ApiResponse<{ name: string }> = {
    success: true,
    data: {
        name: "John"
    }
};
```

Here, the interface becomes reusable for different kinds of API responses.

---

## Generics with Classes

Generics can make classes flexible and reusable.

```typescript
class DataStore<T> {
    private data: T[] = [];

    add(item: T): void {
        this.data.push(item);
    }

    getAll(): T[] {
        return this.data;
    }
}

const numberStore = new DataStore<number>();
numberStore.add(10);
numberStore.add(20);

console.log(numberStore.getAll());
```

The same class can be used for numbers, strings, objects, or any other type.

---

## How Generics Maintain Strict Typing

One of the biggest advantages of Generics is that they preserve the exact type provided by the user.

```typescript
function wrapValue<T>(value: T) {
    return {
        value
    };
}

const result = wrapValue("TypeScript");
```

TypeScript knows that:

```typescript
result.value
```

is a `string`, not `any`.

This prevents many runtime errors and provides better autocompletion and developer experience.

---

## Conclusion

Generics are one of the most powerful features of TypeScript. They allow developers to create reusable functions, interfaces, and classes that work with different data types while maintaining strict type safety. By using Generics, you can write cleaner, more maintainable, and scalable code without sacrificing TypeScript's strong typing system.

---

