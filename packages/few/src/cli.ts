import { printHelp, yParser } from "@umijs/utils";
import { Service } from "./service";

export async function run() {
    const args = yParser(process.argv.slice(2), {
        alias: {
            version: ["v"],
            help: ["h"],
        },
        boolean: ["version"],
    });
    try {
        await new Service({
            plugins: [
                // require.resolve("./onstart"),
                require.resolve("./plugins/version"),
                require.resolve("./plugins/dev"),
                // require.resolve("./other"),
            ]
        }).run({
            name: args._[0],
            args: args._,
        });
    } catch (e: any) {
        console.log(e);
        printHelp.exit();
        process.exit(1);
    }
}
// run();
