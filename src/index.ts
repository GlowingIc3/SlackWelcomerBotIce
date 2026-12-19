import { App } from "@slack/bolt";
import { config } from "dotenv";
import { VercelReceiver } from "@vercel/slack-bolt";

config();

const receiver = new VercelReceiver();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
    receiver,
    deferInitialization: true,
});

    app.event("member_joined_channel", async ({ event, say})=>{
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Brrrr!!!, <@${event.user}> steps in. Welcome and keep yourself warm!`);
        }
    });
    app.message("SecretisCold", async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
         ) {
            await say(`Ooooohhh, you found my secret i see, hmm im guessing youre a hacker!!!!!`);
        }
    })
    app.message("just testing it out", async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === "bot_message" ||
            message.subtype === "file_share" ||
            message.subtype === "thread_broadcast"
         ) {
            await say(`yadayadaya, whatever floats your boat i guess`);
        }
    })
    app.command("/cold-numbers", async ({ command, ack, say }) => {
        await ack();

        const roll = Math.floor(Math.random() * 10) + 1;

        if (roll <= 5) {
            await say(`YOU GET A VERY COLD NUMBER : ${roll}`);
        }
        if (roll > 5 && roll <= 7) {
            await say(`YOU GET A WARM NUMBER : ${roll}`);
        }
        if (roll > 7) {
            await say(`@${command.user_id} GET A VERY HOT NUMBER : ${roll}`);
        } 
 })

 export default { fetch: receiver.fetch};

 