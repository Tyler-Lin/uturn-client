---
name: auto-commit
description: Auto-fix ESLint and TypeScript errors, then commit. Use when commit fails due to lint-staged errors or when you want to commit with automatic fixes.
allowed-tools: Bash, Read, Edit, Write, Grep, Glob
---

# Auto-Commit Skill

## Purpose

Automatically fix ESLint and TypeScript errors that block commits, then successfully commit the changes.

## Instructions

When activated, follow these steps:

### 1. Check Current Git Status

```bash
git status --short
git diff --cached --name-only
```

Identify which files are staged for commit.

### 2. Run ESLint Auto-fix on Staged Files

```bash
npm run lint:fix
```

This will auto-fix formatting issues, unused imports, and other auto-fixable problems.

### 3. Check for TypeScript Errors

```bash
npm run type-check
```

If TypeScript errors exist, analyze the errors and fix them:

- Missing type annotations: Add proper types
- Type mismatches: Fix the type or value
- Unused variables: Remove or prefix with `_`
- Missing imports: Add the required imports

### 4. Re-run Lint to Verify Fixes

```bash
npm run lint
```

If errors remain, read the problematic files and fix the issues manually.

### 5. Re-stage Fixed Files

After fixing, re-stage all modified files:

```bash
git add -u
```

Or stage specific files that were fixed.

### 6. Attempt Commit

If the user provided a commit message, use it. Otherwise, ask for one.

```bash
git commit -m "commit message"
```

### 7. Handle Commit Failure

If commit still fails:

1. Read the error output
2. Identify remaining issues
3. Fix them iteratively
4. Repeat until commit succeeds

## Common Issues and Fixes

| Error Type                           | Auto-Fix Strategy                                |
| ------------------------------------ | ------------------------------------------------ |
| `no-unused-vars`                     | Remove variable or prefix with `_`               |
| `@typescript-eslint/no-explicit-any` | Add proper type annotation                       |
| `prefer-const`                       | Change `let` to `const`                          |
| `no-console`                         | Remove console.log or add eslint-disable comment |
| Type mismatch                        | Fix the type or cast appropriately               |
| Missing return type                  | Add explicit return type annotation              |

## Usage

Say:

- `/auto-commit` - Fix issues and commit (will ask for message)
- `/auto-commit fix login bug` - Fix issues and commit with message "fix login bug"

## Example Flow

```
User: /auto-commit add user validation
```
