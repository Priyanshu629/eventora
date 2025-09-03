export const getAllEvents = async () => {
  try {
    const response = await fetch("http://localhost:3000/events", {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    });
    if (response.ok) {
      const events = await response.json();
      return events;
    }
  } catch (error) {
    return alert(error.message);
  }
};
export const getEvent = async (id) => {
  try {
    const response = await fetch(`http://localhost:3000/events/${id}`);

    if (response.ok) {
      const event = await response.json();
      return event;
    }
  } catch (error) {
    return alert(error.message);
  }
};

export const addEvent = async (formData) => {
  const title = formData.get("title");
  const description = formData.get("description");
  const location = formData.get("location");
  const host = formData.get("host");
  const type = formData.get("type");
  const date = formData.get("date");

  if (!title || !description || !location || !type || !date || !host) {
    return alert("All fields are required");
  }
  const isValidText = (str) => /^[A-Za-z\s]+$/.test(str);

  if (
    !isValidText(title) ||
    !isValidText(host) ||
    !isValidText(description) ||
    !isValidText(location) ||
    !isValidText(type)
  ) {
    return alert("All fields should be valid text (letters only)");
  }

  try {
    const response = await fetch("http://localhost:3000/events", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, description, location, type, date, host }),
    });
    if (response.ok) {
      return response.ok;
    }
  } catch (error) {
    return alert(error?.message);
  }
};
