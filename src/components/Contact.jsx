import React, { useRef, useState, Suspense } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { styles } from "../styles";
import { EarthCanvas } from "./canvas";
import CanvasBoundary from "./CanvasBoundary";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";

const SVC = "service_vsyd175", TMPL = "template_31v002c", KEY = "zIP85NMwB3QCVNrho";
// Joined at runtime so simple address scrapers miss it.
const EMAIL = ["logan07night", "gmail.com"].join("@");
const EMPTY = { name: "", email: "", subject: "", message: "", website: "" };
const MIN_FILL_MS = 3000;
const COOLDOWN_MS = 60000;

const fieldClass =
  "w-full bg-tertiary py-3.5 px-5 placeholder:text-secondary text-white rounded-lg outline-none border border-transparent focus:border-[#915EFF] font-medium text-[16px]";

const Field = ({ label, as: Tag = "input", ...props }) => (
  <label className="flex flex-col gap-2 min-w-0">
    <span className="text-white font-medium">{label}</span>
    <Tag className={`${fieldClass} ${Tag === "textarea" ? "resize-y min-h-[140px]" : ""}`} {...props} />
  </label>
);

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null);
  const startedAt = useRef(0);
  const sentAt = useRef(0);

  const onChange = (e) => {
    if (!startedAt.current) startedAt.current = Date.now();
    setStatus(null);
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (loading) return;
    const name = form.name.trim(), email = form.email.trim();
    const subject = form.subject.trim(), message = form.message.trim();
    if (!name || !email || !subject || !message) {
      setStatus({ ok: false, text: "Please fill in every field." });
      return;
    }
    // Bots fill the hidden field. Tell them nothing.
    if (form.website) {
      setForm(EMPTY);
      return;
    }
    if (Date.now() - startedAt.current < MIN_FILL_MS || Date.now() - sentAt.current < COOLDOWN_MS) {
      setStatus({ ok: false, text: "That was quick. Wait a moment, then press Send again." });
      return;
    }
    setLoading(true);
    setStatus(null);
    // The subject is repeated in the message so it arrives even if the EmailJS template ignores it.
    emailjs
      .send(SVC, TMPL, { name, email, subject, message: `Subject: ${subject}\n\n${message}` }, KEY)
      .then(() => {
        sentAt.current = Date.now();
        startedAt.current = 0;
        setForm(EMPTY);
        setStatus({ ok: true, text: "Message sent. I'll get back to you." });
      })
      .catch(() => setStatus({ ok: false, text: `That didn't send. Try again, or email me at ${EMAIL}.` }))
      .finally(() => setLoading(false));
  };

  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden">
      <motion.div variants={slideIn("left", "tween", 0.2, 1)} className="flex-[0.75] min-w-0 bg-black-100 p-5 sm:p-8 rounded-2xl">
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact</h3>
        <form onSubmit={onSubmit} className="mt-8 flex flex-col gap-5">
          <div className="grid sm:grid-cols-2 gap-5">
            <Field label="Name" name="name" type="text" autoComplete="name" required maxLength={80} value={form.name} onChange={onChange} placeholder="Your name" />
            <Field label="Email" name="email" type="email" autoComplete="email" required maxLength={120} value={form.email} onChange={onChange} placeholder="you@example.com" />
          </div>
          <Field label="Subject" name="subject" type="text" required maxLength={120} value={form.subject} onChange={onChange} placeholder="What is this about?" />
          <Field label="Message" as="textarea" name="message" rows={5} required maxLength={4000} value={form.message} onChange={onChange} placeholder="Your message" />
          <input type="text" name="website" value={form.website} onChange={onChange} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />
          <button type="submit" disabled={loading} className="bg-accent py-3 px-8 rounded-xl text-primary font-bold shadow-md shadow-primary w-full sm:w-fit hover:brightness-110 transition disabled:opacity-60">
            {loading ? "Sending…" : "Send"}
          </button>
          <p role="status" className={`break-words ${status?.ok ? "text-green-400" : "text-red-400"} ${status ? "" : "hidden"}`}>
            {status?.text}
          </p>
        </form>
        <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[14px] text-secondary">
          <a href={`mailto:${EMAIL}`} className="break-all hover:text-accent">{EMAIL}</a>
          <a href="https://github.com/flyboy-byte" target="_blank" rel="noopener noreferrer" className="hover:text-accent">github.com/flyboy-byte</a>
        </div>
      </motion.div>
      <motion.div variants={slideIn("right", "tween", 0.2, 1)} className="hidden md:block xl:flex-1 xl:h-auto md:h-[550px]">
        <CanvasBoundary><Suspense fallback={null}><EarthCanvas /></Suspense></CanvasBoundary>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
