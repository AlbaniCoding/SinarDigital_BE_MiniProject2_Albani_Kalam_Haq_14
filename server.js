import express from 'express';
app = express();
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

app.post('/account', async (req, res) => {
  const username = req.body.username;
  const email = req.body.email;

  try {

    const user = await prisma.user.create({
      data: {
        username: username,
        email: email,
      },
    });

    console.log("Saved:", user);

    res.send("jalan");

  } catch (error) {
    console.error(error);
    res.status(500).send("error");
  }
});
