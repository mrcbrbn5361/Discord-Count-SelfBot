# Guilded-Count-Bot
A simple Guilded Bot that counts in a channel for you.

# Author
This project was originally a Discord SelfBot created by `shwp`. It was adapted for Guilded by an AI assistant.

# Setup
1.  Make sure you have `Node.js` (v18 or higher recommended) installed on your local device. You can download it [here](https://nodejs.org/en/download/).
2.  Clone the repository to your local machine.
3.  Open a terminal in the project's root directory and run `npm install` to install the necessary dependencies.
4.  Create a Guilded bot and get its token.
    *   Go to your Guilded server's settings and click on "Bots".
    *   Click "Create a bot" and give it a name.
    *   In the bot's settings, go to the "API" tab and click "Generate token" to get your bot's authentication token.
    *   Invite the bot to your server.
5.  Find the Channel ID.
    *   Enable Developer mode in your Guilded settings (User Settings > General > Developer mode).
    *   Right-click the channel you want the bot to count in and select "Copy ID".
6.  Fill in the required values inside the `config.json` file:
    *   `token`: Your Guilded bot's authentication token.
    *   `channel_id`: The ID of the channel where the bot should count.
7.  Run the bot by executing `node .` in your terminal.

## Config Info
The other values in `config.json` are optional to configure:

-   `interval_speed`: The time in milliseconds between each count.
-   `counting5250`: If set to `true`, the bot will wait for another user to count before it counts again.
-   `log_message`: How many past messages the bot should check to determine the current count (default is 10).
-   `reset_on_bot_message`: If set to `true`, the count will reset to 1 if the last message was sent by a bot or webhook.