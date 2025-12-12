import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Form({ type = "contact", onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  function validate() {
    const e = {};
    if (!form.name) e.name = "Required";
    if (!form.email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(form.email))
      e.email = "Valid email required";
    if (!form.phone || !/^[0-9]{7,15}$/.test(form.phone))
      e.phone = "Valid phone required";
    if (!form.message) e.message = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      alert("Form submitted (demo)");
      onSuccess && onSuccess();
    }, 900);
  }

  return (
    <motion.form
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
    >
      <div className="mb-3">
        <label className="form-label">Full name</label>
        <input
          className={`form-control bg-transparent text-light ${
            errors.name ? "is-invalid" : ""
          }`}
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <div className="invalid-feedback">{errors.name}</div>
      </div>

      <div className="row">
        <div className="col-md-6 mb-3">
          <label className="form-label">Email</label>
          <input
            className={`form-control bg-transparent text-light ${
              errors.email ? "is-invalid" : ""
            }`}
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />
          <div className="invalid-feedback">{errors.email}</div>
        </div>
        <div className="col-md-6 mb-3">
          <label className="form-label">Phone</label>
          <input
            className={`form-control bg-transparent text-light ${
              errors.phone ? "is-invalid" : ""
            }`}
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
          />
          <div className="invalid-feedback">{errors.phone}</div>
        </div>
      </div>

      <div className="mb-3">
        <label className="form-label">Message</label>
        <textarea
          className={`form-control bg-transparent text-light ${
            errors.message ? "is-invalid" : ""
          }`}
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        ></textarea>
        <div className="invalid-feedback">{errors.message}</div>
      </div>

      <div className="d-flex justify-content-end">
        <button
          className="btn btn-outline-light me-2"
          type="button"
          onClick={() => {
            setForm({ name: "", email: "", phone: "", message: "" });
          }}
        >
          Reset
        </button>
        <button className="btn btn-main" type="submit" disabled={loading}>
          {loading
            ? "Sending..."
            : type === "popup"
            ? "Send Enquiry"
            : "Send Message"}
        </button>
      </div>
    </motion.form>
  );
}
