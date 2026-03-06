import { db, schema } from '@nuxthub/db'
import { nanoid } from 'nanoid'
import { parse } from 'node-html-parser'
import { Buffer } from 'node:buffer'

export default defineEventHandler(async (event) => {
    const form = await readMultipartFormData(event)
    if (!form) {
        throw createError({ statusCode: 400, statusMessage: "Expected form-data" })
    }
    const get = (name: string) => form.find(f => f.name === name)?.data?.toString()
    const title = get("title")?.trim() || ""
    const content = get("content")?.trim() || ""
    const isPublished = get("isPublished") === "true"

    if (!title) {
        throw createError({ statusCode: 400, statusMessage: "Title is required" })
    }
    if (!content) {
        throw createError({ statusCode: 400, statusMessage: "Content is required" })
    }

    // Content is a WYSIWYG HTML string, 
    // we'll need to save all the images in it to the server and replace the src with the new URLs. 
    // Handle the images in the content here
    const root = parse(content)
    const images = root.querySelectorAll("img")
    for (const img of images) {
        const src = img.getAttribute('src')
        if (!src || !src.startsWith('data:image')) continue

        const parsed : { mime: string | undefined, buffer: Buffer } | null = parseDataUrl(src)
        if (!parsed) continue

        const ext = extFromMime(parsed.mime)
        if (!ext) continue
    }
    // const storage = useStorage('uploads')
    // const filename = `${Date.now()}-${nanoid()}.png`
    // await storage.setItemRaw(filename, buffer)

    return await db.insert(schema.journals).values({ 
        title,
        content,
        isPublished
    })
})

function parseDataUrl(src: string | undefined) {
    if (!src) return null
    const match = src.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.*)$/)
    if (!match) return null

    const mime = match[1]
    const base64 = match[2]
    // Create the buffer from the base64 string
    const buffer = Buffer.from(base64, 'base64')

  return { mime, buffer }
}

function extFromMime(mime: string | undefined) {
    if (!mime) return null
    switch (mime) {
        case 'image/png': return 'png'
        case 'image/jpeg': return 'jpg'
        case 'image/webp': return 'webp'
        case 'image/gif': return 'gif'
        case 'image/svg+xml': return 'svg'
        default: return null
    }
}