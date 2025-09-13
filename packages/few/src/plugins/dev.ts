import { IApi } from "../types"

export default (api: IApi) => {
    api.registerCommand({
        name: 'dev',
        description: "mode for dev",
        fn: async () => {
            console.log("dev runing");

            const vitePkg = await import("vite")

            const server = await vitePkg.createServer({
                root: process.cwd(),
                server: {
                    port: 1337
                },
            })

            await server.listen()

            server.printUrls()
        }
    })
}