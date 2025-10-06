import React, { useEffect, useState } from 'react';
import LetsForm from 'lets-form/react-rsuite5';

// Type-safe fallback for JSON schema
type FormSchema = Record<string, any>;

const FormCom: React.FC = () => {
  const [formSchema, setFormSchema] = useState<FormSchema | null>(null);

  useEffect(() => {
    // Dynamic import of JSON schema
    import('./Schema.json')
      .then((module) => {
        // Some setups require .default, others work directly
        const schema = module.default || module;
        setFormSchema(schema);
      })
      .catch((err) => console.error('Failed to load schema:', err));
  }, []);

  if (!formSchema) return <div>Loading form...</div>;

  return (
    <LetsForm
      form={formSchema}
      onSubmit={(values: FormSchema) => {
        console.log('Form submitted:', values);
      }}
      onError={(errors: FormSchema) => {
        console.log('Form errors:', errors);
      }}
    />
  );
};

export default FormCom;
