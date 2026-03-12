import { prisma } from "../lib/prisma.js";

export const getUserBy = async (filed, value) => {
 return await prisma.user.findFirst({
       where: { [filed]: value }
  })
}

export async function createUser(data) {
    return await prisma.user.create({data : data})
}
