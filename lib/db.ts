// import { PrismaClient } from '@prisma/client'

// export const db=new PrismaClient()
// the above is for production but rightnow we are in development mode 

import { PrismaClient } from '@prisma/client'

const globalForPrisma = globalThis as unknown as { prisma: PrismaClient | undefined }

export const db=globalForPrisma.prisma || new PrismaClient()

if(process.env.NODE_ENV !="production") globalForPrisma.prisma=db
