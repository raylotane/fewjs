import { IApi } from "../types";

export default (api: IApi) => {

    // api.onStart(() => {
    //     console.log("onStart hook executed in version plugin");
    // })

    api.registerCommand({
        name: "version",
        description: "show konos version",
        fn() {
            // const version = require("../../package.json").version;
            // console.log(`konos@`);
            console.log("version fn runing");
            

            return 123;
        },
    });

}