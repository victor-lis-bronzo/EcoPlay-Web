import dotenv from "dotenv";
dotenv.config();

import mqtt from "mqtt";
// import { mqttEvents, MqttEvents } from "./events";

export const client = mqtt.connect(process.env.MQTT_BROKER as string, {
  username: process.env.MQTT_USERNAME,
  password: process.env.MQTT_PASSWORD,
});
