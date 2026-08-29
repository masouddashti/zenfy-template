"use client";
import { useState } from "react";

const INITIAL_VALUES = {
  name: "",
  company: "",
  phone: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const DEFAULT_ERROR_MESSAGE = "Something went wrong. Please try again.";
const SUCCESS_MESSAGE = "Thanks for reaching out! We've received your message and will get back to you shortly.";

export default function useContactForm() {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  const [statusMessage, setStatusMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(data.error || DEFAULT_ERROR_MESSAGE);
      }

      setValues(INITIAL_VALUES);
      setStatus("sent");
      setStatusMessage(SUCCESS_MESSAGE);
    } catch (error) {
      setStatus("error");
      setStatusMessage(error.message || DEFAULT_ERROR_MESSAGE);
    }
  };

  return { values, status, statusMessage, handleChange, handleSubmit };
}
