import { PrismaClient, Role, PaymentMethod } from '@prisma/client';
import argon2 from 'argon2';
const prisma = new PrismaClient();
async function main() {
    // Create admin
    const adminEmail = 'admin@cliniquedesanges.ga';
    const admin = await prisma.user.upsert({
        where: { email: adminEmail },
        update: {},
        create: {
            email: adminEmail,
            passwordHash: await argon2.hash('Admin@1234'),
            firstName: 'Admin',
            lastName: 'Clinique',
            role: Role.ADMIN,
        },
    });
    // Create doctor
    const doc = await prisma.user.upsert({
        where: { email: 'medecin@cliniquedesanges.ga' },
        update: {},
        create: {
            email: 'medecin@cliniquedesanges.ga',
            passwordHash: await argon2.hash('Medecin@1234'),
            firstName: 'Jean',
            lastName: 'Nguema',
            role: Role.MEDECIN,
            staffProfile: { create: { specialty: 'Médecine générale', bio: 'Médecin généraliste' } },
        },
    });
    // Patient
    const patientUser = await prisma.user.upsert({
        where: { email: 'patient@cliniquedesanges.ga' },
        update: {},
        create: {
            email: 'patient@cliniquedesanges.ga',
            passwordHash: await argon2.hash('Patient@1234'),
            firstName: 'Marie',
            lastName: 'Moukala',
            role: Role.PATIENT,
        },
    });
    const patient = await prisma.patient.upsert({
        where: { userId: patientUser.id },
        update: {},
        create: {
            userId: patientUser.id,
            bloodGroup: 'O+',
            allergies: 'Aucune',
        },
    });
    // Appointment
    await prisma.appointment.create({
        data: {
            patientId: patient.id,
            doctorId: doc.id,
            start: new Date(Date.now() + 3600_000),
            end: new Date(Date.now() + 7200_000),
        },
    });
    // Invoice
    await prisma.invoice.create({
        data: {
            patientId: patient.id,
            totalAmount: 25000,
            method: PaymentMethod.CASH,
            paid: true,
        },
    });
    // Stocks
    await prisma.stockItem.createMany({
        data: [
            { name: 'Paracétamol 500mg', sku: 'PARA500', quantity: 200, unitPrice: 200 },
            { name: 'Gants stériles', sku: 'GANT001', quantity: 500, unitPrice: 150 },
        ],
        skipDuplicates: true,
    });
}
main().finally(async () => {
    await prisma.$disconnect();
});
