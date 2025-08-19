module.exports = {
	"root": true,
	"env": {
		"browser": true,
		"node": true,
		"es2024": true,
	},
	"settings": {
		"react": {
			"version": "detect"
		}
	},
	"extends": [
		"eslint:recommended",
		"plugin:react/recommended",
		"plugin:react/jsx-runtime",
		"plugin:@typescript-eslint/recommended",
		"prettier",
	],
	"overrides": [],
	"parser": "@typescript-eslint/parser",
	"parserOptions": {
		"ecmaVersion": "latest",
		"sourceType": "module"
	},
	"plugins": [
		"react",
		"@typescript-eslint"
	],
	"rules": {
		"@typescript-eslint/no-explicit-any": "warn", // Not "error" to allow usage in broken components
		"@typescript-eslint/explicit-module-boundary-types": "off",
		"@typescript-eslint/no-empty-interface": "off",
		"@typescript-eslint/object-curly-spacing": ["error", "always"],
		"quotes": ["error", "double", { "avoidEscape": true }],
		"react/prop-types": [2, { "ignore": ["className"] }],
		"react/jsx-curly-spacing": ["error", { "when": "always", "children": true }],
		"block-spacing": ["error", "always"],
		"template-curly-spacing": ["error", "always"],
		"comma-dangle": ["error", "only-multiline"],
	},
	"ignorePatterns": ["dist/*", "**/*.css", "**/*.scss"],
}
