import plugin from "tailwindcss/plugin";

/** @type {import('tailwindcss').Config} */
export default {
	darkMode: ["class"],
	content: ["./index.html", "./src/**/*.{js,ts,tsx,scss}"],
	theme: {
		container: {
			center: true,
			screens: {
				sm: "272px",
				md: "552px",
				lg: "848px",
				xl: "1224px",
			},
		},
		// extend: {
		// 	fontFamily: {
		// 		sans: ["'Gill Sans Nova for JL'", "system-ui", "sans-serif"],
		// 		serif: ["'Source Serif 4'", "Georgia", "serif"],
		// 	},
		// },
	},
	plugins: [
		plugin(({ addVariant, e, postcss }) => {
			addVariant("firefox", ({ container, separator }) => {
				const isFirefoxRule = postcss.atRule({ name: "supports", params: "(-moz-appearance:none)" });
				isFirefoxRule.append(container.nodes);
				container.append(isFirefoxRule);
				isFirefoxRule.walkRules(rule => {
					rule.selector = `.${ e(`firefox${ separator }${ rule.selector.slice(1).replaceAll("\\", "") }`) }`;
				});
			});
		}),
	],
};
