"use client";

import React, { useState, useRef } from "react";
import AnimatedHeading from "@/ui/components/AnimatedHeading";
import { motion, useInView } from "framer-motion";
import {
  Send,
  Mail,
  MapPin,
  Clock,
  ArrowUpRight,
  Copy,
  Check,
  CheckCircle2,
  XCircle,
} from "lucide-react";
import SocialIcon from "./SocialIcon";
import MovingBar from "./components/MovingBar";
import emailjs from "@emailjs/browser";

function ContactSection() {
  const cardStyle = "bg-[var(--card-bg)] rounded-xl";
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [copied, setCopied] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<
    "idle" | "success" | "error" | "rate_limited"
  >("idle");
  const [cooldownSeconds, setCooldownSeconds] = useState(0);
  const [formHighlight, setFormHighlight] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const scrollToForm = () => {
    const formCard = document.getElementById("contact-form-card");
    if (formCard) {
      formCard.scrollIntoView({ behavior: "smooth", block: "center" });
      setFormHighlight(true);
      setTimeout(() => setFormHighlight(false), 2000);
      // Focus the name input after scroll
      setTimeout(() => {
        const nameInput = formCard.querySelector<HTMLInputElement>("input[name='from_name']");
        nameInput?.focus();
      }, 600);
    }
  };

  // Rate limiting constants
  const MAX_EMAILS_PER_DAY = 3;
  const COOLDOWN_MS = 1000; // 60 seconds between sends

  const getRateLimitData = () => {
    try {
      const data = JSON.parse(
        localStorage.getItem("contact_rate_limit") || "{}",
      );
      const today = new Date().toDateString();
      // Reset count if it's a new day
      if (data.date !== today) {
        return { date: today, count: 0, lastSent: 0 };
      }
      return data;
    } catch {
      return { date: new Date().toDateString(), count: 0, lastSent: 0 };
    }
  };

  const updateRateLimitData = () => {
    const data = getRateLimitData();
    const updated = {
      date: new Date().toDateString(),
      count: data.count + 1,
      lastSent: Date.now(),
    };
    localStorage.setItem("contact_rate_limit", JSON.stringify(updated));
  };

  const checkRateLimit = (): { allowed: boolean; reason?: string } => {
    const data = getRateLimitData();

    // Check daily limit
    if (data.count >= MAX_EMAILS_PER_DAY) {
      return {
        allowed: false,
        reason:
          "You've reached the daily message limit (3). Please try again tomorrow.",
      };
    }

    // Check cooldown
    const timeSinceLast = Date.now() - (data.lastSent || 0);
    if (timeSinceLast < COOLDOWN_MS) {
      const remaining = Math.ceil((COOLDOWN_MS - timeSinceLast) / 1000);
      startCooldownTimer(remaining);
      return {
        allowed: false,
        reason: `Please wait ${remaining}s before sending another message.`,
      };
    }

    return { allowed: true };
  };

  const startCooldownTimer = (seconds: number) => {
    setCooldownSeconds(seconds);
    const interval = setInterval(() => {
      setCooldownSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setSubmitStatus("idle");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    // Check rate limit before sending
    const rateCheck = checkRateLimit();
    if (!rateCheck.allowed) {
      setSubmitStatus("rate_limited");
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      await emailjs.sendForm(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        formRef.current,
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!,
      );
      updateRateLimitData();
      setSubmitStatus("success");
      setFormData({ name: "", email: "", message: "" });
      // Start cooldown after successful send
      startCooldownTimer(60);
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } catch (error) {
      console.error("EmailJS error:", error);
      setSubmitStatus("error");
      setTimeout(() => setSubmitStatus("idle"), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: <Mail size={20} />,
      label: "Email",
      value: "manish8006406786@gmail.com",
      action: "copy",
    },
    {
      icon: <MapPin size={20} />,
      label: "Location",
      value: "Gurgon, India",
      action: "none",
    },
    {
      icon: <Clock size={20} />,
      label: "Timezone",
      value: "IST (UTC +5:30)",
      action: "none",
    },
  ];

  return (
    <div id="contact" className="min-h-screen mt-30" ref={ref}>
      <AnimatedHeading
        firstText="Get In"
        secondText="Touch"
        number={"03"}
        bottomtext={["Connect", "Collaborate", "Create"]}
      />

      <div className="w-full flex flex-col lg:flex-row justify-between gap-10 my-10 lg:my-20">
        {/* Left - Contact Form */}
        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <div
            id="contact-form-card"
            className={`${cardStyle} p-6 transition-all duration-500 ${formHighlight ? "ring-2 ring-[var(--element-color)] shadow-[0_0_20px_rgba(255,27,106,0.3)]" : ""}`}
          >
            <h2 className="text-white text-lg font-medium uppercase mb-6">
              Send a Message
            </h2>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="flex flex-col gap-5 font-sans"
            >
              <div className="flex flex-col gap-2">
                <label className="text-[var(--card-text)] text-sm">
                  Your Name
                </label>
                <input
                  type="text"
                  name="from_name"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="bg-[var(--bar-color)] rounded-lg px-4 py-3 text-white text-sm 
                                    outline-none border border-transparent focus:border-[var(--element-color)] 
                                    transition-all duration-300 placeholder:text-[var(--card-text)]"
                  placeholder="John Doe"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[var(--card-text)] text-sm">
                  Your Email
                </label>
                <input
                  type="email"
                  name="from_email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="bg-[var(--bar-color)] rounded-lg px-4 py-3 text-white text-sm 
                                    outline-none border border-transparent focus:border-[var(--element-color)] 
                                    transition-all duration-300 placeholder:text-[var(--card-text)]"
                  placeholder="john@example.com"
                  required
                />
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-[var(--card-text)] text-sm">
                  Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  rows={5}
                  className="bg-[var(--bar-color)] rounded-lg px-4 py-3 text-white text-sm 
                                    outline-none border border-transparent focus:border-[var(--element-color)] 
                                    transition-all duration-300 resize-none placeholder:text-[var(--card-text)]"
                  placeholder="Tell me about your project..."
                  required
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting || cooldownSeconds > 0}
                className="rounded-full bg-[var(--element-color)] flex items-center justify-center 
                                gap-2 px-6 py-3 cursor-pointer mt-2 hover:opacity-90 transition-opacity disabled:opacity-50"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {isSubmitting ? (
                  <span className="text-white text-sm font-medium">
                    Sending...
                  </span>
                ) : cooldownSeconds > 0 ? (
                  <span className="text-white text-sm font-medium">
                    Wait {cooldownSeconds}s
                  </span>
                ) : (
                  <>
                    <Send size={16} className="text-white" />
                    <span className="text-white text-sm font-medium">
                      Send Message
                    </span>
                  </>
                )}
              </motion.button>

              {/* Status Messages */}
              {submitStatus === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-green-400 text-sm"
                >
                  <CheckCircle2 size={16} />
                  <span>
                    Message sent successfully! I&apos;ll get back to you soon.
                  </span>
                </motion.div>
              )}
              {submitStatus === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-400 text-sm"
                >
                  <XCircle size={16} />
                  <span>
                    Failed to send. Please try again or email me directly.
                  </span>
                </motion.div>
              )}
              {submitStatus === "rate_limited" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-yellow-400 text-sm"
                >
                  <XCircle size={16} />
                  <span>
                    {getRateLimitData().count >= MAX_EMAILS_PER_DAY
                      ? "You've reached the daily limit (3 messages). Please try again tomorrow."
                      : `Please wait ${cooldownSeconds}s before sending another message.`}
                  </span>
                </motion.div>
              )}
            </form>
          </div>
        </motion.div>

        {/* Middle - Contact Info & Availability */}
        <motion.div
          className="w-full flex flex-col gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {/* Contact Info Card */}
          <div className={`${cardStyle} p-6`}>
            <h2 className="text-white text-lg font-medium uppercase mb-6">
              Contact Info
            </h2>

            <div className="flex flex-col gap-5 font-sans">
              {contactInfo.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-[var(--bar-color)] flex items-center justify-center text-[var(--card-text)] group-hover:text-[var(--element-color)] transition-colors">
                      {item.icon}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[var(--card-text)] text-xs uppercase tracking-wider">
                        {item.label}
                      </p>
                      <p className="text-white text-sm break-all">
                        {item.value}
                      </p>
                    </div>
                  </div>
                  {item.action === "copy" && (
                    <motion.button
                      onClick={() => handleCopy(item.value)}
                      className="text-[var(--card-text)] hover:text-[var(--element-color)] transition-colors"
                      whileTap={{ scale: 0.9 }}
                    >
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </motion.button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Availability Card */}
          <div className={`${cardStyle} p-6`}>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-3 h-3 rounded-full bg-yellow-500 animate-pulse"></div>
              <h2 className="text-white text-lg font-medium uppercase">
                Limited Availability
              </h2>
            </div>

            <p className="text-[var(--card-text)] text-sm font-sans leading-relaxed">
              Building scalable products at{" "}
              <span className="text-white">Garantie</span>. Always excited to
              connect with{" "}
              <span className="text-white">like-minded professionals</span>,
              explore <span className="text-white">impactful challenges</span>,
              and discuss
              <span className="text-white"> what's next in tech</span>.
            </p>
          </div>

          {/* Response Time Card */}
          <div className={`${cardStyle} p-6`}>
            <h2 className="text-white text-lg font-medium uppercase mb-4">
              Response Time
            </h2>

            <div className="flex items-center gap-4 font-sans">
              <div className="text-5xl font-bold text-[var(--element-color)]">
                24
              </div>
              <div>
                <p className="text-white text-sm">Hours</p>
                <p className="text-[var(--card-text)] text-xs">
                  Average response time
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right - Quick Links & CTA */}
        <motion.div
          className="w-full flex flex-col gap-8"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
        >
          {/* Let's Talk Card */}
          <div
            className={`${cardStyle} p-6 relative overflow-hidden group cursor-pointer`}
            onClick={scrollToForm}
          >
            <div className="absolute inset-0 bg-gradient-to-br from-[var(--element-color)]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

            <h2 className="text-white text-lg font-medium uppercase mb-4">
              Let&apos;s Talk
            </h2>

            <p className="text-[var(--card-text)] text-sm font-sans leading-relaxed mb-6">
              Have a project in mind or just want to say hi? I&apos;d love to hear
              from you. Drop me a message and I&apos;ll get back to you as soon as
              possible.
            </p>

            <span className="inline-flex items-center gap-2 text-[var(--element-color)] text-sm font-medium group-hover:underline">
              Start a Conversation
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:rotate-45"
              />
            </span>
          </div>

          {/* FAQ Mini Card */}
          <div className={`${cardStyle} p-6`}>
            <h2 className="text-white text-lg font-medium uppercase mb-4">
              Beyond Code
            </h2>

            <div className="flex flex-col gap-5 font-sans">
              {/* ☕ Coffee Chat */}
              <div>
                <p className="text-white text-sm mb-1">☕ Coffee Chat</p>
                <p className="text-[var(--card-text)] text-xs">
                  Let’s connect over a virtual coffee — I’m always open to
                  discussing tech, ideas, and interesting opportunities.
                </p>
              </div>

              {/* 🎯 Fun Facts */}
              <div>
                <p className="text-white text-sm mb-1">🎯 Fun Facts</p>
                <ul className="text-[var(--card-text)] text-xs space-y-1">
                  <li>🎧 Music is always playing while I code</li>
                  <li>⚡ I enjoy solving problems more than writing code</li>
                  <li>🚀 I love building things that people actually use</li>
                </ul>
              </div>

              {/* 💻 Tech I Love */}
              <div>
                <p className="text-white text-sm mb-1">💻 Tech I Love</p>
                <p className="text-[var(--card-text)] text-xs">
                  React, Next.js, and Tailwind — crafting smooth, scalable, and
                  visually clean web experiences.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
      <MovingBar direction="x" />
    </div>
  );
}

export default ContactSection;
