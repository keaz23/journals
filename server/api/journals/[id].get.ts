import { db, schema } from '@nuxthub/db'

export default defineEventHandler(async (event) => {
  return await db.query.journals.findFirst({
    where: (journals, { eq }) => eq(journals.id, event.context.params?.id as string)
  })
})