"use client";

import { useEffect, useState } from "react";

/**
 * Interactive WhatsApp AI agent preview with staggered reveals, typing indicator,
 * timestamps, read receipts, and replay control.
 */
export default function ChatPreview({ messages }) {
  const [visibleCount, setVisibleCount] = useState(0);
  const [typing, setTyping] = useState(false);
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      const timer = setTimeout(() => {
        setVisibleCount(messages.length);
        setTyping(false);
      }, 0);
      return () => clearTimeout(timer);
    }

    const timers = [];
    timers.push(
      setTimeout(() => {
        setVisibleCount(0);
        setTyping(false);
      }, 0),
    );

    messages.forEach((message, index) => {
      const revealAt = 450 + index * 1050;
      if (message.sender === "a") {
        timers.push(
          setTimeout(() => {
            setTyping(true);
          }, Math.max(200, revealAt - 550)),
        );
      }
      timers.push(
        setTimeout(() => {
          setTyping(false);
          setVisibleCount((prev) => Math.max(prev, index + 1));
        }, revealAt),
      );
    });

    return () => {
      timers.forEach((timer) => clearTimeout(timer));
    };
  }, [messages, cycle]);

  return (
    <div className="chat" aria-label="Example of an AI agent conversation">
      <header>
        <div className="chat-title">
          <span className="chat-avatar" aria-hidden="true">
            Y
            <span className="chat-online" />
          </span>
          <div>
            <strong>Yogi-AI on WhatsApp</strong>
            <span className="chat-sub">
              {typing ? "typing..." : "example"}
            </span>
          </div>
        </div>
        <button
          type="button"
          className="chat-replay"
          onClick={() => setCycle((c) => c + 1)}
          aria-label="Replay conversation example"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span>{visibleCount < messages.length ? "Playing" : "Replay"}</span>
        </button>
      </header>

      <div className="chat-feed">
        {messages.map((message, index) => (
          <div
            key={`${cycle}-${message.sender}-${index}`}
            className={`msg ${message.sender}${index < visibleCount ? " on" : ""}`}
          >
            <p className="msg-text">{message.text}</p>
            <span className="msg-meta">
              {message.time}
              {message.sender === "u" ? (
                <span className="msg-checks" aria-hidden="true">
                  ✓✓
                </span>
              ) : null}
            </span>
          </div>
        ))}

        {typing ? (
          <div className="msg a on msg-typing" aria-hidden="true">
            <span className="typing-dots">
              <span />
              <span />
              <span />
            </span>
          </div>
        ) : null}
      </div>

      <div className="chat-foot">
        <p className="note">
          Tasks can be created and followed up by text, WhatsApp or phone call.
        </p>
        <div className="chat-channels" aria-hidden="true">
          <span>Text</span>
          <span>WhatsApp</span>
          <span>Phone Call</span>
        </div>
      </div>
    </div>
  );
}
