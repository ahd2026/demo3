let clients = [];

exports.handler = async (event) => {
  const method = event.httpMethod;

  // 📥 جلب كل العملاء
  if (method === "GET") {
    return {
      statusCode: 200,
      body: JSON.stringify(clients)
    };
  }

  // ➕ إضافة عميل
  if (method === "POST") {
    const data = JSON.parse(event.body);
    clients.unshift(data);

    return {
      statusCode: 200,
      body: JSON.stringify({
        message: "تمت الإضافة",
        clients
      })
    };
  }

  // ❌ حذف
  if (method === "DELETE") {
    const { index } = JSON.parse(event.body);
    clients.splice(index, 1);

    return {
      statusCode: 200,
      body: JSON.stringify(clients)
    };
  }
};