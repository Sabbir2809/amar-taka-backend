import { Application } from "express";
import swaggerJSDoc from "swagger-jsdoc";
import swaggerUi from "swagger-ui-express";
import config from "../config";

const isProduction = config.node_environment === "production";
const apiBaseUrl = config.api_base_url;

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "AmarTaka REST API",
    version: "1.0.0",
    description: "API documentation for the AmarTaka project",
  },
  components: {
    securitySchemes: {
      bearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
      },
    },
  },
  security: [{ bearerAuth: [] }],
};

const options = {
  swaggerDefinition,
  apis: ["./src/docs/*.ts"],
};

const swaggerSpec = swaggerJSDoc(options);

export const setupSwaggerDocs = (app: Application) => {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));
  console.log(`📄 Swagger API Docs: ${apiBaseUrl}/api-docs`);
};
