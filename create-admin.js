const bcrypt = require("bcryptjs");
const { Staff } = require("./models");

async function createAdmin() {
    try {
        const hashedPassword = await bcrypt.hash("admin123", 10);

        const staff = await Staff.create({
            email: "admin@gmail.com",
            password: hashedPassword
        });

        console.log("✅ Admin created!");
        console.log("Email: admin@gmail.com");
        console.log("Password: admin123");

        process.exit();
    } catch (error) {
        console.error("❌ Error:", error);
        process.exit(1);
    }
}

createAdmin();