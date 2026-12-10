import { defineConfig } from "cf/config";

export default defineConfig({
	worker: {
		name: "ymkz-dev",
		compatibilityDate: "2025-03-21",
		workersDev: false,
		domains: ["ymkz.dev"],
		observability: {
			logs: {
				enabled: true,
				headSamplingRate: 1,
				invocationLogs: true,
				persist: true,
			},
			traces: {
				enabled: true,
				headSamplingRate: 1,
				persist: true,
			},
			issues: {
				enabled: true,
			},
		},
	},
});
