// export async function log(stack, level, logPackage, message) {
//     const payload = {
//         stack,
//         level,
//         package: logPackage,
//         message
//     };

//     try {
//         const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
//             method: 'POST',
//             headers: { 'Content-Type': 'application/json' },
//             body: JSON.stringify(payload)
//         });
//         console.log("Log sent:", response.status);
//     } catch (error) {
//         console.error("Logging failed:", error.message);
//     }
// }

// logger.js

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzb3dteWFtdWxsYXB1ZGkyMTEwQGdtYWlsLmNvbSIsImV4cCI6MTc1NDM3ODAyMSwiaWF0IjoxNzU0Mzc3MTIxLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNzQ3ZjJkYjEtZmY5Yy00NGIxLTgzNGUtZGUxY2RiMjM4ZjU0IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibXVsbGFwdWRpIHNvd215YSBiaGFyYXRoaSIsInN1YiI6IjQwODQyMjQzLThjMWYtNGIwOC04ZjczLTgwYmRlNmY4OTZhOSJ9LCJlbWFpbCI6InNvd215YW11bGxhcHVkaTIxMTBAZ21haWwuY29tIiwibmFtZSI6Im11bGxhcHVkaSBzb3dteWEgYmhhcmF0aGkiLCJyb2xsTm8iOiIyMjQ4MWExMmI4IiwiYWNjZXNzQ29kZSI6IkhiRHBwRyIsImNsaWVudElEIjoiNDA4NDIyNDMtOGMxZi00YjA4LThmNzMtODBiZGU2Zjg5NmE5IiwiY2xpZW50U2VjcmV0Ijoid1JSTkVzZ3NyYk51SmZXYSJ9.yTlHxm31Rnrzo4vERC1RL1uW4F6XDschiUY4WGHKCEU";

export const log = async (stack, level, packageName, message) => {
  try {
    const res = await fetch("http://20.244.56.144/evaluation-service/logs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${TOKEN}`
      },
      body: JSON.stringify({
        stack,
        level,
        package: packageName,
        message
      })
    });

    const data = await res.json();
    console.log("✅ Log response:", data);
  } catch (error) {
    console.error("❌ Logging failed:", error.message);
  }
};
