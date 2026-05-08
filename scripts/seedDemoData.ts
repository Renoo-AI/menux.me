import * as admin from 'firebase-admin';

if (!admin.apps.length) {
  admin.initializeApp();
}

const db = admin.firestore();

async function seed() {
  console.log("Seeding data...");

  const restaurantId = "demo-restaurant";
  const restaurantRef = db.collection('restaurants').doc(restaurantId);

  await restaurantRef.set({
    slug: "zcoffee",
    name: "Z Coffee",
    description: "Premium coffee and pastries.",
    status: "ACTIVE",
    isOpen: true,
    currency: "TND",
    theme: {
      primaryColor: "#3A322D"
    }
  });

  const categories = [
    { id: "cat-coffee", name: "Coffee", order: 1 },
    { id: "cat-pastries", name: "Pastries", order: 2 }
  ];

  for (const cat of categories) {
    await restaurantRef.collection('categories').doc(cat.id).set(cat);
  }

  const items = [
    { id: "item-espresso", categoryId: "cat-coffee", name: "Espresso", description: "Strong and rich.", price: 3.5, available: true, isAvailable: true },
    { id: "item-latte", categoryId: "cat-coffee", name: "Latte", description: "Smooth espresso with milk.", price: 4.5, available: true, isAvailable: true },
    { id: "item-croissant", categoryId: "cat-pastries", name: "Croissant", description: "Buttery and flaky.", price: 3.0, available: true, isAvailable: true }
  ];

  for (const item of items) {
    await restaurantRef.collection('menuItems').doc(item.id).set(item);
  }

  const tables = [
    { id: "T-01", name: "T-01", status: "EMPTY", qrCodeUrl: "/r/zcoffee/t/T-01" },
    { id: "T-02", name: "T-02", status: "EMPTY", qrCodeUrl: "/r/zcoffee/t/T-02" },
    { id: "T-03", name: "T-03", status: "EMPTY", qrCodeUrl: "/r/zcoffee/t/T-03" }
  ];

  for (const table of tables) {
    await restaurantRef.collection('tables').doc(table.id).set(table);
  }

  // Create demo staff user
  const staffUserId = "demo-staff-uid-123";
  await db.collection('users').doc(staffUserId).set({
    restaurantId: restaurantId,
    restaurantSlug: "zcoffee",
    staffId: "staff-1",
    staffName: "Cashier Demo",
    role: "cashier"
  });

  console.log("Seeding complete. Use a valid user with UID 'demo-staff-uid-123' to test staff flows.");
}

seed().catch(console.error);