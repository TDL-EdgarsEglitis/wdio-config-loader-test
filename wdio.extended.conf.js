import { config as wdioBaseConfig } from "./wdio.conf.js";

wdioBaseConfig.capabilities.push({browserName: 'chrome'});
console.log(`Capabilities: ${JSON.stringify(wdioBaseConfig.capabilities)}`)

wdioBaseConfig.cucumberOpts.tagExpression += " and @closing-tag)";
console.log(`Cucumber tags: ${JSON.stringify(wdioBaseConfig.cucumberOpts.tagExpression)}`)

export const config = wdioBaseConfig;