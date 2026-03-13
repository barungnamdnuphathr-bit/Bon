require("dotenv").config();
const http = require("http");
const { Client, GatewayIntentBits } = require("discord.js");

// โหลดโมดูล
const { initializeWelcomeModule } = require("./welcome.js");

// =====================================================
// 🛡 Crash Protection
// =====================================================

process.on("unhandledRejection", (err) => {
    console.error("❌ Unhandled Promise Rejection:", err);
});

process.on("uncaughtException", (err) => {
    console.error("❌ Uncaught Exception:", err);
});

// =====================================================
// 🤖 Discord Client
// =====================================================

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

// =====================================================
// ✅ Ready
// =====================================================

client.once("ready", () => {
    console.log(`✅ Bot Online: ${client.user.tag}`);
    console.log(`📡 Servers: ${client.guilds.cache.size}`);
});

// =====================================================
// 🔄 Connection Monitor
// =====================================================

client.on("shardDisconnect", () => {
    console.log("⚠️ Discord disconnected");
});

client.on("shardReconnecting", () => {
    console.log("🔄 Reconnecting to Discord...");
});

client.on("shardResume", () => {
    console.log("✅ Connection resumed");
});

// =====================================================
// ❤️ Heartbeat (เช็คว่าบอทยังทำงาน)
// =====================================================

setInterval(() => {
    console.log(`💓 Heartbeat | Ping: ${client.ws.ping}ms`);
}, 300000); // ทุก 5 นาที

// =====================================================
// 🌐 Web Keep Alive (กัน Render / Host หลับ)
// =====================================================

http.createServer((req, res) => {
    res.writeHead(200);
    res.end("🤖 Discord Bot is running!");
}).listen(3000, () => {
    console.log("🌐 KeepAlive server started on port 3000");
});

// =====================================================
// 📦 Start Modules
// =====================================================

initializeWelcomeModule(client);

// =====================================================
// 🚀 Login
// =====================================================

client.login(process.env.DISCORD_TOKEN);