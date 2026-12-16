import {HTMLInputTypeAttribute} from 'react';
import {RegisterOptions, SubmitHandler, useForm} from 'react-hook-form';

type Inputs = {
  name: string;
  mail: string;
  subject: string;
  message: string;
};

type Field = {
  name: keyof Inputs;
  label: string;
  type?: HTMLInputTypeAttribute;
  autoComplete?: string;
  multiline?: boolean;
  rules: RegisterOptions<Inputs, keyof Inputs>;
};

const fields: Field[] = [
  {
    name: 'name',
    label: 'Name',
    autoComplete: 'name',
    rules: {required: 'Please write your name'},
  },
  {
    name: 'mail',
    label: 'Email',
    type: 'email',
    autoComplete: 'email',
    rules: {
      required: 'Please insert your email address',
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: 'Please insert a valid email address',
      },
    },
  },
  {
    name: 'subject',
    label: 'Subject',
    rules: {required: 'Please insert a subject'},
  },
  {
    name: 'message',
    label: 'Message',
    multiline: true,
    rules: {required: 'Please write a message for me'},
  },
];

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm<Inputs>();

  // TODO: send the message to an email or form service. Nothing is delivered yet.
  const onSubmit: SubmitHandler<Inputs> = data => {
    // eslint-disable-next-line no-console
    console.log(data);
  };

  return (
    <form
      className="contact-form bg-color-dark-blue p-3 p-sm-5"
      onSubmit={handleSubmit(onSubmit)}
      noValidate
    >
      {fields.map(({name, label, type, autoComplete, multiline, rules}) => {
        const error = errors[name];
        const controlProps = {
          ...register(name, rules),
          className: error ? 'is-error' : undefined,
          placeholder: label,
          autoComplete,
          'aria-label': label,
          'aria-invalid': Boolean(error),
          'aria-describedby': error ? `${name}-error` : undefined,
        };

        return (
          <div key={name} className="py-3 mt-2 mb-0 text-5">
            {multiline ? (
              <textarea rows={6} {...controlProps} />
            ) : (
              <input type={type ?? 'text'} {...controlProps} />
            )}
            {error && (
              <small
                id={`${name}-error`}
                role="alert"
                className="color-danger text-3"
              >
                {error.message}
              </small>
            )}
          </div>
        );
      })}
      <button className="contact-button d-block mt-3" type="submit">
        SEND
      </button>

      <style jsx>
        {`
          .contact-form input,
          .contact-form textarea {
            border: 0;
            border-bottom: 2px solid #fff;
            height: 2rem;
            width: 100%;
            line-height: 2rem;
            background-color: transparent;
            outline: none;
            color: #fff;
          }
          .contact-form textarea {
            height: 150px;
          }
          .contact-form input:focus-visible,
          .contact-form textarea:focus-visible {
            box-shadow: 0 2px 0 #fff;
          }
          .contact-button:focus-visible {
            outline: 2px solid #fff;
            outline-offset: 4px;
          }
          ::placeholder {
            color: white;
          }
          .contact-button {
            all: unset;
            padding: 1rem 2rem 1rem 2rem;
            border: #fff 2px solid;
            color: #fff;
            cursor: pointer;
            transition: all 250ms linear;
            text-align: center;
            letter-spacing: 8px;
            box-sizing: border-box;
            width: 100%;
          }
          .is-error {
            border-bottom-color: #dc3545 !important;
            color: #dc3545 !important;
          }
        `}
      </style>
    </form>
  );
};

export default ContactForm;
