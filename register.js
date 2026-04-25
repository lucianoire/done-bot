import { REST, Routes, SlashCommandBuilder } from "discord.js";

const commands = [
  new SlashCommandBuilder()
    .setName("d")
    .setDescription("Mark ticket as done.")
    .addUserOption(option =>
      option
        .setName("buyer")
        .setDescription("Buyer/customer to DM")
        .setRequired(true)
    )
].map(command => command.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

try {
  console.log("Registering /d command...");

  await rest.put(
    Routes.applicationGuildCommands(
      process.env.CLIENT_ID,
      process.env.GUILD_ID
    ),
    { body: commands }
  );

  console.log("/d command registered.");
} catch (error) {
  console.error(error);
}
