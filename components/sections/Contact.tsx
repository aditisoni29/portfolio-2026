"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Section from "@/components/ui/Section";
import Button from "@/components/ui/Button";
import { profileData } from "@/content/profile";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // No form service connected yet: open the visitor's email app, message filled in
    if (!profileData.formspreeId) {
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n${name}\n${email}`);
      window.location.href = `mailto:${profileData.contactEmail}?subject=${subject}&body=${body}`;
      return;
    }

    setStatus("loading");
    setErrorMessage("");
    
    const form = e.currentTarget;
    const data = new FormData(form);
    
    try {
      const response = await fetch(`https://formspree.io/f/${profileData.formspreeId}`, {
        method: "POST",
        body: data,
        headers: {
          Accept: "application/json",
        },
      });
      
      if (response.ok) {
        setStatus("success");
        setName("");
        setEmail("");
        setMessage("");
        form.reset();
      } else {
        const errorData = await response.json().catch(() => null);
        console.warn("Formspree Validation:", errorData);
        if (errorData?.errors?.length > 0) {
          // Extract specific validation messages
          const messages = errorData.errors.map((err: any) => `${err.field}: ${err.message}`);
          setErrorMessage(messages.join(", "));
        }
        setStatus("error");
      }
    } catch (error) {
      console.warn("Form Submission Failed:", error);
      setStatus("error");
    }
  };

  useEffect(() => {
    if (!profileData.calLink) return;

    const w = window as any;
    
    // Guard against double initialization in React strict mode / re-renders
    if (w.Cal && w.Cal.ns && w.Cal.ns["30min"]) {
      return;
    }

    (function (C: any, A: string, L: string) {
      let p = function (a: any, ar: any) {
        a.q.push(ar);
      };
      let d = C.document;
      C.Cal =
        C.Cal ||
        function () {
          let cal = C.Cal;
          let ar = arguments;
          if (!cal.loaded) {
            cal.ns = {};
            cal.q = cal.q || [];
            let script = d.createElement("script");
            script.src = A;
            d.head.appendChild(script);
            cal.loaded = true;
          }
          if (ar[0] === L) {
            const api: any = function () {
              p(api, arguments);
            };
            const namespace = ar[1];
            api.q = api.q || [];
            if (typeof namespace === "string") {
              cal.ns[namespace] = cal.ns[namespace] || api;
              p(cal.ns[namespace], ar);
              p(cal, ["initNamespace", namespace]);
            } else p(cal, ar);
            return;
          }
          p(cal, ar);
        };
    })(window, "https://app.cal.com/embed/embed.js", "init");

    w.Cal("init", "30min", { origin: "https://app.cal.com" });
    w.Cal.config = w.Cal.config || {};
    w.Cal.config.forwardQueryParams = true;
    w.Cal.ns["30min"]("inline", {
      elementOrSelector: "#my-cal-inline-30min",
      config: {
        layout: "month_view",
        useSlotsViewOnSmallScreen: "true",
        theme: "light",
      },
      calLink: profileData.calLink,
    });
    w.Cal.ns["30min"]("ui", {
      hideEventTypeDetails: false,
      layout: "month_view",
    });
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1] as const,
      },
    },
  };

  return (
    <Section id="contact" innerClassName="!pr-4 sm:!pr-8 md:!pr-12 lg:!pr-16 xl:!pr-20">
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="w-full"
      >
        <motion.h2
          variants={itemVariants}
          className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black leading-[0.88] tracking-tight text-ink mb-12"
        >
          Contact
        </motion.h2>

        <div className="grid grid-cols-1 lg:grid-cols-[3fr_auto_2fr] gap-8 lg:gap-0 w-full items-stretch">
          
          {/* Left Column: Contact Form */}
          <motion.div variants={itemVariants} className="w-full lg:pr-8 lg:py-4">
            <div className="p-6 sm:p-8 md:p-9 rounded-[28px] border border-ink/15 bg-paper/60 backdrop-blur-md shadow-sm transition-all duration-300 hover:border-ink/25 w-full max-w-xl mx-auto lg:mx-0 flex flex-col justify-between">
              
              {/* Form Card Header */}
              <div className="flex items-center justify-between pb-6 mb-6 border-b border-ink/10">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink font-semibold">
                    Let me know your thoughts
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-ink/40">
                  [ 01 // MESSAGE ]
                </span>
              </div>

              <AnimatePresence mode="wait">
                {status === "success" ? (
                  <motion.div
                    key="success-message"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="flex flex-col items-center justify-center py-12 text-ink gap-6"
                  >
                    <div className="w-16 h-16 rounded-full border border-ink flex items-center justify-center bg-ink text-paper shadow-md">
                      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <div className="flex flex-col items-center gap-2 text-center">
                      <div className="font-mono text-sm uppercase tracking-widest text-ink font-bold">
                        Message Received
                      </div>
                      <p className="font-body text-sm text-ink/70 max-w-[300px] leading-relaxed">
                        Thanks for reaching out. I'll review your message and get back to you asap. 
                      </p>
                    </div>
                    <button
                      onClick={() => setStatus("idle")}
                      className="font-mono text-xs uppercase tracking-widest text-ink/60 hover:text-ink underline underline-offset-4 mt-2 transition-colors cursor-pointer"
                      data-cursor="subtle"
                    >
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form 
                    key="contact-form"
                    onSubmit={handleSubmit} 
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.3 } }}
                    className="flex flex-col gap-5 w-full"
                  >
                    {/* Input: Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-name" className="font-mono text-[11px] uppercase tracking-widest text-ink/60 flex justify-between items-center">
                        <span>Your Name</span>
                        <span className="text-ink/30 text-[9px] font-normal">REQUIRED</span>
                      </label>
                      <div className="relative rounded-xl border border-ink/15 bg-paper/80 focus-within:border-ink focus-within:bg-paper focus-within:shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200">
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          required
                          placeholder="e.g. Alex Turing"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          className="w-full bg-transparent px-4 py-3 font-body text-sm sm:text-base text-ink placeholder:text-ink/30 outline-none"
                        />
                      </div>
                    </div>

                    {/* Input: Email */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-email" className="font-mono text-[11px] uppercase tracking-widest text-ink/60 flex justify-between items-center">
                        <span>Your Email</span>
                        <span className="text-ink/30 text-[9px] font-normal">REQUIRED</span>
                      </label>
                      <div className="relative rounded-xl border border-ink/15 bg-paper/80 focus-within:border-ink focus-within:bg-paper focus-within:shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200">
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full bg-transparent px-4 py-3 font-body text-sm sm:text-base text-ink placeholder:text-ink/30 outline-none"
                        />
                      </div>
                    </div>

                    {/* Input: Message */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="contact-message" className="font-mono text-[11px] uppercase tracking-widest text-ink/60 flex justify-between items-center">
                        <span>Project Brief / Message</span>
                        <span className="text-ink/30 text-[9px] font-normal">REQUIRED</span>
                      </label>
                      <div className="relative rounded-xl border border-ink/15 bg-paper/80 focus-within:border-ink focus-within:bg-paper focus-within:shadow-[0_2px_12px_rgba(0,0,0,0.04)] transition-all duration-200">
                        <textarea
                          id="contact-message"
                          name="message"
                          required
                          placeholder="Tell me about your project, the role, or your timeline..."
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          rows={4}
                          className="w-full bg-transparent px-4 py-3 font-body text-sm sm:text-base text-ink placeholder:text-ink/30 outline-none resize-y min-h-[110px]"
                        />
                      </div>
                    </div>

                    {/* Submit Action */}
                    <div className="pt-2">
                      <button 
                        type="submit" 
                        disabled={status === "loading"}
                        data-cursor="large"
                        className="group relative flex items-center justify-between w-full px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl bg-ink text-paper font-mono text-xs uppercase tracking-widest overflow-hidden transition-all duration-300 hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer select-none"
                      >
                        {/* Hover sliding shade */}
                        <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-[0.16,1,0.3,1]" />
                        
                        <span className="relative z-10 flex items-center gap-2.5 font-bold">
                          {status === "loading" ? (
                            <>
                              <span className="inline-block w-3.5 h-3.5 border-2 border-paper border-t-transparent rounded-full animate-spin" />
                              Transmitting...
                            </>
                          ) : (
                            "Send Email"
                          )}
                        </span>

                        <span className="relative z-10 text-base transform transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5">
                          ↗
                        </span>
                      </button>

                      {status === "error" && (
                        <div className="font-mono text-xs mt-3 p-3 rounded-lg border border-ink/20 bg-ink/5 text-ink">
                          {errorMessage ? (
                            <span className="font-bold uppercase">Error: {errorMessage}</span>
                          ) : (
                            "Something went wrong — please try again or email directly."
                          )}
                        </div>
                      )}
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Desktop Divider (Hidden on Mobile) */}
          <motion.div variants={itemVariants} className="hidden lg:flex flex-col items-center justify-center">
            <div className="w-px flex-1 bg-ink/20"></div>
            <div className="font-mono text-xs uppercase my-6 text-ink/60 tracking-widest">OR</div>
            <div className="w-px flex-1 bg-ink/20"></div>
          </motion.div>

          {/* Mobile Divider (Hidden on Desktop) */}
          <motion.div variants={itemVariants} className="flex lg:hidden items-center justify-center w-full my-4">
            <div className="h-px flex-1 bg-ink/20"></div>
            <div className="font-mono text-xs uppercase mx-4 text-ink/60 tracking-widest">OR</div>
            <div className="h-px flex-1 bg-ink/20"></div>
          </motion.div>

          {/* Right Column: Cal.com Embed */}
          <motion.div variants={itemVariants} className="w-full lg:pl-8 lg:py-4 min-h-[500px] sm:min-h-[600px]">
            <style dangerouslySetInnerHTML={{ __html: `
              #my-cal-inline-30min iframe { border: none !important; background: transparent !important; }
              #my-cal-inline-30min { opacity: 0; animation: calFadeIn 0.5s ease-in forwards 1s; }
              @keyframes calFadeIn { from { opacity: 0; } to { opacity: 1; } }
            `}} />
            <div
              style={{ width: "100%", height: "100%" }}
              id="my-cal-inline-30min"
              data-cursor="none"
              className="border border-ink/15 rounded-[16px] overflow-hidden mix-blend-multiply"
            >
              {!profileData.calLink && (
                <div className="w-full h-full min-h-[500px] sm:min-h-[600px] flex flex-col justify-between p-6 sm:p-8 md:p-9">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-ink/40">[ 02 // DIRECT ]</span>
                  <p className="font-display text-3xl sm:text-4xl font-bold leading-tight tracking-tight text-ink">
                    Prefer to write <em className="italic">directly?</em>
                  </p>
                  <ul className="flex flex-col font-mono text-xs sm:text-sm text-ink/70">
                    {[
                      { label: profileData.contactEmail, href: `mailto:${profileData.contactEmail}` },
                      { label: "LinkedIn", href: profileData.socials.linkedin },
                      { label: "GitHub", href: profileData.socials.github },
                    ].map((link) => (
                      <li key={link.label} className="border-t border-ink/15">
                        <a
                          href={link.href}
                          target={link.href.startsWith("http") ? "_blank" : undefined}
                          rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="flex items-center justify-between gap-4 py-4 hover:text-ink transition-colors"
                          data-cursor="large"
                        >
                          <span className="break-all">{link.label}</span>
                          <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </motion.div>
          
        </div>
      </motion.div>
    </Section>
  );
}
