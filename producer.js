import { connect } from "amqplib";

const connection = await connect("amqp://guest:guest@localhost:5672");
const channel = await connection.createChannel();

for (let i = 0; i < 10; i++) {
  const msg = `Hello World SMS ${i}!`;
  channel.publish("notification", "sms", Buffer.from(msg), {
    headers: { sample: "just a sample" },
  });
}

await channel.close();
await connection.close();
