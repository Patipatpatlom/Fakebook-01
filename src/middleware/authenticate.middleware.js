import jwt from "jsonwebtoken";
import { prisma } from "../lib/prisma.js";
import { getUserBy } from "../services/user.service.js";

export default async function authenticate(req, res, next) {
  const authorization = req.headers.authorization;
  console.log(authorization);
  if (!authorization || !authorization.startsWith("Bearer")) {
    return next(createHttpError[401]("Unauthorized 1"));
  }

  // ดึง token ออกมา
  const [, token] = authorization.split(" ");
  // console.log(token);

  //if not have token
  if (!token) {
    return next(createHttpError[401]("Unauthorized 2"));
  }

  //verify token
  const payload = jwt.verify(token, process.env.JWT_SECRET);
  // console.log(payload);

  //เอา payload.id ไปหา user
  const foundUser = await prisma.user.findUnique({
    where: { id: payload.id },
  });
  if(!foundUser){
    return next(createHttpError[401]('Unauthorized 3'))
  }
  // console.log(foundUser);
  
  //rip passwird, createdAt, updatedAt 
  const {password, createdAt, updatedAt, ...userInfo} = foundUser
  // ฝากข้อมูล user ไว้ที่ req (req คือ object ฝากไว้ใน key ชื่อ req.user)
  req.user = userInfo
//   console.log(req.user)
  next();
}
