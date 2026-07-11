const classifyTicket = (description) => {
  const text = description.toLowerCase();

  if (text.includes("login") || text.includes("password")) {
    return {
      category: "Login Issue",
      priority: "High",
    };
  }

  if (
    text.includes("network") ||
    text.includes("internet") ||
    text.includes("wifi")
  ) {
    return {
      category: "Network Issue",
      priority: "Medium",
    };
  }

  if (
    text.includes("payment") ||
    text.includes("billing") ||
    text.includes("invoice")
  ) {
    return {
      category: "Billing Issue",
      priority: "High",
    };
  }

  return {
    category: "General",
    priority: "Low",
  };
};

module.exports = classifyTicket;