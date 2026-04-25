import { Client, GatewayIntentBits, PermissionFlagsBits } from "discord.js";

const client = new Client({
  intents: [GatewayIntentBits.Guilds]
});

client.once("ready", () => {
  console.log(`Logged in as ${client.user.tag}`);
});

client.on("interactionCreate", async interaction => {
  if (!interaction.isChatInputCommand()) return;
  if (interaction.commandName !== "d") return;

  if (!interaction.member.permissions.has(PermissionFlagsBits.ManageChannels)) {
    return interaction.reply({
      content: "Staff lang pwede gumamit nito.",
      ephemeral: true
    });
  }

  const buyer = interaction.options.getUser("buyer");
  const channel = interaction.channel;

  try {
    await interaction.deferReply({ ephemeral: true });

    await channel.setParent(process.env.DELIVERED_CATEGORY_ID, {
      lockPermissions: false
    });

    await channel.setName("done-pls-vouch");

    try {
      await buyer.send({
        content:
`_ _
_ _   <:b_pink_bow:1480221198385287393> . . **your order is done**
-# _ _               darling ${buyer} . . .
-# _ _               your  order  has  been
-# _ _               sent  directly  to  your
-# _ _               inbox, please check it
_ _`
      });

      await interaction.editReply("Done. DM sent to buyer.");
    } catch (dmError) {
      console.log("DM failed:", dmError);

      await interaction.editReply(
        "Done, pero hindi ma-DM yung buyer. Baka naka-off DMs niya."
      );
    }

  } catch (error) {
    console.error(error);

    if (interaction.deferred || interaction.replied) {
      await interaction.editReply("May error. Check bot permissions/category ID.");
    } else {
      await interaction.reply({
        content: "May error. Check bot permissions/category ID.",
        ephemeral: true
      });
    }
  }
});

client.login(process.env.DISCORD_TOKEN);
