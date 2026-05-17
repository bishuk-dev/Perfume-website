import { loadEnv, defineConfig } from '@medusajs/framework/utils'

loadEnv(process.env.NODE_ENV || 'development', process.cwd())

module.exports = defineConfig({
  projectConfig: {
    databaseUrl: process.env.DATABASE_URL,
    redisUrl: process.env.REDIS_URL,
    http: {
      storeCors: process.env.STORE_CORS!,
      adminCors: process.env.ADMIN_CORS!,
      authCors: process.env.AUTH_CORS!,
      jwtSecret: process.env.JWT_SECRET || "supersecret",
      cookieSecret: process.env.COOKIE_SECRET || "supersecret",
    }
  },
  modules: [
    // Razorpay Payment Provider Configuration
    // {
    //   resolve: "@medusajs/medusa/payment",
    //   options: {
    //     providers: [
    //       {
    //         resolve: "medusa-payment-razorpay", // Ensure v2 compatibility plugin is installed
    //         id: "razorpay",
    //         options: {
    //           key_id: process.env.RAZORPAY_KEY_ID,
    //           key_secret: process.env.RAZORPAY_KEY_SECRET,
    //           webhook_secret: process.env.RAZORPAY_WEBHOOK_SECRET,
    //           capture: true,
    //         }
    //       }
    //     ]
    //   }
    // },
    // Shiprocket Integration placeholder (can be a custom fulfillment provider or subscriber)
    // {
    //   resolve: "@medusajs/medusa/fulfillment",
    //   options: {
    //     providers: [
    //       {
    //         resolve: "medusa-fulfillment-shiprocket", // Custom provider to be developed
    //         id: "shiprocket",
    //         options: {
    //           api_key: process.env.SHIPROCKET_API_KEY
    //         }
    //       }
    //     ]
    //   }
    // }
  ]
})
