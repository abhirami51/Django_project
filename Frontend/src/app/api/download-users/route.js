import ExcelJS from "exceljs";

export async function GET(req) {
  // Example: dummy user data
  const users = [
    { fullName: "John Doe", email: "john@example.com", gender: "Male", regDate: "2025-09-29" },
    { fullName: "Jane Smith", email: "jane@example.com", gender: "Female", regDate: "2025-09-28" },
  ];

  // Create a new workbook and worksheet
  const workbook = new ExcelJS.Workbook();
  const worksheet = workbook.addWorksheet("Users");

  // Add header row
  worksheet.addRow(["Full Name", "Email", "Gender", "Registration Date"]);

  // Add user data
  users.forEach((user) => {
    worksheet.addRow([user.fullName, user.email, user.gender, user.regDate]);
  });

  // Convert workbook to buffer
  const buffer = await workbook.xlsx.writeBuffer();

  return new Response(buffer, {
    status: 200,
    headers: {
      "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      "Content-Disposition": 'attachment; filename="users.xlsx"',
    },
  });
}
