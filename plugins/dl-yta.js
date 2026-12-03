
import fg from "fg-senna"
import axios from "axios"

export default {

help: ["ytmp3 url"],
tags: ["dl"],
command: ["ytmp3"],

run: async (conn, { args }) => {

if (!args[0]) {
return conn.reply("❌ Envia un link de YouTube")
}

try {

await conn.sendChatAction("upload_voice")

let data

try {
data = await fg.yta(args[0])
} catch {
const response = await axios.get(`${api}/download/audio`, {
params: {
url: args[0],
apikey: apikey
}
})

if (!response.data?.status || !response.data?.result?.url) {
throw new Error("Error")
}

data = {
title: response.data.result.info?.title || "YouTube Audio",
dl_url: response.data.result.url
}
}

let title = data.title || "YouTube Audio"
let url = data.dl_url

await conn.replyWithAudio(
{ url: url },
{
title: title,
performer: "FG-Music",
filename: title + ".mp3"
}
)

console.log("🎧 Enviando audio →", title)

} catch (e) {

console.log("❌ Error ytmp3:", e)

conn.reply("❌ Error descargando MP3")

}

}

}
