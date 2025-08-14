import { connect } from "amqplib";

const connection = await connect("amqp://guest:guest@localhost:5672");
const channel = await connection.createChannel();

await channel.consume(
  "sms",
  (msg) => {
    console.log(msg.fields.routingKey);
    console.log(msg.content.toString());
  },
  { noAck: true }
);

// await channel.close()
// await connection.close()
