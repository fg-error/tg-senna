import fg from "fg-senna"
import axios from "axios"

export default {

help: ["ytmp4 url"],
tags: ["dl"],
command: ["ytmp4"],

run: async (conn, { args }) => {

if (!args[0]) return conn.reply("❌ Envia link de YouTube")

await conn.sendChatAction("upload_video")

try {

let data

try {
data = await fg.ytv(args[0], "480p")
} catch {}

if (!data?.dl_url) {
const response = await axios.get(`${api}/download/video`, {
params: {
url: args[0],
apikey: apikey
}
})

if (!response.data?.status || !response.data?.result?.url) {
throw new Error("Error")
}

data = {
title: response.data.result.info?.title || "YouTube Video",
dl_url: response.data.result.url
}
}

await conn.replyWithVideo(
{ url: data.dl_url },
{ caption: data.title }
)

} catch (error) {

conn.reply("❌ Error descargando MP4" + error)

}

}

}
