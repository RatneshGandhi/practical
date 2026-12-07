// Q13: Inventory Management System using MongoDB Node.js Driver

require("dotenv").config();
const { MongoClient } = require("mongodb");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "electronics_store_db";

async function runInventoryOperations() {
  const client = new MongoClient(MONGO_URI);

  try {
    await client.connect();
    console.log("Connected to MongoDB successfully.");

    const db = client.db(DB_NAME);
    const products = db.collection("products");

    // Clean collection first so repeated script runs produce consistent results
    await products.deleteMany({});

    // 1. Insert a single new product using insertOne()
    const singleProduct = {
      name: "iPhone 16 Pro",
      category: "Mobile Phones",
      price: 1199,
      stock: 15,
      createdAt: new Date("2025-03-10"),
    };
    const insertOneResult = await products.insertOne(singleProduct);
    console.log(
      "\n1. Inserted 1 product using insertOne(). Inserted ID:",
      insertOneResult.insertedId
    );

    // 2. Insert multiple products using insertMany()
    const multipleProducts = [
      {
        name: "Samsung Galaxy S25",
        category: "Mobile Phones",
        price: 999,
        stock: 25,
        createdAt: new Date("2025-02-15"),
      },
      {
        name: "Google Pixel 9",
        category: "Mobile Phones",
        price: 799,
        stock: 18,
        createdAt: new Date("2024-08-20"), // On or before 2024 -> will be deleted
      },
      {
        name: "OnePlus 11",
        category: "Mobile Phones",
        price: 649,
        stock: 10,
        createdAt: new Date("2023-05-12"), // On or before 2024 -> will be deleted
      },
      {
        name: "Dell XPS 15",
        category: "Laptops",
        price: 1699,
        stock: 8,
        createdAt: new Date("2025-01-05"),
      },
      {
        name: "Sony WH-1000XM4",
        category: "Audio",
        price: 299,
        stock: 30,
        createdAt: new Date("2024-12-31"), // On or before 2024 -> will be deleted
      },
    ];
    const insertManyResult = await products.insertMany(multipleProducts);
    console.log(
      `2. Inserted ${insertManyResult.insertedCount} products using insertMany().`
    );

    const allBeforeDelete = await products.find({}).toArray();
    console.log("\nAll products before deletion:", allBeforeDelete.length);

    // 3. Delete products having createdAt on or before 2024 (<= 2024-12-31T23:59:59.999Z)
    const cutoffDate = new Date("2024-12-31T23:59:59.999Z");
    const deleteResult = await products.deleteMany({
      createdAt: { $lte: cutoffDate },
    });
    console.log(
      `\n3. Deleted ${deleteResult.deletedCount} product(s) with createdAt on or before 2024.`
    );

    // 4. Search for mobile phones using the find() method
    const mobilePhones = await products
      .find({ category: "Mobile Phones" })
      .toArray();
    console.log("\n4. Mobile Phones found after cleanup:");
    console.table(
      mobilePhones.map((item) => ({
        name: item.name,
        category: item.category,
        price: item.price,
        stock: item.stock,
        createdAt: item.createdAt.toISOString().split("T")[0],
      }))
    );

    // Display all remaining products
    const remainingProducts = await products.find({}).toArray();
    console.log("Remaining products in inventory:", remainingProducts.length);
  } catch (error) {
    console.error("Error running inventory operations:", error.message);
    process.exitCode = 1;
  } finally {
    await client.close();
    console.log("\nMongoDB connection closed.");
  }
}

runInventoryOperations();
