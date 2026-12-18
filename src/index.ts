import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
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

    await app.start(process.env.PORT || 3000);

    app.logger.info("Ice is chilly");
})();
