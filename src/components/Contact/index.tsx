import { useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react';
import {
  FaFacebookSquare,
  FaGithub,
  FaLinkedin,
  FaSteam,
  FaWhatsapp,
  FaYoutube,
} from 'react-icons/fa';
import { FiInfo, FiLoader, FiSend } from 'react-icons/fi';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import styles from '../../styles/Contact.module.scss';

type FormField = 'name' | 'email' | 'phone' | 'message';
type FormValues = Record<FormField, string>;
type FormErrors = Partial<Record<FormField, string>>;

type Social = {
  label: string;
  handle: string;
  href: string;
  icon: ReactNode;
};

const EMPTY_FORM: FormValues = {
  name: '',
  email: '',
  phone: '',
  message: '',
};

const SOCIALS: Social[] = [
  {
    label: 'LinkedIn',
    handle: '/matheus-f-nascimento',
    href: 'https://www.linkedin.com/in/matheus-f-nascimento/',
    icon: <FaLinkedin />,
  },
  {
    label: 'GitHub',
    handle: '/scalibacon',
    href: 'https://github.com/Scalibacon',
    icon: <FaGithub />,
  },
  {
    label: 'WhatsApp',
    handle: '+55 (11) 98111-6773',
    href: 'https://api.whatsapp.com/send?phone=5511981116773&text=Salve!%20Bora%20ter%20uma%20troca%C3%A7%C3%A3o%20franca%20de%20ideias?',
    icon: <FaWhatsapp />,
  },
  {
    label: 'Facebook',
    handle: 'Matheus Ferreira',
    href: 'https://web.facebook.com/matheus.ferreiradonascimento/',
    icon: <FaFacebookSquare />,
  },
  {
    label: 'YouTube',
    handle: 'Matheus Ferreira',
    href: 'https://www.youtube.com/channel/UCC5yrRtwpkoCRBoAHkvJsgg',
    icon: <FaYoutube />,
  },
  {
    label: 'Steam',
    handle: '/scalibacon',
    href: 'https://steamcommunity.com/id/scalibacon/',
    icon: <FaSteam />,
  },
];

async function sendMail(values: FormValues) {
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 30000);

  try {
    const response = await fetch('https://scali-email-service.herokuapp.com/email', {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: values.email,
        subject: 'E-mail enviado do Portfas do Scaliba',
        content: values.message,
        phone: values.phone,
      }),
      signal: controller.signal,
    });

    if (response.status !== 200 && response.status !== 202) {
      throw new Error('O serviço de e-mail não respondeu como esperado.');
    }

    return true;
  } finally {
    window.clearTimeout(timeout);
  }
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) {
    errors.name = 'Digita seu nome aí, pô.';
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = 'E-mail inválido!';
  }

  if (values.phone.replace(/\D/g, '').length < 8) {
    errors.phone = 'Digite um telefone válido, por favor.';
  }

  if (values.message.trim().length < 5) {
    errors.message = 'Seria bom escrever uma mensagem, né?';
  }

  return errors;
}

const Contact = () => {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [sending, setSending] = useState(false);

  const handleChange =
    (field: FormField) => (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      let { value } = event.target;

      if (field === 'phone') {
        value = value.replace(/[^-0-9*()+ ]/g, '');
      }

      setValues(current => ({ ...current, [field]: value }));

      setErrors(current => {
        if (!current[field]) {
          return current;
        }

        const next = { ...current };
        delete next[field];
        return next;
      });
    };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors = validate(values);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.error('Confere os campos destacados aí 👀');
      return;
    }

    setSending(true);

    try {
      await toast.promise(sendMail(values), {
        pending: 'Tô encaminhando seu e-mail pro chefe...',
        success: 'E-mail enviado com sucesso!',
        error:
          'Vish! Ocorreu algum erro. Verifique se o e-mail está certo e tente novamente.',
      });

      setValues(EMPTY_FORM);
    } catch {
      // O toast.promise já exibe a mensagem de erro.
    } finally {
      setSending(false);
    }
  };

  const fieldProps = (field: FormField) => ({
    id: `contact-${field}`,
    name: field,
    value: values[field],
    onChange: handleChange(field),
    className: `${styles.input} ${errors[field] ? styles.invalid : ''}`,
    'aria-invalid': Boolean(errors[field]),
    'aria-describedby': errors[field] ? `contact-${field}-error` : undefined,
  });

  return (
    <div className={styles.layout}>
      <div className={styles.intro}>
        <h3>Vamos conversar?</h3>
        <p>
          Me chama em uma das redes ou preenche o formulário. Respondo assim que conseguir.
        </p>

        <ul className={styles.socials}>
          {SOCIALS.map(social => (
            <li key={social.label}>
              <a className={styles.social} href={social.href} target="_blank" rel="noreferrer">
                <span className={styles.socialIcon} aria-hidden="true">
                  {social.icon}
                </span>
                <span className={styles.socialText}>
                  <span className={styles.socialLabel}>{social.label}</span>
                  <span className={styles.socialHandle}>{social.handle}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.formCard}>
        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <div className={`${styles.field} ${styles.full}`}>
            <label className={styles.label} htmlFor="contact-name">
              Nome
            </label>
            <input
              {...fieldProps('name')}
              type="text"
              placeholder="Como posso te chamar?"
              autoComplete="name"
              required
            />
            {errors.name && (
              <span id="contact-name-error" className={styles.error} role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-email">
              E-mail
            </label>
            <input
              {...fieldProps('email')}
              type="email"
              placeholder="voce@email.com"
              autoComplete="email"
              inputMode="email"
              required
            />
            {errors.email && (
              <span id="contact-email-error" className={styles.error} role="alert">
                {errors.email}
              </span>
            )}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="contact-phone">
              Telefone
            </label>
            <input
              {...fieldProps('phone')}
              type="tel"
              placeholder="(11) 90000-0000"
              autoComplete="tel"
              inputMode="tel"
              required
            />
            {errors.phone && (
              <span id="contact-phone-error" className={styles.error} role="alert">
                {errors.phone}
              </span>
            )}
          </div>

          <div className={`${styles.field} ${styles.full}`}>
            <label className={styles.label} htmlFor="contact-message">
              Mensagem
            </label>
            <textarea
              {...fieldProps('message')}
              className={`${styles.input} ${styles.textarea} ${
                errors.message ? styles.invalid : ''
              }`}
              placeholder="Digite sua mensagem para mim >.<"
              rows={5}
              required
            />
            {errors.message && (
              <span id="contact-message-error" className={styles.error} role="alert">
                {errors.message}
              </span>
            )}
          </div>

          <button className={styles.submit} type="submit" disabled={sending}>
            {sending ? (
              <FiLoader className={styles.spinner} aria-hidden="true" />
            ) : (
              <FiSend aria-hidden="true" />
            )}
            {sending ? 'Enviando...' : 'Enviar e-mail'}
          </button>

          <p className={styles.note}>
            <FiInfo aria-hidden="true" />
            <span>
              O serviço de e-mail fica hospedado em um plano free, então pode levar alguns
              segundos pra acordar. A página te avisa quando o envio terminar. 😋
            </span>
          </p>
        </form>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="dark"
      />
    </div>
  );
};

export default Contact;
