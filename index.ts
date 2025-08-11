import { dlopen, FFIType, suffix, ptr, CString } from "bun:ffi";
import { Client } from "mpp-client-net";

const path = `./build/src/libsm.${suffix}`;

const {
    symbols: {
        parse: sm_parse,
        thing: sm_thing
    },
} = dlopen(
    path,
    {
        parse: {
            args: [FFIType.cstring],
            returns: FFIType.void
        },
        thing: {
            args: [FFIType.cstring],
            returns: FFIType.void
        }
    }
);

const encoder = new TextEncoder();

function str(text: string) {
    return encoder.encode(text + "\0")
}

const data = sm_parse(ptr(str("./test.mid")));

process.on("beforeExit", async () => {
    // TODO: free JSCallbacks
});

const cl = new Client("wss://mppclone.com:8443", process.env.MPPNET_TOKEN);
const prefix = "「"

cl.start();

cl.on("hi", msg => {
    console.log("Connected to MPP server");
    cl.setChannel("cheez");
    if (msg.u.name !== "sm") cl.userset({ name: "sm" })
});

cl.on("a", async msg => {
    if (!msg.a.startsWith(prefix)) return;

    const args = msg.a.split(" ");
    const command = Command.commands.find(cmd => cmd.id === args[0].substring(prefix.length));
    if (!command) return;

    try {
        const out = await command.callback(msg);
        if (out) cl.sendChat(out);
    } catch (err) {
        console.warn("Error running command:", err);
    }
});

class Command {
    public static commands: Command[] = [];

    constructor(
        public id: string,
        public callback: (msg: unknown) => Promise<string | void>
    ) {
        Command.commands.push(this);
    }
}

new Command("help", async _msg => {
    return `sm commands: ${Command.commands.map(cmd => cmd.id).join(", ")}`;
});

new Command("thing", async _msg => {
    return sm_thing(ptr(str("hi"))) as unknown as string;
});
