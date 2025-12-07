import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Clear existing data
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();

  // Seed Categories
  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: 'Electronics',
        description: 'Electronic devices and gadgets',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Fashion',
        description: 'Clothing and accessories',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Books',
        description: 'Books and educational materials',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Home & Living',
        description: 'Furniture and home decorations',
      },
    }),
    prisma.category.create({
      data: {
        name: 'Sports',
        description: 'Sports equipment and accessories',
      },
    }),
  ]);

  console.log('✅ Categories created:', categories.length);

  const products = [
    // Electronics (5 products)
    { name: 'Laptop Gaming ASUS ROG', description: 'High-performance gaming laptop with RTX 4060', price: 25000000, stock: 15, categoryId: categories[0].id },
    { name: 'iPhone 15 Pro Max', description: 'Latest Apple smartphone with A17 chip', price: 20000000, stock: 30, categoryId: categories[0].id },
    { name: 'Samsung Smart TV 55"', description: '4K QLED Smart TV with HDR', price: 12000000, stock: 20, categoryId: categories[0].id },
    { name: 'Sony WH-1000XM5', description: 'Premium noise-cancelling headphones', price: 5500000, stock: 40, categoryId: categories[0].id },
    { name: 'iPad Air 2024', description: 'Powerful tablet for work and entertainment', price: 9000000, stock: 25, categoryId: categories[0].id },

    // Fashion (5 products)
    { name: 'Nike Air Max 270', description: 'Comfortable running shoes', price: 2500000, stock: 50, categoryId: categories[1].id },
    { name: 'Levi\'s 501 Jeans', description: 'Classic denim jeans', price: 1200000, stock: 60, categoryId: categories[1].id },
    { name: 'Adidas Hoodie', description: 'Warm and stylish hoodie', price: 800000, stock: 45, categoryId: categories[1].id },
    { name: 'Ray-Ban Aviator Sunglasses', description: 'Iconic sunglasses design', price: 2000000, stock: 35, categoryId: categories[1].id },
    { name: 'Fossil Smartwatch', description: 'Hybrid smartwatch with classic design', price: 3500000, stock: 20, categoryId: categories[1].id },

    // Books (5 products)
    { name: 'Clean Code by Robert Martin', description: 'A handbook of agile software craftsmanship', price: 450000, stock: 100, categoryId: categories[2].id },
    { name: 'The Pragmatic Programmer', description: 'Your journey to mastery', price: 500000, stock: 80, categoryId: categories[2].id },
    { name: 'Design Patterns', description: 'Elements of reusable object-oriented software', price: 550000, stock: 70, categoryId: categories[2].id },
    { name: 'You Don\'t Know JS', description: 'Deep dive into JavaScript', price: 400000, stock: 90, categoryId: categories[2].id },
    { name: 'Atomic Habits', description: 'Tiny changes, remarkable results', price: 350000, stock: 120, categoryId: categories[2].id },

    // Home & Living (3 products)
    { name: 'IKEA Office Chair', description: 'Ergonomic office chair', price: 2500000, stock: 30, categoryId: categories[3].id },
    { name: 'Minimalist Desk Lamp', description: 'LED desk lamp with adjustable brightness', price: 450000, stock: 55, categoryId: categories[3].id },
    { name: 'Coffee Maker Deluxe', description: 'Automatic coffee machine', price: 3000000, stock: 25, categoryId: categories[3].id },

    // Sports (2 products)
    { name: 'Yoga Mat Premium', description: 'Non-slip yoga mat with carrying bag', price: 350000, stock: 70, categoryId: categories[4].id },
    { name: 'Dumbbell Set 20kg', description: 'Adjustable dumbbell set', price: 1500000, stock: 40, categoryId: categories[4].id },
  ];

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  console.log('✅ Products created:', products.length);
  console.log('🎉 Seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });