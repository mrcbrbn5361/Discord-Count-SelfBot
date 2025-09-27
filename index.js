const { Client } = require('guilded.js');
const fs = require('fs');

let config;
try {
    config = JSON.parse(fs.readFileSync('config.json', 'utf8'));
} catch (error) {
    console.error('\x1b[31mError reading config.json. Please make sure it exists and is valid.\x1b[0m', error);
    process.exit(1);
}

const client = new Client({ token: config.token });

function color(message, colorCode) {
    return `\x1b[37m[\x1b[0m\x1b[${colorCode}m${message}\x1b[0m\x1b[37m]\x1b[0m`;
}

function isNumber(content) {
    if (typeof content !== 'string') return false;
    return /^\d+$/.test(content.trim());
}

async function count() {
    try {
        config = JSON.parse(fs.readFileSync('config.json', 'utf8'));
    } catch (error) {
        console.error(color('ERROR', '31'), 'Failed to reload config.json:', error);
        return;
    }

    const channelId = config.channel_id;
    if (!channelId) {
        console.error(color('ERROR', '31'), 'channel_id is not specified in config.json.');
        return;
    }

    try {
        const messages = await client.messages.fetch(channelId, { limit: config.log_message || 10 });
        let lastNumber = 0;
        let lastMessageAuthorId = null;

        const sortedMessages = Array.from(messages.values()).sort((a, b) => b.createdAt - a.createdAt);

        if (sortedMessages.length > 0) {
            const lastMessage = sortedMessages[0];
            // Check if the last message is from a bot (or webhook) and if we should reset
            if (lastMessage.webhookId && config.reset_on_bot_message) {
                lastNumber = 0;
            } else {
                // Find the most recent message that is a number
                for (const message of sortedMessages) {
                    if (isNumber(message.content)) {
                        lastNumber = parseInt(message.content, 10);
                        lastMessageAuthorId = message.authorId;
                        break;
                    }
                }
            }
        }

        // If counting5250 is enabled, wait for another user to count
        if (config.counting5250 && lastMessageAuthorId === client.user.id) {
            console.log(color('WAITING', '33'), 'Waiting for someone else to send the next number.');
            return;
        }

        const newCount = lastNumber + 1;
        const sentMessage = await client.messages.create(channelId, { content: newCount.toString() });
        console.log(color('OK', '32'), `The count is now at ${sentMessage.content}`);

    } catch (error) {
        console.error(color('ERROR', '31'), `An error occurred: ${error.message}`);
        console.error(color('HINT', '36'), `Could not fetch or send messages in channel ${channelId}. Make sure the bot has 'Read messages' and 'Send messages' permissions in that channel.`);
    }
}

client.on('ready', () => {
    console.log(color('OK', '32'), `Logged in as ${client.user.name} (${client.user.id})`);
    console.log(color('INFO', '34'), `Starting to count in channel ${config.channel_id} every ${config.interval_speed / 1000} seconds.`);
    setInterval(count, config.interval_speed || 2000);
});

client.on('error', (error) => {
    console.error(color('ERROR', '31'), 'A client error occurred:', error);
    if (error.message.includes('401')) {
        console.error(color('HINT', '36'), 'This is an authentication error. Please check if the token in config.json is correct.');
    }
});

client.login();