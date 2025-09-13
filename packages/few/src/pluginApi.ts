import { Service } from "./service";

export interface IRegisterCommandOptions {
    name: string,
    fn: Function
    description?: string
}

export interface IPluginApiOptions {
    service: Service
}

export class PluginApi {
    private service: Service
    constructor(opt: IPluginApiOptions) {
        this.service = opt.service
    }
    registerCommand(opt: IRegisterCommandOptions) {
        const { name } = opt
        this.service.commands[name] = opt
    }

    registerMathod() {

    }
}