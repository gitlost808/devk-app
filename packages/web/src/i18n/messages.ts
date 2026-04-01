export const supportedLocales = ['de', 'en'] as const;

export type AppLocale = (typeof supportedLocales)[number];

export const localeLabels: Record<AppLocale, string> = {
  de: 'DE',
  en: 'EN',
};

export const messages = {
  de: {
    app: {
      title: 'DEVK Rückrufanfragen',
      prototype: 'DEVK Prototyp',
      subtitle: 'Online-Rückrufservice für die telefonische Antragsunterstützung.',
      nav: {
        overview: 'Überblick',
        callbackForm: 'Rückrufformular',
      },
      language: 'Sprache',
    },
    overview: {
      eyebrow: 'DEVK Rückrufstrecke',
      title: 'Fokussierte Intake-Anwendung',
      body:
        'Dieses Repository bildet einen klaren Ablauf ab: Rückrufwünsche erfassen, validieren und als HTML für die spätere Weiterverarbeitung speichern.',
      openForm: 'Rückrufformular öffnen',
      openDocs: 'API-Dokumentation öffnen',
      cards: {
        validation: {
          kicker: 'Validierung',
          title: 'Abhängig vom Kundenstatus',
          body:
            'Bestehende Kundinnen und Kunden geben ihre Kundennummer an, neue Interessierte ihre vollständigen Kontakt- und Personendaten.',
        },
        persistence: {
          kicker: 'Speicherung',
          title: 'HTML-Ablage auf dem Server',
          body:
            'Jede erfolgreiche Anfrage wird als HTML-Datei mit Zeitstempel für einen nachgelagerten Prozess gespeichert.',
        },
        contract: {
          kicker: 'Schnittstelle',
          title: 'Typisierte API mit konsistenten Regeln',
          body:
            'Vue-Formular und Nest-Endpunkt nutzen denselben generierten OpenAPI-Vertrag für Rückrufanfragen.',
        },
      },
    },
    callback: {
      heroEyebrow: 'DEVK Online-Tarifrechner',
      heroTitle: 'Persönlichen Rückruf vereinbaren',
      heroBody:
        'Teilen Sie uns einige Angaben mit, damit unser Vertriebsteam Ihr Anliegen telefonisch weiterbearbeiten kann. Wenn Sie bereits DEVK Kunde sind, reicht Ihre Kundennummer aus.',
      highlights: {
        handoverLabel: 'Schnelle Übergabe',
        handoverValue: 'Als HTML für die Weiterverarbeitung gespeichert',
        validationLabel: 'Validierung',
        validationValue: 'Frontend- und Backend-Regeln bleiben konsistent',
      },
      howItWorks: 'So funktioniert es',
      steps: {
        one: 'Geben Sie an, ob Sie bereits DEVK Kunde sind.',
        two: 'Hinterlegen Sie entweder Ihre Kundennummer oder Ihre persönlichen Daten.',
        three: 'Wählen Sie Ihre Versicherungsinteressen und eine bevorzugte Kontaktzeit.',
        four: 'Akzeptieren Sie die Datenschutzerklärung und senden Sie Ihre Anfrage ab.',
      },
      formEyebrow: 'Rückrufformular',
      formTitle: 'So können wir Sie erreichen',
      formBody:
        'Sichtbare und erforderliche Felder passen sich automatisch an Ihren Kundenstatus an.',
      submitFailed: 'Absenden fehlgeschlagen',
      submitStored: 'Anfrage gespeichert',
      submitStoredBody:
        'Ihre Rückrufanfrage wurde unter {fileName} am {storedAt} gespeichert.',
      sections: {
        customerStatus: {
          eyebrow: 'Kundenstatus',
          title: 'Wer möchte kontaktiert werden?',
          label: 'Sind Sie bereits Kunde bei DEVK?',
          yes: 'Ja, ich habe bereits einen Vertrag',
          no: 'Nein, ich interessiere mich für einen Neuabschluss',
          customerNumber: 'Kundennummer',
          customerNumberPlaceholder: 'Bitte Ihre DEVK Kundennummer eingeben',
        },
        personalDetails: {
          eyebrow: 'Persönliche Daten',
          title: 'Angaben zur interessierten Person',
          firstName: 'Vorname',
          lastName: 'Nachname',
          postalCode: 'PLZ',
          city: 'Wohnort',
          profession: 'Beruf',
          employer: 'Arbeitgeber',
        },
        contact: {
          eyebrow: 'Kontakt',
          title: 'Wie soll sich unser Team vorbereiten?',
          phoneNumber: 'Telefonnummer',
          email: 'E-Mail-Adresse',
          preferredContactTime: 'Bevorzugte Kontaktzeit',
          insuranceCategories: 'Versicherungsinteressen',
          comment: 'Kommentar',
          commentPlaceholder: 'Optionale Hinweise für unser Vertriebsteam',
        },
        privacy: {
          eyebrow: 'Datenschutz',
          title: 'Einwilligung erforderlich',
          checkbox:
            'Ich akzeptiere die Datenschutzerklärung und stimme zu, dass DEVK meine Angaben zum Zweck der Rückrufbearbeitung verarbeitet.',
        },
      },
      footer:
        'Beim Absenden wird serverseitig eine HTML-Datei erzeugt. Eine E-Mail wird an dieser Stelle nicht versendet.',
      reset: 'Zurücksetzen',
      submit: 'Rückrufanfrage speichern',
      sidebar: {
        rulesTitle: 'Regelübersicht',
        rules: {
          one: 'Bestehende Kundinnen und Kunden benötigen nur Kundennummer, E-Mail-Adresse, Kontaktzeit und Versicherungsinteressen.',
          two: 'Neue Interessierte müssen vollständige persönliche und Kontaktangaben hinterlegen.',
          three: 'Die PLZ-Prüfung erfolgt über einen einfachen Fünf-Ziffern-Check.',
          four: 'Ohne bestätigte Datenschutzeinwilligung ist kein Absenden möglich.',
        },
        storageTitle: 'Speicherziel',
        storageBody:
          'Dateien werden standardmäßig vom Nest-Service nach packages/service/storage/callback-requests geschrieben oder in das über CALLBACK_REQUEST_STORAGE_DIR konfigurierte Ziel.',
      },
      contactTimes: {
        MORNING: 'Vormittag (08:00-11:00)',
        MIDDAY: 'Mittagszeit (11:00-14:00)',
        AFTERNOON: 'Nachmittag (14:00-17:00)',
        EVENING: 'Abend (17:00-20:00)',
        FLEXIBLE: 'Flexibel',
      },
      insuranceCategories: {
        CAR: 'Kfz-Versicherung',
        HOME: 'Hausratversicherung',
        LIABILITY: 'Privathaftpflicht',
        HEALTH: 'Krankenversicherung',
        LEGAL: 'Rechtsschutz',
        LIFE: 'Lebensversicherung',
      },
      validation: {
        customerNumberRequired: 'Die Kundennummer ist erforderlich.',
        firstNameRequired: 'Der Vorname ist erforderlich.',
        lastNameRequired: 'Der Nachname ist erforderlich.',
        postalCodeInvalid: 'Bitte geben Sie eine gültige fünfstellige PLZ ein.',
        cityRequired: 'Der Wohnort ist erforderlich.',
        professionRequired: 'Der Beruf ist erforderlich.',
        employerRequired: 'Der Arbeitgeber ist erforderlich.',
        phoneNumberRequired: 'Die Telefonnummer ist erforderlich.',
        phoneNumberInvalid: 'Bitte geben Sie eine gültige Telefonnummer ein.',
        emailRequired: 'Die E-Mail-Adresse ist erforderlich.',
        emailInvalid: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
        preferredContactTimeRequired: 'Die bevorzugte Kontaktzeit ist erforderlich.',
        insuranceCategoriesRequired: 'Bitte wählen Sie mindestens ein Versicherungsinteresse aus.',
        commentTooLong: 'Der Kommentar darf maximal 2000 Zeichen haben.',
        privacyRequired:
          'Bitte akzeptieren Sie die Datenschutzerklärung, bevor Sie die Anfrage absenden.',
      },
    },
  },
  en: {
    app: {
      title: 'DEVK Callback Requests',
      prototype: 'DEVK Prototype',
      subtitle: 'Online callback intake for phone-sales follow-up.',
      nav: {
        overview: 'Overview',
        callbackForm: 'Callback form',
      },
      language: 'Language',
    },
    overview: {
      eyebrow: 'DEVK callback flow',
      title: 'Single-purpose intake app',
      body:
        'This repository has been trimmed down to one path: collecting callback requests, validating them, and storing them as HTML for later processing.',
      openForm: 'Open callback form',
      openDocs: 'Open API docs',
      cards: {
        validation: {
          kicker: 'Validation',
          title: 'Conditional rules by customer status',
          body:
            'Existing customers provide customer number, while new prospects provide full contact details.',
        },
        persistence: {
          kicker: 'Persistence',
          title: 'Server-side HTML storage',
          body:
            'Every successful submission becomes a timestamped HTML file for downstream pickup by another service.',
        },
        contract: {
          kicker: 'Contract',
          title: 'Typed API and mirrored client rules',
          body:
            'The Vue form and Nest endpoint share one generated OpenAPI contract for the callback request payload.',
        },
      },
    },
    callback: {
      heroEyebrow: 'DEVK online tariff calculator',
      heroTitle: 'Request a personal callback',
      heroBody:
        'Share a few details and the sales team can pick up the conversation later. Existing DEVK customers can submit with their customer number only.',
      highlights: {
        handoverLabel: 'Fast handover',
        handoverValue: 'Stored as HTML for downstream processing',
        validationLabel: 'Validation',
        validationValue: 'Client and server rules stay aligned',
      },
      howItWorks: 'How it works',
      steps: {
        one: 'Choose whether you are already a DEVK customer.',
        two: 'Provide either your customer number or your personal details.',
        three: 'Pick insurance interests and a preferred callback window.',
        four: 'Accept the privacy policy and submit the request.',
      },
      formEyebrow: 'Callback form',
      formTitle: 'Tell us how to reach you',
      formBody:
        'Fields update automatically based on your customer status.',
      submitFailed: 'Submission failed',
      submitStored: 'Request stored',
      submitStoredBody:
        'Your callback request was stored as {fileName} at {storedAt}.',
      sections: {
        customerStatus: {
          eyebrow: 'Customer status',
          title: 'Who is requesting the callback?',
          label: 'Are you already a DEVK customer?',
          yes: 'Yes, I already have a contract',
          no: 'No, I am interested in a new contract',
          customerNumber: 'Customer number',
          customerNumberPlaceholder: 'Enter your DEVK customer number',
        },
        personalDetails: {
          eyebrow: 'Personal details',
          title: 'Prospect information',
          firstName: 'First name',
          lastName: 'Last name',
          postalCode: 'Postal code',
          city: 'City',
          profession: 'Profession',
          employer: 'Employer',
        },
        contact: {
          eyebrow: 'Contact setup',
          title: 'How should the team prepare?',
          phoneNumber: 'Phone number',
          email: 'Email address',
          preferredContactTime: 'Preferred contact time',
          insuranceCategories: 'Insurance categories of interest',
          comment: 'Comment',
          commentPlaceholder: 'Optional context for the sales team',
        },
        privacy: {
          eyebrow: 'Privacy',
          title: 'Consent is required',
          checkbox:
            'I accept the privacy policy and agree that DEVK may process my request for callback coordination.',
        },
      },
      footer:
        'Submission writes a server-side HTML file. No email is sent here.',
      reset: 'Reset',
      submit: 'Store callback request',
      sidebar: {
        rulesTitle: 'Rule summary',
        rules: {
          one: 'Existing customers only need customer number, email, callback time, and interests.',
          two: 'New prospects must provide full personal and contact details.',
          three: 'German postal code validation uses a simple five-digit check.',
          four: 'Privacy acceptance blocks submission until explicitly checked.',
        },
        storageTitle: 'Storage target',
        storageBody:
          'Files are written by the Nest service to packages/service/storage/callback-requests by default, or to the location configured via CALLBACK_REQUEST_STORAGE_DIR.',
      },
      contactTimes: {
        MORNING: 'Morning (08:00-11:00)',
        MIDDAY: 'Midday (11:00-14:00)',
        AFTERNOON: 'Afternoon (14:00-17:00)',
        EVENING: 'Evening (17:00-20:00)',
        FLEXIBLE: 'Flexible',
      },
      insuranceCategories: {
        CAR: 'Car insurance',
        HOME: 'Home insurance',
        LIABILITY: 'Personal liability',
        HEALTH: 'Health insurance',
        LEGAL: 'Legal protection',
        LIFE: 'Life insurance',
      },
      validation: {
        customerNumberRequired: 'Customer number is required.',
        firstNameRequired: 'First name is required.',
        lastNameRequired: 'Last name is required.',
        postalCodeInvalid: 'Enter a valid five-digit postal code.',
        cityRequired: 'City is required.',
        professionRequired: 'Profession is required.',
        employerRequired: 'Employer is required.',
        phoneNumberRequired: 'Phone number is required.',
        phoneNumberInvalid: 'Enter a valid phone number.',
        emailRequired: 'Email address is required.',
        emailInvalid: 'Enter a valid email address.',
        preferredContactTimeRequired: 'Preferred contact time is required.',
        insuranceCategoriesRequired: 'Select at least one insurance category.',
        commentTooLong: 'Comment must not exceed 2000 characters.',
        privacyRequired:
          'You must accept the privacy policy before submitting.',
      },
    },
  },
} as const;
