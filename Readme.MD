This is a bug reproduction for https://github.com/dword-design/eslint-plugin-import-alias

Notice how `src/components/pages/HelloWorld.tsx` doesn't have an eslint error for the import.

Comment out the `"include": ["./src"]` line in the tsconfig, and notice the eslint error appear.
