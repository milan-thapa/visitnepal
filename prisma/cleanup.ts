import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  console.log('Starting database cleanup...');

  // Delete in order to respect foreign key constraints
  // Child tables first, then parent tables

  // User-related data
  await prisma.auditLog.deleteMany();
  await prisma.session.deleteMany();
  await prisma.account.deleteMany();
  await prisma.wishlist.deleteMany();
  await prisma.itinerary.deleteMany();
  await prisma.user.deleteMany();

  // Destination-related data
  await prisma.event.deleteMany();
  await prisma.mediaAsset.deleteMany();
  
  // Many-to-many relations (need to delete the junction records)
  await prisma.$executeRaw`DELETE FROM "_ActivityToTag"`;
  await prisma.$executeRaw`DELETE FROM "_DestinationToTag"`;
  await prisma.$executeRaw`DELETE FROM "_NearbyDestinations"`;
  
  await prisma.activity.deleteMany();
  await prisma.tag.deleteMany();
  await prisma.destination.deleteMany();

  // Content data
  await prisma.story.deleteMany();
  await prisma.travelInfo.deleteMany();
  await prisma.operator.deleteMany();
  await prisma.page.deleteMany();
  await prisma.contactSubmission.deleteMany();
  await prisma.newsletterSubscriber.deleteMany();

  // Navigation
  await prisma.navigationItem.deleteMany();

  // Places to go
  await prisma.placesToGoItem.deleteMany();
  await prisma.placesToGoCategory.deleteMany();

  // Things to do
  await prisma.thingsToDoItem.deleteMany();
  await prisma.thingsToDoCategory.deleteMany();

  // Geographic data
  await prisma.province.deleteMany();
  await prisma.worldHeritageSite.deleteMany();
  await prisma.protectedArea.deleteMany();
  await prisma.city.deleteMany();
  await prisma.eightThousander.deleteMany();
  await prisma.pilgrimageSite.deleteMany();
  await prisma.midHillRegion.deleteMany();

  // Settings
  await prisma.siteSettings.deleteMany();
  await prisma.verificationToken.deleteMany();

  console.log('Database cleanup completed successfully!');
}

main()
  .catch((e) => {
    console.error('Error during cleanup:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
