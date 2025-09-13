import { PluginApi } from "./pluginApi"

export interface IServiceOptions {
    plugins: string[]
}

export interface IServiceRunOptions {
    /** 指令名称 version dev */
    name: string
    args: string[]
}

// expor


export class Service {
    options: IServiceOptions
    plugins: string[]
    commands: Record<string, { name: string, description?: string, fn: Function }> = {}

    constructor(options: IServiceOptions) {
        this.plugins = options.plugins
        this.options = options
    }

    async run(opt: IServiceRunOptions) {
        const { name, args } = opt

        while (this.plugins.length) {
            await this.initPlugins(this.plugins.shift() as string)
        }

        const command = this.commands[name]
        
        if (command.fn) {
            command.fn(args)
        }
    }

    async initPlugins(pluginPath: string) {
        const ret = await this.getPlugin(pluginPath)
        const pluginApi = new PluginApi({ service: this })
        ret(pluginApi)
    }

    async getPlugin(plugin: string) {
        let ret;
        try {
            ret = require(plugin);
        } catch (e: any) {
            throw new Error(
                `插件 ${plugin} 获取失败，可能是文件路径错误，详情日志为 ${e.message}`
            );
        }
        return ret.__esModule ? ret.default : ret;
    }

}