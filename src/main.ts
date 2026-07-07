import { createApp } from "vue";
import App from "./App.vue";
import { setupApp } from "./app/setup-app";
import "./styles/index.css";

async function bootstrap() {
  const app = createApp(App);
  await setupApp(app);
  app.mount("#app");
}

bootstrap();
