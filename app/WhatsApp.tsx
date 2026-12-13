"use client";

import { useState } from "react";

const NUMBER = "5589981375207";

export default function WhatsApp() {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");

  const send = () => {
    const msg = text.trim() || "Olá! Vim pelo site da Kátia Moura Joias.";
    window.open(`https://wa.me/${NUMBER}?text=${encodeURIComponent(msg)}`, "_blank", "noopener,noreferrer");
  };

  return (
    <div className="wa">
      {open && (
        <div className="wa-box">
          <header>
            <span className="wa-av">K</span>
            <div>
              <strong>Kátia Moura Joias</strong>
              <small>Joias e Body Piercing</small>
            </div>
            <button type="button" aria-label="Fechar conversa" onClick={() => setOpen(false)}>×</button>
          </header>
          <div className="wa-body">
            <div className="wa-msg">
              Olá! 👋<br />
              Quer conhecer as joias ou agendar sua perfuração? A conversa continua pelo WhatsApp.
            </div>
          </div>
          <div className="wa-in">
            <textarea
              rows={1}
              placeholder="Escreva sua mensagem..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
            />
            <button type="button" aria-label="Enviar" onClick={send}>➤</button>
          </div>
        </div>
      )}
      <button type="button" className="wa-fab" aria-label="Conversar no WhatsApp" onClick={() => setOpen((o) => !o)}>
        {open ? "×" : "✆"}
      </button>
    </div>
  );
}
