export default function ContactModal({ onClose, lang }) {
  const email = "tomasmendoza7@gmail.com";
  const linkedin = "https://www.linkedin.com/in/tomás-mendoza-/";

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    alert(
      lang === "es"
        ? "Email copiado al portapapeles 📋"
        : "Email copied to clipboard 📋"
    );
  };

  const t = {
    title: lang === "es" ? "Contacto" : "Contact",
    email: lang === "es" ? "Email" : "Email",
    copy: lang === "es" ? "Copiar email" : "Copy email",
    linkedin: lang === "es" ? "LinkedIn" : "LinkedIn",
    viewProfile: lang === "es" ? "Ver perfil" : "View profile",
    close: lang === "es" ? "Cerrar" : "Close",
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <h3>{t.title}</h3>

        <div className="contact-item">
          <strong>{t.email}</strong>
          <p>{email}</p>
          <button className="contact-btn" onClick={copyEmail}>
            {t.copy}
          </button>
        </div>

        <div className="contact-item">
          <strong>{t.linkedin}</strong>
          <a
            href={linkedin}
            target="_blank"
            rel="noreferrer"
            className="contact-btn"
          >
            {t.viewProfile}
          </a>
        </div>

        <button className="close" onClick={onClose}>
          {t.close}
        </button>
      </div>
    </div>
  );
}
